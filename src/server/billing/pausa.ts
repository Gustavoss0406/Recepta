import "server-only";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { somarMeses } from "@/lib/billing/ciclo";
import { obterAssinatura } from "./assinaturas";

/** Seasonal pause: up to 2 months a year without the monthly fee; calls become message-only. */
export const PAUSA_MAX_MESES_ANO = 2;

export class ErroPausa extends Error {}

export function emPausa(a: { pausaInicio: Date | null; pausaFim: Date | null }, agora = new Date()) {
  return Boolean(a.pausaInicio && a.pausaFim && agora >= a.pausaInicio && agora < a.pausaFim);
}

/** Schedules the pause to start at the end of the current (already paid) cycle. */
export async function pausarPlano(orgId: string, meses: 1 | 2, agora = new Date()) {
  const a = await obterAssinatura(orgId);
  if (a.status !== "ativa") throw new ErroPausa("Só dá para pausar um plano pago e em dia.");
  if (a.pausaFim && a.pausaFim > agora) throw new ErroPausa("Já existe uma pausa agendada.");
  const ano = agora.getUTCFullYear();
  const usados = a.pausaAno === ano ? a.pausaMesesNoAno : 0;
  if (usados + meses > PAUSA_MAX_MESES_ANO) throw new ErroPausa(`Você pode pausar até ${PAUSA_MAX_MESES_ANO} meses por ano (restam ${PAUSA_MAX_MESES_ANO - usados}).`);
  const inicio = a.fimCiclo;
  const fim = somarMeses(inicio, meses);
  await getDb()
    .update(schema.assinaturas)
    .set({ pausaInicio: inicio, pausaFim: fim, pausaAno: ano, pausaMesesNoAno: usados + meses })
    .where(eq(schema.assinaturas.id, a.id));
  return { inicio, fim };
}

export async function cancelarPausa(orgId: string, agora = new Date()) {
  const a = await obterAssinatura(orgId);
  if (!a.pausaInicio || a.pausaInicio <= agora) throw new ErroPausa("A pausa já começou ou não existe.");
  await getDb()
    .update(schema.assinaturas)
    .set({ pausaInicio: null, pausaFim: null, pausaMesesNoAno: Math.max(0, a.pausaMesesNoAno - 1) })
    .where(eq(schema.assinaturas.id, a.id));
}
