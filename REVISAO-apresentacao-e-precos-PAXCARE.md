# PAXCARE — apresentação e conferência de preços

## Versão e limites

Baseline PAXCARE: `dcf2d9631a0a66a336c35b3a02edf928174d14a2`.
Alterações somente na apresentação e nos seletores dos testes correspondentes. Não foram alterados Manager, autenticação, serviços de IA, dados, catálogo oficial, valores numéricos, domínios ou publicação.

## Conferência GitHub em 7 de dezembro de 2026

Leitura pela conexão GitHub caiolovable. A branch `main` de `caio-padua/Protocolo-Manager` aponta para `fc48e64671826930b6965d99cbcb8f25e5058663`; a branch indicada na auditoria, `homologacao/paxmed-modelo-2b`, continua em `7192c5e3dbda26948e84dcdb944a6045050fa338`.

| Referência lida | Resultado confirmado no código |
| --- | --- |
| `artifacts/api-server/src/lib/paxcare-planos.ts` na main | Preço, franquia, excedente e desconto são configuráveis e nascem NULL. Não há preços oficiais fixos no módulo. Isso não confirma quais valores estão cadastrados no banco atual. |
| `artifacts/padcom/src/components/MinhaCategoriaCliente.tsx` na main | Prata/Ouro/Platinum/Diamond são níveis de relacionamento do Instituto Pádua; sem preço ou comparativo nesta interface e independentes do Grupo VIP. |
| `artifacts/padcom/src/components/PaxCarePlanosPaciente.tsx` no commit indicado | A tela recebe valores do catálogo por chamadas autenticadas. Não contém a tabela 0/19,90/39,90/79,90 fixada como oferta oficial. |
| `artifacts/api-server/src/routes/paxcare-planos.ts` no commit indicado | Gestão de catálogo exige titular da plataforma. A rota de planos do paciente exige token. Nenhuma rota de paciente ou administrativa foi chamada. |

Nenhum registro do banco do Manager foi consultado. O GitHub mostra código, não valores atuais das linhas. Não houve contato independente com ChatGPT, para o qual não há conexão de conversa disponível neste chat.

## Alterações de apresentação

- Retiradas faixas globais de demonstração, legenda de disponibilidade e etiquetas repetidas nas 17 abas; classificação técnica permanece no inventário.
- Títulos e explicações reformulados como narrativa de produto. Navegação, animações, imagens, rotas, destinos e funções existentes preservados.
- Formulário de convite com nomes naturais e botão “Montar convite”; mantém confirmação de dados de teste, validação restrita e aviso de ausência de envio/concessão junto à ação.
- Seleção de arquivo continua apenas com nome temporário; conversa e compartilhamento continuam locais, com informações junto ao uso. Não se afirma envio, armazenamento ou permissão clínica real.
- PAXHOME tem nome limpo e descrição da proposta de cuidado em casa, sem destino externo, agendamento ou contratação.
- Quatro preços e quatro descontos anteriores preservados em Meu Plano / Conta, sem repetir “rascunho” em cada cartão. Uma nota identifica os valores como referências para avaliação, sem cobrança.
- Seção comercial principal continua com Essencial/Integral sem preços, aguardando resposta à pergunta sobre aprovação dos valores mensais. Não se infere aprovação comercial a partir de categorias institucionais.

## Verificações

- 34 testes aprovados em cinco arquivos. Os avisos de renderização do harness de testes (html dentro de div e href vazio) já pertencem ao modo de renderização dos testes e não foram tratados como prova de falha dos fluxos reais.
- Playwright desktop 1280×1800, celular 390×844 e tela atual 896×678: 17 abas, quatro valores, categorias independentes, criação/revogação local de convite e mensagem temporária.
- Nenhum pageerror, nenhuma rolagem lateral da página e nenhuma requisição para `/api/` ou `paxmed.com.br` nessas interações. Navegação ao destino externo não foi exercitada novamente nesta revisão; não se declara funcionamento do serviço de destino.
- Compilação da revisão de apresentação: build OK. A verificação final é registrada no log da plataforma após a última edição.

## Pendências específicas

1. Aprovação dos valores mensais pelo Dr. Caio, ou fornecimento do catálogo real exportado pelo Manager, para exibi-los como preços aprovados na seção principal.
2. Catálogo público e contratos operacionais continuam sob responsabilidade do Manager. Integração e cobrança não são ativadas por uma mudança editorial.
3. Nada publicado; a apresentação pode ser revisada no editor.
