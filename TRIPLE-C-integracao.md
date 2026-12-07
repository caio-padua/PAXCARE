# PAXCARE — Triple C

## Prévia
- Cliente preserva os perfis Paciente e Médico, os conteúdos, imagens e destinos existentes.
- Clínica apresenta a conexão PAXMED e as categorias futuras sem alterar vínculos operacionais.
- Corporate apresenta uma narrativa sobre o acesso exclusivo dos desenvolvedores autorizados, no mesmo fundo navy de Cliente e Clinic, com subtítulo e assinatura PADCOM.
- A vitrine não apresenta formulário, login, senha ou recuperação; nenhuma credencial, sessão ou permissão é simulada ou armazenada.

## Contrato necessário com Replit
Configurar `VITE_PAXCARE_CORPORATE_URL` com o endereço HTTPS definitivo e `VITE_PAXCARE_CORPORATE_RECOVERY_URL` com o endereço HTTPS de recuperação confirmado. Não há destinos provisórios padrão. Endereços com credenciais embutidas ou protocolos diferentes de HTTPS são rejeitados.

O botão de acesso abrirá o sistema externo em nova aba, sem enviar dados desta vitrine. A identificação e a senha deverão ser solicitadas pelo próprio sistema Replit, que deve garantir autenticação, recuperação, autorização empresarial e isolamento de dados. Nenhum login conectado foi implementado ou verificado neste projeto. Um eventual formulário integrado exigirá contrato e revisão de segurança próprios; não enviar credenciais por URL.

## Verificação
- 23 testes passaram, incluindo as 19 verificações anteriores e quatro verificações da fronteira Corporate.
- Navegação Cliente → Clínica → Corporate → Cliente verificada em 1440×1000, 896×678, 768×1024 e 390×844, sem erros de execução ou rolagem horizontal.
- A alternância carregou somente os ativos originais da marca; não houve envio de dados ou chamadas de autenticação.
- Compilação automática: OK. Avisos de montagem HTML/stylesheet no ambiente de testes já existente não apareceram como erros no navegador.
- Nenhum banco, autenticação, domínio, site publicado ou projeto externo foi alterado.

Pendente: receber e validar os endereços definitivos do Replit; aprovação visual antes de publicar.