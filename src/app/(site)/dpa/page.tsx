import { brand } from "@/config/brand";
import { BotaoImprimir } from "./imprimir";

export const metadata = { title: "Contrato de tratamento de dados (DPA)" };

function C({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-hairline pt-6">
      <h2 className="font-medium text-ink">
        Cláusula {n}. {titulo}
      </h2>
      <div className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed text-body [&_li]:ml-5 [&_li]:list-disc">{children}</div>
    </section>
  );
}

/** Data processing agreement (LGPD art. 39) the customer can read, print and sign. */
export default function DpaPage() {
  return (
    <div className="container-page max-w-[760px] py-16 sm:py-24 print:py-0">
      <p className="eyebrow">LGPD · Lei 13.709/2018</p>
      <h1 className="display-section mt-3 text-ink">Contrato de tratamento de dados</h1>
      <p className="mt-3 text-sm text-muted-foreground">Modelo padrão. Pode ser assinado como anexo da contratação; ajustes para o seu segmento sob consulta.</p>
      <div className="mt-6 print:hidden">
        <BotaoImprimir />
      </div>
      <div className="mt-8 space-y-6">
        <C n={1} titulo="Partes e papéis">
          <p>
            O <strong>Cliente</strong> (a empresa que contrata a Recepta) é o <strong>controlador</strong> dos dados das pessoas que ligam. A <strong>{brand.legalName ?? "Recepta"}</strong> é a{" "}
            <strong>operadora</strong>: trata esses dados só para prestar o serviço contratado e conforme as instruções do Cliente.
          </p>
        </C>
        <C n={2} titulo="Finalidade e dados tratados">
          <p>Atender ligações e mensagens em nome do Cliente: voz, transcrição, nome, telefone e o que a pessoa informar, além do resumo, das ações (agendamentos, recados) e dos registros técnicos.</p>
        </C>
        <C n={3} titulo="Proibições">
          <ul>
            <li>Usar os dados do Cliente para qualquer finalidade própria, venda ou publicidade.</li>
            <li>Usar os dados para treinar modelos de IA, com o modo privado ligado (padrão).</li>
          </ul>
        </C>
        <C n={4} titulo="Suboperadores">
          <p>A lista atualizada fica em /seguranca. O Cliente será avisado com 15 dias de antecedência sobre novos suboperadores e poderá se opor.</p>
        </C>
        <C n={5} titulo="Segurança">
          <p>Controle de acesso por organização, credenciais criptografadas, mascaramento de CPF e cartão nas transcrições e cópias de segurança do banco de dados.</p>
        </C>
        <C n={6} titulo="Incidentes">
          <p>A operadora comunicará o Cliente em até 48 horas após tomar conhecimento de um incidente de segurança que envolva seus dados, com as informações necessárias para a comunicação à ANPD e aos titulares.</p>
        </C>
        <C n={7} titulo="Direitos dos titulares">
          <p>A operadora ajuda o Cliente a atender pedidos de acesso, correção e eliminação, inclusive com exclusão por telefone do titular no painel.</p>
        </C>
        <C n={8} titulo="Retenção e término">
          <p>Os dados seguem os prazos de retenção configurados pelo Cliente. No fim do contrato, são eliminados em até 30 dias, salvo obrigação legal, ou devolvidos se o Cliente pedir.</p>
        </C>
        <C n={9} titulo="Transferência internacional">
          <p>Alguns suboperadores processam dados fora do Brasil. As transferências seguem o art. 33 da LGPD, com cláusulas contratuais e garantias equivalentes.</p>
        </C>
        <C n={10} titulo="Contato">
          <p>Encarregado de dados: {brand.privacyEmail}.</p>
        </C>
      </div>
      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        {["Cliente (controlador)", "Recepta (operadora)"].map((p) => (
          <div key={p}>
            <div className="h-12 border-b border-ink/40" />
            <p className="mt-2 text-sm text-muted-foreground">{p} · nome, cargo e data</p>
          </div>
        ))}
      </div>
    </div>
  );
}
