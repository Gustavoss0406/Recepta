import Link from "next/link";
import { exigirSessao } from "@/server/auth/session";
import { relatorioRoi } from "@/server/relatorio/roi";
import { BannerAba } from "@/components/painel/capa";
import { COLUNA } from "@/components/painel/page-header";
import { cn } from "@/lib/utils";
import { BotaoImprimir } from "@/app/(site)/dpa/imprimir";

export const metadata = { title: "Relatório do piloto" };

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** "Was it worth it?": what the receptionist did in the period, in money — the pilot's closing report. */
export default async function RelatorioPage({ searchParams }: { searchParams: Promise<{ dias?: string; valor?: string }> }) {
  const s = await exigirSessao();
  const sp = await searchParams;
  const dias = [7, 14, 30, 90].includes(Number(sp.dias)) ? Number(sp.dias) : 14;
  const valor = Math.max(0, Math.min(100_000, Number(sp.valor) || 150));
  const r = await relatorioRoi(s.org.id, dias, valor);
  const num = [
    ["Ligações atendidas", r.atendidas, "todas atendidas na hora, sem fila"],
    ["Com a empresa fechada", r.salvas, "noite, fim de semana e feriado: provavelmente perdidas sem ela"],
    ["Horários marcados", r.agendamentos, "direto na agenda, sem ninguém da equipe"],
    ["Casos passados à equipe", r.pendencias, "com relatório pronto para retornar"],
  ] as const;

  return (
    <div className={cn(COLUNA, "pt-8 pb-16 sm:pt-10")}>
      <BannerAba
        titulo={r.emPiloto ? "O resultado do seu piloto" : "Quanto a recepcionista rendeu"}
        texto={`Últimos ${dias} dias de ${s.org.nome}. Números reais das ligações; o valor é uma estimativa com o seu ticket médio.`}
        slugs={["atendimento", "clinica", "equipe"]}
        fundo="linear-gradient(120deg,#dcfce7,#dbeafe)"
      />
      <form className="mb-6 flex flex-wrap items-end gap-3 text-sm print:hidden">
        <label className="flex flex-col gap-1">
          <span className="text-muted-foreground">Período</span>
          <select name="dias" defaultValue={dias} className="h-9 rounded-[10px] border border-border bg-white px-2">
            {[7, 14, 30, 90].map((d) => (
              <option key={d} value={d}>
                {d} dias
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-muted-foreground">Quanto vale um agendamento pra você (R$)</span>
          <input name="valor" type="number" min={0} defaultValue={valor} className="h-9 w-40 rounded-[10px] border border-border px-2" />
        </label>
        <button className="btn btn-secondary btn-sm">Recalcular</button>
        <span className="ml-auto">
          <BotaoImprimir />
        </span>
      </form>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {num.map(([t, v, d]) => (
          <div key={t} className="rounded-[16px] border border-border bg-white p-4">
            <p className="text-sm text-muted-foreground">{t}</p>
            <p className="mt-1 text-[2rem] leading-none font-semibold tracking-[-0.03em] tabular-nums" data-testid={`roi-${t}`}>
              {v}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-[20px] bg-[#0a0a0a] p-6 text-white">
          <p className="text-sm text-white/60">Valor estimado gerado</p>
          <p className="mt-1 text-[2.5rem] leading-none font-semibold tracking-[-0.03em]">{brl(r.valorEstimado)}</p>
          <p className="mt-2 text-sm text-white/60">
            {r.agendamentos} agendamentos × {brl(valor)}. Custo do {r.emPiloto ? "Start no mesmo período" : `plano ${r.plano} no período`}: {brl(r.custoPeriodo)}.
          </p>
          {r.retorno !== null && r.agendamentos > 0 && (
            <p className="mt-4 text-[1.125rem]">
              Cada R$ 1 investido voltou como <strong>{r.retorno.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}×</strong> em agendamentos.
            </p>
          )}
          {r.atendidas === 0 && <p className="mt-4 text-sm text-white/70">Ainda não há ligações reais no período. Ative o desvio do seu número para começar a medir.</p>}
        </div>
        <div className="rounded-[20px] border border-border bg-white p-6">
          <p className="text-sm font-medium">Por que ligaram</p>
          <ul className="mt-3 space-y-2 text-sm">
            {r.motivos.length ? (
              r.motivos.map(([m, n]) => (
                <li key={m} className="flex justify-between gap-3">
                  <span className="truncate">{m}</span>
                  <span className="tabular-nums text-muted-foreground">{n}</span>
                </li>
              ))
            ) : (
              <li className="text-muted-foreground">Sem ligações no período.</li>
            )}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">Ela resolveu sozinha {Math.round(r.pctResolvidas * 100)}% das ligações.</p>
        </div>
      </div>

      {r.exemplos.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-medium">Ligações atendidas com a empresa fechada</p>
          <div className="mt-2 grid gap-3 md:grid-cols-3">
            {r.exemplos.map((x) => (
              <Link key={x.id} href={`/painel/ligacoes/${x.id}`} className="rounded-[16px] border border-border bg-white p-4 text-sm hover:bg-accent">
                <p className="text-xs text-muted-foreground">{x.iniciadaEm.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" })}</p>
                <p className="mt-1 line-clamp-3">{x.resumo}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
