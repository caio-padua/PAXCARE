# PAXCARE — mapa completo do site, arquitetura e pontos de conexão com Replit/Manager

**Data da auditoria:** 14 de dezembro de 2026  
**Público deste documento:** Dr. Caio, Replit/Manager, Lovable e demais assistentes que participem da arquitetura.  
**Escopo:** o que existe no site, como ele foi desenhado, por onde cada público entra, quais dados cada tela manipula e onde o Manager poderá se conectar. Nenhum endpoint futuro descrito aqui deve ser interpretado como já implementado.

---

## 1. Links oficiais e verificação de publicação

### Site

- **Domínio principal:** https://paxcare.com.br
- **Domínio com www:** https://www.paxcare.com.br — redireciona para o domínio principal.
- **Endereço Lovable:** https://paxcare.lovable.app — redireciona para o domínio principal.
- **Área médica pública:** https://paxcare.com.br/medicos

### Código e kit PAXPHARMA

- **Repositório público:** https://github.com/caio-padua/PAXCARE
- **Branch:** `main`
- **Kit PAXPHARMA:** https://github.com/caio-padua/PAXCARE/tree/main/docs/PAXPHARMA-kit
- **Este mapa no repositório:** https://github.com/caio-padua/PAXCARE/blob/main/docs/PAXCARE-mapa-completo-Replit.md

### Evidências verificadas

Na verificação de origem, o site e o repositório estavam no commit `57482e5dcd888b986e59ecf863bba07bf2badbb5`, com o kit PAXPHARMA presente. O domínio principal e as duas páginas públicas responderam HTTP 200. A página principal e `/medicos` renderizaram sem erros de console, sem exceções de execução e sem rolagem horizontal indevida em desktop e em viewport móvel de 390 px.

O kit contém:

1. `00-LEIA-PRIMEIRO.md`;
2. `01-PROMPT-PARA-COLAR.md`;
3. `02-IDENTIDADE-VISUAL-PAXPHARMA.md`;
4. `03-TOKENS-PAXPHARMA.css`;
5. `04-REFERENCIAS-PAXCARE-GITHUB.md`;
6. `05-briefing-estrategico.md`;
7. `referencias-paxcare/` com referências reais de estilos e componentes.

---

## 2. O que é o PAXCARE e como ele deve nascer

O **PAXCARE é B2C: o aplicativo do cliente e paciente**. Sua função central é dar à pessoa um cofre de saúde portátil, organizado e controlado por ela. A proposta é que exames, laudos, documentos, evolução, rotina, protocolos e registros acompanhem o paciente em consultas, viagens, atendimentos na rede pública ou no exterior.

O paciente deve poder convidar um médico, escolher o que compartilhar e revogar o acesso. Na visão de produto, o médico convidado não precisa contratar o PAXCARE para visualizar aquilo que o paciente autorizou. O aceite, a identidade, as permissões e a revogação precisam ser validados pelo Manager; a interface pública atual apenas apresenta essa experiência.

O **PAXMED é B2B: a ferramenta de trabalho de médicos e clínicas**. É o lado que administra o cuidado e a operação profissional: prescrições, protocolos, pedidos, atestados, orientações e demais documentos que podem chegar ao PAXCARE do paciente. O PAXCARE não deve duplicar o sistema clínico nem criar regras paralelas de prescrição, identidade, pagamentos ou autorização.

### Princípio central

```text
PACIENTE É O CENTRO
        │
        ▼
PAXCARE — cofre pessoal e portátil de saúde
        │
        ├── convida médico e controla o compartilhamento
        ├── recebe documentos e orientações autorizadas
        ├── acompanha sua evolução e sua rotina
        └── acessa benefícios e serviços sem expor dados clínicos
                 │
                 ▼
PAXMED / MANAGER — identidade, permissões, clínica e operações
```

### Clínicas vinculadas e não vinculadas ao PAXMED

A visão aprovada comporta os dois casos:

- **Clínica vinculada ao PAXMED:** utiliza a operação clínica integrada e pode enviar ao paciente documentos e orientações pelos fluxos autorizados.
- **Clínica ainda não vinculada ao PAXMED:** pode conhecer a proposta e manifestar interesse em oferecer PAXCARE. Seu cadastro, vínculo e permissões futuros devem nascer no Manager. O site atual não possui cadastro de clínica nem distingue operacionalmente esses dois estados.
- **Médico convidado pelo paciente:** sua visualização deve depender do convite e das categorias liberadas pelo paciente, não da contratação de um plano pelo médico.

