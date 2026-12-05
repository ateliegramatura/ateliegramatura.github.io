# Site de pedidos · Ateliê Gramatura²

**No ar em:** https://gramatura-atelie.github.io/gramatura-atelie/ (repositório github.com/gramatura-atelie/gramatura-atelie, com os arquivos do site direto na raiz)

Dica: se um dia renomear o repositório para `gramatura-atelie.github.io`, o link fica mais curto: https://gramatura-atelie.github.io

Site de uma página para o link na bio. HTML, CSS e JS puros, sem instalação.

## Arquivos
- `index.html`: a página
- `produtos.js`: **o único arquivo que você edita no dia a dia** (número do WhatsApp, produtos, preços, prazos, fotos)
- `styles.css` e `app.js`: visual e funcionamento
- `img/`: fotos em WebP (cada produto em dois tamanhos: `nome-480.webp` e `nome-800.webp`)


## Especial de Natal (desde 05/12/2026)
O site está na versão de Natal: bolinhas com foto em destaque, árvores logo depois, gorro no G², pisca-pisca e cores de Natal.
- `natal.css`: só a decoração de Natal (gorro, pisca-pisca, neve, vermelho).
- Itens fora do Natal (topos 3D, kit festa, caixinhas, convites, save the date, caixa presente) estão com `ativo: false` no `produtos.js`. Para voltar com eles, troque para `ativo: true`.
- Bolinhas: os preços do kit ficam no produto `bola-foto` (opção "Quantidade"). A caixinha de presente soma `maisPorBola: 1` para cada bolinha (kit 3 + caixinhas = R$ 28).
- Cores do laço: opção "Cor do laço". Para tirar ou pôr uma cor, apague ou copie uma linha.
- **Depois do Natal:** suba de novo os arquivos da pasta `site-normal` (cópia do site de antes do Natal, guardada no ateliê) ou troque `ativo` dos produtos e apague a linha do `natal.css` no `index.html`.

## Antes de publicar
Abra `produtos.js` e troque `5547XXXXXXXXX` pelo número do WhatsApp (55 + DDD + número, só dígitos).

## Como editar um produto
No `produtos.js`, cada produto é um bloco `{ ... }`. Mude o texto entre aspas e salve.
- Esconder sem apagar: `ativo: false`
- Selo no cartão: `selo: "Mais pedido"` (ou apague a linha)
- Trocar foto: salve `minha-foto-480.webp` e `minha-foto-800.webp` em `img/` e escreva `foto: "minha-foto"`
- Link direto para um produto: `seusite/#bola-foto` (o `id` do produto) abre o produto já aberto. Bom para stories.

## Publicar grátis (sem domínio)
**GitHub Pages:** suba a pasta para um repositório público, vá em Settings → Pages → Branch `main` / pasta raiz → Save. Em 1 minuto fica no ar em `https://USUARIO.github.io/NOME-DO-REPO/`.

**Netlify (alternativa):** crie conta grátis, abra app.netlify.com/drop e arraste a pasta. Depois, em Site configuration → Change site name, use `ateliegramatura` → `https://ateliegramatura.netlify.app`.

## Trocar para um domínio próprio depois
1. Registre o domínio (ex.: `ateliegramatura.com.br` no registro.br, cerca de R$ 40 por ano).
2. **GitHub Pages:** Settings → Pages → Custom domain → digite o domínio. No registro.br, em DNS, crie:
   - 4 registros `A` para `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 registro `CNAME` para `www` → `gramatura-atelie.github.io`
   Marque "Enforce HTTPS" quando aparecer.
3. **Netlify:** Domain management → Add a domain, e siga os registros que ele mostrar.
4. Troque o link na bio do Instagram e do TikTok. O endereço antigo continua funcionando.
