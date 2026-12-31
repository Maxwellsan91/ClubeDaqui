# Clube Daqui — Checklist e diário de desenvolvimento

Este ficheiro é o contexto operacional do projeto. Deve ser lido no início de
cada sessão do Codex e atualizado no fim de cada tarefa relevante.

## Como usar no início de uma sessão

- Ler este ficheiro do princípio ao fim.
- Confirmar a secção **Estado atual**.
- Verificar `git status --short` e preservar alterações existentes.
- Consultar as memórias Serena com `serena memories check`.
- Confirmar a tarefa prioritária na secção **Próximas ações**.
- Não assumir que uma tarefa marcada como concluída continua válida sem
  verificar o código e os dados atuais.

## Como atualizar no fim de uma sessão

- Marcar apenas itens realmente verificados como concluídos.
- Registar comandos executados e respetivo resultado.
- Registar bloqueios ou decisões na secção **Diário**.
- Atualizar **Estado atual** e **Próximas ações**.
- Nunca guardar chaves API, tokens, passwords ou dados pessoais neste ficheiro.

## Escopo do projeto

### Visão

O **Clube Daqui** é uma aplicação web responsiva para descobrir
estabelecimentos locais e usufruir de benefícios exclusivos no Ribatejo.
Tagline: **"Descobre o melhor daqui."**
O produto começa por Santarém e Almeirim, com o inventário atual focado no
concelho de Almeirim.

### Utilizadores e valor

- Membros: descobrem restaurantes, cafés, lojas e parceiros; consultam
  benefícios; fazem resgates; deixam avaliações baseadas na experiência real.
- Parceiros: gerem o seu estabelecimento e benefícios, validam resgates e
  acompanham atividade relevante.
- Administração: mantém o catálogo, categorias, benefícios, parceiros,
  moderação e auditoria.

### MVP dentro do escopo

- Catálogo pesquisável de estabelecimentos e localizações.
- Categorias, moradas, contactos, coordenadas e proveniência dos dados.
- Contas e sessão de membros.
- Benefícios associados a parceiros e localizações.
- Resgate seguro de benefícios com QR/token e validação transacional.
- Favoritos e histórico de resgates.
- Avaliações próprias dos clientes após um resgate, com moderação.
- Área mínima de parceiro para gerir benefícios e validar resgates.
- SEO e interface responsiva para web.

### Fora do escopo atual

- Copiar ou republicar avaliações, fotografias, ratings ou descrições de
  terceiros.
- Criar um substituto do Google Maps ou uma plataforma geral de mapas.
- Marketplace, pagamentos de consumo em restaurantes ou entrega de comida.
- Chat em tempo real, rede social ou programa de pontos complexo.
- Expansão nacional antes de validar o MVP no Ribatejo.
- Integração de Resend antes de existir um fluxo que a utilize.

### Limites técnicos

- `apps/web`: interface, SEO e sessão SSR.
- `apps/api`: regras de negócio, integrações e autorização.
- Supabase: PostgreSQL, Auth, Storage e RLS.
- Migrations SQL são a fonte de verdade do modelo de dados.
- Operações críticas de resgate permanecem atómicas no PostgreSQL.
- Dados externos devem ter proveniência e data de atualização por campo.

### Critério de pronto do MVP

O MVP está pronto quando um membro consegue criar sessão, encontrar um
estabelecimento ativo, consultar um benefício válido, fazer um resgate único e
seguro, e deixar uma avaliação após o resgate; o parceiro consegue validar esse
resgate; e a administração consegue auditar os dados e estados principais.

### Estratégia da primeira demo comercial

Construir primeiro uma versão funcional e demonstrável da app, em vez de
tentar completar já um guia regional abrangente. O recorte inicial usa Almeirim
como território piloto e apresenta três grupos de descoberta:

- Comer: restaurantes, cafés e pastelarias (fonte de dados já iniciada).
- Dormir: hotéis, alojamentos e turismo rural.
- Lazer: atrações, experiências e atividades.

A primeira demo deve provar o ciclo público de descoberta: pesquisa/filtros,
lista, ficha detalhada, localização, contacto, fontes e chamada para ação de
benefício/parceria. A gestão completa de contas, resgates QR e avaliações será
implementada logo depois do catálogo navegável, mas não deve bloquear a
apresentação comercial inicial.

Objetivo comercial da demo: permitir contactar estabelecimentos com uma página
real sobre o negócio, explicar o futuro benefício exclusivo e recolher os
primeiros parceiros-piloto. Cada estabelecimento deve poder ser corrigido ou
reivindicado antes de ser apresentado como parceiro.

## Estado atual

### Produto

- [x] Monorepo npm criado com `apps/web`, `apps/api` e `supabase`.
- [x] Estrutura inicial de autenticação, negócios, benefícios, parceiros,
      referências e avaliações criada.
- [x] Migration inicial do Supabase criada com RLS e operações transacionais.
- [x] Página inicial responsiva do frontend criada.
- [x] Health checks web e API criados.
- [x] Fluxo de autenticação completo.
- [x] Interface de registo, confirmação SSR e login por palavra-passe
      implementada; entrega de email e redirect para área de membro validados em produção.
- [x] Catálogo navegável de estabelecimentos ligado ao Supabase (via rotas
      Next.js API a partir de 2026-09-17).
- [x] Fluxo de benefícios e resgates ligado à interface.
- [x] Validação transacional de códigos por utilizadores parceiros ligada à
      interface.
- [x] Auditoria técnica de fluxos, roles, segurança e desempenho documentada em
      `docs/APP_AUDIT_2026-09-15.md`.
- [x] App web autónoma — não depende do servidor NestJS para o fluxo de membro.
- [ ] Área de parceiro (rotas Next.js em implementação; validar precisa de teste).
- [ ] Sistema de avaliações dos clientes em produção.
- [x] Checkout Stripe de teste criado no backend com webhook idempotente e
      botão de adesão anual na página do Clube; falta configurar o webhook no
      Stripe e validar um pagamento de teste.
- [x] Conta de teste solicitada em 2026-09-22 removida do Auth e das tabelas
      funcionais associadas; ausência dos registos confirmada após a operação.
- [x] Fluxo Stripe, modelos de pagamento/membership e requisitos InvoiceXpress
      auditados; proposta de schema documentada, ainda sem implementação.
- [x] Núcleo da integração direta NestJS → InvoiceXpress implementado com
      idempotência, persistência, retry manual, PDF e testes mockados.
- [x] Skill local `design-taste-frontend` instalada para orientar a próxima
      evolução visual do frontend; origem e versão ficam fixadas em
      `skills-lock.json`.
- [x] Primeira evolução audit-first da homepage aplicada: hero original do
      Ribatejo, composição assimétrica, motion acessível e remoção de prova
      social não verificada.
- [x] Figma oficial ligado e homepage desktop atual importada como estrutura
      editável no ficheiro `Clube Daqui - Homepage` (`fileKey`
      `7Mq3uG2D0TdFlIMy6c92wV`, frame `7:2`, validado a 1440 px).
- [x] Carrossel da homepage ligado ao catálogo real `/api/businesses`, com
      estados de carregamento, vazio, erro e ausência de fotografia; secção
      revista com cartões fotográficos imersivos, texto editorial e carrossel
      assimétrico de foco: cartão ativo largo, adjacentes estreitos e parcialmente
      visíveis, com navegação adaptada a mobile e desktop.
- [x] Pesquisa funcional integrada no hero e parâmetros `q`/`categoria`
      consumidos por `/explorar`, com contraste preservado nos dois temas.
- [x] Homepage apresenta no telemóvel componentes reais da área de membro com
      dados ilustrativos, carrossel da rede local e secção dedicada a captar
      estabelecimentos parceiros, ligada ao formulário de adesão existente.
- [x] Homepage ajustada para descoberta mobile-first: hero mais compacto em
      ecrãs baixos, categorias em prateleira horizontal e navegação inferior
      com estado ativo mais legível.
- [x] Nova revisão mobile da homepage: secção de membro mais compacta, bloco
      visual para parceiros reorganizado em ecrãs estreitos e controlos do footer
      com alvos de toque maiores e menor ocupação horizontal.
- [x] Ficha de estabelecimento refinada com hierarquia mobile-first: título
      integrado na imagem, morada/preço e CTA de localização agrupados no topo;
      faixa fixa de benefício posicionada acima da navegação inferior e da área
      segura do dispositivo.
- [x] CTA “Usar benefício” na ficha encaminha membros sem sessão para login e
      regressa à ficha após autenticação, tanto no layout desktop como na barra
      fixa mobile.
- [ ] Aplicar/testar a migration fiscal numa branch Supabase e configurar a
      sequência e o enquadramento de IVA/isenção antes de ativar a emissão real.
- [ ] Configurar `SUPABASE_SERVICE_ROLE_KEY` no `apps/web/.env.local` para
      rotas admin funcionarem.

### Inventário de estabelecimentos

- [x] Extrator reproduzível do diretório `almeirim.city`.
- [x] Filtro de entradas não relacionadas com restauração.
- [x] Cruzamento inicial com OpenStreetMap através do Overpass.
- [x] Deteção de possíveis duplicados.
- [x] Inventário JSON/CSV e relatório auditável gerados em
      `data/food-directory/`.
- [x] Ratings, fotografias, descrições e avaliações de terceiros excluídos do
      inventário da aplicação.
- [ ] Rever manualmente as 115 correspondências OSM pendentes.
- [ ] Definir autorização/licença de reutilização dos dados do almeirim.city.
- [ ] Modelar os campos de proveniência no Supabase.
- [ ] Importar estabelecimentos validados para uma branch de desenvolvimento.

### Política de dados

- Dados externos servem como descoberta e validação de factos básicos.
- OpenStreetMap é a fonte geográfica preferencial quando existe correspondência.
- Google Maps/Places pode fornecer validação e `place_id`; não copiar a
  interface, fotografias, ratings ou avaliações.
- As avaliações, classificações, fotografias e comentários do produto serão
  produzidos pelos clientes do Clube Daqui.
- Guardar a origem e a data de atualização de cada campo importado.

## Checklist técnico por tarefa

### Antes de alterar código

- [ ] Ler este ficheiro e o `README.md`.
- [ ] Consultar Serena (`initial_instructions` quando necessário).
- [ ] Inspecionar a arquitetura e os ficheiros diretamente relacionados.
- [ ] Confirmar que a alteração não expõe `SUPABASE_SERVICE_ROLE_KEY`.
- [ ] Definir como testar a alteração antes de editar.

### Implementação

- [ ] Manter TypeScript estrito e validação de ambiente com Zod.
- [ ] Colocar regras de negócio e integrações na API NestJS.
- [ ] Manter clientes Supabase web separados para browser e servidor.
- [ ] Respeitar RLS e usar cliente administrativo apenas no backend autorizado.
- [ ] Registar proveniência dos dados externos.
- [ ] Não importar conteúdo de terceiros que não faça parte da política de dados.
- [ ] Atualizar documentação ou este ficheiro quando a decisão for durável.

### Dados e base de dados

- [ ] Gerar primeiro um artefacto de pré-visualização/auditoria.
- [ ] Rever duplicados e correspondências com baixa confiança.
- [ ] Testar migrations numa branch/ambiente de desenvolvimento.
- [ ] Validar constraints, índices e políticas RLS.
- [ ] Só depois importar para o Supabase.

### Validação final

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run format:check`
- [ ] `npm run check`
- [ ] `npm run build` (ou documentar bloqueio específico do ambiente)
- [ ] Health check ou teste funcional relevante.
- [ ] `git diff --check`
- [ ] Atualizar o diário abaixo.

## Comandos principais

```bash
npm run dev:web
npm run dev:api
npm run data:food-inventory
npm run check
npm run build
serena project health-check .
serena memories check
```

## Próximas ações

### Produto / Homepage

- Rever colaborativamente no Figma os tokens, componentes e variantes
  responsivas a partir da homepage desktop já importada.

1. Recolher fotografias autorizadas dos estabelecimentos e preencher
   `image_url`; até lá, a homepage identifica honestamente a ausência da foto.
2. ~~Ligar os dados do carrossel à API `/api/businesses`~~ - concluído em
   2026-09-30.
3. ~~Reavaliar inclusão de barra de pesquisa no hero da homepage~~ - pesquisa
   funcional integrada e validada em 2026-09-30.
4. ~~Rever no viewport mobile a ficha `/explorar/[slug]` e simplificar a
   chamada para contacto/localização sem reduzir a informação factual~~ —
   revisão estática e correção de sobreposição da faixa fixa aplicadas em
   2026-10-01; falta validar visualmente em dispositivo/viewport real.
5. ~~Rever a antevisão da área de membro na homepage~~ — o telemóvel incorpora
   a rota real `/conta?demo=homepage`, com dados demonstrativos; captura visual
   da nova integração ainda por confirmar.

### Mobile (Expo)

4. ~~Compilar o development build iOS e abri-lo no simulador~~ — concluído em
   2026-12-30. Falta testar login, resgate e mapa; o mapa pede Google Maps
   (`PROVIDER_GOOGLE`), mas o pod `react-native-maps/Google` não está instalado.
5. Configurar variáveis de ambiente no EAS (`preview` e `production`) e obter
   os SHA-1 Android para restringir a chave Google Maps.
6. Commit das alterações mobile pendentes (ver git status).

### Infra / Segurança

7. Adicionar `SUPABASE_SERVICE_ROLE_KEY` ao `apps/web/.env.local` (e variáveis
   de ambiente do deployment) para activar as rotas admin Next.js.
8. Validar de ponta a ponta o fluxo membro → parceiro → economia com uma adesão
   ativa e um utilizador parceiro de teste no ambiente publicado.
9. Ativar proteção contra palavras-passe expostas no Supabase Auth.
10. ~~Corrigir os erros de lint preexistentes~~ — **concluído** (sessão 2026-09-17).
11. Configurar `STRIPE_WEBHOOK_SECRET` no backend, publicar a API e validar o
    fluxo Checkout → webhook → adesão ativa com o cartão de teste.

### Marca / Domínio

- Registar o domínio `clubedaqui.pt`.
- Verificar disponibilidade dos usernames nas redes sociais (@clubedaqui).
- Pesquisar disponibilidade da marca no INPI/EUIPO antes de fechar oficialmente.
- Integrar os logotipos finais (`Logotipo/`) na app: substituir placeholder
  favicon, og:image e app icon mobile.

### Inventário / Dados

10. Rever manualmente as 115 correspondências OSM pendentes.
11. Decidir modelo de proveniência para `businesses`/`business_locations` e
    criar a migration de importação validada.

## Diário

### 2026-12-31 — App: puxar para atualizar

- A página do parceiro e a Conta também atualizam ao puxar para baixo. Sem
  ligação, mantêm os dados no ecrã e mostram um aviso.
- O gesto está agora no componente `Screen` (`refreshing` e `onRefresh`). O
  círculo ficava escondido atrás da Dynamic Island em todos os ecrãs; já se vê.
- O Mapa não tem o gesto, porque arrastar move o mapa.
- O círculo é do dourado do logótipo (`#cd882d`). O iOS escurece a cor que recebe,
  por isso o valor em `theme.ts` (`refresh`) é mais claro.

### 2026-12-31 — Site com as regras da app

- A página do parceiro só passa a "Acumular selos" quando se esgotam as utilizações
  da adesão (`apps/web/src/lib/benefit-uses.ts`); antes bloqueava logo na primeira.
- O registo da poupança pede também as estrelas, obrigatórias, e um comentário
  opcional. A barra móvel, o computador e a Conta usam o mesmo formulário.
- Testado no Mac com dados fictícios, sem uma validação real de um parceiro.

### 2026-12-31 — Ecrã de feedback depois da validação

- Com o código no ecrã, a app pergunta a cada 3 segundos se o parceiro o confirmou,
  como o site. Depois da confirmação abre `/utilizacao/<id>`.
