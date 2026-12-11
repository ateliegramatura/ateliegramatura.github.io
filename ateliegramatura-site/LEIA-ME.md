# Site do Ateliê Gramatura² · catálogo de Natal

**No ar em:** https://ateliegramatura.github.io (repositório ateliegramatura/ateliegramatura.github.io, arquivos dentro da pasta `ateliegramatura-site/`).

Desde 10/12/2026 o site é um catálogo simples, no estilo de app de delivery: lista de produtos com foto e preço; ao tocar, abre a descrição, mais fotos, as opções e o botão de pedir no WhatsApp. Dá para juntar vários itens na sacola.

## O que editar
- `produtos.js`: **o único arquivo do dia a dia** (WhatsApp, preços, produtos, fotos, pisca-pisca e embalagem).
- `img/cat/`: fotos do catálogo (quadradas, 720 x 720, em .webp). A primeira foto da lista `fotos` é a do catálogo.
- `catalogo.css`, `natal.css`, `styles.css`, `app.js`: visual e funcionamento (não precisa mexer).

## Atalhos úteis
- Trocar o preço da embalagem da árvore grande: `embalagemGrande: 6.90` no `CONFIG`.
- Trocar o preço do pisca-pisca em todas as árvores: `pisca: 12`.
- Ligar a Mini árvore Rosa: em `arvore-mini-rosa`, troque `ativo: false` por `ativo: true` e ponha as fotos.
- Link direto para um produto: https://ateliegramatura.github.io/ateliegramatura-site/#promo-dupla (troque pelo `id` do produto).