---

## 3. O site hoje: experiência, conteúdo e design

### Estrutura editorial da página principal

1. **Abertura:** marca PAXCARE, seletor Cliente/Clínica/Corporate, promessa de uma história de saúde reunida em um só lugar e acesso ao portal.
2. **Por que o PAXCARE existe:** continuidade do cuidado, fim da dispersão de documentos e imagens da consulta e do celular.
3. **B2C e B2B:** painéis de Cliente Paciente, Cliente Médico e PAXMED dentro de uma composição única.
4. **Experiência do portal:** demonstração com 17 abas e subtelas, baseada em componentes visuais extraídos do Manager.
5. **Exames e evolução:** comparação temporal, apresentação visual de documentos e contexto clínico.
6. **Rotina e protocolos:** hábitos, origens de prescrição e organização do acompanhamento.
7. **Explicador de laudos:** serviço real de IA existente, descrito separadamente neste documento.
8. **Ferramentas, créditos e segurança:** visão aspiracional de recursos, sem criar novos serviços de IA.
9. **Planos Membership:** Silver, Gold, Platinum e Diamond.
10. **Acesso, FAQ e rodapé:** portas de entrada, dúvidas e navegação complementar.

### Direção visual

A direção **“Cofre de Ouro”** combina:

- azul-marinho profundo para os blocos de maior protagonismo;
- creme e linho para leitura editorial;
- dourado champanhe para marca, bordas e chamadas;
- EB Garamond nos títulos e Inter no corpo;
- painéis retangulares com relevo, incluindo o token compartilhado `--product-panel-bevel`;
- botões elevados e estados selecionados com relevo interno;
- movimento discreto, foco visível, navegação por teclado e respeito a movimento reduzido.

A assinatura PAXCARE usa o monograma dourado e o nome renderizado. O desenho, as proporções, as cores e o relevo da marca aprovada devem ser preservados. O medalhão de vidro é restrito ao cabeçalho e ao rodapé; o símbolo principal da abertura mantém a composição original.

### Arquitetura de frontend

- TanStack Start, React e Tailwind CSS v4.
- Rotas públicas em `src/routes/`.
- Componentes editoriais e demonstrações em `src/components/`.
- Extrações visuais do Manager em `src/components/manager-ui/`, rastreadas em `manager-ui-origins.json`.
- Catálogo local compartilhado em `src/lib/paxcare-portal.ts`.
- Variantes de botão em `src/components/ui/button.tsx`.
- Tokens e estilos semânticos em `src/styles.css`.

As telas extraídas não contêm tokens, chamadas privadas ou operações de produção. A rastreabilidade visual não significa integração operacional com o Manager.

---

## 4. Mapa das portas de entrada por público

| Público | Porta atual | O que realmente acontece | Conexão necessária no Manager |
|---|---|---|---|
| Visitante que quer conhecer | **Conhecer o PAXCARE** | Vai para `#visao`, sem cadastro. | Nenhuma para leitura institucional. |
| Paciente já cadastrado | **Portal do paciente**, **Explorar o portal**, **Entrar como paciente** | Abre `https://paxmed.com.br/area`. | Login, sessão e recuperação permanecem no portal externo. |
| Novo paciente | A mesma apresentação e o portal externo | Não há formulário local de criação de conta. | Fornecer jornada oficial de cadastro e consentimento; o site só direciona. |
| Médico que quer conhecer | **Cliente Médico** e **Entrar na Área do Médico** | Alterna conteúdo e abre `/medicos`. | Para uso real, definir aceite de convite e/ou acesso PAXMED. |
| Médico convidado | Página `/medicos`, âncora `#adesao` | Nome, CRM e CPF alimentam apenas uma demonstração local. | Verificar identidade, convite, aceite e escopos no servidor. |
| Clínica interessada | Seletor **Clínica** e **Conhecer PAXMED** | Apresenta conteúdo e abre `https://paxmed.com.br`. | Criar jornada de manifestação de interesse e onboarding no Manager. |
| Clínica já vinculada | PAXMED externo | Não há sessão clínica no site PAXCARE. | Autenticação e vínculo clínico no PAXMED/Manager. |
| Clínica não vinculada | Mesma porta Clínica | Não existe classificação operacional no frontend. | Estado de vínculo e permissões retornados pelo backend. |
| Usuário Corporate | **Acessar Corporate** | Abre URL pública configurada, em nova aba; sem formulário local. | Credenciais e recuperação somente no serviço Corporate externo. |
| Farmácia de manipulação | Não há porta específica | PAXPHARMA aparece apenas em demonstração informativa. | Cadastro de parceiro, habilitação, catálogo e cotações via PAXPRICE/Manager. |
| Enfermeiro ou profissional de cuidado domiciliar | Não há cadastro específico | PAXHOME tem apresentação e link externo. | Onboarding e validação profissional no PAXHOME/Manager; proposta e agenda reais futuras. |
| Lojas e empresas parceiras | PAXSTORE dentro da demonstração | Links para sites próprios, sem cadastro universal. | Contrato de parceiro, benefícios e destinos oficiais no Manager. |

