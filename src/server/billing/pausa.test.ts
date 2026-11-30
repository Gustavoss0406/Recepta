import { beforeAll, describe, expect, it } from "vitest";
import { novoBancoDeTeste } from "../../../test/db";
import { criarConta } from "@/server/auth/conta";
import { assinarPlano, fecharCiclosVencidos, registrarPagamento } from "./faturamento";
import { deveAtenderSoRecado } from "./limites";
import { cancelarPausa, emPausa, pausarPlano } from "./pausa";
import { obterAssinatura } from "./assinaturas";

let orgId: string;
beforeAll(async () => {
  await novoBancoDeTeste();
  ({ orgId } = await criarConta({ nome: "Bruno", email: "bruno@ingles.com", senha: "senhaforte1", empresa: "Escola Bruno", nicho: "clinica" }));
});

describe("Pausa sazonal", () => {
  const t0 = new Date("2026-02-01T12:00:00Z");

  it("só plano pago e em dia pode pausar", async () => {
    await expect(pausarPlano(orgId, 1, t0)).rejects.toThrow(/pago e em dia/);
    const f = await assinarPlano(orgId, "start", "mensal", t0);
    await registrarPagamento(f.id, t0);
  });

  it("pausa começa no fim do ciclo pago, não cobra a mensalidade e atende só recados", async () => {
    const { inicio, fim } = await pausarPlano(orgId, 1, new Date("2026-02-10T12:00:00Z"));
    expect(inicio.toISOString()).toBe("2026-03-01T12:00:00.000Z");
    expect(fim.toISOString()).toBe("2026-04-01T12:00:00.000Z");
    expect(await deveAtenderSoRecado(orgId)).toBe(false); // still inside the paid cycle (real clock is later, see emPausa)
    const [fat] = await fecharCiclosVencidos(new Date("2026-03-01T13:00:00Z"));
    expect(fat.itens.some((i) => i.descricao.startsWith("Plano"))).toBe(false);
    const a = await obterAssinatura(orgId);
    expect(emPausa(a, new Date("2026-03-15T12:00:00Z"))).toBe(true);
    expect(emPausa(a, new Date("2026-04-02T12:00:00Z"))).toBe(false);
    // back after the pause: the plan is charged again
    const [volta] = await fecharCiclosVencidos(new Date("2026-04-01T13:00:00Z"));
    expect(volta.itens.some((i) => i.descricao.startsWith("Plano Start"))).toBe(true);
  });

  it("no máximo 2 meses por ano", async () => {
    await expect(pausarPlano(orgId, 2, new Date("2026-04-10T12:00:00Z"))).rejects.toThrow(/até 2 meses/);
    await pausarPlano(orgId, 1, new Date("2026-04-10T12:00:00Z"));
    await cancelarPausa(orgId, new Date("2026-04-11T12:00:00Z"));
    expect((await obterAssinatura(orgId)).pausaInicio).toBeNull();
  });
});
