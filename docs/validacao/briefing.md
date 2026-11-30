# Recepta: o que é (briefing para avaliação)

> Documento honesto para avaliadores. Inclui o que funciona e o que ainda **não** está pronto. A ideia ainda não foi validada com clientes pagantes.

## A proposta
Uma **recepcionista virtual por telefone** para pequenas e médias empresas brasileiras: atende toda ligação, 24 horas, em português natural, com voz realista (ElevenLabs). Ela tira dúvidas, agenda, remarca e cancela, transfere para alguém da equipe e, quando não sabe resolver, **passa o caso pronto para a equipe** (uma "pendência" com relatório: quem ligou, o que quer, urgência, próximo passo). Sempre se apresenta como "recepcionista virtual" e avisa que a ligação é gravada (LGPD).

Site no ar: https://recepta-cg4o.onrender.com (protótipo hospedado no Render; marca e domínio provisórios).

## Como o cliente começa (onboarding)
- Cria a conta e conversa com a "Recepta" (orb animado, voz ElevenLabs com emoção, texto ou microfone).
- Ela pergunta sobre o negócio em três camadas: **base** (ramo, nome, serviços, horário, agenda, fora do horário, falar com alguém), **dinâmica** (por ramo: imobiliária, clínica, restaurante ou "serviços"), **avançada** (VIP, reclamações, cancelamento, desconto, WhatsApp, CRM, o que nunca falar, regras livres).
- Campos de **site e Instagram**: a Recepta lê o site e pesquisa a empresa na internet na hora, preenche respostas e pula perguntas.
- Ao lado, um **canvas** mostra o fluxo de atendimento sendo montado ao vivo (cursores "construindo" cada etapa). Um perfil completo gera de 100 a 130 etapas e cerca de 280 conexões.
- Pede para **conectar** WhatsApp Business (API oficial da Meta, exige token), CRM (Kommo, Pipedrive, RD, HubSpot) e Google Agenda quando as respostas dependem disso.
- Leva de 5 a 10 minutos.

## Como testar antes de ligar o número de verdade
- Conversa por texto ou voz no navegador.
- Testes automáticos: clientes simulados conversam com o rascunho e um avaliador dá nota.
- **"Me ligue agora"**: a recepcionista liga para o celular do dono (ligação real, ações reais, não gasta minutos do plano; até 3 por dia). Hoje usa conta Twilio de teste, que toca uma mensagem em inglês antes da ligação até o upgrade.

## Como fica no ar
- **Desvio de chamadas**: o cliente desvia o número atual da empresa (quando não atende, ou sempre) para a recepcionista. Ninguém troca de número. Alternativa: número novo exclusivo.
- Painel: Início, Agentes (editor com abas), Ligações (gravação, transcrição, resumo), Pendências, Agenda (sincroniza com Google), Testes, Análises, Integrações, Números, Configurações, Cobrança.
- Motor de IA: **RecepIA** (mistura de modelos gratuitos em rotação: NVIDIA, Groq, OVH, OpenRouter) é o padrão. Ou o cliente conecta a **própria chave** de OpenAI, Claude, Gemini, OpenCode ou DeepSeek. Se o provedor cair, a RecepIA assume.
- Voz: catálogo de 10 vozes brasileiras (Premium via ElevenLabs; algumas próprias ainda não conectadas).
- Integrações: WhatsApp Business (Meta), Google (Agenda/Planilhas/Gmail, OAuth ainda não configurado em produção), Kommo, Pipedrive, RD Station, HubSpot, Zendesk, Salesforce, Make, n8n, webhooks, API própria e servidor MCP.

## Preços (R$/mês, preço fixo em reais)
| Plano | Preço | Minutos inclusos | Excedente | Simultâneas | Agentes |
|---|---|---|---|---|---|
| Teste grátis | R$ 0 (7 dias) | 30 | — | 1 | 1 |
| Start | R$ 197 | 200 | R$ 0,99/min | 2 | 1 |
| Pro | R$ 497 | 600 | R$ 0,89/min | 5 | 3 |
| Business | R$ 1.290 | 1.800 | R$ 0,79/min | 15 | 10 |
| Enterprise | sob consulta | — | R$ 0,49–0,62 | — | — |

Ao estourar o teto, a recepcionista entra em "modo recado" (só anota e passa para a equipe).

## Limitações conhecidas (seja crítico com elas)
- Produto novo, sem clientes reais nem cases; marca e domínio provisórios.
- A RecepIA usa modelos gratuitos: pode ter latência e instabilidade; os provedores gratuitos podem usar dados para treino (avisado na política de privacidade).
- Latência de voz em ligação: resposta em ~1–4 s dependendo do modelo.
- WhatsApp exige conta na API oficial da Meta (não é o WhatsApp Business do celular). Google OAuth ainda não ativado.
- Telefonia depende da Twilio (custo em dólar por trás); número brasileiro exige cadastro regulatório.
- Só 3 ramos têm pacote específico (clínica, imobiliária, restaurante); outros caem em "serviços".
- Desvio de chamada depende da operadora do cliente.
- Recepcionista nunca dá orientação médica, jurídica ou promete o que não está nas regras.

## Telas reais
Capturas em `docs/validacao/telas/`:
- `inicio-topo.png`: início do painel.
- `site.png` e `t-precos.png`: site.
- `desktop-v2-construindo.png` e `desktop-v2-pronto.png`: onboarding em conversa com o fluxo se montando.
- `celular-v2-pronto.png`: onboarding no celular.
- `conectar-na-conversa.png` e `checklist-final.png`: pedidos de integração.
- `t-workflow.png`: fluxo.
- `t-voz.png`: playground de voz.
- `t-agente.png`, `t-ferramentas.png` e `t-motor.png`: editor.
- `t-ligacoes.png` e `t-pendencias.png`: monitoramento.
