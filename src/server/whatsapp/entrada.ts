import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { credenciaisDe, enviarWhatsAppReal } from "@/server/integracoes/servico";
import { encerrarConversa, iniciarConversa, responder } from "@/server/agent/runtime";

/**
 * The receptionist answering on WhatsApp (Meta's official Cloud API). Each customer has one
 * ongoing conversation; it is closed after INATIVIDADE of silence and a new one starts next time.
 * Messages are verified with the app secret, queued, and answered by the same brain as calls.
 */
export const INATIVIDADE_MS = 2 * 3_600_000;

/** Token the business pastes in Meta's webhook settings (derived, so nothing extra to store). */
export function tokenVerificacao(orgId: string): string {
  const segredo = process.env.RECEPTA_SEGREDO ?? "dev-segredo-recepta-nao-use-em-producao";
  return createHmac("sha256", segredo).update(`whatsapp:${orgId}`).digest("hex").slice(0, 32);
}

export function assinaturaMetaValida(corpo: string, assinatura: string | null, appSecret: string): boolean {
  if (!assinatura?.startsWith("sha256=")) return false;
  const esperado = createHmac("sha256", appSecret).update(corpo).digest();
  const recebido = Buffer.from(assinatura.slice(7), "hex");
  return recebido.length === esperado.length && timingSafeEqual(recebido, esperado);
}

export interface MensagemRecebida {
  id: string;
  de: string;
  phoneId: string;
  texto: string | null;
  tipo: string;
  nome?: string;
}

/** Messages inside a Meta webhook payload (statuses and other events are ignored). */
export function lerMensagens(corpo: unknown): MensagemRecebida[] {
  const out: MensagemRecebida[] = [];
  const entradas = (corpo as { entry?: { changes?: { value?: Record<string, unknown> }[] }[] })?.entry ?? [];
  for (const e of entradas)
    for (const ch of e.changes ?? []) {
      const v = ch.value as { metadata?: { phone_number_id?: string }; contacts?: { profile?: { name?: string } }[]; messages?: { id: string; from: string; type: string; text?: { body?: string }; button?: { text?: string }; interactive?: { button_reply?: { title?: string }; list_reply?: { title?: string } } }[] };
      for (const m of v?.messages ?? [])
        out.push({
          id: m.id,
          de: `+${m.from.replace(/\D/g, "")}`,
          phoneId: v.metadata?.phone_number_id ?? "",
          tipo: m.type,
          texto: m.text?.body ?? m.button?.text ?? m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? null,
          nome: v.contacts?.[0]?.profile?.name,
        });
    }
  return out;
}

/** Handles one customer message (runs in the worker): find/open the conversation, answer, send. */
export async function processarMensagem(p: { orgId: string; agenteId: string; mensagem: MensagemRecebida }) {
  const db = getDb();
  const { orgId, agenteId, mensagem: m } = p;
  const cred = await credenciaisDe(orgId, "whatsapp");
  if (!cred || cred.phoneId !== m.phoneId) return;
  if (!m.texto) {
    await enviarWhatsAppReal(orgId, m.de, "Por enquanto eu só consigo ler mensagens de texto. Pode me escrever o que precisa?");
    return;
  }
  const [aberta] = await db
    .select({ id: schema.conversas.id, ultima: sql<Date>`coalesce((select max(${schema.turnos.criadoEm}) from ${schema.turnos} where ${schema.turnos.conversaId} = ${schema.conversas.id}), ${schema.conversas.iniciadaEm})` })
    .from(schema.conversas)
    .where(and(eq(schema.conversas.orgId, orgId), eq(schema.conversas.canal, "whatsapp"), eq(schema.conversas.de, m.de), eq(schema.conversas.status, "em_andamento")))
    .orderBy(desc(schema.conversas.iniciadaEm))
    .limit(1);
  let conversaId: string | undefined = aberta?.id;
  if (aberta && Date.now() - new Date(aberta.ultima).getTime() > INATIVIDADE_MS) {
    await encerrarConversa(aberta.id).catch(() => {});
    conversaId = undefined;
  }
  const saudacao: string[] = [];
  if (!conversaId) {
    const ini = await iniciarConversa({ orgId, agenteId, canal: "whatsapp", de: m.de });
    conversaId = ini.conversaId;
    saudacao.push(ini.saudacao.replace(/A ligação é gravada\.?/i, "A conversa fica registrada."));
  }
  const r = await responder(conversaId, m.texto);
  const texto = [...saudacao, ...r.falas].join("\n\n").trim();
  if (texto) await enviarWhatsAppReal(orgId, m.de, texto);
  if (r.encerrar) await encerrarConversa(conversaId).catch(() => {});
}

/** Worker: closes WhatsApp conversations idle for longer than INATIVIDADE_MS. */
export async function encerrarWhatsAppInativas() {
  const db = getDb();
  const abertas = await db
    .select({ id: schema.conversas.id, ultima: sql<Date>`coalesce((select max(${schema.turnos.criadoEm}) from ${schema.turnos} where ${schema.turnos.conversaId} = ${schema.conversas.id}), ${schema.conversas.iniciadaEm})` })
    .from(schema.conversas)
    .where(and(eq(schema.conversas.canal, "whatsapp"), eq(schema.conversas.status, "em_andamento")));
  for (const c of abertas) if (Date.now() - new Date(c.ultima).getTime() > INATIVIDADE_MS) await encerrarConversa(c.id).catch(() => {});
}
