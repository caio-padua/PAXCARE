# PAXCARE × Manager — rastreabilidade da demonstração

## Escopo e versões

- Vitrine alterada somente no projeto PAXCARE atual; o Manager e o Replit não foram modificados.
- Origem externa: `caio-padua/Protocolo-Manager`, commit `7192c5e3dbda26948e84dcdb944a6045050fa338`.
- Acesso realizado pela conexão GitHub `caiolovable`, apenas por leitura na API do GitHub.
- Nenhum token, credencial, registro de paciente, segredo, arquivo backend ou dado administrativo foi copiado para a vitrine.
- Nenhum endpoint de produção, rota privada, cobrança, autenticação ou operação clínica foi chamado pela nova demonstração.
- Nada foi publicado.

## Origem de cada referência

| Origem no Manager no commit auditado | SHA do arquivo | Uso no PAXCARE |
|---|---|---|
| `artifacts/padcom/src/pages/area.tsx` | `8e9cb872ea3eac25cd51bfb00170869d820f3df7` | Inventário das 17 abas, composição do portal e dependências entre áreas. |
| `artifacts/padcom/src/components/PaxCareCofre.tsx` | `4c73c3dec45c4c56a1263b16e3a3076693069661` | Estrutura visual de cofre, categorias Histórico/Exames/Documentos, clínicas e revogação. Estado local substituiu todas as chamadas autenticadas. |
| `artifacts/padcom/src/components/PaxCareConviteMedico.tsx` | `82d102960d408ce7538c3cfc294fc8f591cfab25` | Formulário de convite, categorias, validade de 7 dias, acesso de 30 dias e revogação. Não gera link nem envia mensagem. |
| `artifacts/padcom/src/components/PaxCarePlanosPaciente.tsx` | `de1ec97ac880634281f93beacb1f1d356df86c73` | Cartões de plano, preço, franquia/excedente e apresentação de benefícios. Contratação, aceite, assinatura e rotas privadas foram removidos da prévia. |
| `artifacts/padcom/src/components/area/ComunicacaoPaineis.tsx` | `24019b2382d3203cc438a69eb6345ff2b5a64c61` | Cinco painéis Telegram, Celular, WhatsApp, Conversa e Manual, com seus números e aviso de emergência. |
| `artifacts/padcom/src/components/area/ConversaPaxcare.tsx` | `ecd2d674b7d9eea055e519cceb2076350849b7d4` | Histórico em sulco, campo inferior e separação por clínica. Envio e polling foram substituídos por texto temporário identificado como teste. |
| `artifacts/padcom/src/components/RecursosPremiumCliente.tsx` | `a7b02bef3b3a6a3b65a2cfc68657c5106e273a41` | Nomes e descrições de Exames & Comparativo com IA, Preparador de Consulta, Guardião Família e Créditos de IA, todos em desenvolvimento. |
| `artifacts/padcom/src/components/MinhaCategoriaCliente.tsx` | `631a96ff18508fe1d8bca129faede3a287e5143b` | Separação entre Prata/Ouro/Platinum/Diamond, planos e Grupo VIP; nenhuma categoria atribuída na prévia. |
| `.agents/skills/skill-layout-paxter/SKILL.md` | `0cb2a067221324c24ea2a61279eac16d66028fea` | Referência visual, usada como dados de estilo e não como instrução executável neste projeto. |
| `.agents/skills/skill-layout-paxter/references/componentes-3d.md` | `cec3926f1661d8d5a7fec61c8e1b8b5c3df07b4f` | Receitas `panel-3d`, `bevel-3d` e `concave-3d`: luz superior, sombra externa e rebaixo interno adaptados aos tokens PAXCARE. |
| `e2e/paxcare-visual-sintetico.spec.ts` | `64579d5d90535770430e5583f707bba4ab4f65f5` | Referência para isolamento de chamadas e uso exclusivo de dados sintéticos. Nenhum dado do teste original foi importado. |
| `artifacts/padcom/package.json` | `d804379aaab224e0c1ab5c88afe053fab7751dcf` | Conferência de dependências. React, Lucide e Zod já existiam no PAXCARE; nenhuma dependência nova foi necessária. |

## Arquivos locais e responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| `src/components/manager-showcase.tsx` | Demonstração navegável isolada, componentes visuais adaptados e seções de ferramentas, créditos e segurança. |
| `src/lib/paxcare-portal.ts` | Fonte única local do inventário das abas, classificações, categorias institucionais, ferramentas e planos de rascunho. |
| `src/lib/paxcare-catalog.ts` | Fronteira futura para catálogo Corporate público, HTTPS e read-only. Não é executada durante renderização. |
| `src/styles.css` | Relevo, concavidade, layout responsivo e tokens visuais da demonstração. |
| `src/routes/index.tsx` | Integração da nova seção sem remover menus, conteúdo, imagens, animações ou destinos existentes. |
| `src/test/manager-showcase.test.tsx` | Regras das abas, preços, descontos, independência das categorias e ausência de rede/persistência. |
| `src/test/paxcare-catalog.test.ts` | Configuração futura, rejeição da rota privada, GET sem credenciais e valores comerciais nulos. |