**Recomendação:** não criar formulários de senha no site institucional. Novos cadastros devem ser encaminhados a páginas oficiais do Manager/PAXMED ou dos serviços correspondentes. O seletor Cliente/Clínica/Corporate é editorial; não deve ser usado como prova de perfil ou permissão.

---

## 5. Inventário técnico de botões, estados e data bindings

A coluna “futuro” descreve a capacidade que o Replit/Manager precisa fornecer. Não são rotas de API já existentes.

### Página pública e demonstrações editoriais

| Controle | Implementação atual | Efeito atual | Binding futuro |
|---|---|---|---|
| Cliente/Clínica/Corporate | `triple-c.tsx:5-20`; `index.tsx:81-84` | `onSelect` muda estado `door`. | Nenhum para exibição; perfil real deve vir do backend. |
| Cliente Paciente/Cliente Médico | `b2c-switcher.tsx:46-69,120-131` | Estado `audience`. | Contexto de perfil, somente se autenticado. |
| Portal do paciente | `index.tsx:55,136,171,416,436` | Link para `/area` externo. | URL oficial de acesso, sem senha no PAXCARE institucional. |
| Corporate | `corporate-access.ts:1-17`; `triple-c.tsx:27-42` | URL HTTPS pública; botão desabilitado se ausente. | Configuração do serviço externo. |
| Conhecer planos | `membership-plans.tsx:46,79-93` | Seleção visual e link ao portal; plano não é transmitido. | Catálogo oficial e identificador comercial, se contratação for ativada. |
| Compartilhar página | `pax-care.tsx:68-108` | Web Share API ou cópia do endereço. | Não cria compartilhamento clínico. |
| Apresentar PAXMED ao médico | `pax-care.tsx:112-145` | Compartilha/copia texto e URL. | Não cria convite de prontuário. |
| Categorias de exames/PDF visual | `pax-previews.tsx:74-112` | Estado local e apresentação visual. | Documentos autorizados e geração real de arquivo. |
| Rotina | `pax-previews.tsx:163-174,192` | Itens marcados em memória. | Adesão persistida, sem transformar exemplos em prescrição. |
| Origem de protocolos | `pax-previews.tsx:211-225` | Filtro local. | Origem e vínculo clínico retornados pelo Manager. |
| Cofre e compartilhamento | `pax-previews.tsx:300-345` | Gavetas, público e revisão locais. | Grants por recurso/categoria, destinatário, prazo e revogação. |
| Nome/CRM/CPF do médico | `doctor-area.tsx:35-48,51-84,107-132` | Validação sintática e `setAdmitted`. | Verificação real de identidade, convite e consentimento. |
| Permissões médicas | `doctor-area.tsx:136-156` | Switches locais. | Permissões impostas pelo servidor; médico não concede a si mesmo. |

### Portal demonstrativo Manager

As 17 abas são: Início, Protocolos, Agenda, Documentos, Upload Exames, Evolução, Meu Pulso, Minhas Fotos, Minha Categoria, Grupo VIP, Comunicação, PAXCARE, PAXSTORE, PAXHOME, PAXPRICE, Premium e Meu Plano/Conta. Meus Bolões e Meus Jogos são subtelas distintas.