- Esse ecrã pede o total da fatura, o valor pago, a avaliação e o comentário. A app
  calcula o desconto e envia-o à API. As estrelas são obrigatórias; o comentário é
  opcional. "Registar poupança" e "Avaliar visita" abrem todos este ecrã. O aviso no sino abre o mesmo ecrã.
- Se a avaliação falhar, a poupança já guardada não volta a ser pedida.
- Sem utilizações disponíveis, o botão fica inativo: "Benefício já utilizado". Conta
  as utilizações da adesão atual, por isso serve para qualquer limite.
- Não precisou de alterações na API nem na base de dados.
- Testado com dados fictícios; falta uma validação real por um parceiro.

### 2026-12-31 — Aviso de benefício utilizado

- O sino junta às novidades as visitas validadas nos últimos 30 dias, a partir de
  `/api/me/redemptions`. Não precisou de alterações na API nem na base de dados.
- Tocar no aviso abre o registo da poupança dessa visita; depois mostra o valor.
- Início e sino atualizam ao voltar à app (`lib/use-refresh.ts`).
- `lib/announcements.ts` passou a `lib/notifications.ts`. A lista limpa-se ao terminar
  sessão.
- Testado com dados fictícios; falta uma validação real por um parceiro.

### 2026-12-31 — Notificações e novidades

- App: sino no Início com o número de novidades por ver e ecrã `/notificacoes`. O que
  já foi visto fica guardado no telemóvel (`lib/announcements.ts`).
- Painel: `/admin/novidades` para publicar, editar, retirar e ligar a um parceiro.
- API: `GET /api/announcements` (público) e `/api/admin/announcements` (ADMIN).
- Migration `20261231120000_announcements.sql` aplicada no Supabase de produção em
  2026-12-31. A API e o site publicam-se na Vercel ao juntar ao `main`.
- Testado em local com serviços fictícios e a migration num Postgres em memória.
- Avisos com a app fechada (push) exigem conta Apple Developer paga; não incluídos.

### 2026-12-31 — Contagem decrescente no código do benefício

- `components/redemption-code.tsx`: "Expira em m:ss" em vez da hora de fim. No fim
  esconde o código e oferece "Gerar novo código" (os códigos duram 5 minutos e um
  novo não gasta utilizações).
- A contagem usa a hora do telemóvel. A app ainda não sabe quando o parceiro valida.
- Testado com um servidor fictício; falta testar com um parceiro real.

### 2026-12-31 — Filtro "Perto de mim" no Explorar

- Raio de 0 a 15 km (`components/ui/slider.tsx`, sem biblioteca nova), 5 km por
  defeito, do mais perto para o mais longe. O zero vale 500 m. Combina com os
  outros filtros. A distância é em linha reta.
- A distância aparece ao lado do nome, também sem o filtro, se a localização já
  estiver autorizada. O Explorar não pede a permissão ao abrir.
- Só 3 dos 45 parceiros têm coordenadas; o ecrã avisa que os restantes não aparecem.
- `lib/location.ts` junta o pedido de permissão e a localização, usado também no Mapa.
- O gesto de voltar do iOS deixou de sair dos separadores para o ecrã de boas-vindas;
  acionava-se ao arrastar o seletor.

### 2026-12-31 — Alterar a palavra-passe na app

- Nova entrada na Conta e ecrã `(conta)/palavra-passe.tsx`. Pede a palavra-passe
  atual, confirmada com `signInWithPassword` antes de `updateUser`. O site não a pede.
- Testado contra um servidor de autenticação fictício local: atual errada e
  alteração com sucesso. Por testar com uma conta real.
- Falta "Esqueci-me da palavra-passe" na app; o site já tem em `/entrar`.

### 2026-12-31 — Abertura com logótipo e fotografia

- `components/opening.tsx` cobre a app cerca de 2 segundos em cada arranque a frio:
  fotografia com aproximação lenta, logótipo ao centro e uma linha dourada. O Início
  carrega os dados por baixo. Com "Reduzir movimento" ligado só há esbatimento
  (não testado).
- `lib/opening.ts` avisa quando a abertura acaba; `useGrow` espera por isso, para a
  animação da poupança não passar despercebida.
- Antes da abertura vê-se o fundo verde enquanto o React Native arranca: 1 a 2
  segundos no simulador, por medir no iPhone.

### 2026-12-31 — Abertura da app sem saltos e palavra-passe visível

- O ecrã de abertura desconfigurava-se às vezes. O React Native reutiliza as vistas
  de imagem, e o logótipo desse ecrã, quando acabava de carregar tarde, aparecia
  ampliado no lugar da fotografia do ecrã seguinte. `LoadingScreen` deixou de ter
  imagens: não voltar a pôr lá logótipo ou fotografia com `Image`.
- Com sessão iniciada, a passagem para o Início deixou de ter transição, porque
  mostrava os dois ecrãs sobrepostos.
- O ecrã de lançamento e o fundo nativo passaram de branco para `#243029`. A cor
  está em três sítios: `theme.ts` (`splash`), `SplashScreen.storyboard` e
  `AppDelegate.swift`. Um `expo prebuild` pode desfazer os dois últimos.
- `TextField` com `secureTextEntry` tem um botão para mostrar e ocultar o texto
  (Entrar e Criar conta). Ao voltar a ocultar e continuar a escrever, o iOS limpa o
  campo; é o comportamento do sistema.
- Testado em versão Release nos simuladores, com e sem sessão, claro e escuro.

### 2026-12-30 — App instalada num iPhone físico

- Versão Release instalada num iPhone com a equipa gratuita da Apple. A assinatura
  expira a 2027-01-06; depois é preciso voltar a instalar.
- Usa o identificador `pt.clubedaqui.app.teste`, só para testes, para a equipa
  gratuita não ficar com o `pt.clubedaqui.app`, reservado para a App Store. O
  projeto Xcode ficou sem alterações; equipa e identificador são dados na compilação.
- Por confirmar: abertura e utilização no aparelho.

### 2026-12-30 — Ecrã da adesão na app mobile

- `/adesao` mostra o estado, a validade, os dias que faltam, a poupança face ao
  valor da adesão e o que inclui. Abre a partir da Conta e do Início.
- Sem adesão ativa, explica o preço (59 €, `lib/membership.ts`) e que se adere no
  site. Falta o endereço do site e decidir se se pode aderir pela app.
- A API não devolve o início da adesão nem os pagamentos, por isso não aparecem.
- Nenhum commit foi feito.

### 2026-12-30 — Mapa da app mobile

- O mapa aparecia vazio no iOS porque pedia o Google Maps, que não está instalado
  na app. O iOS usa agora o Apple Maps, sem chave; o Android continua com Google.
- Pins e cartão no nosso design, botão de localização e distância em linha reta
  (`lib/distance.ts`). A localização só é pedida ao tocar no botão.
- O Mapa tem a sua própria navegação (`(tabs)/(mapa)`): a ficha abre no separador
  Mapa e "Voltar" regressa ao mapa. Os grupos partilhados mudaram de nome.
- Só 3 dos 45 parceiros têm coordenadas; os outros 42 só têm a localidade como
  morada. Faltam as moradas para os colocar no mapa.
- Nenhum commit foi feito.

### 2026-12-30 — Dois pontos no gráfico de poupança

- O gráfico do Início (`components/savings-chart.tsx`) mostra na mesma barra a
  poupança e o valor da adesão, cada um com a sua etiqueta. A escala deixa espaço
  depois da adesão, para a poupança a poder ultrapassar.
- Substitui a etiqueta com a percentagem das entradas anteriores.
- Nenhum commit foi feito.

### 2026-12-30 — Legenda do gráfico de poupança

- No Início, o texto debaixo da barra deu lugar a uma legenda: "A sua poupança" e
  "Valor da adesão". A média dos membros e o potencial, que o Prime mostra, só
  entram quando a API devolver esses valores (`potentialSavings` vem a `null`).
- Nenhum commit foi feito.

### 2026-12-30 — Pré-visualização enquanto os dados carregam

- Cada ecrã da app mobile mostra a sua forma com um brilho dourado
  (`components/skeletons.tsx`, `components/ui/skeleton.tsx`) em vez de um fundo
  vazio. Ao mudar a disposição de um ecrã, atualizar também a sua forma.
- As imagens dos parceiros surgem gradualmente e a abertura da app usa a
  fotografia da marca. O mapa ficou como estava.
- Sem brilho com "Reduzir movimento" ativo (por testar).
- Nenhum commit foi feito.

### 2026-12-30 — Poupança animada na app mobile

- No Início, o valor conta desde zero, a barra enche e uma etiqueta com a
  percentagem recuperada da adesão acompanha a ponta. Nas Poupanças, animam o
  total e as barras por categoria.
- A animação (`lib/use-grow.ts`) repete ao abrir o ecrã e não corre com "Reduzir
  movimento" ativo no iPhone.
- Nenhum commit foi feito.

### 2026-12-30 — Favoritos, disponibilidade e Conta na app mobile

- Ideias vindas da análise do Prime Gourmet, com o design do Clube Daqui.
- Favoritos (`lib/favorites.ts`): guardados no telemóvel, como no site. A tabela
  `favorites` existe na base de dados, mas ainda não é usada.
- Explorar: filtros combináveis "Favoritos", "Disponível agora" e "Com benefício".
  O horário vem de um pedido por parceiro com benefício; incluir `schedule` em
  `/api/benefits` antes de o número de parceiros crescer.
- Conta: cartão de membro, atalho para Poupanças e `dados.tsx` (nome e telefone
  editáveis; email e NIF só de leitura). A ficha aberta a partir daqui usa
  `(conta)/visita/[slug]`, para "Voltar" regressar às Poupanças.
- Ficha: secção "Como usar" (`components/how-to-use.tsx`).
- Depende de dados ou decisões: distância (só 3 de 45 parceiros têm coordenadas),
  imagens reais, contacto de apoio, notificações e renovação na app.
- Por testar: guardar dados pessoais e a lista de "Disponível agora" com
  resultados.
- Nenhum commit foi feito.

### 2026-12-30 — Ficha do parceiro redesenhada na app mobile

- O benefício é agora um talão (`components/benefit-ticket.tsx`) com
  disponibilidade em tempo real, dias válidos, horário, reserva, utilizações por
  adesão e condições recolhidas. A lógica está em `lib/benefit-schedule.ts` e usa
  a hora de Lisboa, tal como a API.
- Novos blocos: Selos Daqui (`components/loyalty-card.tsx`, só leitura, com os
  selos do membro quando há sessão) e atalhos de direções, telefone, Instagram e
  site (`components/quick-actions.tsx`).
- A ficha passou para `app/(tabs)/(explorar,inicio)/explorar/[slug].tsx`, para um
  link direto abrir no separador Explorar.
- Dados a corrigir: em A Adega e A Tasca do Bronze as condições dizem "de quarta a
  domingo", mas as regras aceitam todos os dias e terça a domingo.
- Nenhum commit foi feito.

### 2026-12-30 — Menu sempre visível na app mobile

- Cada separador tem agora a sua pilha de ecrãs, em
  `apps/mobile/app/(tabs)/(explorar,inicio,conta)`. A ficha, o login e o registo
  são partilhados, por isso o menu fica visível e "Voltar" regressa ao separador
  de origem. Poupanças vive em `(inicio)` e a validação do parceiro em `(conta)`.
- Início e Conta mostram o login no próprio separador (`components/sign-in.tsx`),
  em vez de redirecionar. O login aberto na ficha regressa a ela.
- O endereço do Início passou a ser `/inicio`; `/` é só o ecrã de boas-vindas, o
  único sem menu.
- Por testar: regresso à ficha depois de um login real.
- Nenhum commit foi feito.

### 2026-12-30 — Imagens de parceiros e benefícios compactos na app mobile

- Página inicial: topo e cartão de poupança mais baixos; benefícios em grelha de
  três colunas (até 6), com filtro por categoria (`components/benefit-grid.tsx`).
- `lib/place-image.ts` usa `imageUrl` quando existe; até lá, as mesmas
  fotografias do Unsplash que a web, identificadas como ilustrativas. Usadas na
  página inicial, no Explorar, na ficha e nas Poupanças.
- As fotografias reais definem-se em Admin > Parceiros, campo da imagem.
- Nenhum commit foi feito.

### 2026-12-30 — Poupanças e avaliações na app mobile

- Referência: print do ecrã "Economias" do Prime Gourmet. Novo ecrã
  `apps/mobile/app/poupancas.tsx`, aberto a partir da área de membro: total,
  poupança por categoria, histórico por mês e registo de poupanças em falta.
- A categoria vem de `/api/businesses`, porque `/api/me/redemptions` devolve
  sempre "Gastronomia".
- Avaliação de visitas com estrelas e comentário (`ReviewVisit`), publicada após
  aprovação. A ficha mostra as avaliações publicadas, quando existirem.
- Precisam de alterações na API: estrelas dadas em cada visita (só há
  `hasReview`), média de poupança dos membros e poupança potencial (`null`).
- Por testar: envio de uma avaliação e ficha com avaliações publicadas.
- Nenhum commit foi feito.

### 2026-12-30 — Visual da app mobile com a marca

- Fotografia hero da web (criada para o projeto) e logótipos copiados para
  `apps/mobile/assets`. A fotografia aparece no ecrã inicial e na área de
  membro, nunca na ficha de um parceiro, para não passar por fotografia sua.
- Ecrã inicial em página inteira com o título da web. Área de membro com
  saudação sobre a fotografia e um só cartão de poupança e contagens.
- Explorar em lista com ícone por categoria, etiqueta "Benefício do Clube" e
  filtro "Com benefício", a partir de `/api/benefits`.
- Ficha com cabeçalho escuro e botão do benefício fixo em baixo; o código gerado
  ocupa esse lugar.
- Novos componentes: `Logo`, `PhotoBanner`, `Icon`, `LightStatusBar`.
- Nenhum commit foi feito.

### 2026-12-30 — Design system da app mobile

- Tokens em `apps/mobile/lib/theme.ts` (cores, letras, espaços, cantos e
  altura mínima de toque) e componentes em `apps/mobile/components/ui`: `Text`,
  `Button`, `Card`, `Chip`, `TextField`, `Screen`, `LoadingScreen` e `Message`.
- Regra: os ecrãs usam estes componentes e os nomes das cores, nunca valores
  hexadecimais. Um botão principal dourado por ecrã.
- Cores e letras iguais às da web: Cormorant Garamond nos títulos e DM Sans no
  resto. Modo claro e escuro seguem o telemóvel. Os pares de texto e fundo têm
  contraste mínimo de 4,8:1.
- Aplicado a todos os ecrãs exceto o Mapa, adiado. O ecrã inicial tem texto novo
  e envia membros com sessão para a sua área.
- `expo-font` declarado na app: sem isso, o Expo ligava a versão 14 da raiz em
  vez da 57. `pod install` executado; só mudou o caminho do módulo.
- Validação: typecheck, build iOS e ecrãs em claro e escuro no simulador.
  Nenhum commit foi feito.

### 2026-12-30 — Dashboard do membro na app mobile

- O separador Início mostra saudação, validade da adesão, poupança acumulada,
  progresso face ao valor pago, benefícios usados/disponíveis, carrossel de
  benefícios e últimas cinco poupanças. Usa `/api/me/summary`,
  `/api/me/redemptions` e `/api/benefits`.
- Utilizações sem valor registado mostram um formulário para guardar a poupança
  (`components/record-savings.tsx`). Falta testá-lo com uma utilização real.
- A Conta deixou de arredondar valores: 59,90 € aparecia como 60 €. A API define
  59 €; confirmar no Stripe o preço cobrado atualmente.
- Fora deste passo: poupança por categoria (a API devolve sempre
  "Gastronomia"), avaliações, Selos Daqui e área de influencer.
- Validação: typecheck e dashboard com sessão real no iPhone 18 Pro simulado.
  Nenhum commit foi feito.

