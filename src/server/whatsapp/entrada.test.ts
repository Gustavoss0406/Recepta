import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { assinaturaMetaValida, lerMensagens, tokenVerificacao } from "./entrada";

const PAYLOAD = {
  object: "whatsapp_business_account",
  entry: [
    {
      changes: [
        {
          value: {
            metadata: { phone_number_id: "123" },
            contacts: [{ profile: { name: "Ana" } }],
            messages: [
              { id: "wamid.1", from: "5511987654321", type: "text", text: { body: "Quero marcar uma limpeza" } },
              { id: "wamid.2", from: "5511987654321", type: "audio" },
            ],
          },
        },
        { value: { statuses: [{ id: "x", status: "read" }] } },
      ],
    },
  ],
};

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/server/integracoes/servico");
});

describe("WhatsApp: recepcionista respondendo mensagens", () => {
  it("lê as mensagens do webhook da Meta (texto e mídia) e ignora status", () => {
    const ms = lerMensagens(PAYLOAD);
    expect(ms).toEqual([
      { id: "wamid.1", de: "+5511987654321", phoneId: "123", tipo: "text", texto: "Quero marcar uma limpeza", nome: "Ana" },
      { id: "wamid.2", de: "+5511987654321", phoneId: "123", tipo: "audio", texto: null, nome: "Ana" },
    ]);
  });

  it("assinatura do app (X-Hub-Signature-256)", () => {
    const corpo = JSON.stringify(PAYLOAD);
    const sig = "sha256=" + createHmac("sha256", "segredo-app").update(corpo).digest("hex");
    expect(assinaturaMetaValida(corpo, sig, "segredo-app")).toBe(true);
    expect(assinaturaMetaValida(corpo, sig, "outro")).toBe(false);
    expect(assinaturaMetaValida(corpo + " ", sig, "segredo-app")).toBe(false);
    expect(assinaturaMetaValida(corpo, null, "segredo-app")).toBe(false);
  });

  it("verificação do webhook só com o token da própria empresa", async () => {
    const { GET } = await import("@/app/api/whatsapp/webhook/route");
    const ok = await GET(new Request(`https://x/api/whatsapp/webhook?org=o1&hub.mode=subscribe&hub.verify_token=${tokenVerificacao("o1")}&hub.challenge=42`));
    expect(ok.status).toBe(200);
    expect(await ok.text()).toBe("42");
    const nao = await GET(new Request(`https://x/api/whatsapp/webhook?org=o2&hub.mode=subscribe&hub.verify_token=${tokenVerificacao("o1")}&hub.challenge=42`));
    expect(nao.status).toBe(403);
  });

  it("mensagem sem assinatura válida não é processada", async () => {
    vi.doMock("@/server/integracoes/servico", () => ({ credenciaisDe: async () => ({ token: "t", phoneId: "123", appSecret: "segredo-app" }) }));
    const { POST } = await import("@/app/api/whatsapp/webhook/route");
    const r = await POST(new Request("https://x/api/whatsapp/webhook?org=o1", { method: "POST", body: JSON.stringify(PAYLOAD), headers: { "x-hub-signature-256": "sha256=00" } }));
    expect(r.status).toBe(401);
  });
});