| Área/controle | Implementação atual | Efeito atual | Binding futuro |
|---|---|---|---|
| Abas e subtelas | `manager-showcase.tsx:407-425,438-465` | `setActiveTab`/`setSubtab`, sem rede. | Navegação autenticada em produto real. |
| Upload auxiliar | `manager-showcase.tsx:139-171` | Guarda nome e remove item localmente. | Upload autorizado, metadados e armazenamento. |
| Upload extraído | `EnviarTabForm.tsx:24-28,39-59,101-122` | Campos locais; `handleUpload` vazio. | Serviço de documentos e validação. |
| Convite médico | `manager-showcase.tsx:203-254` | Criar/revogar em memória. | Convite, entrega, aceite, expiração e revogação. |
| Cofre | `manager-showcase.tsx:262-320` | Itens e confirmação locais. | Recursos persistidos e grants auditáveis. |
| Comunicação | `manager-showcase.tsx:328-373` | Canal e mensagens locais. | Conversas segregadas; Telegram/WhatsApp não estão conectados. |
| Agenda | `area-panels.tsx:257-348` | Seleção local; recursos vazios e confirmação desabilitada. | Recursos, horários, marcação e cancelamento. |
| Pedidos médicos | `PedidosMedicosCliente.tsx:5,14-44` | Texto local; envio desabilitado. | Solicitação avaliada pelo profissional. |
| Exames avulsos | `ExamesAvulsosCliente.tsx:6,12-55` | Busca local; catálogo vazio. | Catálogo e orçamento oficiais. |
| Evolução | `EvolucaoExamesPanel.tsx:54,85,105` | Ferramentas visuais e planilha de exemplo. | Séries, unidades, referências e origem. |
| Meu Pulso | `MeuPulsoCliente.tsx:21-34,55,74,114-125` | Medidas acrescentadas em memória. | Histórico temporal persistido. |
| Medicamentos | `MeusMedicamentos.tsx:63-64,118-131` | Formulário local; salvar desabilitado. | Prescrição, consentimento e lembretes. |
| Minhas Fotos | `FotosCorpoCliente.tsx:8-77` | Guia e nomes locais; envio desabilitado. | Upload protegido, consentimento e retenção. |
| Grupo VIP | `manager-showcase.tsx:411,478` | Aceitar/recusar/sair em memória. | Adesão independente do plano. |
| Meus Jogos | `MeusJogosCliente.tsx:26-52` | Escolhas locais; operações indisponíveis. | Contrato próprio e validação jurídica/comercial; nunca efeito da integração clínica. |
| Excluir conta | `ExcluirContaPaxCare.tsx:3-28` | Handler vazio; botão desabilitado. | Retenção legal, confirmação, exclusão e auditoria. |

**Ciclo de vida:** o painel usa `key={subtab ?? activeTab}`. Ao trocar de aba, estados internos podem ser perdidos. Isso é adequado à demonstração, mas não deve ser confundido com persistência.

---

## 6. Rotas e contratos realmente existentes

### Rotas

- `GET /` — apresentação principal (`src/routes/index.tsx`).
- `GET /medicos` — apresentação ao médico (`src/routes/medicos.tsx`).
- `POST /api/explain-report` — explicador de laudos (`src/routes/api/explain-report.ts`).
- Fallback 404 em `src/routes/__root.tsx`.

### Explicador de laudos — única chamada de serviço real no projeto

**Requisição:**

```json
{ "reportText": "texto do laudo" }
```

**Sucesso:**

```json
{
  "explanation": {
    "summary": "string",
    "terms": [{ "term": "string", "explanation": "string" }],
    "questions": ["string"]
  }
}
```

**Erro:**

```json
{ "error": "mensagem" }
```

Comportamento confirmado:

- texto aparado e validado entre 15 e 12.000 caracteres;
- chamada server-side ao Lovable AI Gateway;
- credencial `LOVABLE_API_KEY` somente no servidor;
- resposta JSON final, apesar do uso interno de `streamText`;
- cancelamento propagado e cabeçalho `X-Lovable-AIG-Run-ID` preservado;
- limites de dez termos e oito perguntas;
- o aviso de envio deve permanecer junto à ação, pois o texto do laudo é transmitido ao provedor de IA.

Este endpoint é a **exceção legada preservada** à direção de manter IA no Manager. Sua migração exige endpoint substituto validado e compatibilidade de contrato. Não se deve interrompê-lo antes disso. O handler atual não implementa autenticação de visitante, role, quota por paciente ou limitação própria de chamadas.

