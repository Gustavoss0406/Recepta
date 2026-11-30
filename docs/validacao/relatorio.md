# Relatório de validação: 30 personas avaliando a Recepta

Cada persona é um agente (Claude Haiku) instruído a ser extremamente cético. Todos leram o mesmo briefing honesto, olharam as telas reais e o site no ar, e decidiram como se fosse o próprio dinheiro. Os feedbacks completos estão em `feedback/`.

> Aviso de método: é uma simulação. Agentes não substituem clientes reais, porque tendem a ser mais racionais e mais pessimistas do que donos de negócio de verdade, e nenhum deles ouviu a voz numa ligação. Use este relatório como mapa de objeções, não como previsão de vendas.

## Placar

| Veredito | Personas | % |
|---|---|---|
| Compraria agora | 0 | 0% |
| Testaria grátis e talvez compraria | 6 (Camila, Marina, Eduardo, Fernanda, Roberto, Vanessa) | 20% |
| Não compraria | 22 | 73% |
| A ideia não faz sentido pra mim | 2 (Dona Rosa, Irmã Lúcia) | 7% |

- **Nota média:** 3,3 de 10. A maior foi 5 (clínica odontológica, imobiliária, estética). A menor foi 1 (paróquia).
- **Quanto pagariam hoje:** quase todos, R$ 0. Os mais abertos falam em R$ 197 (Start) só depois de um teste real; imobiliária, academias e concessionária falam em R$ 497 (Pro) depois de um piloto.

## O que a validação diz, sem rodeio

1. **A ideia não foi refutada para todos, mas o produto não convence ninguém a pagar hoje.** Quem tem dor real e frequente de telefone, e dinheiro, quer testar: clínica odontológica, imobiliária, estética, academias, buffet e concessionária. O resto ou não tem a dor, ou não tem orçamento, ou tem um risco que a Recepta ainda não cobre.
2. **O telefone não é o canal principal de boa parte do mercado.** WhatsApp aparece em 25 das 30 avaliações. Salão, barbearia, pizzaria e psicóloga dizem que a maioria dos clientes chega pelo WhatsApp ou por app. Para eles, "recepcionista de telefone" resolve a minoria do problema.
3. **Falta prova.** Em 26 avaliações aparecem: nenhum cliente real, nenhum case, telas de Ligações e Pendências vazias, marca provisória e "Me ligue agora" tocando mensagem em inglês. Ninguém confia o telefone da empresa a quem não mostrou funcionar.

## As 10 objeções que mais se repetem

| # | Objeção | Quantas tocaram | Exemplo |
|---|---|---|---|
| 1 | **Preço e minutos.** O Start (R$ 197) passa do teto de muitos pequenos. Os 200 minutos acabam rápido, o excedente e o pico (minuto em dobro) assustam, e "preço fixo" no site contradiz a cobrança por minuto. | 30 | "No meu volume de pico, o Start sairia por ~R$ 964." (pizzaria) |
| 2 | **Complexidade.** 25 a 30 perguntas, fluxo de 130 etapas, jargão (Workflow, Motor de IA, Widget, token do Kommo, API da Meta). Para o público de baixa tecnologia, isso é motivo de abandono. | 29 | "Eu fecharia na terceira pergunta." (oficina) |
| 3 | **Dados, sigilo e LGPD.** Modelos gratuitos que podem usar dados para treino é inaceitável para saúde, advocacia, psicologia, seguros e laboratório. Pedem contrato de tratamento de dados (DPA), opção de não gravar e modelo sem treino. | 28 | "Dado de saúde mental gravado e processado por modelo gratuito." (psicóloga) |
| 4 | **Sem prova social nem piloto real.** O trial de 7 dias e 30 minutos não mede nada. Querem 14 a 30 dias com o número real e um relatório de ligações salvas. | 26 | "Teste de 15 dias com meu número, desvio só no pico e relatório de ligações perdidas." |
| 5 | **WhatsApp é o canal real.** Querem a recepcionista atendendo no WhatsApp, não só mandando resumo. O WhatsApp exige a API oficial da Meta, o que é complicado. | 25 | "80% marca pelo WhatsApp." (salão) |
| 6 | **Desvio e operadora.** Medo de mexer no número da loja, e o desvio depende da operadora. | 21 | — |
| 7 | **Acabamento.** A mensagem em inglês da Twilio no "Me ligue", o botão coberto pelo avatar no celular e exemplos de imobiliária em todas as telas (comissão, permuta) mesmo para quem não é imobiliária. | 19 | "A mensagem em inglês me faz desconfiar do acabamento." |
| 8 | **Integração com o sistema que eles já usam.** Estoque de autopeças, sistema da clínica e convênios, gestão de academia, CRM da montadora, app de agendamento da barbearia, sistema de quartos da pousada. O Google Agenda não basta. | 18 | "Preciso de quem sabe onde está a pastilha de freio." (autopeças) |
| 9 | **Latência e voz robótica.** De 1 a 4 s de espera, com medo de o cliente desligar. | 17 | Startup SaaS: "latência p95 abaixo de 1 s, publicada". |
| 10 | **Urgência e risco de vida.** Veterinária 24h, pet shop, psicologia e laboratório não aceitam erro em emergência sem um fluxo testado (192/188, plantão). | 7 | "Falha silenciosa numa emergência." (vet 24h) |

## Quem é cliente agora, e quem não é

- **Mais perto de comprar (dor alta, dinheiro, telefone ainda relevante):** clínica odontológica e estética, imobiliária, academias, concessionária e buffet. Têm em comum lead caro que liga fora do horário, e marcar visita ou consulta é o dinheiro.
- **Não são clientes agora:** barbearia, salão e pizzaria (o WhatsApp ou um app já resolve); paróquia e restaurante por quilo (sem dor e sem verba); psicóloga autônoma (pouca ligação, risco alto).
- **Precisam de outro produto:** clínica popular com 500 ligações por dia e a rede hospitalar (volume e contrato enterprise, com SLA, auditoria e preço por volume); autopeças (consulta a estoque); agência de revenda (white label com margem de 40%).

## O que fazer (por impacto)

1. **Escolher um nicho de entrada e provar nele:** clínica odontológica e estética, ou imobiliária. Pacote pronto, exemplos do nicho em todas as telas e 3 a 5 pilotos reais com relatório de "ligações salvas e agendamentos feitos".
2. **Piloto de verdade, sem risco:** 14 dias com o número real (desvio só no pico ou fora do horário), sem cartão, terminando num relatório de ROI. Isso substitui o trial de 30 minutos.
3. **Dados:** RecepIA por padrão só com provedores sem treino (ou modelo pago), DPA assinável, opção de não gravar e uma página de segurança. É condição para saúde e jurídico.
4. **Preço:** um plano de entrada abaixo de R$ 150 com poucos minutos; resolver a contradição "preço fixo" contra o excedente; pacote sazonal ou pausável.
5. **Simplificar o onboarding para leigos:** um modo de 5 perguntas, sem jargão; o canvas e as integrações como "modo avançado".
6. **Atender no WhatsApp,** não só por telefone. É o pedido mais repetido depois de preço.
7. **Acabamento imediato:** fazer o upgrade da Twilio (some a mensagem em inglês); corrigir o botão coberto no celular; trocar os exemplos de imobiliária por exemplos do nicho de cada usuário.
8. **Depois:** integrações com sistemas verticais (agenda de clínica, gestão de academia), white label para agências e um plano enterprise por volume.

## Feedbacks
Arquivos `feedback/01-camila.md` a `feedback/30-beatriz.md`.
