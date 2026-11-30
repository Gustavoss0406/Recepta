import Link from "next/link";
import { credenciaisDe } from "@/server/integracoes/servico";
import { tokenVerificacao } from "@/server/whatsapp/entrada";

/** How to let the receptionist answer customers on WhatsApp (Meta Cloud API webhook). */
export async function WhatsAppCanal({ orgId, publicado }: { orgId: string; publicado: boolean }) {
  const cred = await credenciaisDe(orgId, "whatsapp").catch(() => null);
  const base = (process.env.RECEPTA_URL_PUBLICA ?? process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/+$/, "");
  const url = `${base}/api/whatsapp/webhook?org=${orgId}`;
  const pronto = Boolean(cred?.token && cred?.phoneId && cred?.appSecret);
  const passos: [string, boolean][] = [
    ["Conectar o WhatsApp Business (token e ID do número) em Integrações", Boolean(cred?.token && cred?.phoneId)],
    ["Informar a chave secreta do app no mesmo cartão", Boolean(cred?.appSecret)],
    ["Na Meta: WhatsApp › Configuração › Webhook: colar a URL e o token abaixo e assinar o campo messages", false],
    ["Publicar a recepcionista", publicado],
  ];
  return (
    <section className="mb-6 rounded-[20px] border border-border bg-white p-5" data-testid="whatsapp-canal">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/integracoes/whatsapp.svg" alt="" className="size-8" />
        <div>
          <p className="font-medium">Atender no WhatsApp</p>
          <p className="text-sm text-muted-foreground">A mesma recepcionista responde as mensagens dos clientes: tira dúvidas, marca horário e passa casos pra equipe. Não gasta minutos do plano.</p>
        </div>
        <span className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs ${pronto && publicado ? "bg-[#e8f7ee] text-[#0f6b34]" : "bg-muted text-muted-foreground"}`}>
          {pronto && publicado ? "Pronto" : "Falta configurar"}
        </span>
      </div>
      <ol className="mt-4 space-y-1.5 text-sm">
        {passos.map(([t, ok], i) => (
          <li key={t} className="flex gap-2">
            <span className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] ${ok ? "bg-[#22a35a] text-white" : "bg-muted text-muted-foreground"}`}>{ok ? "✓" : i + 1}</span>
            {t}
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-2 text-sm">
        <label className="block">
          <span className="text-xs text-muted-foreground">URL de retorno (callback)</span>
          <input readOnly value={url} className="mt-1 h-9 w-full rounded-[10px] border border-border bg-muted/40 px-3 font-mono text-xs" />
        </label>
        <label className="block">
          <span className="text-xs text-muted-foreground">Token de verificação</span>
          <input readOnly value={tokenVerificacao(orgId)} className="mt-1 h-9 w-full rounded-[10px] border border-border bg-muted/40 px-3 font-mono text-xs" />
        </label>
      </div>
      <Link href="/painel/integracoes" className="mt-3 inline-block text-sm underline">
        Ir para Integrações
      </Link>
    </section>
  );
}
