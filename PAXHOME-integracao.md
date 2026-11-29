# PAXHOME — ponte visual de prévia

## Alteração nesta etapa
No portal visual do paciente, na seção `#acesso` da página principal, foi acrescentado um acesso discreto com o texto **PAXHOME · em desenvolvimento**, abaixo de “Entrar na experiência”. O acesso abre e fecha uma descrição de cuidados domiciliares futuros, sem sair da página.

O estado é temporário, apenas em memória da página. Não há formulário, envio de dados, agendamento, chamada de serviço, domínio de destino, persistência ou alteração de banco. Os acessos existentes ao PAXMED permanecem intactos.

## Integração futura no Manager
Este projeto contém uma apresentação do portal, não o aplicativo autenticado de paciente do Manager. Nenhuma alteração foi realizada no Manager ou no projeto Pax Med separado.

Quando houver ambiente de teste seguro no Manager, o ponto equivalente para integrar é a área autenticada do paciente, junto aos serviços de cuidado, separado dos documentos e permissões já existentes. Primeiro confirmar com o responsável pelo Manager o destino interno, a disponibilidade real do serviço, as permissões e o contrato de dados. Não utilizar domínio público presumido nem compartilhar dados de saúde por padrão.

Qualquer conexão real, armazenamento, agendamento ou implantação exige uma etapa posterior autorizada; este acesso não comprova tais fluxos.