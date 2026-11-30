import Link from "next/link";
import { FundoFotos } from "@/components/painel/capa";
import { brand } from "@/config/brand";

export const metadata = { title: "Segurança e dados", description: "Como a Recepta protege as ligações e os dados dos seus clientes." };

const SUBOPERADORES = [
  ["Supabase", "Banco de dados (contas, configurações, transcrições), com controle de acesso por linha (RLS)"],
  ["Render", "Hospedagem da aplicação e da ponte de voz"],
  ["ElevenLabs", "Síntese de voz (o texto falado pela recepcionista)"],
  ["Deepgram", "Transcrição da fala de quem liga"],
  ["Twilio", "Telefonia (desvio, número e ligações)"],
  ["Groq e OVHcloud", "IA da RecepIA no modo privado (padrão): provedores que, pelos seus termos, não treinam com os dados"],
  ["NVIDIA e OpenRouter (camada gratuita)", "Só quando o cliente desliga o modo privado: podem usar os dados para melhorar modelos"],
  ["Meta (WhatsApp Business)", "Mensagens de WhatsApp, quando o cliente conecta"],
  ["OpenAI, Anthropic, Google, OpenCode, DeepSeek", "Só quando o cliente conecta a própria chave: ele contrata e escolhe o provedor"],
];

export default async function SegurancaPage() {
  return (
    <div className="container-page relative isolate max-w-[860px] py-16 sm:py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-56">
        <FundoFotos slugs={["advocacia", "clinica", "equipe"]} />
      </div>
      <p className="eyebrow">Segurança e dados</p>
      <h1 className="display-section mt-3 max-w-xl text-ink">Seus clientes confiam em você. A gente cuida do que eles falam.</h1>
      <p className="mt-4 max-w-2xl text-[0.9375rem] text-body">
        Feita para quem atende saúde, jurídico e seguros. Sem letra miúda: abaixo está exatamente o que acontece com cada ligação, e o que ainda não temos.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {[
          ["IA que não treina com seus dados", "É o padrão. A RecepIA só usa provedores que, pelos termos deles, não usam as conversas para treinar modelos. Você pode desligar (mais capacidade) ou conectar a sua própria conta de IA."],
          ["Gravar só se você quiser", "Grave o áudio ou fique só com a transcrição e o resumo. A saudação sempre avisa que é uma recepcionista virtual e que a ligação é registrada."],
          ["Dados mascarados", "CPF e números de cartão são escondidos nas transcrições automaticamente."],
          ["Apagar no prazo que você escolher", "Retenção configurável para áudio e transcrição, e exclusão a pedido do titular."],
          ["Credenciais criptografadas", "Chaves de integração e de IA ficam criptografadas (AES-GCM) e nunca aparecem de volta no painel."],
          ["Contrato de tratamento de dados", "DPA pronto para assinar, com a lista de suboperadores e o prazo para comunicar incidentes."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-[16px] border border-border bg-white p-5">
            <p className="font-medium text-ink">{t}</p>
            <p className="mt-1 text-sm text-body">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="display-sm mt-14 text-ink">Suboperadores</h2>
      <p className="mt-2 text-sm text-muted-foreground">Empresas que processam dados em nome da Recepta para o serviço funcionar.</p>
      <div className="mt-4 overflow-hidden rounded-[16px] border border-border bg-white">
        {SUBOPERADORES.map(([n, f]) => (
          <div key={n} className="grid gap-1 border-b border-border px-5 py-3 text-sm last:border-0 sm:grid-cols-[220px_1fr]">
            <span className="font-medium text-ink">{n}</span>
            <span className="text-body">{f}</span>
          </div>
        ))}
      </div>

      <h2 className="display-sm mt-14 text-ink">O que ainda não temos</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.9375rem] text-body">
        <li>Certificações como ISO 27001 ou SOC 2. Para contratos maiores, discutimos os controles caso a caso.</li>
        <li>Garantia de que todos os dados ficam no Brasil: alguns fornecedores processam no exterior, com as salvaguardas da LGPD.</li>
        <li>Somos um produto novo. Se o seu segmento tem regra própria (CFM, OAB, SUSEP), fale com a gente antes de contratar.</li>
      </ul>

      <div className="mt-12 flex flex-wrap gap-2">
        <Link href="/dpa" className="btn btn-primary">
          Ver o contrato de tratamento de dados
        </Link>
        <Link href="/privacidade" className="btn btn-secondary">
          Política de privacidade
        </Link>
        <a href={`mailto:${brand.privacyEmail}`} className="btn btn-secondary">
          Falar com o encarregado de dados
        </a>
      </div>
    </div>
  );
}
