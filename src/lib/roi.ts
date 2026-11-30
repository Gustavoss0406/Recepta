/** Pure ROI math for the pilot report (unit-testable). */
export interface DadosRoi {
  atendidas: number;
  foraDoHorario: number;
  resolvidasSozinha: number;
  agendamentos: number;
  pendencias: number;
  minutos: number;
}

export function calcularRoi(d: DadosRoi, valorPorAgendamento: number, custoMensal: number, dias: number) {
  const valor = d.agendamentos * valorPorAgendamento;
  const custoPeriodo = (custoMensal * dias) / 30;
  return {
    ...d,
    pctResolvidas: d.atendidas ? d.resolvidasSozinha / d.atendidas : 0,
    // calls the business would most likely have missed: after hours (nobody to answer)
    salvas: d.foraDoHorario,
    valorEstimado: valor,
    custoPeriodo,
    retorno: custoPeriodo > 0 ? valor / custoPeriodo : null,
  };
}