### 2026-12-30 — Explorar e ficha do parceiro na app mobile

- Explorar passou a ter pesquisa sem distinção de acentos, filtros por
  categoria, atualização ao puxar, estados vazio/erro e preço; os três parceiros
  fictícios de fallback foram removidos.
- Explorar e as fichas abrem sem login, como na web. Início, Conta, Mapa e o
  resgate continuam a exigir sessão; o login regressa à ficha de origem.
- Ficha com telefone, preço, condições, validade do código e mensagens em
  português quando o resgate é recusado. A fotografia aparece quando existir
  `imageUrl`; nenhum dos 45 parceiros tem fotografia.
- Adicionados ícones à barra inferior (`expo-symbols`, já incluído pelo Expo
  Router) e preenchido o ícone iOS, que estava em branco.
- Validação: typecheck, build iOS e navegação sem sessão no iPhone 17 simulado.
  Por validar com conta: login, regresso à ficha e resgate. Mapa adiado por
  decisão do Maxwell. Nenhum commit foi feito.

### 2026-12-30 — App iOS a correr no simulador

- Xcode 27.3 validado; o workspace `apps/mobile/ios` compila para o simulador
  (iPhone 18 Pro, iOS 27.3).
- Corrigido o erro de arranque `viewManagersMetadata of null`: o Metro
  carregava `expo-modules-core` do Expo 54 na raiz do monorepo em vez da versão
  57 da app. `metro.config.js` fixa agora React, React Native e Expo na app.
- `apps/mobile/.env` aponta para `https://clube-daqui-api.vercel.app`; o alias
  antigo responde 404.
- Projeto nativo iOS atualizado para "Clube Daqui", `pt.clubedaqui.app` e
  esquema `clubedaqui`. Target e ficheiros mantêm o nome `ClubeRibatejo`. O
  projeto nativo Android ainda usa a marca e o package antigos.
- Validação: typecheck mobile, build iOS, arranque com
  `npx expo start --dev-client` e ficha `/explorar/a-adega` com dados reais.
- Por validar: login, resgate, mapa e iPhone físico (falta escolher a equipa de
  assinatura no Xcode). Nenhum commit foi feito.

### 2026-10-13 — Visibilidade do registo de visita

- A ficha do estabelecimento agora passa o estado de autenticação obtido no
  servidor ao bloco de fidelização. O bloco só consulta os dados pessoais do
  programa quando a sessão SSR confirma autenticação, evitando que a sessão
  do browser mostre a ação de registar visita a visitantes.
- Validação: revisão do fluxo e `git diff --check`; não foram executados testes.

### 2026-09-23 — Integração direta InvoiceXpress implementada localmente

- Decidido não instalar a aplicação InvoiceXpress by Kapta para evitar emissão
  duplicada e manter a lógica fiscal no NestJS.
- Criado o módulo `invoicing` com provider abstrato, client HTTPS centralizado,
  timeout/retry, mapper e implementação InvoiceXpress.
- Criada a migration `20260923120000_invoicing.sql` com eventos Stripe,
  clientes externos, documentos fiscais, constraints/RLS e RPC atómica para
  pagamento, membership e criação do trabalho fiscal.
- O webhook passou a usar `amount_total`/`currency` confirmados pelo Stripe,
  ativar 12 meses a partir do pagamento e emitir fora da transação.
- Adicionados endpoints protegidos de membro/admin, PDF sob demanda e retry
  manual; suporte de nota de crédito e email ficou preparado.
- Validação: lint, typecheck e build da API passaram; 13 testes unitários com
  InvoiceXpress mockado passaram. A suite precisou de execução fora do sandbox
  devido ao socket IPC do `tsx`.
- A Supabase CLI não está instalada e a tentativa segura de validar a migration
  remotamente dentro de uma transação com `ROLLBACK` ficou bloqueada porque o
  conector Supabase exige reautenticação; nenhuma alteração remota foi feita.
- Próximo passo: renomear a variável local para `INVOICEXPRESS_API_KEY`,
  preencher account/sequence/tax, aplicar a migration numa branch e executar
  um pagamento Stripe de teste.
- Decisão posterior: `INVOICEXPRESS_SEQUENCE_ID` ficou opcional para contas de
  demonstração; quando vazio, o provider deixa o InvoiceXpress usar a série
  predefinida `INVOICEXPRESSDEMO`.
- Auditoria do `.env` da API: API key, imposto e restantes campos estão
  presentes sem expor valores; `INVOICEXPRESS_ACCOUNT_NAME` foi preenchido com
  um URL completo e precisa conter apenas o identificador da conta.

### 2026-09-23 — Conectividade InvoiceXpress validada

- Executada uma verificação HTTPS apenas de leitura usando a configuração local
  da API; não foram criados documentos nem alterados dados.
- Os endpoints `taxes.json` e `sequences.json` responderam HTTP 200, confirmando
  conectividade, conta acessível e autenticação aceite pela API.
- A configuração local ainda deve ser corrigida para que
  `INVOICEXPRESS_ACCOUNT_NAME` contenha apenas o subdomínio da conta, sem
  `https://` nem `.app.invoicexpress.com`.

### 2026-09-23 — Conta InvoiceXpress corrigida e revalidada

- `INVOICEXPRESS_ACCOUNT_NAME` atualizado para `clubedaqui`.
- Nova verificação read-only ao endpoint `taxes.json` respondeu HTTP 200; a
  conta e a autenticação continuam acessíveis com o formato correto.

### 2026-09-23 — Diagnóstico de compra sem documento fiscal

- Stripe confirmou sessões Checkout pagas em modo teste; os eventos
  `checkout.session.completed` estão configurados e sem entregas pendentes.
- O endpoint público da API (`/api/health`) está disponível, mas não foi
  possível consultar o estado fiscal no Supabase porque o MCP exige
  reautenticação.
- A configuração local ainda tem `SUPABASE_SERVICE_ROLE_KEY` vazia e a migration
  fiscal permanece por aplicar; validar estes dois pontos no ambiente publicado
  antes de repetir a compra.

### 2026-09-25 — Auditoria antes do teste ponta a ponta

- A compra Stripe em modo teste está a ser aceite e o endpoint publicado está
  configurado para os eventos de Checkout relevantes.
- A integração fiscal e a migration continuam como alterações locais não
  commitadas (`apps/api/src/modules/invoicing/` e
  `supabase/migrations/20260923120000_invoicing.sql`); por isso ainda não estão
  disponíveis no deployment que recebe o webhook.
- Na configuração local, `SUPABASE_SERVICE_ROLE_KEY` está vazia. A migration
  fiscal também ainda não foi aplicada no Supabase, e o conector MCP continua a
  exigir reautenticação.
- Validação local da API: lint, typecheck, build e `git diff --check` passaram.
- Para testar o fluxo real, falta: aplicar a migration, configurar as variáveis
  no ambiente Production da API, fazer commit/deploy da API e só então repetir
  uma compra Stripe de teste.

### 2026-09-25 — Revalidação de configuração Supabase

- `SUPABASE_SERVICE_ROLE_KEY` está preenchida localmente, mas o valor tem
  prefixo de segredo de webhook Stripe (`whsec_`), não de chave administrativa
  Supabase; consultas read-only ao REST responderam HTTP 401.
- A variável deve ser substituída pela chave `service_role`/secret do projeto
  Supabase, sem registar o valor neste ficheiro.

### 2026-09-25 — Chave Supabase corrigida; migration ainda pendente

- A nova `SUPABASE_SERVICE_ROLE_KEY` tem formato JWT válido e foi aceite pelo
  endpoint REST do projeto.
- `public.fiscal_documents` e `public.stripe_webhook_events` responderam HTTP
  404 (`PGRST205`), confirmando que a migration fiscal ainda não foi aplicada
  no Supabase remoto.

### 2026-09-25 — Tentativa de aplicar migration bloqueada

- A aplicação remota de `20260923120000_invoicing.sql` foi tentada após pedido
  explícito, mas o conector MCP respondeu que requer reautenticação.
- Nenhum SQL foi executado e nenhuma alteração remota foi feita.

### 2026-09-25 — Migration fiscal aplicada no Supabase

- O MCP Supabase foi reautenticado via OAuth e a migration
  `20260923120000_invoicing.sql` foi aplicada com sucesso.
- Verificação read-only confirmou as tabelas `public.fiscal_documents`,
  `public.stripe_webhook_events` e `public.invoicing_customers`, todas com RLS
  ativo e sem documentos fiscais existentes.
- Próximo bloqueio: publicar/confirmar o código atual da API e as variáveis de
  produção antes de repetir o pagamento Stripe.

### 2026-09-25 — Remoção da conta de teste para novo fluxo

- Confirmada a conta `maxwellsanrosa@gmail.com` com 1 perfil, 1 membership e 1
  pagamento; não existia documento fiscal emitido.
- Removidos numa transação os registos de teste associados e o utilizador de
  `auth.users`, sem afetar outras contas.
- Verificação final: `auth.users` = 0 para a conta, sem perfis órfãos nem
  memberships sem utilizador.

### 2026-09-25 — Diagnóstico de `Load failed` no checkout

- `https://clube-daqui-api.vercel.app/api/health` respondeu HTTP 500 com
  `FUNCTION_INVOCATION_FAILED`.
- O alias antigo `https://clube-ribatejo-api.vercel.app/api/health` respondeu
  HTTP 404.
- O `apps/web/.env.local` ainda aponta para o alias antigo da API. É necessário
  atualizar `NEXT_PUBLIC_API_URL` no projeto Web da Vercel e corrigir as
  variáveis Production da API antes de repetir o checkout.

### 2026-09-25 — Revalidação das variáveis e URL do frontend

- As variáveis necessárias estão preenchidas localmente e a série InvoiceXpress
  permanece opcional para a conta demo.
- Corrigido `apps/web/.env.local` para apontar para
  `https://clube-daqui-api.vercel.app`.
- O health da API publicada continua HTTP 500 (`FUNCTION_INVOCATION_FAILED`),
  portanto a configuração Production da Vercel ou o deployment ainda precisa
  ser corrigido; valores locais não confirmam as variáveis da Vercel.

### 2026-09-25 — Falha de função no checkout publicado

- O browser está a chamar o domínio novo correto da API, mas recebe “No
  response headers”; o health público continua HTTP 500 com
  `FUNCTION_INVOCATION_FAILED`.
- Conclusão: a função NestJS falha no arranque/execução na Vercel antes de
  responder, devendo ser consultados os logs da deployment e as variáveis
  Production. Nenhum token de sessão ou dado pessoal foi registado aqui.

### 2026-09-25 — Pagamento confirmado, webhook pendente

- A Checkout Session do teste está `paid`/`complete` no Stripe, com evento
  `checkout.session.completed` ainda com `pending_webhooks=1`.
- No Supabase, a payment e a membership permanecem `pending` e não existe
  `fiscal_document`; o redirect para `/clube` é consequência desse estado.
- Após o novo deployment, `/api/health` respondeu HTTP 200. O evento Stripe
  precisa ser reenviado/reprocessado no Dashboard (ou aguardar o retry) para
  atualizar a membership e iniciar a emissão InvoiceXpress.

### 2026-09-25 — Correção de cliente InvoiceXpress duplicado

- Após o reprocessamento do webhook, a membership foi ativada, mas a emissão
  ficou `FAILED` porque `clients.json` respondeu HTTP 422.
- Verificação read-only confirmou que já existia um cliente InvoiceXpress com o
  mesmo NIF; o provider procurava apenas pelo `code` estável e tentava criar um
  duplicado.
- O provider foi corrigido para reutilizar também um cliente encontrado pelo
  NIF, evitando duplicação e permitindo o retry da fatura.

### 2026-09-25 — Limpeza da conta para novo teste fiscal

- Confirmada a conta `maxwellsanrosa@gmail.com` com 2 memberships, 2 payments e
  1 documento fiscal falhado.
- Removidos numa transação todos os registos associados e o utilizador Auth,
  sem afetar outras contas.
- Verificação final: utilizador, perfis órfãos, memberships órfãs e documentos
  fiscais órfãos = 0.

### 2026-09-25 — Fluxo fiscal ponta a ponta validado

- O fluxo completo foi validado com sucesso: registo/login, Checkout Stripe,
  webhook assinado, payment pago, membership ativa e emissão da Fatura-Recibo
  no InvoiceXpress.
- O retry do webhook e a reutilização de cliente por NIF ficaram validados;
  documentos fiscais duplicados não são criados.

### 2026-09-23 — Auditoria InvoiceXpress e proposta de schema

- Auditados o webhook Stripe, `payments`, `memberships`, perfil fiscal, guards,
  configuração da API e ausência atual de queue/testes fiscais.
- Documentada em `docs/INVOICEXPRESS_AUDIT_AND_SCHEMA.md` a proposta para
  eventos Stripe, clientes por provider, documentos fiscais, RLS, RPC atómica,
  retry, PDF, email e futuras notas de crédito.
- Confirmado apenas o nome da variável local `INVOICE_XPRESS_API`; o segredo
  não foi lido nem registado. O nome canónico proposto é
  `INVOICEXPRESS_API_KEY`.
- A documentação oficial confirma `proprietary_uid` para deduplicação, criação
  inicial em draft, finalização separada e geração assíncrona do PDF.
- Não foram criadas migrations nem feitas chamadas à API real.
- Próximo passo: validar o schema e confirmar sequência/taxa/isenção antes de
  implementar.

### 2026-09-22 — Limpeza de conta de teste concluída

- Identificada de forma inequívoca a única conta correspondente ao pedido.
- Eliminados numa transação o registo Auth, perfil, adesão e dados de teste
  associados (resgate, poupança e avaliação); não existiam pagamentos.
- Verificação final confirmou zero registos no Auth, sessões, perfil e tabelas
  funcionais diretamente associadas ao utilizador.
- A conta pode voltar a percorrer o fluxo de registo desde o início.

### 2026-09-19 — Limpeza de conta de teste Stripe

- Sessão MCP do Supabase renovada com escopos válidos.
- Eliminada, após confirmação explícita, a conta de teste
  `maxwellsanrosa@gmail.com` e os dados associados à adesão e aos resgates.
- Verificação final: utilizador, perfil, adesão e resgates ficaram a zero.

### 2026-09-19 — Email de boas-vindas após pagamento

- O webhook Stripe passou a enviar um email de boas-vindas via API Resend após
  ativar a adesão, com proteção contra reprocessamento do mesmo pagamento.
- A confirmação de email continua a ser enviada pelo Supabase Auth através do
  SMTP Resend configurado no projeto.
- O backend requer `RESEND_API_KEY` e `EMAIL_FROM` para o email adicional.

### 2026-09-19 — CTA de adesão

- O botão “Aderir por 59 €” agora envia visitantes para `/registar?redirect=/clube`.
- O redirect do email de confirmação preserva esse destino; utilizadores já
  autenticados continuam a abrir diretamente o Checkout.
- Typecheck web passou; o build local ficou bloqueado apenas pelo acesso
  offline às fontes Google usadas por `next/font`.

### 2026-09-19 — Acesso condicionado à adesão

- O middleware passou a exigir uma adesão `active` e não expirada para
  `/conta` e `/ofertas`.
- Clientes autenticados sem pagamento são redirecionados para `/clube`; a
  exploração pública permanece acessível.
- Admins e parceiros ficam fora desta regra e mantêm acesso às respetivas
  áreas operacionais.

### 2026-09-17 — Correções de lint, login, modo escuro e renomeação da marca

**Erros de lint — todos corrigidos (0 erros, 0 typecheck, Prettier limpo):**

- API: desativado `@typescript-eslint/no-unnecessary-type-assertion` no
  `eslint.config.mjs` para padrões de tipagem explícita do Supabase; removido
  directivo eslint orphan no `admin.controller.ts`.