### Variáveis públicas de configuração

| Variável | Finalidade | Regra |
|---|---|---|
| `VITE_PAXCARE_CORPORATE_URL` | Entrada Corporate externa | HTTPS público, sem usuário ou senha embutidos. |
| `VITE_PAXCARE_CORPORATE_RECOVERY_URL` | Recuperação Corporate futura | HTTPS público; atualmente não há CTA renderizado. |
| `VITE_PAXCARE_PUBLIC_CATALOG_URL` | Catálogo público futuro | HTTPS, sem credenciais e sem rota `/area-paciente/`. |

### Leitor de catálogo preparado, mas não ligado à tela

`src/lib/paxcare-catalog.ts` valida uma resposta pública com `planos`, preços, franquias e benefícios, usando `GET`, `Accept: application/json` e `credentials: "omit"`. A renderização atual continua usando o catálogo local de `paxcare-portal.ts`.

**Valores mensais aprovados para apresentação:** Silver R$ 9,90; Gold R$ 19,90; Platinum R$ 39,90; Diamond R$ 79,90. Não há cobrança ou contratação ativada. As categorias Prata/Ouro/Platinum/Diamond do Instituto Pádua permanecem independentes dos planos PAXCARE.

---

## 7. Organograma do ecossistema PAX

```text
PAXCARE — aplicativo B2C do cliente e paciente
│
├── Cofre de saúde e compartilhamento
│   └── PAXMED / Manager — operação B2B, identidade e permissões
│
├── PAXHOME — cuidado domiciliar e profissionais
│
├── PAXSTORE — somente ícone/hub interno de benefícios e links
│   ├── PAXBEAUTY — beleza e perfumes
│   ├── PAXFIT — roupas e produtos fitness
│   ├── PAXLAB — loja ampla e multimarca
│   └── PAXPHARMA — marca e loja própria de manipulados
│
├── PAXPRICE — comparação de ofertas de farmácias e fórmulas
│
├── PAXINVEST — relacionamento e apresentação a investidores
├── PAXMKT — marketing para empresas de todos os segmentos
└── PAXBUILD — nome citado; função e projeto a confirmar
```

### Papéis e evidências

| Nome | Papel registrado | Evidência atual |
|---|---|---|
| **PAXCARE** | Cofre pessoal de saúde e relacionamento do paciente. | Site público e repositório `caio-padua/PAXCARE`. |
| **PAXMED** | Ferramenta B2B para médicos e clínicas. | Projeto publicado e repositório público `caio-padua/paxmed`; integração operacional com esta vitrine não implementada. |
| **Manager/Replit** | Fonte futura de autenticação, dados, regras, pagamentos, catálogo e autorização. | Componentes visuais foram extraídos; nenhuma API operacional foi conectada à vitrine. |
| **PAXHOME** | Cuidado domiciliar: pacientes solicitam cuidado e profissionais apresentam propostas. | Projeto localizado e publicado em `paxhome.lovable.app`; o PAXCARE tem link na demonstração. |
| **PAXPRICE** | Comparador de ofertas de farmácias, preço, prazo e composição; não é farmácia. | Projeto publicado e repositório público `caio-padua/PAXPRICE`. |
| **PAXPHARMA** | Farmácia de manipulação e marca própria de manipulados e injetáveis, com site institucional, catálogo e carrinho. | Projeto independente localizado no workspace; kit disponível no PAXCARE. Não anunciar operação homologada sem validação. |
| **PAXLAB** | Loja ampla e multimarca, incluindo produtos de terceiros; pode distribuir PAXPHARMA ao lado de concorrentes. | Projeto publicado em `paxlab.lovable.app`. |
| **PAXFIT** | Loja de roupas fitness e recomendações de produtos/tamanhos. | Projeto publicado em `paxfitness.lovable.app`. |
| **PAXBEAUTY** | Beleza e perfumes. | Projeto publicado em `paxbeauty.lovable.app`. PAXSCENT e PAXSENSE foram substituídos; PAXESSENCE não será marca separada. |
| **PAXINVEST / PAXINVESTORS** | Portal de investidores, simulador e programa Gênesis; próximo passo citado pelo CEO. | Projeto localizado e publicado; projeções não são promessa financeira. |
| **PAXMKT** | Marketing para empresas de todos os segmentos, por decisão do CEO. O código atual oferece PAXTRAFFIC, PAXLEAD, PAXCRM, PAXBRAND e presença digital/pesquisa local. | Site e código atuais ainda enfatizam saúde e bem-estar; a ampliação da comunicação para todos os segmentos é uma direção, não uma alteração já aplicada. |
| **PAXBUILD** | Nome citado pelo CEO. | Nenhum projeto acessível localizado nesta busca; função pendente. |
| **PAXSTORE** | Ícone/área dentro do PAXCARE que reúne links e possíveis benefícios. | Não é marca nem empresa e não deve ter catálogo duplicado. |

