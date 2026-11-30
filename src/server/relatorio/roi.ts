import "server-only";
import { and, desc, eq, gte, ne, sql } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { dentroDoHorario } from "@/lib/agent/agenda";
import { calcularRoi } from "@/lib/roi";
import { primeiroAgente, normalizarConfig } from "@/server/agent/agentes";
import { getPlan, type PlanId } from "@/lib/pricing/plans";
import { obterAssinatura } from "@/server/billing/assinaturas";

/** Everything the receptionist did in the period, turned into the "was it worth it?" report. */
export async function relatorioRoi(orgId: string, dias: number, valorPorAgendamento: number) {
  const db = getDb();
  const desde = new Date(Date.now() - dias * 86_400_000);
  const c = schema.conversas;
  const agente = await primeiroAgente(orgId);
  const horarios = agente ? normalizarConfig(agente.rascunho).horarios : null;
  const conversas = await db
    .select({ iniciadaEm: c.iniciadaEm, resultado: c.resultado, minutos: c.minutosCobrados, resumo: c.resumo, motivo: c.motivo, id: c.id, de: c.de })
    .from(c)
    .where(and(eq(c.orgId, orgId), eq(c.teste, false), ne(c.canal, "me_ligue"), gte(c.iniciadaEm, desde)))
    .orderBy(desc(c.iniciadaEm))
    .limit(5000);
  const [ag] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(schema.agendaEventos)
    .where(and(eq(schema.agendaEventos.orgId, orgId), eq(schema.agendaEventos.simulado, false), gte(schema.agendaEventos.criadoEm, desde)));
  const [rep] = await db.select({ n: sql<number>`count(*)::int` }).from(schema.repasses).where(and(eq(schema.repasses.orgId, orgId), gte(schema.repasses.criadoEm, desde)));
  const a = await obterAssinatura(orgId);
  const plano = getPlan(a.planoId as PlanId);
  // during the free pilot, compare against the plan that fits the usage best (Start)
  const custoMensal = plano.priceBrl || getPlan("start").priceBrl!;
  const foraDoHorario = horarios ? conversas.filter((x) => !dentroDoHorario(horarios, x.iniciadaEm)).length : 0;
  const roi = calcularRoi(
    {
      atendidas: conversas.length,
      foraDoHorario,
      resolvidasSozinha: conversas.filter((x) => x.resultado === "resolvido").length,
      agendamentos: Number(ag?.n ?? 0),
      pendencias: Number(rep?.n ?? 0),
      minutos: conversas.reduce((s, x) => s + (x.minutos ?? 0), 0),
    },
    valorPorAgendamento,
    custoMensal,
    dias,
  );
  const motivos = Object.entries(conversas.reduce<Record<string, number>>((m, x) => (x.motivo ? { ...m, [x.motivo]: (m[x.motivo] ?? 0) + 1 } : m), {}))
    .sort((x, y) => y[1] - x[1])
    .slice(0, 5);
  // the best proof: calls answered while the business was closed
  const exemplos = conversas.filter((x) => x.resumo && (!horarios || !dentroDoHorario(horarios, x.iniciadaEm))).slice(0, 3);
  return { ...roi, dias, valorPorAgendamento, custoMensal, plano: plano.name, motivos, exemplos, emPiloto: a.status === "trial" };
}
