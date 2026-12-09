# Como o novo projeto pode consultar o PAXCARE

## Endereços
- Site publicado (versão atual): https://paxcare.com.br — alternativo: https://paxcare.lovable.app
- Repositório público: https://github.com/caio-padua/PAXCARE (branch `main`)
- No Lovable, dentro do projeto PAXPHARMA: digite **@PAXCARE** no chat para que ele leia o código diretamente (mesmo workspace).

## Arquivos para estudar
| Arquivo | O que aproveitar |
|---|---|
| `src/styles.css` | Tokens de cor, `--product-panel-bevel`, botões `.champagne-button` e `.quiet-button` (bevel elevado e pressionado), textura `.hero-texture`, luz `.hero-light`, ritmo `.section` e `.page-width` |
| `src/components/ui/button.tsx` | Como as variantes `champagne`, `care` e `quiet` foram ligadas ao Button |
| `src/components/triple-c.tsx` | Seletor com estado selecionado em inset bevel |
| `src/routes/index.tsx` | Estrutura editorial: abertura, seções alternadas, painéis B2C/B2B em moldura única |
| `AGENTS.md` | Regras de arquitetura do ecossistema (frontend no Lovable, operações no Manager) |

Links diretos:
- https://github.com/caio-padua/PAXCARE/blob/main/src/styles.css
- https://github.com/caio-padua/PAXCARE/blob/main/src/components/ui/button.tsx
- https://github.com/caio-padua/PAXCARE/blob/main/src/routes/index.tsx

## O que pode e o que não pode ser copiado
- Pode: técnica de relevo, estrutura de tokens, padrão de botões, ritmo de seções, textura e animações.
- Não pode: monograma, logotipo e imagens do Dr. Caio do PAXCARE; textos de saúde do cofre; qualquer chave ou configuração.
- Trocar sempre o azul-marinho (`--primary` do PAXCARE) pelo esmeralda dos tokens PAXPHARMA.

## Lojas irmãs para comparar
- PAXLAB e PAXBEAUTY já têm loja com carrinho local no Lovable; a PAXPHARMA pode seguir a mesma divisão `catalog.ts` + regras testadas + `api.ts` local, para facilitar a ligação futura com o Manager.