### Sites e GitHub verificados em 14 de dezembro de 2026

Todos os sites listados abaixo responderam HTTP 200 nesta verificação. Isso comprova resposta pública da página, não autenticação, persistência ou funcionamento das operações anunciadas.

| Projeto | Site público verificado | Repositório público verificado |
|---|---|---|
| PAXCARE | https://paxcare.com.br | https://github.com/caio-padua/PAXCARE |
| PAXMED | https://paxmed.lovable.app | https://github.com/caio-padua/paxmed |
| PAXPRICE | https://paxprice.lovable.app | https://github.com/caio-padua/PAXPRICE |
| PAXHOME | https://paxhome.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXLAB | https://paxlab.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXFIT | https://paxfitness.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXBEAUTY | https://paxbeauty.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXINVEST | https://pax-genesis-investor-suite.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXMKT | https://paxmkt.lovable.app | Não localizado na conta `caio-padua` nesta busca. |
| PAXPHARMA | Projeto independente localizado; nenhum endereço publicado foi informado pela busca do workspace. | Não localizado na conta `caio-padua` nesta busca. |
| PAXBUILD | Nenhum projeto acessível localizado. | Não localizado. |

A organização pública `CAIO-LOVABLE` também não foi encontrada pelo GitHub nesta verificação. “Não localizado” não prova que um repositório não exista em outra conta ou com outro nome; significa que não foi possível confirmá-lo com as fontes públicas e os acessos disponíveis. Nenhum projeto ou visibilidade de outro repositório foi alterado.

### Detalhes confirmados da PAXMKT

- **PAXTRAFFIC:** aquisição e mídia paga, campanhas Google/Meta, custo por lead e painel de mídia.
- **PAXLEAD:** landing pages, captação, qualificação e central de leads.
- **PAXCRM:** pipeline comercial, WhatsApp com IA, cadências e previsão de receita.
- **PAXBRAND:** identidade visual, criativos mensais, galeria de aprovação e direção de arte.
- **Presença digital:** informações locais, termos de busca, estrutura do site e acompanhamento quando conectado.

Esses módulos foram confirmados no site público e no código do projeto PAXMKT, commit de leitura `1078a01c`. Recursos que dependem de plataformas externas ou Manager não foram testados como operações reais nesta auditoria.

### Regra para não “manchar” o cofre de saúde

- PAXSTORE fica fora da narrativa principal do cofre e da navegação clínica prioritária.
- As lojas abrem seus sites próprios; o PAXCARE não incorpora vitrines comerciais ao prontuário.
- Benefícios e descontos só serão exibidos quando regras oficiais existirem no Manager.
- Nenhum dado clínico, identificador de prontuário ou conteúdo de exame acompanha links para lojas.
- O catálogo oficial deve ter uma única fonte. PAXPHARMA pode vender sua marca no site próprio e na PAXLAB, sem cadastro manual duplicado quando houver integração.
- PAXPRICE é o comparador; PAXHOME é cuidado domiciliar; nenhum dos dois deve ser apresentado como loja genérica.

---

## 8. Farmácias, enfermeiros e empresas parceiras

### Farmácias de manipulação

**Visão:** farmácias habilitadas poderão se cadastrar como parceiras e participar de cotações no PAXPRICE. O PAXCARE funciona como porta de descoberta e benefício, não como validador de habilitação ou motor de cotação.

**Responsabilidades do Manager/PAXPRICE:**

- cadastro e verificação da empresa e de seus responsáveis;
- habilitação sanitária e documentos exigíveis;
- catálogo, disponibilidade, preço, prazo e composição;
- regras de substituição e prescrição;
- auditoria da cotação e segregação entre participantes;
- consentimento e minimização dos dados usados na cotação.

