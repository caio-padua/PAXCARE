# Revisão da experiência de testes — 29/11/2026

## Estado inicial e limites
- Versão inicial: `c5c310c`. O histórico e AGENTS.md foram inspecionados antes das alterações.
- Projeto atual: PAXCARE. Pax Med, Manager e PAXINVESTORS não foram alterados.
- A ferramenta de URLs informa publicação existente em https://paxcare.lovable.app e domínios https://paxcare.com.br e https://www.paxcare.com.br. Não houve publicação, implantação, mudança de domínio ou checagem de disponibilidade pública nesta revisão.
- Não há cliente de banco conectado, autenticação própria, página Admin ou arquivos jurídicos identificados no código deste projeto. Nenhum arquivo foi excluído. Nenhuma proteção de administrador foi criada ou alegada.
- Existe um serviço real de explicação de laudos em `/api/explain-report`, com chamada ao AI Gateway. Seu contrato e suas verificações não foram modificados; não foi ativado Cloud nem conectado novo serviço.

## Alterações efetuadas
| Arquivo | Alteração |
| --- | --- |
| `src/components/doctor-area.tsx` | Laboratórios numerados em vez de empresas reais; termos naturais de identificação e leitura; substituição de “adesão confirmada” por abertura local da seleção; aviso junto à identificação esclarecendo ausência de envio e verificação de identidade; cadeiras sem alegação de reserva realizada. |
| `src/routes/medicos.tsx` | Remoção da explicação operacional repetitiva de demonstração; “vantagens reais” substituído por “novas possibilidades”, sem verificar ofertas. |
| `src/components/report-explainer.tsx` | Aviso antes da ação sobre envio real do texto à IA, uso de exemplos e cuidado com dados pessoais; ressalva clínica existente preservada. |
| `src/components/pax-previews.tsx` | Aviso curto na visualização de PDF sem geração de arquivo e no resumo de compartilhamento sem envio real. |
| `src/test/app-routing.test.tsx` | Ajuste do botão e teste adicional para ausência de chamadas e gravação persistente na identificação e alternância de categorias. |
| `AGENTS.md` | Regra de localização dos avisos e preservação do contrato real de IA. |
| `roadmap.md` | Tarefa registrada e concluída. |
| `REVISAO-testes-PAXCARE.md` | Este relatório. |

Não havia faixas globais intrusivas a remover. Identidade, imagens, estilos, animações e destinos de acesso foram preservados. PAXHOME mantém a indicação específica previamente solicitada de “em desenvolvimento”, pois não houve pedido de ativação do serviço.

## Funções e evidências
| Ação | Funcionamento atual | Verificação nesta revisão |
| --- | --- | --- |
| Navegação paciente/médico e menus | Local, com página `/medicos` | Navegação real em notebook e celular. |
| Categorias de exames, rotina, protocolos e cofre | Estado temporário React e conteúdo exemplificativo | Testes automatizados; exames, rotina e cofre também no navegador. |
| Identificação Nome/CRM/CPF | Validação de formato local, não comprovação de identidade ou registro | Preenchimento de exemplo, abertura, alternância e retorno conferidos; teste garante ausência de fetch e escrita em localStorage. |
| Compartilhamento de saúde | Seleção local, não envio ou permissão real | Resumo aberto e ausência de integração esclarecida. |
| PDF de evolução | Visualização local, não download ou geração | Abre e retorna ao histórico em ambas as telas. |
| PAXHOME | Abre/fecha descrição local, sem contratação | Conferido; teste existente garante ausência de navegação, fetch e persistência. |
| Explicação de laudo | Serviço existente pode transmitir texto à IA | Resposta de erro interceptada no navegador e exibida no fluxo; resposta de sucesso simulada no teste unitário. Não houve chamada real ao modelo nesta revisão. |
| Acessos paciente | Links para https://paxmed.com.br/area | Destinos conferidos pelos testes; não foi testado login externo nem acesso a prontuário real. |
| Compartilhar site/convite PAXMED | Compartilhamento nativo ou cópia, não envio automático de convite clínico | Código preservado; não exercitado isoladamente nesta revisão. |
| Pagamento, upload, login próprio, Admin | Não implementados neste projeto | Nenhum formulário de senha/cartão ou serviço novo criado. |

## Resultados
- 19 testes passaram, incluindo o novo teste de ausência de envio/persistência na área médica.
- Compilação automática: `build OK` em 29/11/2026 às 05:42:17 UTC; nenhum build manual foi executado, conforme o ambiente Lovable.
- Navegador: 1440 × 1000 e 390 × 844, sem erro de execução ou rolagem horizontal; navegação terminou em `/medicos`.
- Capturas inspecionadas do início, área médica, aviso de arquivo e erro de IA: conteúdo legível sem sobreposição nas áreas alteradas.
- Chamadas externas observadas: apenas Google Fonts (folhas de estilo e fontes). A solicitação de IA foi interceptada localmente com HTTP 503 para conferir o erro sem transmitir laudo ao serviço real. Links externos não foram abertos.
- Os testes em ambiente jsdom emitem avisos anteriores sobre renderização de `<html>` dentro do contêiner de testes e CSS com href vazio; não foram observados no navegador real.
- Não houve alterações de banco, cadastros, autenticação, contratos de servidor, mecanismos sanitários, credenciais ou arquivos de marca.

## Pendências fora do escopo
- Login, convite e dados clínicos reais dependem do Manager; esta revisão não comprova esses fluxos.
- A posição definitiva da foto preservada e a confirmação externa de TLS continuam pendências anteriores, sem mudanças nesta revisão.
- Publicação permanece condicionada à autorização expressa do Dr. Caio.