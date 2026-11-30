# Feedback 23: Diego Barbosa (startup SaaS B2B, suporte)

## 1. Veredito
Não compraria.

## 2. Nota
4/10. A categoria faz sentido; o produto não foi feito para o meu caso.

## 3. Quanto pagaria por mês
Hoje, R$ 0. Se passar nos testes de latência e integração, no máximo R$ 497 (Pro: 600 min, 3 agentes). Business (R$ 1.290) só se meu volume passar de 1.800 min, o que duvido nos primeiros meses.

## 4. Meu problema real e se a Recepta resolve
Cliente pergunta "por que a integração retorna 401?". O agente precisa diagnosticar, consultar meus logs e abrir ticket no Zendesk. A Recepta foi feita como recepcionista: agenda, pendência, "passo para a equipe". Resolve atendimento de balcão, não diagnóstico. API, webhooks e MCP ajudam, mas não vi prova de tool calling confiável no meu backend.

## 5. Top 5 objeções
1. Latência de 1 a 4 s. Em suporte, três segundos de silêncio é cliente desligando. Vapi e Retell ficam na casa de um segundo com interrupção (barge-in). Quero p50 e p95 medidos, não "depende do modelo".
2. RecepIA usa modelos gratuitos que podem treinar com dados. Chamadas de suporte têm dados de cliente e detalhes de infra. Sem chave própria como padrão, não passa no meu jurídico.
3. Preço opaco. "Tudo incluso" esconde custo de LLM e voz. Excedente de R$ 0,99/min, pico cobrado em dobro, minuto arredondado para cima (2min05s viram 3). Em chamada curta, isso encarece 20% ou mais.
4. Voz com emoção ("[sighs]", "[laughs softly]") e 131 etapas geradas por chat são enfeite. Fluxo que ninguém revisa é risco. Quero configuração versionada, não canvas.
5. Maturidade. Sem cases, Google OAuth desligado, teste de ligação toca mensagem em inglês da Twilio, painel de ligações vazio.

## 6. O que me faria assinar
- Latência p95 abaixo de 1 s em ligação real, publicada.
- Chave própria (Claude ou OpenAI) como padrão, ou contrato sem treino com dados.
- Log de cada tool call e custo por minuto detalhado (LLM, voz, telefonia).
- Teste de 14 dias com número de teste, sem cartão.
- Arredondamento por segundo.

## 7. Riscos e medos
Provedor gratuito que cai e troca de modelo em silêncio é falha que só descubro com cliente reclamando. Canvas proprietário é lock-in. Marca e domínio provisórios: não aprovo fornecedor que pode mudar de nome.

## 8. Interface e onboarding
Onboarding bonito, mas gera 131 etapas em 5 a 10 minutos que não consigo auditar. A tela de voz mostra emoção, não latência nem interrupção. Não vi métrica de latência nem taxa de resolução. O demo é "Clínica Sorriso": não me representa.

## 9. Frase final
Vocês vendem recepcionista para clínica; eu preciso de suporte técnico por voz. Enquanto o agente demorar mais de um segundo para responder, fico com Vapi ou Retell, mesmo montando tudo na mão.