- Web — `page.tsx` (homepage): 6 chamadas `useInView` refatoradas para
  destructuring no call-site (`const { ref: statsRef, visible: statsVisible }`)
  para cumprir a regra `react-hooks/refs`; entidades HTML não escapadas corrigidas.
- Web — páginas admin/explorar/conta: `<a>` substituídos por `<Link>` do Next.js;
  `eslint-disable-next-line react-hooks/set-state-in-effect` adicionado em padrões
  legítimos de fetch-on-mount; constante não usada removida.
- Prettier: adicionadas exclusões para `apps/mobile/ios/`, `android/`, `.expo/`,
  `.claude/` e `supabase/.temp/` ao `.prettierignore`; 119 ficheiros gerados
  deixaram de ser verificados.
- Commits: `0a811e8`.

**Bug de login duplo — corrigido:**

- Causa raiz: `router.refresh() + router.replace(next)` desencadeava navegação
  SSR antes de os cookies de sessão do Supabase serem visíveis pelo middleware.
- Fix: substituído por `window.location.href = next` (reload completo garante
  que os cookies são enviados na próxima request). Ficheiro: `entrar/page.tsx`.

**Modo escuro — redesenhado (3 iterações):**

- Problema original: `--color-olive-900` era invertido para cream (`#f2f0e8`),
  tornando o footer, sidebar admin, botões e cards todos brancos/cream.
- Fix 1 (`3c88150`): `olive-900` mantido near-white para `text-olive-900`, mas
  `bg-olive-900` explicitamente sobreposto para `#1b2a1f`; `text-cream-50`
  corrigido nas dark cards; overlays modais, inputs, sombras e scrollbar cobertos.
- Fix 2 (`0f6f56a`): Footer — tokens `cream-50/100` re-scopados dentro de
  `html.dark footer {}` para que as variantes de opacidade
  (`text-cream-100/70`, `/65`, `/40`) resolvam near-white em vez de near-black.
  Secções "Descubra por categoria" e "Membros" — inline
  `style={{ background: "#f6f0e4" }}` substituídos por `bg-cream-100`
  (dark mode: `#18221b`, subtilmente mais claro que o fundo `#0d120f`).

**Renomeação da marca — Clube Ribatejo → Clube Daqui (`273a7de`):**

- Nova identidade: **Clube Daqui** · tagline **"Descobre o melhor daqui."**
- 35 ficheiros alterados: packages (`@clube-daqui/*`), i18n PT+EN, header,
  footer, login, registo, admin, clube, ofertas, parceiros, conta, erro de auth,
  homepage hero, mobile (nome, slug, scheme, bundle ID `pt.clubedaqui.app`,
  ecrãs), API (health IDs, CORS, User-Agent, fonte de reviews), localStorage key.
- Referências geográficas ao Ribatejo como região preservadas.
- Pasta `Logotipo/` já existia com 7 ficheiros de logo finais.

### 2026-09-17 — Review da sessão e atualização do diário

- Revisto o estado do projeto após a sessão de homepage e mobile.
- Atualizada a secção **Próximas ações** com prioridades organizadas por área:
  produto/homepage, mobile, infra/segurança e inventário/dados.
- Alterações mobile não-comprometidas: `app.config.js`, `mapa.tsx`, `eas.json`,
  `expo-env.d.ts`, `package.json`, metro config, projetos nativos iOS/Android
  e `.gitignore`. Aguardam commit separado após validação local.

### 2026-09-16 — Redesign editorial da homepage

- Análise do concorrente town4two.com: design Wix genérico, sem preços visíveis,
  sem animações de scroll, sem testemunhos; identificadas vantagens competitivas.
- Homepage reescrita de raiz em `apps/web/src/app/page.tsx` com:
  - Hero editorial full-bleed, `min-h-[92vh]`, headline Cormorant Garamond,
    fundo parallax com mutação directa do DOM (sem estado React), `scale-110`
    para evitar margens em branco durante o parallax.
  - Secção de stats com count-up animado (`requestAnimationFrame`, easing
    cubic ease-out), formatação portuguesa (1 200 em vez de 1200).
  - "Como funciona" — 3 passos com números dourados visíveis (gold 35% opacity);
    antes estavam quase invisíveis (olive 8%).
  - Carrossel de parceiros (9 cards, scroll-snap, sem setas, fade lateral) com
    cards em modo landscape `w-40 h-[100px]` mobile, `w-64 h-[160px]` desktop,
    correspondendo ao estilo da página `/conta`.
  - CTA de adesão com preço €59,90/ano e promessa de poupança de €1 500/ano.
  - Secção de testemunhos (3 cards) com fade-up escalonado.
  - Secção B2B com botão wine-700.
- Animações de scroll implementadas sem dependências externas: `IntersectionObserver`
  (dispara uma vez e desconecta), `requestAnimationFrame`, transições CSS via
  `style` prop tipado como `React.CSSProperties`.
- Footer mobile simplificado: grelha 2 colunas compacta, `py-8` vs `py-16`
  desktop, removida etiqueta "localContent".
- Commits: `d4320e6`, `0bd90d6`, `c74642c`, `27fa760`.

### 2026-09-16 — Perfil iOS Simulator

- Adicionado o perfil `ios-simulator` ao `apps/mobile/eas.json` para gerar uma
  build destinada ao simulador iOS sem Apple Developer Program pago.
- Validado `npx expo config --type public` e a presença da opção
  `ios.simulator` no perfil EAS.
- A build do simulador requer macOS com Xcode; não pode ser instalada num
  iPhone físico sem assinatura Apple válida.

### 2026-09-16 — Diagnóstico do arranque Android

- Captura guardada em `apps/Screenshot 2026-09-16 at 18.21.51.png` mostrou
  erro Hermes `[runtime not ready]: TypeError: property is not writable`.
- Reinstaladas as dependências com `npm install`; o workspace mobile mantém
  React 19.1.0 e React Native 0.81.5 conforme Expo SDK 54.
- O typecheck do mobile continua a passar. Falta recompilar o development
  build Android e confirmar o arranque no emulador.
- Adicionado `apps/mobile/metro.config.js` para impedir que o Metro use as
  versões React/React Native da raiz do monorepo; arranque do Metro validado.
- Definido `ios.deploymentTarget` como `16.4` no `app.config.js`, compatível
  com o Xcode 27 e os runtimes atuais.
- Iniciada atualização para Expo SDK 57.0.23 com React Native 0.86.3 e
  `expo-build-properties`; ativado `ios.enableSceneSupport` para Xcode 27.
- Corrigido `StyleSheet.absoluteFillObject` para `StyleSheet.absoluteFill`;
  typecheck passa. `expo prebuild` regenerou os projetos nativos; `pod install`
  ficou bloqueado pela permissão do ambiente e deve ser executado localmente.

### 2026-09-11 — Inventário inicial

- Criado o comando `npm run data:food-inventory`.
- Extraídos 137 estabelecimentos de restauração do almeirim.city.
- Consultados 88 candidatos do OpenStreetMap; 22 correspondências automáticas.
- Sinalizados 3 possíveis duplicados para revisão.
- Gerados `inventory.json`, `inventory.csv` e `report.json` em
  `data/food-directory/`.
- Nenhuma escrita foi feita no Supabase.
- Lint, typecheck, Prettier e builds da API/web (Webpack) passaram.
- O build web com Turbopack apresentou `EPERM` ao abrir uma porta temporária;
  não parece relacionado com o código da funcionalidade.

### 2026-09-11 — Decisão de produto: demo comercial primeiro

- Decisão: priorizar uma demo funcional da app sobre um guia regional completo.
- Território piloto: Almeirim.
- Primeiros grupos: comer, dormir e lazer.
- A demo deve provar descoberta, ficha, localização/contacto e chamada para
  benefício/parceria.
- A gestão completa de resgates e avaliações continua no escopo, mas não
  bloqueia a primeira apresentação aos estabelecimentos.

### 2026-09-11 — Diagnóstico do deployment da API

- `https://clube-ribatejo-api.vercel.app/api/health` estava a devolver
  `FUNCTION_INVOCATION_FAILED`.
- A API foi adaptada para Vercel com `apps/api/api/[...path].ts`, mantendo o
  arranque local NestJS separado.
- O projeto Vercel deve usar Root Directory `apps/api`; sem isso, a Vercel não
  descobre o diretório `/api` da função.
- A configuração final deve incluir `SUPABASE_URL`,
  `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` quando aplicável e
  `WEB_URL`.
- Próxima verificação: redeploy do commit mais recente e teste de
  `/api/health`.

### 2026-09-11 — Primeira homepage da demo comercial

- Criada uma homepage navegável com pesquisa visual, grupos Comer/Dormir/Lazer
  e primeiras descobertas do piloto de Almeirim.
- Conteúdo inicial demonstrativo usa estabelecimentos do inventário local; não
  foram importadas fotografias, avaliações ou descrições de terceiros.
- Validações `npm run check` passaram.
- Commit publicado: `2eb2845`.
- Próximo passo: criar o catálogo pesquisável e ligar os dados validados à API.

### 2026-09-11 — Catálogo navegável da demo

- Criada a rota `/explorar` com pesquisa por nome/local/categoria e filtros
  Comer, Dormir e Lazer.
- Ligado o CTA Explorar da Home ao catálogo.
- Conteúdo ainda demonstrativo, pronto para ser substituído pela API.
- `npm run check` passou; commit publicado: `3e958e2`.
- Próximo passo: disponibilizar o catálogo validado através da API.

### 2026-09-11 — Endpoint inicial de estabelecimentos

- Criado `GET /api/businesses` com o recorte piloto de Almeirim (5 entradas).
- Adicionado `BusinessesModule` na API NestJS.
- `npm run check` e build da API passaram.
- Commit publicado: `fd40145`.
- Próximo passo: fazer `/explorar` consumir a resposta da API e depois trocar
  o recorte estático pelo inventário validado.

### 2026-09-11 — Catálogo ligado à API

- `/explorar` passou a consumir `NEXT_PUBLIC_API_URL/api/businesses`.
- Mantido fallback demonstrativo local se a API estiver indisponível.
- `npm run check` passou; commit publicado: `6e9b46a`.
- Próximo passo: criar fichas públicas individuais e adicionar morada/contacto
  com proveniência.

### 2026-09-11 — Fichas públicas individuais

- Criado `GET /api/businesses/:id` com resposta 404 para IDs inexistentes.
- Adicionadas fichas navegáveis em `/explorar/[slug]` com chamada para parceria.
- Validações passaram; commit publicado: `48127ea`.

### 2026-09-11 — Autenticação do MCP Supabase

- Autenticado com sucesso o servidor MCP `supabase` para o projeto configurado.
- O primeiro login falhou porque os scopes OAuth implícitos não eram aceites pelo
  servidor; a repetição com os scopes de gestão suportados foi concluída.
- Nenhuma credencial, token ou URL temporária de autorização foi guardada neste
  ficheiro.

### 2026-09-11 — Evolução de UX/UI e Clube

- Integrado `next-intl` com idioma persistente PT-PT/EN.
- Criados componentes reutilizáveis `BusinessCard`, `RatingDisplay`,
  `ClubBenefitCard`, `SectionHeader` e `EmptyState`.
- Melhorados Home, Explorar, fichas de estabelecimento e Parceiros.
- Criada página `/clube` com proposta de valor, adesão de 12 meses, fluxo e FAQ.
- Adicionado middleware Supabase para redirecionar `/conta` sem autenticação.
- Mantidos fallbacks sem inventar avaliações, pratos, preços ou dados externos.
- `npm run check` passou; aviso existente apenas sobre navegação em `/conta`.
- Próximo passo: expandir tradução para todas as páginas e ligar benefícios reais.

### 2026-09-11 — Área de membros e economias

- `/conta` passou a apresentar resumo do Clube, total poupado, média,
  distribuição por categoria e histórico agrupado por mês.
- Criados componentes `MemberSummary`, `SavingsOverview`,
  `SavingsByCategory`, `SavingsHistory` e `RecordSavingsForm`.
- O formulário valida valores em EUR e impede desconto superior à fatura.
- Adicionado fallback localStorage apenas para a demo; a persistência definitiva
  fica preparada para os endpoints NestJS e não substitui a validação da API.
- Criados contratos frontend em `src/types/member-api.ts`.
- Criada e aplicada no Supabase a tabela `redemption_financials`, com RLS para
  membros e administradores.
- `npm run check` passou sem erros.

### 2026-09-11 — API de membro e economias

- Criado `MembersModule` NestJS com autenticação Bearer validada pelo Supabase.
- Adicionados `GET /api/me/summary`, `GET /api/me/savings`,
  `GET /api/me/redemptions` e `POST /api/me/redemptions/:id/financials`.
- Aplicadas validações de valores e proteção contra desconto superior à fatura.
- A área `/conta` tenta carregar resumo/histórico da API e mantém fallback local
  apenas quando a API ainda não tem dados.
- `npm run check` passou sem erros.

### 2026-09-11 — Fluxo de utilização e registo financeiro

- Adicionado `POST /api/me/redemptions/attempt`, autenticado com Bearer token,
  usando a função Supabase `create_redemption_attempt`.
- A ficha de estabelecimento passou a iniciar utilizações reais quando existe
  benefício e localização válidos.
- Criado `RedeemBenefitButton` com código manual temporário e mensagens de
  estado.
- O formulário pós-utilização grava fatura e desconto em
  `POST /api/me/redemptions/:id/financials` quando existe `redemption_id`.
- Mantido fallback local apenas para cenários de demonstração sem utilização
  real criada.
- `npm run check` passou; commit publicado: `7b422d0`.
- Próximo passo: ligar o histórico financeiro da área `/conta` a dados reais de
  utilizações e validar o fluxo completo com uma adesão ativa de teste.

### 2026-09-12 — Reautenticação do MCP Supabase

- Renovada com sucesso a autenticação OAuth do servidor MCP `supabase`.
- Usados explicitamente os scopes de gestão suportados pelo servidor.
- `codex mcp list` confirmou o servidor ativo e associado ao `project_ref`
  configurado; o comando de login terminou com código 0.
- Nenhuma credencial, token ou URL temporária de autorização foi registada.

### 2026-09-12 — Validação de benefícios pelo parceiro

- Criados endpoints autenticados para pré-visualizar e confirmar códigos
  manuais através das funções transacionais existentes no PostgreSQL.
- Criada a rota protegida `/parceiros/validar`, com revisão dos dados antes da
  confirmação e acesso a partir da página de parceiros.
- O login por magic link preserva agora o destino protegido solicitado.
- A autorização continua a ser imposta pela associação do utilizador ao
  estabelecimento e pelas políticas/funções do Supabase; não é usado cliente
  administrativo neste fluxo.
- `npm run check`, build da API e build web com Webpack passaram.
- O build web padrão continua bloqueado no sandbox pelo erro conhecido `EPERM`
  do Turbopack ao tentar abrir uma porta.
- Próximo passo: executar o ciclo completo com contas de teste de membro e
  parceiro e depois expor utilizações sem registo financeiro em `/conta`.

### 2026-09-12 — Economias reais pendentes na área de membro

- `GET /api/me/redemptions` passou a devolver todas as utilizações confirmadas,
  incluindo a existência ou ausência do respetivo registo financeiro.
- `/conta` apresenta formulários associados ao `redemption_id` para utilizações
  confirmadas que ainda não têm fatura e desconto registados.
- Uma resposta válida e vazia da API substitui agora dados antigos do fallback
  local; o formulário livre em `localStorage` só aparece quando a API está
  indisponível.
- Depois de guardar uma economia real, a utilização sai da lista pendente e o
  histórico e totais são atualizados imediatamente.
- `npm run check`, build da API e build web com Webpack passaram.
- O teste funcional completo continua dependente de contas de teste com adesão
  ativa e associação de parceiro válidas no Supabase.
- Próximo passo: preparar essas contas e validar o ciclo completo no ambiente de
  desenvolvimento antes do deployment.

### 2026-09-12 — Registo e confirmação de novos membros

