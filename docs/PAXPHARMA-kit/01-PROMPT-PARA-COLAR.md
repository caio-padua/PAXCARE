Crie a PAXPHARMA: site institucional + loja própria com catálogo e carrinho, em português brasileiro, com acabamento de alto requinte.

## O que é a PAXPHARMA
Farmácia de manipulação com produção própria de manipulados e injetáveis. Faz parte do ecossistema PAX (PAXCARE, PAXMED, PAXLAB, PAXPRICE, PAXFIT, PAXBEAUTY, PAXHOME). No site próprio aparecem **somente produtos PAXPHARMA, sem concorrentes**. A mesma marca também será vendida dentro da PAXLAB (loja multimarcas), mas isso não é construído aqui.

## Páginas (rotas separadas)
- `/` Início: abertura imponente com a assinatura PAXPHARMA, frase de valor, linhas Manipulados e Injetáveis, produção própria, destaques do catálogo, como funciona, para prescritores, chamada final.
- `/sobre` A PAXPHARMA: visão, laboratório, processo produtivo, qualidade (sem inventar licenças, certificações ou registros).
- `/loja` Catálogo: busca, filtros por linha (Manipulados, Injetáveis) e forma farmacêutica, cartões de produto em painel com relevo.
- `/produto/$slug` Ficha: nome, linha, apresentação, seleção de variação/quantidade, aviso “venda mediante prescrição quando aplicável”, adicionar ao carrinho.
- `/carrinho` Carrinho: itens, quantidade, remover, subtotal, botão “Finalizar pedido” que mostra apenas a mensagem discreta “A finalização de pedidos será habilitada em breve.” (sem pagamento).
- `/como-funciona` Etapas: prescrição → análise farmacêutica → produção → conferência → entrega.
- `/prescritores` Relacionamento com médicos, sem formulário de login.
- `/contato` Somente texto; nenhum formulário que finja envio.

## Catálogo demonstrativo
Crie 8 itens genéricos claramente de vitrine (ex.: “Fórmula manipulada — cápsulas”, “Solução injetável — ampola 2 mL”), com preço exibido como “Sob consulta”. Não invente composições, indicações, efeitos terapêuticos nem preços reais. Centralize o catálogo em `src/lib/catalog.ts` e as regras de carrinho (quantidade mínima 1, máxima 10, uma linha por variação) em `src/lib/cart-rules.ts`, com testes.

## Carrinho
Estado local no navegador (localStorage com prefixo `paxpharma:`), lido só no cliente para evitar erro de hidratação. Contador no ícone do cabeçalho.

## Identidade visual (siga exatamente)
Use o arquivo 02-IDENTIDADE-VISUAL-PAXPHARMA.md e os tokens do 03-TOKENS-PAXPHARMA.css. Resumo:
- Cor-assinatura: **Verde Esmeralda Profundo** `#0c3b2e` → `#14523f`, com **ouro champanhe** `#b8924d`/`#f1dca6` e **marfim** `#f7f3ea`/linho `#ece3d0`.
- Títulos em **Cormorant Garamond** (500/600, itálico nos destaques); corpo em **Inter**.
- Cabeçalho escuro esmeralda com fio dourado; seções alternando esmeralda e marfim/linho.
- Painéis com relevo “up bevel”: borda dourada fina, luz interna em cima, sombra embaixo, raio 6–8px.
- Botões retangulares (raio 3px): primário ouro metálico em relevo; secundário esmeralda em relevo com borda dourada; estado pressionado “inset bevel”.
- Forro/textura sutil: trama fina de pontos dourados com 10–13% de opacidade nas áreas escuras.
- Luz dourada lenta (8s) na abertura; respeitar `prefers-reduced-motion`.
- Todas as cores como tokens semânticos em `src/styles.css`; nada de cores soltas nos componentes. Crie variantes `champagne`, `emerald` e `quiet` no Button.

## Referência de padrão
Siga o mesmo padrão de painéis, botões, forro e ritmo editorial do PAXCARE, trocando o azul-marinho pelo verde esmeralda:
- Site: https://paxcare.com.br
- Código: https://github.com/caio-padua/PAXCARE (veja `src/styles.css` e `src/components/ui/button.tsx`)
Não copie a logo/monograma do PAXCARE: crie a assinatura tipográfica própria “PAXPHARMA” com o selo descrito no arquivo 02.

## Limites
- Frontend apenas: sem banco, login, pagamento, envio de receita ou backend paralelo. Toda operação real virá depois do Manager (Replit).
- Não afirmar homologação, licença sanitária, certificação ou produção em operação.
- Não incentivar uso de injetáveis nem automedicação.
- Não publicar nem conectar domínio sem minha autorização.
- Responsivo impecável no celular e acessível por teclado.