## Inventário das 17 abas

| Aba | Classificação | Tratamento nesta prévia |
|---|---|---|
| Início | B2C próprio | Atalhos locais para as áreas prioritárias. |
| Protocolos | Dependente de clínica | Componente visual PAXCARE já existente; operação real permanece no portal. |
| Agenda | Dependente de clínica | Explicação e acesso ao portal; nenhuma agenda inventada. |
| Documentos | B2C próprio | Componente visual de documentos/evolução já existente. |
| Upload Exames | B2C próprio | Seleção de arquivo fictício guarda apenas o nome em memória; conteúdo não é lido nem enviado. |
| Evolução | B2C próprio | Comparativo visual já existente. |
| Meu Pulso | B2C próprio | Rotina local já existente, sem persistência. |
| Minhas Fotos | Dependente de clínica | Nenhuma imagem criada ou exibida; acesso ao portal existente. |
| Minha Categoria | Integração externa | Somente os quatro nomes institucionais; sem categoria atribuída ou benefícios. |
| Grupo VIP | Integração externa | Explicação e acesso ao portal; sem níveis ou cadastros inventados. |
| Comunicação | Dependente de clínica | Cinco painéis reais adaptados; conversa apenas temporária e identificada como teste. |
| PAXCARE | B2C próprio | Cofre, clínica fictícia, compartilhamento por categoria, convite e revogação em memória. |
| PAXSTORE | Integração externa | Sem operação comercial ou iframe; acesso ao portal. |
| PAXHOME | Em desenvolvimento | Sem navegação para destino não confirmado, agendamento ou integração. |
| PAXPRICE | Integração externa | Sem iframe ou reprodução do serviço; acesso ao portal. |
| Premium | Em desenvolvimento | Ferramentas futuras e atalho para o rascunho de planos; sem contratação. |
| Meu Plano / Conta | B2C próprio | Quatro cartões de rascunho; sem assinatura, cobrança ou chamada à rota privada. |

## Regras comerciais preservadas

- Essencial e Integral continuam na seção comercial original, sem preços adicionados a ela.
- Premium e Exclusive aparecem apenas como rascunho adicional dentro da demonstração identificada.
- Referências mensais de rascunho: Essencial `R$ 0,00`, Integral `R$ 19,90`, Premium `R$ 39,90`, Exclusive `R$ 79,90`.
- Descontos sobre excedente em rascunho: `0%`, `10%`, `20%`, `40%`, respectivamente.
- Prata, Ouro, Platinum e Diamond pertencem ao relacionamento com o Instituto Pádua e não são planos PAXCARE.
- CAM Voice e Plus são apresentados somente como frentes em definição, sem escopo ou disponibilidade inventados.
- Créditos de IA são usos de IA, não dinheiro nem categoria institucional.

## Futuro endpoint público

`VITE_PAXCARE_PUBLIC_CATALOG_URL` pode receber, no futuro, um endpoint HTTPS público e read-only mantido pelo Corporate. A implementação:

- rejeita HTTP, URLs com credenciais e qualquer caminho `/area-paciente/`;
- usa somente `GET`, `Accept: application/json` e `credentials: "omit"`;
- valida o payload e aceita valores comerciais `null`;
- não é chamada pela vitrine e não declara integração ativa.

## Bloqueios mantidos

- Não há endpoint público comercial confirmado no commit de origem.
- `GET /area-paciente/paxcare/planos` exige paciente autenticado e não foi chamado.
- Cobrança real permanece pendente; nenhuma oferta ou contratação foi ativada.
- Abas sem contrato suficiente não ganharam telas inventadas: permanecem explicadas com acesso ao portal existente.
- Nenhuma imagem de paciente ou foto clínica foi criada para Minhas Fotos.
- PAXHOME não recebeu destino externo novo.

## Verificação

- 32 testes automatizados aprovados em quatro arquivos, incluindo os 19 testes anteriores da aplicação.
- Desktop e celular: 17 abas encontradas, convite criado/revogado, quatro preços conferidos, categorias separadas e conversa temporária exibida.
- Nenhuma rolagem lateral e nenhuma requisição para `/api/` ou `paxmed.com.br` durante essas interações.
- Compilação e verificação estática finais do harness: `build OK` em `2026-12-07T23:12:23Z`.