- Criada a rota `/registar` com nome completo, email, palavra-passe, validação de
  confirmação e estado de espera pela confirmação do email.
- O callback de autenticação aceita código PKCE e `token_hash`, grava a sessão em
  cookies e redireciona de forma segura para `/conta`.
- Criada uma página própria para links de confirmação inválidos ou expirados.
- `/entrar` passou a autenticar apenas contas existentes com email e
  palavra-passe; deixou de poder criar utilizadores implicitamente.
- A API devolve o nome de `public.profiles`, usado na saudação da área de membro.
- CTAs do Clube, catálogo e rodapé encaminham novos utilizadores para o registo.
- O MCP confirmou que a migration inicial e o trigger remoto
  `on_auth_user_created` estão aplicados.
- O advisor de segurança indicou que a proteção contra palavras-passe expostas
  está desativada; deve ser ativada no painel antes de produção.
- `npm run check`, build da API e build web com Webpack passaram.
- Falta confirmar os Redirect URLs, manter `Confirm Email` ativo e executar o
  teste real com um endereço de email controlado.

### 2026-09-12 — Auditoria da configuração de autenticação

- O endpoint público do Supabase Auth confirmou que novos registos estão
  permitidos, o provider de email está ativo e a confirmação de email é
  obrigatória (`mailer_autoconfirm` desativado).
- O MCP confirmou anteriormente a migration inicial e o trigger remoto de
  criação de perfis.
- Os Redirect URLs e o Site URL não são expostos pelo endpoint público nem pelas
  ferramentas MCP disponíveis e continuam a exigir confirmação no painel.
- Não existem ficheiros locais `apps/web/.env.local`, `apps/web/.env` ou
  `apps/api/.env`, e as variáveis necessárias também não estão presentes no
  processo atual; o fluxo não pode ser testado localmente neste estado.
- Detetada inconsistência em `apps/web/.env.example`: `NEXT_PUBLIC_API_URL`
  termina em `/api`, mas os consumidores já acrescentam `/api` aos caminhos,
  podendo gerar URLs com `/api/api`.
- A proteção contra palavras-passe expostas continua desativada segundo o
  advisor de segurança do Supabase.
- Próximo passo: confirmar Site URL/Redirect URLs no painel, corrigir o exemplo
  da URL da API e criar os ambientes locais sem guardar segredos no repositório.

### 2026-09-12 — Preparação dos ambientes locais

- Corrigido `NEXT_PUBLIC_API_URL` no exemplo da web para não duplicar o prefixo
  `/api` gerado pelos consumidores.
- Criados `apps/web/.env.local` e `apps/api/.env` com o URL e a chave pública do
  projeto confirmados pelo MCP; ambos estão abrangidos pelo `.gitignore`.
- `SUPABASE_SERVICE_ROLE_KEY` ficou vazia por decisão de segurança e porque não é
  necessária no fluxo de registo/login.
- `npm run check` passou com a configuração preparada.
- O arranque em modo watch foi bloqueado pelo `EPERM` do sandbox ao criar o
  socket interno do `tsx`; o ambiente atual usa ainda Node `22.12.0`, abaixo do
  mínimo `22.13.0` indicado pelo projeto.
- Continuam pendentes a confirmação dos Redirect URLs no painel e o teste real
  do email de registo.

### 2026-09-12 — Fluxo de autenticação validado em produção

- Objetivo: confirmar registo, envio de email e acesso à área de membro.
- O `emailRedirectTo` com query string codificada (`?next=...`) era rejeitado
  silenciosamente pelo Supabase por não corresponder à lista de Redirect URLs.
- Corrigido para usar apenas `/auth/callback`, que já estava na lista permitida.
- Teste confirmado: registo → email de confirmação Resend → link → `/conta`.
- Fluxo de autenticação completo marcado como concluído.
- Próximo passo: validar ciclo completo membro → resgate → parceiro com contas
  de teste com adesão ativa.

### 2026-09-15 — Auditoria técnica e revisão cruzada

- Produzido `docs/APP_AUDIT_2026-09-15.md` com fluxo de uso, matriz de páginas
  por role, achados de segurança, desempenho e roadmap priorizado.
- Confirmado no código que `/admin` valida `ADMIN` no layout e na API, enquanto
  as páginas de parceiro validam sessão mas não role antes de renderizar.
- Identificado uso excessivo de `createAdminClient()` em endpoints de membro e
  endpoint administrativo de alteração de role sem proteção contra
  autoelevação.
- `npm run check` foi executado e falhou com erros de lint existentes (17 na
  API e 10 na web, além de avisos); não foram feitas alterações corretivas nesta
  tarefa de análise.
- MCP Supabase não conseguiu renovar o OAuth nesta sessão, logo advisors e
  estado remoto atual devem ser repetidos quando a ligação estiver disponível.
- Claude CLI foi tentado duas vezes em modo read-only não interativo, sem
  resposta; o relatório não atribui conclusões ao Claude.
- Próximo passo: corrigir autorização por role e privilégios service-role,
  ativar proteção contra palavras-passe expostas e criar testes E2E/RLS.

### 2026-09-15 — Primeira correção P0 de autorização

- Criado `PartnerAuthGuard`, com validação de sessão e role `PARTNER` via RLS;
  endpoints de resgate do parceiro deixaram de usar apenas `MemberAuthGuard`.
- Middleware web passou a redirecionar sessões sem role `PARTNER` antes de abrir
  dashboard/validação.
- A área `/conta` passou a mostrar a role atual com etiqueta legível.
- Endpoint administrativo de role passou a impedir autoalteração e atribuição
  direta de `ADMIN`.
- Typecheck e Prettier dos ficheiros alterados passaram; o lint global continua
  bloqueado pelos erros preexistentes documentados na auditoria.
- Próximo passo: remover `createAdminClient()` dos endpoints de membro e criar
  testes automatizados para a matriz MEMBER/PARTNER/ADMIN/INFLUENCER.

### 2026-09-15 — Remoção de service-role no perfil de membro

- `GET/PATCH /api/me/profile` passou a usar o cliente autenticado com RLS;
  deixou de consultar `auth.admin.getUserById` e de escrever com service-role.
- Adicionada migration `20260915100000_member_profile_security.sql` com trigger
  de base de dados que impede alterar ou limpar um NIF depois de definido.
- O email devolvido pelo perfil usa a identidade já validada pelo guard.
- Typecheck da API e Prettier do controller passaram; migration ainda precisa
  ser aplicada/testada numa branch Supabase antes de produção.
- O uso de service-role permanece deliberado nos endpoints de influenciador,
  referrals e reviews publicados, que ficam para uma revisão separada.
- Próximo passo: criar testes de autorização e rever esses restantes usos
  administrativos por endpoint.

### 2026-09-15 — Redução adicional de privilégios em membro

- Reviews submetidas por membros passaram a ser inseridas como `pending` pelo
  cliente autenticado, respeitando a policy RLS; deixaram de ser publicadas via
  service-role.
- Criada migration `20260915110000_member_owned_influencer_rls.sql` com acesso
  autenticado apenas ao próprio perfil de influencer e referrals do próprio
  membro.
- Endpoints `/api/me/influencer` e `/api/me/referral` passaram a usar o cliente
  autenticado; códigos de referral têm validação de formato.
- Typecheck da API, Prettier e `git diff --check` passaram.
- As migrations aguardam aplicação/teste numa branch Supabase antes de
  produção.
- Próximo passo: aplicar as migrations numa branch e validar RLS com contas de
  membro/influencer, incluindo tentativa de leitura cruzada.

### 2026-09-15 — Fecho da P0 de autorização

- `MemberAuthGuard` passou a rejeitar contas com `profiles.is_active = false`;
  a regra aplica-se a todos os endpoints `/api/me`.
- `PartnerAuthGuard` e `AdminAuthGuard` também rejeitam perfis desativados,
  mantendo a validação de role correspondente.
- Typecheck dos workspaces, Prettier dos guards e `git diff --check` passaram.
- A P0 de autorização fica implementada no código: autenticação, role,
  associação de parceiro, estado ativo e proteção da alteração de role.
- Pendência operacional: aplicar as migrations 20260915100000 e
  20260915110000 numa branch Supabase e executar testes reais de 401/403/RLS.
- Próxima prioridade: robustez P1 (DTOs/ValidationPipe, rate limiting,
  headers de segurança e observabilidade).

### 2026-09-15 — Implementação P1 de robustez

- API passou a emitir `X-Request-Id` e headers de segurança básicos em todas as
  respostas, incluindo `nosniff`, `DENY`, Referrer-Policy e Permissions-Policy.
- Adicionado rate limiting em memória por IP/rota para POSTs sensíveis
  (Auth/inquiries/resgates), com resposta 429 e `Retry-After`.
- A configuração mantém compatibilidade de arranque com o comportamento anterior;
  os clientes Supabase falham apenas quando uma operação que exige credenciais
  é executada.
- `partner-inquiries` ganhou limites de tamanho e deixa de guardar pedidos em
  memória quando a persistência falha em produção.
- Web adicionou headers de segurança globais via `next.config.ts`.
- Typecheck dos workspaces e Prettier passaram; o rate limit em memória deve ser
  substituído por Redis/KV quando houver múltiplas instâncias.
- A validação de DTOs continua parcialmente manual nos controllers; deve ser
  consolidada com `ValidationPipe` + schemas quando as dependências forem
  adicionadas.
- O rate limiter limpa entradas expiradas quando o mapa cresce, reduzindo risco
  de abuso/memória.
- Próximo passo: testar os headers/429 em ambiente de staging e rever CSP com
  os domínios finais de Auth, imagens e API.

### 2026-09-15 — Verificação das migrations Supabase

- Tentada verificação remota das migrations, trigger e advisors através do MCP
  Supabase após o utilizador indicar que a aplicação foi concluída.
- Todas as chamadas (`list_migrations`, `execute_sql` e advisors) continuam a
  falhar antes da consulta por erro de renovação OAuth; não foi possível obter
  confirmação independente do estado remoto nesta sessão.
- Nenhuma alteração local foi feita às migrations; o commit `2299c34` contém a
  versão que deve estar aplicada.

### 2026-09-15 — Migrations confirmadas no Supabase

- Renovado o login MCP com scopes válidos `projects:read`, `database:read` e
  `database:write` após recriar a entrada global do servidor.
- `list_migrations` confirmou as versões `20260915100000` e `20260915110000`
  aplicadas no projeto remoto.
- Query SQL confirmou o trigger `profiles_prevent_nif_change` e as três
  policies de acesso próprio para `influencers`/`referrals`.
- Advisors continuam a reportar como pendentes: proteção contra passwords
  comprometidas desativada, funções `SECURITY DEFINER` executáveis por
  authenticated, tabelas RLS sem policies intencionais e alguns índices/FKs.

### 2026-09-15 — Correção de regressão no deploy da API

- O deployment `clube-ribatejo-api.vercel.app` devolvia
  `FUNCTION_INVOCATION_FAILED` após as alterações de segurança.
- Identificada a validação fail-fast de ambiente como regressão provável e
  restaurado o comportamento de arranque compatível no commit `3794c3a`.
- O commit foi enviado para `origin/main`.
- Após o redeploy, `https://clube-ribatejo-api.vercel.app/api/health` respondeu
  HTTP 200 com `service: clube-ribatejo-api`.
- Próximo passo: testar novamente as áreas membro, parceiro e admin no frontend.

### 2026-09-16 — Correção do resgate com erro de timezone

- Diagnóstico confirmou que `20260914220000_influencer_membership` referenciava
  campos inexistentes em `benefit_rules` (`timezone`, `valid_days`,
  `time_start/time_end`).
- Criada e aplicada no Supabase a migration
  `20260916100000_fix_influencer_redemption_rules`, alinhando a função com
  `allowed_weekdays`, `starts_at`, `ends_at` e as datas do benefício.
- Query remota confirmou que a função publicada já não contém as referências
  inválidas.
- Migration committed e enviada para GitHub no commit `faee346`.
- Próximo passo: testar resgate de membro/influencer e confirmação do parceiro
  no frontend publicado.

### 2026-09-16 — Integração Google Maps Embed

- As fichas de estabelecimento passaram a usar Google Maps Embed API quando
  `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` está configurada.
- Mantido fallback OpenStreetMap para desenvolvimento ou ausência da chave.
- CSP passou a permitir frames Google Maps; `.env.example` documenta a nova
  variável pública.
- Typecheck web, Prettier e `git diff --check` passaram.

### 2026-09-16 — Marcador da localização no mapa de membro

- O Embed API não suporta marcador dinâmico da posição do utilizador; criado o
  componente `MemberGoogleMap` com Maps JavaScript API.
- `/conta` agora desenha um marcador “Você” na posição obtida pelo browser;
  usa `NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY` e mantém fallback Embed/OSM.
- CSP permite `maps.googleapis.com` para carregar o SDK.
- Typecheck web e `git diff --check` passaram.

### 2026-09-16 — Primeira vista de mapa semelhante à referência 06

- `/explorar` ganhou modo de mapa com Google Maps JavaScript API, marcadores dos
  parceiros com coordenadas e painel inferior/lista alternável.
- Mantidos pesquisa, filtros e ordenação por proximidade; o mapa centra na
  localização do utilizador quando disponível.
- Criado `ExploreGoogleMap` com carregamento lazy do SDK e tema escuro.
- Typecheck web, Prettier e `git diff --check` passaram.
- O mapa centra na localização do utilizador quando disponível e apresenta o
  marcador destacado “Você”.
- Próximo passo: personalizar pins, bottom navigation e painel visual para
  aproximar ainda mais o screenshot 06.
- A chave browser deve ter `Maps JavaScript API` autorizada, além de restrição
  por referrer do domínio web.
- A chave deve ser configurada na Vercel com restrição por websites e apenas à
  Maps Embed API.

### 2026-09-16 — Localização em tempo real no catálogo

- `/explorar` passou a pedir localização apenas após ação explícita do
  utilizador, usando `navigator.geolocation.watchPosition` em HTTPS.
- A posição fica apenas no browser; não é enviada para a API nesta primeira
  versão.
- Parceiros com coordenadas são ordenados por distância aproximada (Haversine)
  e mostram os quilómetros até ao utilizador.
- O watch é limpo ao parar a funcionalidade ou desmontar a página; quando a
  API não devolve coordenadas, são usados os dados estáticos conhecidos.
- Typecheck web, Prettier e `git diff --check` passaram.
- Próximo passo: mapa geral com Google Maps JavaScript API e marcadores, seguido
  de Routes API para distância real por estrada quando necessário.

### 2026-09-16 — Mapa da área de membro e permissão de localização

- Corrigido o mapa de `/conta`: deixou de usar sempre OpenStreetMap e usa
  Google Maps Embed quando `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` existe.
- O botão `Ver mapa` agora solicita a localização do browser ao ser clicado,
  centra o mapa na posição obtida e apresenta estado de carregamento/erro.
- Mantido fallback OpenStreetMap e centro de Almeirim quando a chave ou a
  permissão não estão disponíveis.
- Typecheck web, Prettier e `git diff --check` passaram.

### 2026-09-16 — Diagnóstico de mapa sem carregamento

- O mapa de `/explorar` passou a expor estados de carregamento, chave ausente e
  erro do SDK, evitando uma tela preta silenciosa quando a chave Google Maps ou
  a restrição do domínio impede o carregamento.
- Typecheck web, Prettier e `git diff --check` passaram.
- Publicado no commit `86046f7` em `origin/main`.

### 2026-09-16 — Correção da CSP do Google Maps JavaScript

- A CSP bloqueava o SDK porque `maps.googleapis.com` não estava em
  `script-src`; também foram autorizados os domínios de tiles em `img-src` e
  `connect-src`.
- Próximo passo: redeploy da aplicação e validação do mapa no domínio publicado.

### 2026-09-16 — Cobertura dos lugares no mapa

