# PAXCARE × Manager — fidelidade das telas

Origem: `caio-padua/Protocolo-Manager` @ `7192c5e3dbda26948e84dcdb944a6045050fa338`. Base PAXCARE: `b17b45b`.
A origem de cada extração (arquivo, linhas, SHA-256) está em `manager-ui-origins.json`.

## Regras aplicadas
- Toda API, autenticação, banco, cobrança e IA permanecem no Manager. As extrações não fazem `fetch`, não usam token, não gravam nada.
- Pedidos, PIX, cobranças, downloads, envio de fotos, agendamento e exclusão de conta ficam desativados (botões `disabled`).
- Preços e nomenclaturas não foram alterados.
- As adaptações anteriores foram mantidas ao lado das extrações. Nada foi removido.

## 17 abas + 2 subtelas
| Aba | Origem no Manager | Destino | Classificação |
|---|---|---|---|
| Início | area.tsx 1291–1368 | area-panels `InicioTab` + atalho Meus Bolões | Parcial (dados de exemplo) |
| Protocolos | area.tsx 1374–1467 | `ProtocolCard` | Parcial |
| Agenda | area.tsx 1513–1798 | `AgendaTab`, `AgendaHistory` | Parcial, confirmação desativada |
| Documentos | area.tsx 1803–1963, PedidosMedicos, ExamesAvulsos | `DocumentosTab` | Parcial, listas vazias |
| Upload Exames | area.tsx 2302–2455 | `EnviarTabForm` | Parcial, sem envio |
| Evolução | EvolucaoExamesPanel 1335–1422, area.tsx 2014–2182 | `EvolucaoExamesPanel`, `PlanilhaComparativaPortal` | Parcial (ferramentas + planilha; sem cabeçalho congelado) |
| Meu Pulso | MeuPulsoCliente 203–369, GraficoZonas, PainelPulso | `MeuPulsoCliente` | Parcial: campos, períodos, notas, médias, gráficos e histórico; réguas clínicas não reproduzidas |
| Minhas Fotos | FotosCorpoCliente, fotos-corpo/shared | `FotosCorpoCliente` | Parcial, silhuetas, sem imagens |
| Minha Categoria | MinhaCategoriaCliente 38–100 | `MinhaCategoriaCliente` | Estado “sem categoria” apenas |
| Grupo VIP | ClubVipCliente, GrupoVipConexao 60–104 | `ClubVipCliente` | Aceitar/recusar/sair locais |
| Comunicação | ComunicacaoPaineis, ConversaPaxcare | adaptação anterior | **Não extraída** |
| PAXCARE | PaxCareCofre, PaxCareConviteMedico | adaptação anterior | **Não extraída** |
| PAXSTORE | paxstore/index.tsx | `PaxStore` | Parcial, links externos, sem iframe; PAXPHARMA sem venda |
| PAXHOME | area.tsx 345 | `SiteEmbutido` | Link configurado, sem iframe |
| PAXPRICE | area.tsx 346 | `SiteEmbutido` | Link configurado, sem iframe |
| Premium | RecursosPremiumCliente | `RecursosPremiumCliente` + comparativo CAM/Credits anterior | Parcial |
| Meu Plano / Conta | PaxCarePlanosPaciente, ExcluirContaPaxCare | cartões anteriores + `ExcluirContaPaxCare` | Planos **não extraídos**; exclusão desativada |
| Meus Bolões (subtela) | MeusBoloesCliente, GrupoVipBoloes | `MeusBoloesCliente`, `GrupoVipBoloes` | Parcial, ida/volta conforme origem |
| Meus Jogos (subtela) | meus-jogos/* | `MeusJogosCliente`, Volante, Pedidos, Resultados | Parcial: volante local; pedidos/PIX/comprovante desativados |

## Testes
- Vitest: 44/44 (6 arquivos; 10 novos em `manager-fidelity.test.tsx`).
- Playwright desktop 1280×1800 e celular 428×792: 17 abas e 2 subtelas abertas, sem erros, sem rolagem lateral e sem requisições para `/api/` ou `paxmed.com.br`.
- Testes e2e do Manager foram lidos e usados como referência de seletores e estados. Não foram executados: exigem servidor e banco do Manager.

## Limitações
- Não foi possível renderizar o Manager original aqui (dependências de workspace, Clerk e servidor). Não há comparação pixel a pixel.
- Cofre, convites, comunicação, conversa e planos ainda usam a adaptação anterior. São a próxima etapa.
- Jogos e bolões são recreação adulta. Exibir isso publicamente depende de avaliação jurídica e comercial.