### Enfermeiros e profissionais PAXHOME

**Visão:** profissionais poderão oferecer serviços aos usuários por meio do PAXHOME.

**Responsabilidades do Manager/PAXHOME:**

- identidade, registro profissional e elegibilidade;
- escopo de atuação, região, agenda e proposta;
- consentimento, contratação e registros do atendimento;
- avaliação e suporte;
- controle de acesso a qualquer informação de saúde.

O site PAXCARE atual não coleta esses cadastros. Um futuro acesso institucional “Profissionais e parceiros” pode encaminhar aos serviços oficiais, sem formulário paralelo.

### Empresas de outros segmentos

Empresas parceiras podem oferecer produtos, serviços ou benefícios por seus canais próprios. A entrada deve seguir um contrato único de parceiro no Manager, com destino aprovado, benefício opcional e nenhum acesso automático ao cofre.

---

## 9. Contratos que o Replit/Manager precisa definir

Em vez de inventar URLs, este mapa define as capacidades e os dados mínimos que devem ser especificados e homologados.

### 9.1 Identidade e sessão

- URL oficial de login, cadastro e recuperação para cada produto.
- Método de sessão e eventual SSO entre PAXCARE, PAXMED e serviços parceiros.
- Perfis possíveis: paciente, médico, profissional de clínica, administrador de clínica, Corporate, farmácia parceira e profissional PAXHOME.
- Regras de conta com mais de um perfil e troca de contexto.
- Nenhum token em URL pública, link de loja ou estado local da vitrine.

### 9.2 Vínculo e autorização clínica

- Relação paciente–médico–clínica e situação da clínica: vinculada, não vinculada ou pendente.
- Convite com identificador, emissor, destinatário, categorias, validade e estado.
- Grant de compartilhamento por recurso/categoria, com revogação e auditoria.
- Escopos explícitos; a interface nunca concede permissão que o backend não validou.
- O médico não pode ampliar o próprio acesso por controles do navegador.

### 9.3 Catálogo e planos

- Endpoint público e versionado para apresentação comercial, sem dados de pacientes.
- Esquema compatível com a matriz visual de planos, incluindo recursos e destaque, ou adaptador aprovado.
- Contratação, cobrança e entitlements separados da leitura pública do catálogo.
- Fonte única para planos e para produtos das lojas.

### 9.4 Clínicas interessadas

- Manifestação de interesse e onboarding.
- Responsável pela clínica, dados empresariais e validação.
- Estado de vínculo PAXMED e permissões dos profissionais.
- Sem expor listas administrativas ou rotas privadas na vitrine.

### 9.5 Farmácias, profissionais e parceiros

- Cadastro, validação, estado de aprovação e responsável.
- Escopo do serviço e canal de atuação.
- Benefícios e condições comerciais versionados.
- Contratos de catálogo/cotação/agenda apenas no produto competente.

### 9.6 Documentos, rotina e comunicação

- Upload autorizado, metadados, tamanho/tipo permitido, armazenamento e retenção.
- Leitura de documentos somente com grant válido.
- Histórico de rotina e Meu Pulso com autoria e data.
- Mensagens segregadas por participantes e clínica.
- Logs de auditoria sem conteúdo clínico desnecessário.

### 9.7 Migração do explicador

- Manter o contrato de entrada/saída ou publicar versão nova com adaptação coordenada.
- Definir autenticação, proteção contra abuso, consentimento, retenção e observabilidade.
- Testar texto sintético, cancelamento, erros e indisponibilidade antes de substituir a rota legada.

---

## 10. Sequência recomendada de integração

1. **Homologar identidade e destinos:** URLs oficiais de paciente, médico, clínica e Corporate; recuperação e encerramento de sessão.
2. **Implementar convite e grants no Manager:** aceite, categorias, expiração e revogação, com testes de isolamento.
3. **Conectar somente leituras autorizadas:** documentos e evolução do paciente em ambiente de homologação.
4. **Adicionar jornada de clínicas:** interesse, onboarding e distinção entre clínicas vinculadas e não vinculadas.
5. **Conectar catálogo público:** planos e produtos a partir de fonte oficial, sem credenciais no navegador.
6. **Abrir parceiros:** PAXPRICE para farmácias e PAXHOME para profissionais, cada qual com validação própria.
7. **Integrar benefícios PAXSTORE:** links e vantagens sem dados clínicos e sem catálogo duplicado.
8. **Migrar o explicador:** somente após paridade, segurança e disponibilidade comprovadas.