- Foram adicionadas coordenadas aos restantes lugares estáticos do catálogo,
  para que todos os parceiros apresentados na lista tenham marcador na vista
  de mapa.

### 2026-09-16 — Mapa no detalhe do parceiro

- A página `/explorar/[slug]` passou a usar o mesmo mapa escuro da exploração,
  centrado e com marcador do parceiro.
- O botão “Abrir no Google Maps” usa coordenadas para abrir diretamente a rota
  no Google Maps/GPS.

### 2026-09-16 — Faixa de preço persistida por parceiro

- Criada migration `20260916120000_business_price_ranges` com valores mínimo,
  máximo, moeda e origem manual, evitando consultas recorrentes ao Google.
- API e frontend passam a apresentar a faixa em euros no catálogo e no detalhe;
  a integração Places poderá ser usada apenas para preenchimento administrativo.
- Typechecks web/API, Prettier e `git diff --check` passaram.

### 2026-09-16 — Correção dos links dos parceiros

- O fallback da API não incluía `slug`, causando links `/explorar/undefined`
  quando uma consulta remota falhava.
- Os dados fallback agora têm slugs reais e o detalhe aceita pesquisa por slug
  ou id.

### 2026-09-16 — Mapa de parceiros na área de membro

- `/conta` passou a reutilizar o mapa Google da exploração, com marcadores de
  todos os parceiros, localização do membro e painel com links para os detalhes.
- As coordenadas dos parceiros foram incluídas no carregamento da área de membro.
- Typecheck web, Prettier e `git diff --check` passaram.

### 2026-09-16 — Destaque da validação para parceiros

- O dashboard de parceiros ganhou um CTA amplo e destacado para “Validar
  código do membro”, responsivo para mobile e desktop.
- O botão principal da página de validação passou a usar maior altura, peso e
  contraste visual.

### 2026-09-16 — CSP para fontes do Google Maps

- Autorizadas `fonts.googleapis.com` em `style-src` e `fonts.gstatic.com` em
  `font-src`, eliminando os bloqueios das fontes internas do Maps.
- Corrigida também a `Permissions-Policy` para permitir geolocalização no
  próprio domínio (`geolocation=(self)`).

### 2026-09-16 — Ponto de equilíbrio da subscrição

- O card de poupanças da `/conta` passou a mostrar o valor pago na subscrição,
  usando o último pagamento registado (com fallback de 59 €).
- A barra fica amarela até recuperar o investimento e verde depois do ponto de
  equilíbrio, com marcador e legenda explicativos.

- Simplificado o marcador do ponto de equilíbrio para mostrar apenas o valor,
  evitando sobreposição com o gráfico.
- Removido o balão do valor poupado sobre a barra; o valor da subscrição fica
  agora diretamente sobre a linha de equilíbrio.

### 2026-09-16 — Remoção de informação interna da área de membro

- Removido o texto `Role: Membro` da interface `/conta`; a role continua
  disponível apenas para controlo interno de permissões e navegação.

### 2026-09-16 — Plano de migração mobile Expo

- Criado `MOBILE_EXPO_MIGRATION_PLAN.md` com arquitetura, fases, segurança,
  mapas, autenticação, testes e publicação iOS/Android.

### 2026-09-16 — Fundação do workspace mobile

- Criado `apps/mobile` como workspace React Native + Expo Router.
- Configurados `app.json`, TypeScript, EAS-ready bundle IDs e clientes base
  para Supabase SecureStore e API NestJS.
- Primeiro ecrã Expo e rota `/explorar` criados como ponto de partida.
- Typecheck mobile passou.

### 2026-09-16 — Primeira navegação mobile em desenvolvimento

- Adicionados AuthProvider com sessão Supabase, login e proteção das tabs.
- Criado shell Expo Router com Início, Explorar e Conta.
- Explorar já consulta `/api/businesses` e mantém fallback local, com links para
  detalhes de parceiros.
- Typecheck mobile passou.
- Ainda não foi criado commit: aguardamos uma versão mobile utilizável conforme
  decisão do utilizador.

### 2026-09-16 — Primeiro MVP mobile utilizável

- Implementados login, registo com confirmação de email e proteção de tabs.
- Explorar consulta a API com fallback; detalhe real do parceiro mostra
  benefício e abre navegação Google Maps.
- Conta mostra sessão, poupança acumulada e valor da subscrição.
- Typecheck mobile passou; esta versão está pronta para validação em Expo Go.

### 2026-09-16 — Funcionalidades móveis críticas

- Adicionado mapa nativo com `expo-location` e `react-native-maps`, incluindo
  parceiros e posição do utilizador.
- Detalhe do parceiro permite iniciar resgate e mostrar o código ao parceiro.
- Criado fluxo mobile de validação para parceiros (preview e confirmação).
- Typecheck mobile passou; alterações aguardam validação manual em Expo Go.

### 2026-09-16 — Configuração de chaves mobile

- Criado `apps/mobile/app.config.ts` para injetar chaves nativas Google Maps por
  plataforma durante o build Expo.
- Criado `apps/mobile/.env.example` com API, Supabase e chaves Android/iOS;
  nenhum valor real foi guardado no repositório.
- Pendente: depois de gerar os development/preview/production builds EAS,
  recolher os respetivos certificados SHA-1 Android e restringir
  `GOOGLE_MAPS_ANDROID_KEY` ao package `pt.cluberibatejo.app`.

### 2026-09-16 — Perfis EAS para builds mobile

- Criado `apps/mobile/eas.json` com perfis development, preview e production,
  canais separados e distribuição interna para testes.
- Adicionado `expo-dev-client` para testar mapas nativos fora do Expo Go.

### 2026-09-16 — Config plugin nativo de Google Maps

- O Expo Doctor detetou que `react-native-maps` não expõe config plugin próprio.
- Criado `apps/mobile/plugins/withGoogleMaps.js` para injetar as chaves Android
  e iOS no Manifest/Info.plist durante o build EAS.
- `expo config --json` passou; as chaves continuam apenas no `.env`/EAS.
- Projeto EAS ligado manualmente no `app.config.js` com o project ID
  `60279e41-ac9e-4098-bbef-d799f680e64d`, porque o CLI não pode editar uma
  configuração dinâmica automaticamente.
- O build preview iOS reconheceu o projeto; falta configurar variáveis no
  ambiente EAS `preview` e credenciais Apple para distribuição interna.

### 2026-09-17 — Integração dos logotipos finais e modo escuro

**Logotipos (`dde7960`, `8619f92`):**

- A pasta `Logotipo/` já existia com 7 ficheiros finais; foram mapeados para
  os destinos corretos:
  - `Logo3.png` → `apps/web/public/logo-light.png` (horizontal, fundo claro)
  - `Logo.png` → `apps/web/public/logo-dark.png` (horizontal, fundo escuro)
  - `Logo2.png` → `apps/web/public/logo-icon.png`, `app/icon.png`,
    `app/apple-icon.png` (Next.js auto-wires favicon)
  - `Logo6.png` → `apps/web/public/og-image.png`
  - `LogoMobile.png` → `apps/mobile/assets/icon.png` e `adaptive-icon.png`
  - `Logo3.png` → `apps/mobile/assets/splash-icon.png`
- Header, footer, login, registo e admin passaram a usar `<Image>` do Next.js
  com `dark:hidden` / `hidden dark:block` para trocar logo claro/escuro.
- `app.config.js` mobile atualizado: `name: "Clube Daqui"`, slug, scheme,
  bundle IDs, splash e adaptive icon.
- Logo ligeiramente maior: `height: "42px"` no header (era 36px).

**Modo escuro — revisão da sessão anterior:**

- Tokens `--color-cream-100` tornavam-se near-black em dark mode; fix:
  re-scope `html.dark footer { --color-cream-100: #e4eae4 }` para que todas
  as variantes de opacidade no footer resolvam near-white.
- Secções "Descubra por categoria" e "Membros" tinham
  `style={{ background: "#f6f0e4" }}` (inline, não sobreposto por CSS);
  substituídas por `className="bg-cream-100"`.

### 2026-09-17 — Diagnóstico e correção da carga de dados

**Causa raiz identificada:**

- `NEXT_PUBLIC_API_URL=http://localhost:3001` aponta para o servidor NestJS;
  quando este não está em execução, os fetches falham e a app mostra estados
  de erro em vez de dados ou fallback estático.
- `/explorar` mostrava "Não foi possível carregar os lugares" (error state).
- `/conta` ficava sem dados de membro (API status = fallback).

**Solução — rotas Next.js API (commit `457f1ef`):**

Criadas 14 rotas em `apps/web/src/app/api/` que replicam os controladores
NestJS consultando o Supabase diretamente a partir do servidor Next.js. A
autenticação nas rotas protegidas usa os cookies da sessão Supabase (via
`createClient()` do `@/lib/supabase/server`) em vez de tokens Bearer.

- **Públicas:** `businesses/`, `businesses/[slug]/`, `businesses/[slug]/benefits/`,
  `businesses/[slug]/reviews/`, `benefits/`
- **Membro (auth via cookie):** `me/summary/`, `me/savings/`, `me/redemptions/`,
  `me/redemptions/attempt/`, `me/redemptions/[id]/financials/`,
  `me/redemptions/[id]/review/`, `me/influencer/`, `me/referral/`, `me/profile/`

10 páginas/componentes atualizados para usar URLs relativas (`/api/...`) sem
passar tokens Bearer manualmente.

**Arquitectura resultante:**

- A app web é agora autónoma para o fluxo de membro: não precisa do servidor
  NestJS em execução para carregar dados de explorar/conta/parceiro.
- O NestJS continua em `apps/api` para uso futuro (mobile, deployment Vercel).
- As rotas admin no Next.js precisam de `SUPABASE_SERVICE_ROLE_KEY` no
  `apps/web/.env.local` — a chave está atualmente vazia.

**Rotas de parceiro e admin — em implementação:**

