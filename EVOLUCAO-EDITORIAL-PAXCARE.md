# Evolução editorial, comercial e visual do PAXCARE

## Baseline e diff verificável

- Baseline: `75ffc7c9b8ea5eae5cb67bcc6aa4e5ffeb225164` — demonstração isolada do Manager já implementada.
- Evolução incremental: nenhum recorte do site, nenhuma rota removida e nenhum ativo de marca substituído.
- Comparação: `git diff 75ffc7c9b8ea5eae5cb67bcc6aa4e5ffeb225164..<commit-final>`.
- Commit final: hash atribuído pelo Git ao salvar esta versão e informado na resposta de entrega.
- Manager/Replit: não modificado. Produção: não publicada.

## Decisão editorial

A combinação implementada responde às quatro jornadas sem misturar seus papéis:

- **Paciente B2C:** começa pelos próprios documentos, sem depender de clínica; organiza, acompanha e escolhe o que compartilhar.
- **Médico PF:** acesso individual por convite e somente às categorias autorizadas, sem promessa de diagnóstico ou verificação simulada.
- **Clínica PJ:** conexão pelo PAXMED, com interoperabilidade autorizada e separação entre operação clínica e história pessoal.
- **Corporate:** porta exclusiva de gestão e desenvolvimento, sem formulário ou autenticação paralela na vitrine.

O hero passa a comunicar valor em poucos segundos: “Sua saúde tem uma história. Agora, ela tem um lugar.” O CTA principal leva à explicação do produto; o secundário preserva o portal existente.

## Kaizens implementados

| Kaizen | Motivo | Resultado |
|---|---|---|
| Hero orientado a benefício concreto | A versão anterior era elegante, mas menos direta sobre o valor B2C. | Exames, laudos, registros, evolução e escolha de compartilhamento aparecem imediatamente. |
| Painel “Autonomia B2C” | Faltava explicar por que adotar o PAXCARE sem pertencer a uma clínica. | Três passos concretos: começar com o que já possui, formar a linha do tempo e compartilhar por escolha. |
| Jornadas B2C/B2B mais explícitas | “Toggles”, “PF/PJ” e “fechar diagnóstico” criavam distância ou excesso de promessa. | Linguagem de categorias, autorização, avaliação médica e responsabilidade de cada ambiente. |
| Revisão do Medical Members | “Quem chega primeiro”, “acesso imediato” e benefícios comerciais não confirmados podiam soar como urgência ou oferta. | Relação por convite preservada; condições comerciais remetidas à confirmação oficial, sem apagar o modelo de cadeiras. |
| “Clinic” → “Clínica” | Inconsistência idiomática no seletor e nos metadados. | Triple C passa a usar Cliente, Clínica e Corporate. |
| FAQ com sete respostas progressivas | Novas dúvidas não deveriam sobrecarregar o cabeçalho nem repetir avisos. | Autonomia, demonstração, médico, clínica, categorias, planos/créditos e IA explicados sob demanda. |
| Legenda da demonstração | Era preciso separar interação local, portal existente e futuro. | Três significados apresentados uma única vez, antes das 17 abas. |
| Estados vazios orientadores | Mensagens secas não ensinavam a próxima ação. | Upload, convite e conversa explicam como experimentar sem dados reais. |
| Erros humanos e sem instruções administrativas | O visitante não deve receber orientação sobre créditos ou configuração do workspace. | Indisponibilidade 401/402/403 ganha mensagem apropriada; contrato do serviço permanece inalterado. |
| 404 e falha de rota em português | Estados de erro estavam em inglês e com controles nativos divergentes. | Mensagens acolhedoras e botões compartilhados, mantendo relatório de erro existente. |
| Controles B2C/médicos com Button compartilhado | Padronização e foco consistente. | Corrigidos também dois overflows introduzidos pelo nowrap do componente base e verificados após o ajuste. |
| SEO autorreferente | Rotas não tinham canonical nem og:url. | `/` e `/medicos` receberam títulos, descrições, canonical e og:url próprios. |

## Inventário e preservação

### Rota `/`

| Área | Estado |
|---|---|
| Cabeçalho, marca e menu original: Visão, Experiência, Laudo, Rotina, Área do Médico, PAXMED e Planos | Preservados; nenhum item novo no cabeçalho. |
| Hero e seletor Triple C | Preservados e refinados; animações e símbolo oficial intactos. |
| `#visao` | Preservada; fotos e conteúdo mantidos, com microcopy revisada. |
| `#autonomia` | Nova âncora dentro da jornada de visão, sem criar menu duplicado. |
| `#experiencia` | Preservada. |
| Seção de ressonâncias | Preservada, incluindo apresentação para consulta. |
| `#laudo` e explicador existente | Interface preservada; somente tratamento editorial de indisponibilidade no cliente. |
| `#rotina` e protocolos | Preservados. |
| Cofre e compartilhamento | Preservados. |
| `#demonstracao` e 17 abas do Manager | Preservadas e abertas uma a uma no teste de navegador. |
| `#para-voce` | Preservada, com jornadas paciente/médico mais claras. |
| `#paxmed` | Preservada, com responsabilidade B2B explícita. |
| Faixa de benefícios | Preservada. |
| `#planos` | Essencial e Integral preservados, sem preços de rascunho na área comercial atual. |
| `#ferramentas`, `#creditos`, `#seguranca` | Preservados; redação de comparação refinada. |
| `#faq` | Nova seção progressiva, sem JSON-LD promocional. |
| `#acesso` e PAXHOME | Preservados. |
| Rodapé | Preservado; recebe apenas links complementares para Autonomia e Dúvidas. |

