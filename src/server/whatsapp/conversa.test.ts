import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { novoBancoDeTeste } from "../../../test/db";
import { schema, type Db } from "@/db/client";

const enviadas: { para: string; texto: string }[] = [];
vi.mock("@/server/integracoes/servico", async (orig) => ({
  ...(await orig<typeof import("@/server/integracoes/servico")>()),
  credenciaisDe: async () => ({ token: "t", phoneId: "123", appSecret: "s" }),
  enviarWhatsAppReal: async (_o: string, para: string, texto: string) => {
    enviadas.push({ para, texto });
    return "id";
  },
}));

let db: Db;
let orgId: string;
let agenteId: string;

beforeAll(async () => {
  db = await novoBancoDeTeste();
  const { setLlm } = await import("@/server/providers/llm");
  setLlm({
    real: true,
    turno: async () => ({ content: [{ type: "text", text: "Claro! Que dia fica melhor pra você?", citations: null }], stopReason: "end_turn", uso: { input: 10, cached: 0, output: 5 } }),
    estruturado: async () => {
      throw new Error("sem análise");
    },
  } as never);
  const { criarConta } = await import("@/server/auth/conta");
  const { criarAgente, publicar } = await import("@/server/agent/agentes");
  ({ orgId } = await criarConta({ nome: "Ana", email: "ana@whats.com", senha: "senhaforte1", empresa: "Sorriso", nicho: "clinica" }));
  const a = await criarAgente(orgId, "clinica", { nome: "Sorriso" }, { fluxoCompleto: false });
  agenteId = a.id;
  await publicar(orgId, agenteId, { id: "u", papel: "dono" }, { pularGate: true } as never).catch(async () => {
    await db.update(schema.agentes).set({ status: "publicado" }).where(eq(schema.agentes.id, agenteId));
  });
});
afterAll(async () => (await import("@/server/providers/llm")).setLlm(undefined));

describe("WhatsApp de ponta a ponta", () => {
  it("cada cliente tem uma conversa contínua, respondida pelo WhatsApp e sem gastar minutos", async () => {
    const { processarMensagem } = await import("./entrada");
    const m = (id: string, texto: string) => ({ orgId, agenteId, mensagem: { id, de: "+5511987654321", phoneId: "123", tipo: "text", texto } });
    await processarMensagem(m("w1", "Oi, quero marcar uma limpeza"));
    await processarMensagem(m("w2", "Pode ser amanhã?"));
    const convs = await db.select().from(schema.conversas).where(eq(schema.conversas.orgId, orgId));
    expect(convs).toHaveLength(1);
    expect(convs[0].canal).toBe("whatsapp");
    expect(enviadas).toHaveLength(2);
    expect(enviadas[0].texto).toMatch(/recepcionista virtual/); // greeting + disclosure on the first reply
    expect(enviadas[0].texto).not.toMatch(/ligação é gravada/i);
    expect(enviadas[1].texto).toBe("Claro! Que dia fica melhor pra você?");
    const turnos = await db.select().from(schema.turnos).where(eq(schema.turnos.conversaId, convs[0].id));
    expect(turnos.filter((t) => t.papel === "cliente").map((t) => t.texto)).toEqual(["Oi, quero marcar uma limpeza", "Pode ser amanhã?"]);
  });
});