Cada etapa precisa de ambiente de homologação, dados sintéticos, testes contratuais e autorização explícita antes de produção.

---

## 11. Segurança, privacidade e limites que não podem ser perdidos

- O frontend público não deve coletar senha, cartão ou credenciais Corporate.
- A seleção de perfil no navegador não é autenticação nem autorização.
- Dados clínicos não pertencem a URLs, links de lojas, analytics ou parâmetros de campanha.
- O backend deve validar cada acesso a documento, convite, cotação, agenda e operação comercial.
- O princípio da minimização deve orientar PAXPRICE, PAXHOME e parceiros: enviar apenas o necessário.
- Consentimento e revogação precisam ter efeito real no servidor.
- Jogos e bolões permanecem separados do cuidado, sem compra, PIX ou promessa de ganho nesta apresentação.
- Não declarar integração, persistência, homologação sanitária, pagamento ou disponibilidade sem evidência.

---

## 12. Divergências e pendências conhecidas

1. **Página médica:** ainda contém texto antigo “pessoa física/jurídica”, divergente da orientação mais recente de não usar PF/PJ na apresentação. Não foi alterado nesta auditoria de arquitetura.
2. **PAXBEAUTY:** o destino da demonstração PAXSTORE abre PAXBEAUTY, mas o rótulo atual ainda é PAXSCENT. A decisão registrada é usar somente PAXBEAUTY para beleza e perfumes.
3. **Corporate:** a variável de recuperação existe, mas o painel atual só utiliza a URL de acesso.
4. **PAXHOME:** o acesso na moldura principal é informativo e local; a aba da demonstração também oferece link externo. São interações distintas.
5. **IA:** a regra geral é manter IA no Manager, mas o explicador legado real permanece neste projeto até substituição validada.
6. **PAXMKT:** a função aprovada é marketing para empresas de todos os segmentos, mas o site atual ainda usa título, abertura e exemplos concentrados em saúde e bem-estar. A revisão pertence ao projeto PAXMKT e não foi feita a partir deste chat.
7. **PAXBUILD:** nome citado, sem projeto acessível ou definição confirmada nesta busca.
8. **PAXPHARMA:** a direção visual principal do kit é “Botica de Esmeralda”; qualquer referência antiga a navy deve ser tratada como parentesco estrutural, não como substituição da cor escolhida.
9. **Disponibilidade externa:** links e projetos localizados não comprovam login, persistência ou operação comercial dos respectivos sistemas.

---

## 13. Testes e verificação recomendados para o Replit

- Validar cada destino externo em desktop e celular, sem assumir que HTTP 200 comprova autenticação.
- Testar paciente, médico, clínica vinculada e não vinculada com contas sintéticas separadas.
- Provar que um usuário não acessa dados de outro paciente, clínica, farmácia ou profissional.
- Testar aceite, expiração e revogação de convite e a leitura após cada mudança.
- Testar upload, rotina, agenda e mensagens somente em homologação.
- Testar catálogo sem credenciais e sem chamadas a `/area-paciente/`.
- Testar o explicador apenas com laudos sintéticos até que consentimento e fluxo de dados estejam validados.
- Manter os testes existentes do PAXCARE para rotas, links, planos, Corporate, 17 abas, subtelas VIP e bloqueios de transações.

---

## 14. Resumo executivo para o Replit

O Lovable entrega a **apresentação pública e as demonstrações visuais**. O Manager/Replit deve continuar sendo a fonte de **identidade, autorização, dados clínicos, persistência, catálogo, pagamentos e regras de negócio**. As entradas de paciente e PAXMED já direcionam a destinos externos; Corporate é configurável; as demais jornadas são demonstrações ou propostas.

A integração correta não consiste em ligar todos os botões a uma API genérica. Cada domínio deve permanecer no produto competente: PAXMED para clínica, PAXPRICE para comparação, PAXHOME para cuidado domiciliar, lojas próprias para comércio e Manager para regras compartilhadas. O cofre do paciente permanece protagonista, protegido e separado de publicidade, marketplace e entretenimento.
