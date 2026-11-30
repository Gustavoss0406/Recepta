import { and, eq, sql } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { credenciaisDe } from "@/server/integracoes/servico";
import { assinaturaMetaValida, lerMensagens, tokenVerificacao } from "@/server/whatsapp/entrada";

/**
 * Meta WhatsApp Cloud API webhook for one business: /api/whatsapp/webhook?org=<id>.
 * GET = Meta's verification handshake; POST = incoming messages (signed with the app secret),
 * queued for the worker so Meta gets its 200 right away.
 */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const org = u.searchParams.get("org") ?? "";
  if (u.searchParams.get("hub.mode") === "subscribe" && org && u.searchParams.get("hub.verify_token") === tokenVerificacao(org))
    return new Response(u.searchParams.get("hub.challenge") ?? "", { status: 200 });
  return new Response("token inválido", { status: 403 });
}

export async function POST(req: Request) {
  const org = new URL(req.url).searchParams.get("org") ?? "";
  const corpo = await req.text();
  const cred = org ? await credenciaisDe(org, "whatsapp").catch(() => null) : null;
  // without the app secret we can't tell a real message from a forged one: nothing is processed
  if (!cred?.appSecret || !assinaturaMetaValida(corpo, req.headers.get("x-hub-signature-256"), cred.appSecret)) return new Response("assinatura inválida", { status: 401 });
  let json: unknown;
  try {
    json = JSON.parse(corpo);
  } catch {
    return new Response("ok");
  }
  const db = getDb();
  const [agente] = await db
    .select({ id: schema.agentes.id })
    .from(schema.agentes)
    .where(and(eq(schema.agentes.orgId, org), eq(schema.agentes.status, "publicado")))
    .orderBy(schema.agentes.criadoEm)
    .limit(1);
  if (!agente) return new Response("ok");
  for (const m of lerMensagens(json)) {
    // Meta retries deliveries: one job per message id
    const [ja] = await db.select({ id: schema.jobs.id }).from(schema.jobs).where(and(eq(schema.jobs.tipo, "whatsapp.mensagem"), sql`${schema.jobs.payload}->'mensagem'->>'id' = ${m.id}`)).limit(1);
    if (!ja) await db.insert(schema.jobs).values({ tipo: "whatsapp.mensagem", payload: { orgId: org, agenteId: agente.id, mensagem: m } });
  }
  return new Response("ok");
}