### Rota `/medicos`

- Hero, foto, seletor de perfil e acessos preservados.
- `#adesao`, `#circulo` e `#hierarquia` preservadas.
- Cadeiras, níveis e convites mantidos como modelo apresentado, sem promessa de disponibilidade imediata ou descontos não confirmados.
- Navegação para `/`, PAXMED e portal do paciente mantida.

### Rotas técnicas e demais arquivos

- `/api/explain-report`: rota e handler server-side não alterados.
- Nenhum endpoint server-side novo, banco, Cloud, autenticação, autorização, pagamento ou IA paralela criado.
- Nenhuma imagem ou animação removida; nenhum arquivo em `src/assets` alterado.
- Rastreabilidade anterior em `MANAGER-PAXCARE-rastreabilidade.md` preservada.

## Auditoria do explicador de laudos

### Estado real no baseline e nesta versão

- Interface: `src/components/report-explainer.tsx`.
- Rota existente: `src/routes/api/explain-report.ts`, somente `POST`.
- Implementação: `src/lib/ai/report-explainer.server.ts`.
- Serviço atual: Lovable AI Gateway, modelo configurado `openai/gpt-6.1-sol`.
- Segredo atual: `LOVABLE_API_KEY`, lido somente no servidor.
- Entrada: `reportText`, validada entre 15 e 12.000 caracteres.
- Saída: `summary`, `terms` e `questions`, validada por Zod.
- Instruções existentes proíbem diagnóstico, prescrição, invenção de resultados e afirmações de melhora/piora.
- O texto é transmitido ao serviço quando o usuário aciona a explicação. O código auditado não grava o laudo em banco.
- O handler existente não apresenta autenticação própria nem limitador de uso no código local; esses pontos devem ser tratados pelo Manager na migração, sem criar uma solução paralela nesta vitrine.

### Mudança desta etapa

Somente o cliente passou a apresentar uma mensagem adequada ao visitante para indisponibilidades 401/402/403. Rota, payload, resposta, modelo, validação e fluxo server-side permanecem intactos. Nenhuma chamada real ao explicador foi feita durante esta evolução; o teste novo simula a resposta 402 no navegador de testes.

### Proposta de migração futura para o Manager

1. O Manager define e publica o endpoint oficial; nenhuma URL operacional é presumida aqui.
2. Preservar o contrato `POST { reportText }` → `{ explanation }` e `{ error }`, incluindo limites e códigos de erro.
3. Manter segredo e chamada ao modelo exclusivamente no Manager; definir autenticação, autorização, limites de uso, logs e política de retenção no serviço responsável.
4. Restringir CORS à origem PAXCARE e preservar cancelamento por `AbortController`.
5. Validar resposta com o mesmo esquema e testar textos sintéticos, erros, indisponibilidade e ausência de diagnóstico.
6. Somente após validação real, trocar a configuração do cliente para a API Manager e retirar a dependência legada em etapa própria, sem janela de quebra.

## Evidências de verificação

- **34 testes aprovados** em cinco arquivos, incluindo regressões das 17 abas, planos, categorias, Corporate, explicador e navegação.
- **Build/typecheck:** `build OK` no harness em `2026-12-07T23:26:51Z`.
- **Desktop:** hero, CTA `#visao`, Autonomia, FAQ e as 17 abas verificados; nenhum link vazio ou overflow.
- **Celular 390 × 844:** menu, FAQ, conta e `/medicos` verificados; nenhum overflow após os ajustes dos controles compartilhados.
- **Teclado:** segunda pergunta da FAQ aberta com Enter sem fechar a primeira.
- **Reduced motion:** `animationName: none` no símbolo do hero.
- **SEO lido no DOM:** canonical e og:url `https://paxcare.com.br/` e `https://paxcare.com.br/medicos`.
- **Links externos:** `https://paxmed.com.br` e `https://paxmed.com.br/area` responderam HTTP 200 nesta sandbox; isso confirma resposta pública, não um fluxo autenticado.
- **Rede:** nenhuma chamada `/api/` durante a navegação editorial e pelas 17 abas.
- **Console:** a home no editor apresenta aviso de hidratação associado ao estilo `caret-color: transparent` injetado pela ferramenta de edição, também observado no baseline. Não houve `pageerror`; `/medicos` não apresentou esse aviso.

## Riscos e pendências

- Endpoint público do catálogo e cobrança continuam inativos; preços Premium/Exclusive permanecem somente como rascunho identificado.
- Migração do explicador para o Manager aguarda contrato e endpoint real validado.
- Endereços Corporate e de recuperação continuam aguardando configuração definitiva.
- Posicionamento da foto da mulher com celular permanece preservado e indeciso, como no baseline.
- A confirmação HTTP 200 do portal não valida login, vínculos ou operações clínicas.
- O aviso de hidratação do editor permanece como limitação de instrumentação da prévia, sem falha de execução observada.
- Metadados e demais alterações chegam ao domínio público somente na próxima publicação autorizada; nada foi publicado nesta etapa.
