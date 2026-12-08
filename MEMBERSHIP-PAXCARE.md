# PAXCARE Membership

## Baseline e escopo
- Baseline preservado: `475a2b3`.
- Evolução incremental da seção `#planos` e da aba `Meu Plano / Conta`, sem remover rotas, menus, as 17 abas, subtelas, imagens ou animações.
- Nenhum backend, banco, autenticação, pagamento ou operação do Manager foi criado ou alterado. Nada foi publicado.

## Catálogo apresentado
| Plano | Preço mensal |
| --- | ---: |
| Silver | R$ 9,90 |
| Gold | R$ 19,90 |
| Platinum | R$ 39,90 |
| Diamond | R$ 79,90 |

Esses nomes substituem Essencial, Integral, Premium e Exclusive como categorias principais de planos. A área existente Recursos Premium foi preservada.

As categorias Prata, Ouro, Platinum e Diamond do Instituto Pádua permanecem independentes dos planos PAXCARE, mesmo com nomes semelhantes. Os antigos percentuais de desconto não foram apresentados como condições dos novos planos.

## Experiência implementada
- Componente compartilhado `MembershipPlans`, alimentado pelo mesmo catálogo local em `src/lib/paxcare-portal.ts` na vitrine principal e na conta.
- Cards com ordem consistente: nome, conceito, preço, periodicidade, descrição, benefícios, seleção e CTA.
- Gold inicia em destaque; selecionar outro plano altera somente o estado visual local, com `aria-pressed`, moldura ouro/champanhe e coluna correspondente destacada na tabela.
- CTAs preservam o destino `https://paxmed.com.br/area`; selecionar não navega, não grava e não contrata.
- Comparativo acessível com oito recursos em linhas comuns, estados incluído/não incluído/sob condições, região focável por teclado e primeira coluna fixa durante a rolagem.
- Desktop: quatro colunas. Tablet: duas. Celular: cards empilhados e tabela com rolagem interna orientada por microcopy.
- Movimento de transição desativado com `prefers-reduced-motion`.
- Kaizen verificado: os CTAs dos variants champagne e outline receberam altura mínima comum de 48 px, eliminando uma diferença real de 12 px na linha final dos cards.

## Integração futura
A fronteira pública já existente em `src/lib/paxcare-catalog.ts` foi preservada. Ela aceita somente endpoint HTTPS configurado, bloqueia rotas `/area-paciente/` e usa leitura sem credenciais. Não foi configurada nem chamada nesta etapa. Preços, benefícios, destaque, aprovação e textos dinâmicos continuam dependentes de contrato público validado do Manager.

## Verificação
- 7 arquivos de teste, 51 testes aprovados.
- Testes novos cobrem os quatro preços, a ordem/nomenclatura, oito linhas comparativas, seleção visual, destino do portal e ausência de rede, persistência e checkout.
- Build/typecheck automático: OK.
- Playwright: 1440×1000, 896×678 e 390×844.
- Títulos, preços e CTAs alinhados em cada linha da grade; quatro/duas/uma coluna conforme o tamanho.
- Nenhum overflow horizontal do documento, erro de console/page error ou chamada privada/`/api/` durante a navegação e seleção.
- Tabela sem overflow no desktop e tablet; no celular, overflow restrito ao contêiner rolável (314 px visíveis, 700 px de conteúdo).
