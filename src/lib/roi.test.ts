import { describe, expect, it } from "vitest";
import { calcularRoi } from "./roi";

describe("ROI do piloto", () => {
  it("valor = agendamentos × ticket; custo proporcional ao período", () => {
    const r = calcularRoi({ atendidas: 40, foraDoHorario: 12, resolvidasSozinha: 30, agendamentos: 9, pendencias: 5, minutos: 80 }, 150, 197, 14);
    expect(r.valorEstimado).toBe(1350);
    expect(r.custoPeriodo).toBeCloseTo(91.93, 1);
    expect(r.retorno!).toBeCloseTo(14.7, 1);
    expect(r.pctResolvidas).toBe(0.75);
    expect(r.salvas).toBe(12);
  });
  it("sem ligações não inventa retorno", () => {
    const r = calcularRoi({ atendidas: 0, foraDoHorario: 0, resolvidasSozinha: 0, agendamentos: 0, pendencias: 0, minutos: 0 }, 150, 197, 14);
    expect(r.valorEstimado).toBe(0);
    expect(r.pctResolvidas).toBe(0);
  });
});