- `api/partner/redemptions/preview`, `confirm`, `stats`
- `api/partner-inquiries/`
- `api/admin/*` (stats, businesses, users, influencers, referrals)
- Páginas `parceiros/validar`, `parceiros/dashboard`, `parceiros/page`,
  admin/* actualizadas para usar URLs relativas.

**Nota operacional:**

Para que as rotas admin funcionem, adicionar ao `apps/web/.env.local`:

```
SUPABASE_SERVICE_ROLE_KEY=<service_role_key do painel Supabase>
```

(Project Settings → API → `service_role`)

### Modelo para entradas futuras

```text
### AAAA-MM-DD — Título curto

- Objetivo:
- Alterações:
- Decisões:
- Comandos/testes:
- Bloqueios:
- Próximo passo:
```

### 2026-09-19 — Sessão inválida no botão de adesão

- Objetivo: evitar que um token Supabase antigo bloqueie o checkout Stripe.
- Causa provável: a conta de teste foi removida, mas o navegador ainda mantinha
  a sessão dessa conta; a API rejeita corretamente o token como `Invalid session`.
- Alteração: `CheckoutButton` agora faz `signOut` e redireciona para o registo
  quando o endpoint de checkout responde 401.
- Validação: pendente de teste no browser após limpar a sessão e criar/confirmar
  novamente o utilizador.
- Próximo passo: fazer logout/limpar os dados do site, registar o utilizador de
  novo, confirmar o email e testar o botão “Aderir por 59 €”.

### 2026-09-19 — Confirmação de email e Price ID Stripe

- Diagnóstico: `price_prod_...` é um Product ID incorretamente prefixado; o
  Stripe exige o Price ID real, que começa por `price_` e é obtido no preço
  associado ao produto.
- Alterações: validação da configuração rejeita `price_prod_...`; o checkout
  devolve uma mensagem orientadora em vez do erro técnico bruto; o registo
  passou a permitir reenviar o email de confirmação.
- Validação: `npm run typecheck --workspace apps/api` e `npm run typecheck --workspace apps/web` passaram.
- Bloqueio operacional: é necessário substituir `STRIPE_PRICE_ID` na Vercel
  pelo Price ID correto e fazer novo deploy. Links antigos de confirmação podem
  estar expirados ou já utilizados; deve ser usado o email mais recente.

### 2026-09-19 — Remoção do utilizador de teste

- Pedido: apagar `maxwellsanrosa@gmail.com`, confirmado pelo utilizador como
  conta exclusivamente de teste.
- Ação: removidos os registos associados de memberships, payments, referrals,
  redemptions, reviews, dados financeiros e perfil; depois removido o utilizador
  de `auth.users`.
- Verificação: `auth.users`, `profiles`, `memberships`, `payments` e
  `redemptions` ficaram com zero registos para este utilizador.

- A conta foi recriada durante os testes e removida novamente em 2026-09-19;
  a verificação final confirmou zero registos em `auth.users` e `profiles`.

### 2026-09-19 — Diagnóstico dos links de confirmação

- Causa provável: o template padrão de confirmação do Supabase usa o fluxo
  implícito com token no fragmento da URL, enquanto a web usa SSR/PKCE.
- O callback da aplicação já aceita `code` e `token_hash`; para o fluxo SSR é
  necessário configurar o template **Confirm signup** para apontar para
  `/auth/callback?token_hash={{ .TokenHash }}&type=email`.
- Também é necessário autorizar `https://clube-ribatejo-web.vercel.app/auth/callback`
  em Authentication → URL Configuration → Redirect URLs.
- Próximo passo: guardar o template/configuração, aguardar o limite de envio do
  Supabase e testar apenas o email de confirmação mais recente.

- Correção adicional: o callback `/auth/callback` passou a ser executado no
  browser e aceita os formatos `code`, `token_hash` e tokens no fragmento da
  URL, cobrindo templates padrão e templates SSR do Supabase.
- Validação: `npm run typecheck --workspace apps/web` passou após regenerar o
  cache `.next`.

- A conta de teste foi removida novamente em 2026-09-19 após novo ciclo de
  validação; confirmação final: zero registos em `auth.users` e `profiles`.

- A conta de teste e a adesão ativa foram removidas novamente em 2026-09-19
  para repetir o fluxo completo de registo e pagamento; verificação final sem
  utilizador nem perfil associado.

- A conta de teste foi removida mais uma vez em 2026-09-19 antes de repetir o
  checkout com o `WEB_URL` de produção corrigido; verificação final: zero em
  `auth.users` e `profiles`.

### 2026-09-19 — Proteção do redirect Stripe em produção

- Problema: o Checkout continuava a gerar `localhost:3000` quando o deployment
  da API ainda tinha `WEB_URL` antigo ou configurado no ambiente errado.
- Alteração: se um pedido vier do domínio oficial da web e `WEB_URL` estiver
  acidentalmente em localhost, o backend usa o origin oficial para o
  `success_url`/`cancel_url` dessa sessão.
- Validação: `npm run typecheck --workspace apps/api` passou.

- A conta `maxwellsanrosa@gmail.com` foi removida novamente em 2026-09-19 para
  repetir o fluxo após o novo deploy; confirmação final: zero em `auth.users` e
  `profiles`.

### 2026-09-19 — Fecho da sessão Stripe/Auth

- Resultado: o fluxo completo de registo, confirmação de email e pagamento
  Stripe em modo de teste foi validado com sucesso.
- Correções concluídas: callback de confirmação compatível com `code`,
  `token_hash` e fragmento; página protegida por `Suspense`; Price ID Stripe
  validado; redirect de Checkout protegido contra `localhost` em produção.
- Configuração operacional: `WEB_URL` deve permanecer como
  `https://clube-ribatejo-web.vercel.app` no ambiente Production da API; o
  webhook ativo é `https://clube-ribatejo-api.vercel.app/api/payments/webhook`.
- Estado dos testes: a conta `maxwellsanrosa@gmail.com` foi removida após a
  validação, sem dados de teste pendentes.
- Próxima sessão: continuar as melhorias do produto a partir do checklist,
  começando por rever o fluxo pós-pagamento e a experiência da área de membro.

### 2026-09-21 — Renomeação técnica para ClubeDaqui

- GitHub: repositório renomeado de `ClubeRibatejo` para `ClubeDaqui`; remote
  local atualizado para `https://github.com/Maxwellsan91/ClubeDaqui.git`.
- Vercel: projetos renomeados para `clube-daqui-web` e `clube-daqui-api`.
- Domínios: a Vercel manteve os aliases públicos existentes
  (`clube-ribatejo-web.vercel.app` e `clube-ribatejo-api.vercel.app`), evitando
  quebra imediata de Supabase, Stripe, Google Maps e variáveis de ambiente.
- Documentação: README alinhado com a marca Clube Daqui e os nomes atuais dos
  workspaces.

### 2026-09-21 — Migração dos domínios Vercel

- Domínios novos configurados pelo utilizador:
  `clube-daqui-web.vercel.app` e `clube-daqui-api.vercel.app`.
- Código atualizado: CORS da API aceita o novo frontend; o fallback do checkout
  reconhece o novo origin; plano mobile e README usam o novo domínio da API.
- Configuração externa pendente: atualizar `NEXT_PUBLIC_API_URL` no projeto
  web, `WEB_URL` no projeto API, Redirect URLs/Site URL do Supabase, endpoint
  do webhook Stripe e restrições de website do Google Maps.
- Validação: `npm run typecheck --workspace apps/api` passou.
- Decisão temporária: as chaves Web do Google Maps permanecem sem restrições
  durante os testes; configurar restrições de domínio e API antes da publicação
  definitiva.

- A conta de teste `maxwellsanrosa@gmail.com` foi removida novamente em
  2026-09-21 para novo teste do fluxo completo; verificação final: zero em
  `auth.users` e `profiles`.

- A conta parceira de teste `aadega@mail.com` foi identificada como `PARTNER`
  ativa e recebeu uma password temporária para validação manual; a password não
  é guardada neste ficheiro.

### 2026-09-19 — Cadastro encaminha diretamente para pagamento

- Objetivo: eliminar o segundo clique no `/clube` e tornar o percurso uniforme
  a partir de qualquer formulário de registo.
- Alterações: novo `/checkout` inicia o Checkout Stripe automaticamente; o
  registo usa `/checkout` como destino padrão e preserva esse destino após a
  confirmação do email; o botão de adesão aponta para o mesmo fluxo.
- Resultado esperado: cadastro → confirmação de email (quando exigida) →
  Checkout Stripe → `/conta?payment=success`.
- Validação: typecheck web e API passaram.

### 2026-09-21 — Preparação de novo teste do fluxo

- Removida a conta de teste `maxwellsanrosa@gmail.com` e os dados associados
  (adesão, pagamentos, resgates, avaliações e referências).
- A sessão OAuth do conector Supabase precisou ser renovada antes da operação.
- Verificação final: zero registos em `auth.users` e `profiles` para a conta.

### 2026-09-21 — Confirmação de email encaminha para pagamento

- Ajuste: quando uma confirmação de registo não traz `next`, o callback agora
  usa `/checkout` como destino padrão para os tipos `signup` e `email`.
- Resultado esperado: confirmar email → abrir automaticamente o Checkout Stripe;
  `/conta` continua reservado para o retorno após pagamento.
- Validação: `npm run typecheck --workspace apps/web` passou.

- A conta `maxwellsanrosa@gmail.com` foi removida novamente em 2026-09-21 para
  repetir o fluxo após o ajuste; confirmação final: zero em `auth.users` e
  `profiles`.

### 2026-09-21 — Sheet de resgate responsivo no mobile

- Problema: ao preencher valores da visita e avaliação, o bottom sheet podia
  exceder a altura do viewport e deslocar a página.
- Alteração: sheet limitado à altura da viewport (`100dvh`), com overflow e
  overscroll controlados internamente; scroll do `html` e `body` bloqueado
  enquanto está aberto; conteúdo com largura máxima para evitar deslocamento
  horizontal.
- Validação: `npm run typecheck --workspace apps/web` passou.

### 2026-09-21 — Sheet de resgate em ecrã inteiro no mobile

- Refinamento: no mobile, o painel de valores e feedback passou a ocupar toda a
  viewport (`100dvh`) e a página de fundo permanece fixa; o scroll, quando
  necessário, acontece apenas dentro do painel.
- Em ecrãs maiores, foi preservado o comportamento de bottom sheet para não
  alterar a experiência desktop.
- Validação: `npm run typecheck --workspace apps/web` e `git diff --check`
  passaram.

### 2026-09-21 — Limpeza da conta de teste para novo fluxo

- Removida novamente a conta de teste `maxwellsanrosa@gmail.com`, incluindo os
  registos associados de adesão, pagamentos, resgates e dados financeiros.
- Verificação final no Supabase: `auth.users`, `profiles` e `memberships` sem
  registos para essa conta.

### 2026-09-19 — Correção do build do callback

- Causa: a página `/auth/callback` usava `useSearchParams()` diretamente numa
  página prerenderizada, exigindo um limite `Suspense` no Next.js.
- Alteração: separado o conteúdo do callback e envolvido em `Suspense` com
  fallback de confirmação.
- Validação: `npm run typecheck --workspace apps/web` passou.

### 2026-09-28 — Primeiro vídeo promocional com o plugin Brag

- Adicionado e testado o plugin local `brag@brag` (marketplace
  `latent-spaces/brag`) para analisar o produto e gerar um vídeo promocional.
- Criada a composição Hyperframes em `brag-output-2026-09-28-114007/`, baseada
  no fluxo real de descoberta do Clube Daqui, sem dados pessoais, segredos ou
  conteúdo de contas de teste.
- Resultado: `brag.mp4` em 1920x1080, 20 segundos, com áudio AAC e capa
  `brag-poster.jpg`; a composição passou no `hyperframes check` sem erros de
  lint/runtime, mantendo apenas avisos de edição do Studio sobre subcomposições.

### 2026-09-28 — Auditoria de segurança defensiva

- Foi feita uma revisão read-only de `apps/web`, `apps/api`, migrations
  Supabase e configuração de dependências. Confirmados como presentes:
  assinatura de webhooks Stripe, idempotência de pagamentos/faturação, guards
  de membro/parceiro/admin, RLS nas tabelas principais, `search_path` fixo nas
  funções `SECURITY DEFINER`, API key do InvoiceXpress apenas no backend e
  headers básicos de segurança.
- Riscos a tratar antes de produção: migrar o rate limit em memória para uma
  solução distribuída, aplicar `ValidationPipe`/DTOs estritos, proteger e
  monitorizar o formulário público de parceiros, rever uso de service-role em
  operações de membro, configurar CSP/HSTS no ambiente final, testar grants e
  RLS no projeto Supabase remoto e atualizar dependências móveis sinalizadas
  pelo `npm audit`.
- Validação local: `npm run typecheck` passou. `npm audit --omit=dev` reportou
  18 vulnerabilidades transitivas (2 altas, 16 moderadas), sobretudo na cadeia
  Expo/PostCSS; o teste da API ficou bloqueado pelo limite de sockets do
  ambiente (`tsx`/`listen EPERM`), sem alteração de código.

### 2026-09-28 — Planeamento de reforço de segurança

- Criado `docs/SECURITY_HARDENING_PLAN.md` com o plano faseado para bloquear
  abuso, reduzir privilégios, validar pagamentos/faturação, testar RLS,
  atualizar dependências e preparar o release gate de segurança.
- A ordem acordada começa por baseline, DTOs/rate limiting e autorização antes
  de alterações de dependências ou lançamento público.

### 2026-09-28 — Início da Fase 1 de segurança

- Adicionado `ZodValidationPipe` para validação runtime de bodies.
- O endpoint público `POST /api/partner-inquiries` passou a aceitar apenas os
  três campos esperados, com trim, limites de tamanho e rejeição de campos
  desconhecidos.
- Validação: `npm run typecheck --workspace @clube-daqui/api`,
  `npm run lint --workspace @clube-daqui/api` e `git diff --check` passaram.
- Próximo passo: substituir o rate limit em memória por um mecanismo
  distribuído e aplicar o mesmo padrão de DTO/validation aos restantes
  endpoints.

### 2026-09-28 — Rate limiting distribuído iniciado

- Criada a migration `20260928130000_distributed_rate_limits.sql` com tabela e
  função PostgreSQL protegida para contagem atómica por janela.
- O middleware NestJS deixou de depender apenas de um `Map` local: endpoints
  POST sensíveis consultam a RPC partilhada usando uma chave SHA-256 de IP e
  caminho, sem guardar o IP em claro.
- Em produção, se o backend de rate limiting estiver indisponível, o endpoint
  protegido responde 503 em vez de permitir abuso silenciosamente; em
  desenvolvimento mantém fallback permissivo para facilitar o trabalho local.
- Validação: typecheck, lint da API e `git diff --check` passaram. A migration
  ainda precisa de ser aplicada/testada numa branch Supabase antes do deploy.

### 2026-09-28 — Migration de rate limiting aplicada no Supabase

- A sessão OAuth do MCP Supabase foi renovada e a migration
  `distributed_rate_limits` foi aplicada no projeto remoto.
- Verificação remota concluída: a tabela `public.api_rate_limits` e a função
  `public.consume_api_rate_limit(text,integer,integer)` existem; não havia
  chaves de rate limit armazenadas antes do primeiro uso.
- O próximo deploy da API deve incluir o código que chama esta RPC; até esse
  deploy, o rate limiting distribuído permanece inativo na versão publicada.

### 2026-09-29 — Teste de endpoints e correção do rate limit do checkout

- Produção verificada: `GET /api/health` respondeu 200, o preflight CORS da
  web respondeu 204 e `POST /api/payments/checkout` sem Bearer respondeu 401.
- O primeiro teste de 35 pedidos sem autenticação revelou que o checkout não
  estava incluído na lista de rotas limitadas; todos os pedidos ficaram em 401.
- Corrigido o middleware para incluir `payments/checkout`; typecheck e lint da
  API passaram. Commit publicado: `096e812`.
- Após o deploy, novos pedidos sem autenticação ao checkout responderam 429,
  confirmando que o rate limiting distribuído está ativo; não foram criados
  pagamentos. A consulta posterior ao MCP Supabase perdeu a sessão OAuth, pelo
  que a contagem interna da tabela não foi lida nesta verificação.

### 2026-09-29 — Validação runtime dos endpoints autenticados

- Adicionados schemas Zod estritos para perfil, valores de poupança, tentativa de
  resgate, avaliação e códigos de validação do parceiro.
- Adicionada validação runtime aos endpoints admin de alteração de estado,
  perfil e role de utilizadores; campos desconhecidos e formatos inválidos são
  rejeitados antes da lógica de negócio.
- Validação local: typecheck, lint da API e `git diff --check` passaram.
- Ainda pendente: DTOs dos endpoints administrativos de negócios, influencers e
  referrals, seguidos por testes de autorização 401/403.

### 2026-09-29 — Validação runtime dos endpoints administrativos

- Aplicados schemas Zod estritos a promoção de influencers, criação/edição de
  negócios, edição completa de negócios, referrals e criação/edição de
  influencers.
- Foram adicionados limites de texto, percentagens de comissão, slugs, URLs,
  coordenadas, horários, dias da semana e estados permitidos.
- Validação: typecheck, lint da API e `git diff --check` passaram.
- Próximo passo: criar testes automatizados 401/403 por role e cobrir casos
  negativos dos novos schemas antes do próximo commit/deploy.

### 2026-09-29 — Testes automatizados de segurança

- Criado `apps/api/src/security.spec.ts` com testes para payloads estritos do
  `ZodValidationPipe` e para os guards MEMBER, PARTNER e ADMIN, incluindo
  cenários 401/403 e sessão válida.
- A suite da API passou: 17 testes, 0 falhas. O script `npm test` agora inclui
  estes testes de segurança juntamente com pagamentos e faturação.
- Typecheck, lint da API e `git diff --check` também passaram.

### 2026-09-29 — Deploy da validação e testes de autorização

- Commit `b8024fa` publicado em `main` com os schemas Zod administrativos e os
  testes automatizados de segurança.
- Após o deploy, `GET /api/health` respondeu 200; `/api/admin/stats` e
  `/api/me/profile` sem autenticação responderam 401, sem criar dados.
- O header `X-Powered-By: Express` continua visível na API e fica registado
  como melhoria menor pendente.

### 2026-09-29 — Remoção do fingerprint Express

- Adicionado `disable("x-powered-by")` no adapter HTTP e remoção explícita do
  header em cada resposta, cobrindo o handler serverless da Vercel.
- Commit `0d6c2f1` publicado. Após o deploy, `/api/health` manteve 200 e os
  headers de segurança, sem retornar `X-Powered-By`.

### 2026-09-29 — Redução de privilégio no guard admin

- O `AdminAuthGuard` passou a consultar `profiles` com o cliente associado ao
  Bearer token, usando RLS, em vez de `createAdminClient()`/service-role.
- O service-role continua reservado para operações administrativas efetivas,
  webhooks, faturação e rate limiting distribuído.
- Typecheck, lint e os 17 testes da API passaram.

### 2026-09-29 — PDF fiscal com leitura protegida por RLS

- `InvoicingService.getPdf` passou a ler o documento com o cliente autenticado
  do membro quando recebe o Bearer token; a query continua limitada ao `user_id`.
- O `service_role` ficou apenas para atualizar a cache `pdf_url` depois de o
  documento já ter sido autorizado e para os fluxos internos/admin.
- O controller de documentos fiscais passou o token autenticado para o serviço.
- Typecheck, lint e os 17 testes da API passaram.

### 2026-09-29 — Skill de design frontend instalada

- Confirmado no repositório oficial que `design-taste-frontend` é gratuito e
  open source sob licença MIT; patrocínios e APIs externas mencionados pelo
  autor são opcionais e não são necessários para usar a skill.
- Executado `npx skills add https://github.com/Leonxlnx/taste-skill --skill
  "design-taste-frontend"`; a instalação terminou com código 0.
- Criados `.agents/skills/design-taste-frontend/SKILL.md` e
  `skills-lock.json`, que fixa a origem e o hash do conteúdo instalado.
- O instalador reportou a skill como segura, com zero alertas no Socket e risco
  baixo no Snyk; o conteúdo deve ainda ser revisto antes de cada aplicação,
  pois as skills executam com as permissões do agente.
- A versão instalada é a v2, atualmente identificada pelo autor como
  experimental. Próximo passo: fazer uma auditoria visual antes de alterar a
  homepage, sem aplicar automaticamente regras incompatíveis com a marca.

### 2026-09-29 — Primeira evolução visual da homepage

- Aplicada a skill `design-taste-frontend` em modo redesign-preserve, com
  direção `VARIANCE 7 / MOTION 5 / DENSITY 4` e manutenção das rotas, navegação,
  logotipo, paleta olive/wine e preço existentes.
- Gerada com a ferramenta integrada uma fotografia hero original inspirada no
  Ribatejo, sem texto, marcas ou pessoas identificáveis. O ativo final foi
  guardado em `apps/web/public/hero-ribatejo-v2.jpg` e comprimido de 2,4 MB para
  cerca de 486 KB; o PNG intermédio foi removido.
- Hero recomposto com `next/image`, prioridade LCP, altura `100dvh`, mensagem
  mais direta e animações de entrada protegidas por `prefers-reduced-motion`.
- As secções de processo e categorias passaram a composições assimétricas; a
  CTA de adesão foi simplificada e os números/testemunhos não verificáveis foram
  removidos.
- O parallax baseado em listener global de scroll foi removido. O footer passou
  a usar rótulos mais discretos, reduzindo repetição visual.
- Validação: typecheck e lint dos ficheiros alterados passaram;
  `git diff --check` passou. O build Webpack de produção terminou com sucesso.
  O build Turbopack continua bloqueado pelo erro conhecido de binding de porta
  (`Operation not permitted`) do ambiente, sem indicar falha no código.
- O lint global continua bloqueado por dois erros preexistentes em
  `registar/page.tsx` e `checkout-button.tsx`, além de avisos de hooks fora do
  escopo desta alteração.
- A integração oficial Figma foi identificada nesta etapa e ficou preparada
  para autenticação; a ligação e a importação foram concluídas na tarefa
  seguinte, registada abaixo.

### 2026-09-29 — Figma ligado e homepage desktop importada

- Ligação oficial ao Figma validada para a conta configurada pelo utilizador;
  criado o ficheiro `Clube Daqui - Homepage` sem guardar credenciais no projeto.
- A homepage local foi capturada como camadas e frames editáveis. A captura
  final usa o breakpoint desktop de 1440 px e ficou organizada na página
  `Homepage`, frame `Homepage / Desktop / 1440`.
- As capturas intermédias de tablet, scroll parcial e animações ocultas foram
  removidas; a renderização final foi conferida por screenshot e contém hero,
  processo, categorias, parceiros, CTAs e footer.
- O script de captura, a exceção CSP e a desativação temporária das animações
  foram totalmente removidos do código após a importação.
- Limitação observada: imagens externas usadas como `background-image` a partir
  do Unsplash não foram incorporadas na captura; o hero local foi importado.
  Próximo passo: substituir esses placeholders por ativos próprios e, depois,
  estruturar tokens/componentes reutilizáveis e variantes mobile no Figma.

### 2026-09-30 — Rede real na homepage

- Removida a lista estática de nove parceiros e respetivas fotografias
  genéricas da homepage. O carrossel passa a consumir `/api/businesses` e cada
  cartão aponta para a ficha real pelo respetivo `slug`.
- Fotografias são mostradas apenas quando a API fornece `imageUrl`; na ausência
  de um ativo autorizado, o cartão apresenta `Fotografia em breve` em vez de
  associar uma imagem genérica ao estabelecimento.
- Adicionados controlos anterior/seguinte no desktop e estados acessíveis de
  carregamento, catálogo vazio, erro e repetição do pedido. O scroll horizontal
  por toque permanece disponível no mobile.
- Validação: Prettier, typecheck e ESLint do ficheiro alterado passaram;
  `next build --webpack` terminou com sucesso. Mantêm-se os avisos conhecidos
  de `middleware`, `metadataBase` e timezone do `next-intl`.

### 2026-09-30 — Ficheiro Figma correto recuperado

- Confirmado que o primeiro link partilhado (`Untitled`) continha apenas a
  página vazia `Page 1`; nenhuma alteração ou captura foi persistida nesse
  ficheiro.
- Recuperado e validado o ficheiro correto `Clube Daqui - Homepage`, com
  `fileKey` `7Mq3uG2D0TdFlIMy6c92wV` e frame
  `Homepage / Desktop / 1440` (`7:2`, 1440 × 4091 px).
- A estrutura e a renderização do frame foram verificadas: hero, processo,
  categorias, rede, CTAs e footer estão presentes e editáveis.
- Preparada a continuação com tokens locais e componentes reutilizáveis
  (botões e cartão de estabelecimento), seguida da variante mobile.
- A primeira chamada de descoberta dessa etapa foi bloqueada pelo limite de
  chamadas MCP do plano Figma Starter. Nenhuma mutação foi feita no Figma e o
  código da aplicação permaneceu inalterado.

### 2026-09-30 — Pesquisa funcional no hero

- A evolução visual continuou diretamente no código, sem dependência do Figma.
- O hero passou a incluir um formulário de pesquisa compacto e acessível, com
  rótulo visível, submissão GET para `/explorar?q=...` e CTA secundária para o
  Clube.
- `/explorar` passou a inicializar a pesquisa pelo parâmetro `q` e o filtro
  pelos valores válidos de `categoria`; os links Comer, Dormir e Lazer da
  homepage passam assim a abrir o catálogo já filtrado.
- Adicionado um fallback estrutural de carregamento para o boundary de
  `useSearchParams`, mantendo o layout estável durante a resolução da URL.
- O formulário do hero usa tokens claros isolados para não herdar o fundo de
  input do modo escuro e manter contraste legível sobre a fotografia.
- Validação: Prettier dos três ficheiros alterados, ESLint direcionado e
  typecheck do workspace Web passaram. `next build --webpack` terminou com
  sucesso; mantêm-se apenas os avisos conhecidos de `middleware`,
  `metadataBase` e fallback de ambiente do `next-intl`.

### 2026-09-30 — Homepage priorizada para mobile

- Hero reduzido para `88svh` como altura mínima em mobile, com menos espaço
  superior e escala tipográfica mais contida; em ecrãs maiores mantém a altura
  ligada ao viewport desktop.
- As categorias Comer, Dormir e Lazer passaram de uma coluna longa para uma
  prateleira horizontal com scroll-snap e indicação visual pelo próximo cartão
  parcialmente visível. A grelha assimétrica existente mantém-se a partir de
  `md`.
- Navegação inferior recebeu um fundo discreto sob o separador ativo, rótulos
  inativos mais legíveis e feedback tátil ao toque, preservando a barra fixa e
  a área segura do dispositivo.
- Validação: Prettier, ESLint direcionado e typecheck Web passaram;
  `git diff --check` passou. Não foi executado teste automatizado nem build;
  a sessão atual validou a tipagem e lint dos componentes alterados.

### 2026-09-30 — Ficha do estabelecimento refinada para mobile

- Hero passou a reservar mais presença à fotografia e integra nome, categoria
  e localidade numa sobreposição com gradiente para manter contraste.
- A identidade repetida por avatar/monograma foi retirada; morada, faixa de
  preço e avaliação ficam agrupadas na primeira secção, com botão “Como
  chegar” de pelo menos 44 px de altura.
- Mantidos todos os dados factuais, benefício, contacto e mapa; o layout da
  ficha desktop continua com a sua coluna lateral.
- A direção visual foi orientada pela skill `design-taste-frontend`, aplicada
  como critério de auditoria e não como template fixo.
- Validação: Prettier, ESLint direcionado, typecheck Web e `git diff --check`
  passaram. Não foi executado build nem validação visual num viewport real.

### 2026-10-01 — Revisão da ficha mobile

- A revisão dos elementos fixos encontrou que a faixa “Usar benefício” usava
  `bottom-16` mesmo em dispositivos com área segura inferior. Em iPhones, esse
  posicionamento podia sobrepor o espaço reservado pela navegação inferior.
- As variantes autenticada e não autenticada passaram a posicionar a faixa em
  `calc(4rem + env(safe-area-inset-bottom))` no mobile; a partir de `sm`, a faixa
  continua no fundo do viewport, sem navegação inferior.
- ESLint direcionado ao componente, Prettier, typecheck Web e `git diff --check`
  passaram. O comando geral de lint continua a falhar nos erros preexistentes de
  `registar/page.tsx` e `checkout-button.tsx`.
- Não foi possível validar num dispositivo/viewport real nesta sessão; essa
  confirmação visual permanece como próximo passo.

### 2026-10-01 — Antevisão da área de membro na homepage

- A página pública do Town4Two apresenta uma imagem da aplicação acompanhada
  por uma explicação curta do fluxo; a homepage do Clube Daqui passou a usar uma
  secção editorial própria para tornar a experiência do membro mais visível.
- Criada uma composição responsiva de telemóvel em React/CSS com marca, saudação,
  categorias e navegação de quatro separadores alinhada com a app.
  A antevisão foi rotulada claramente e inicialmente não apresentava métricas
  ou estados de conta fictícios.
- A cópia descreve descoberta, utilizações, poupanças e avaliações existentes
  na área de membro. As imagens de categoria reutilizam os ativos visuais já
  presentes na homepage.
- Validação: ESLint direcionado, Prettier, typecheck Web e `git diff --check`
  passaram. Capturas Chrome mobile e desktop confirmaram o enquadramento da
  secção, antes da alteração seguinte para mostrar valores simulados.

### 2026-10-01 — Simulação de adesão ativa e movimento no mockup

- A pedido do utilizador, a antevisão passou a representar uma membro com seis
  utilizações, 124,00 € de poupanças acumuladas e uma adesão anual de 59,90 €,
  resultando em saldo ilustrativo positivo de 64,10 €.
- A cópia e o rótulo “Adesão ativa” identificam os valores como simulação, sem
  os apresentar como resultados reais de membros.
- Adicionada flutuação vertical suave de seis segundos ao telemóvel, respeitando
  `prefers-reduced-motion`.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.
- Capturas Chrome mobile (390 px) e desktop (1440 px) confirmaram o cartão,
  os valores e o enquadramento responsivo. O servidor de desenvolvimento web
  ficou ativo em `http://localhost:3000` a pedido do utilizador.


### 2026-10-01 — Conteúdo visível no telemóvel da homepage

- O iframe da rota protegida `/conta` era redirecionado pelo middleware e
  deixava o ecrã do telemóvel branco. A tentativa de exceção de autenticação
  foi removida.
- O telemóvel agora renderiza diretamente os componentes reais `SavingsOverview`
  e `SavingsByCategory` usados na área de membro, com o perfil Ana e seis
  utilizações demonstrativas (124,00 € poupados; saldo de 64,10 € após a
  adesão anual de 59,90 €). Não depende de iframe, sessão, API ou rede.
- ESLint dirigido aos componentes usados, Prettier, typecheck Web e
  `git diff --check` passaram. Falta confirmar a renderização visual no browser.


### 2026-10-01 — Secção “Veja como funciona a app”

- Removida a frase “Interface real da área de membro; perfil e valores
  ilustrativos.”; a natureza demonstrativa dos valores permanece explícita na
  nota curta junto dos passos.
- A secção ganhou título orientado à app e três passos concretos: encontrar um
  parceiro, consultar condições do benefício e acompanhar poupanças. A lista
  editorial acompanha no desktop e mobile a visualização do membro no telefone.
- A estrutura segue a ideia didática da secção “Veja como funciona a app” da
  Town4Two, com linguagem e visual próprios do Clube Daqui.
- Prettier, ESLint direcionado, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Secção de lugares na homepage

- O título genérico foi substituído por “Descubra o Ribatejo, um lugar de cada
  vez.” e uma introdução que evoca planos locais sem alegar parceiros ou
  condições que não estejam confirmados.
- Cartões do catálogo passaram a usar fotografia em destaque com gradiente,
  categoria, localidade e seta; entradas sem foto recebem fundo gráfico com as
  cores da marca, sem fotografia fictícia. Scroll-snap e controlos circulares
  mantêm a navegação clara em mobile e desktop.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Carrossel inspirado em referência Dribbble

- A secção de lugares passou de uma fila horizontal de cartões equivalentes
  para um carrossel centrado: cartão ativo em destaque, cartões adjacentes
  parcialmente visíveis, encaixe central ao deslizar, setas e posição/progresso.
- Aplicada a composição ao catálogo real; não foram copiados ativos nem conteúdo
  da referência visual.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Ajuste visual do carrossel à referência

- A inspeção da imagem da referência mostrou um carrossel assimétrico: uma
  fotografia larga em destaque, cartões adjacentes estreitos, fundo verde/azul
  profundo e seta circular sobre a transição entre cartões. O primeiro ajuste
  tinha apenas cartões centrados de dimensões próximas e não correspondia à
  composição enviada.
- A secção agora usa cartões com largura responsiva conforme o foco, imagens
  em ecrã cheio, seta circular sobreposta e indicadores claros. Quando o
  catálogo não tem fotografia, usa uma imagem genérica da categoria com a
  indicação “Imagem ilustrativa”.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram;
  captura local do browser indisponível nesta sessão.


### 2026-10-01 — Variedade nas imagens genéricas do carrossel

- Para cartões sem fotografia do catálogo, as imagens de exemplo agora alternam
  entre as categorias Comer, Dormir e Lazer, com a categoria indicada junto à
  marca “Imagem ilustrativa”. Fotografias próprias continuam a prevalecer.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Homepage orientada a captar parceiros

- O bloco de adesão anual do membro e a chamada B2B repetida no rodapé foram
  consolidados num único bloco de captação de parceiros logo após o catálogo.
- A proposta destaca visibilidade local, definição do benefício e validação de
  utilizações; CTA e link secundário levam à página `/parceiros`, cujo formulário
  funcional já existia. Preço/benefícios do membro continuam disponíveis na
  página própria e na navegação.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Imagem e motion na chamada para parceiros

- O bloco de captação ganhou uma fotografia local já existente no projeto,
  aplicada como fundo ilustrativo à área dos passos, com gradiente escuro para
  preservar a leitura do texto.
- Adicionados movimento lento de escala/deslocamento à fotografia e rotação
  subtil dos círculos decorativos. As animações só correm quando o utilizador
  não pediu redução de movimento; a regra global de redução mantém-se.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Revisão de cores e modo escuro da homepage

- Revisão estática identificou contrastes insuficientes nos textos com opacidade
  `cream-100/*` em superfícies escuras; no tema dark, o token `cream-100` muda
  para verde escuro. O conteúdo do mockup de membro combina ainda fundo claro
  fixo com tokens que se tornam claros no modo dark.
- A seleção de idioma no footer usa `bg-cream-50 text-olive-900`; no dark ambos
  resolvem para quase branco, reduzindo o contraste do estado selecionado.
- Homepage e widgets referem `gold-400`/`gold-300`, mas o tema só define
  `--color-gold-500`; esses acentos não têm utilitários CSS gerados.
- Painéis de marca escuros agora mantêm texto claro nos dois temas; a prévia
  dentro do telefone mantém uma paleta clara própria. Os cartões dos passos
  ganham superfície legível no modo dark.
- Definidos os tokens `gold-300` e `gold-400`; o estado vazio/erro do carrossel
  usa texto claro e links dourados sobre o fundo escuro. O idioma ativo no
  footer recebeu fundo dourado contrastante e o copyright passou a usar maior
  opacidade.
- Prettier, ESLint direcionado, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Ajustes mobile da homepage

- Reduzido o espaço vertical da secção de membro em mobile sem alterar a
  composição em desktop.
- A identificação da chamada para parceiros passa a empilhar texto e selo em
  ecrãs estreitos; o bloco fotográfico também ganhou altura e padding menores.
- O footer permite quebra segura da linha de copyright/controles. O seletor de
  tema mostra um controlo compacto com ícone em mobile, mantendo o rótulo em
  ecrãs maiores; os botões de idioma passaram a ter alvos de toque maiores.
- Prettier, ESLint direcionado, typecheck Web e `git diff --check` passaram.
- Não foi executada captura visual num viewport real nesta tarefa.


### 2026-10-01 — Login ao iniciar uso de benefício

- O CTA desktop antes tentava iniciar o resgate sem sessão e mostrava uma falha;
  a barra mobile encaminhava para registo em vez de login.
- Ambos agora encaminham para `/entrar` com `redirectTo` para a ficha atual. O
  fluxo de login já valida o destino e devolve o membro à ficha após autenticar.
- ESLint direcionado, Prettier, typecheck Web e `git diff --check` passaram.


### 2026-10-01 — Texto de adesão na página de login

- Removida a indicação incorreta de que era possível criar uma conta gratuita.
  A página agora pergunta se a pessoa ainda não tem adesão e encaminha para
  `/clube` com a chamada “Faça a sua adesão ao Clube agora.”
- Prettier, ESLint direcionado, typecheck Web e `git diff --check` passaram.


### 2026-12-16 — Preço de 59 € no cálculo das comissões

- As comissões de influenciadores (administração e área do influenciador) e a
  receita estimada do painel usavam 24 €; passam a usar 59 €.
- O preço fica numa só constante, `apps/api/src/common/membership-price.ts`,
  partilhada com os pagamentos. Textos do painel de administração atualizados.
- Pendente: as referências continuam a ser validadas apenas pelo prazo de 15
  dias, sem confirmar o pagamento da adesão.
