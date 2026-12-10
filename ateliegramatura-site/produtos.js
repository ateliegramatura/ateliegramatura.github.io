/* =========================================================
   ATELIÊ GRAMATURA² · CATÁLOGO
   Este é o ÚNICO arquivo que você precisa editar no dia a dia.
   - Troque o número do WhatsApp em CONFIG.whatsapp (só números, com 55 + DDD).
   - Para mudar um produto: edite nome, preço, prazo etc. entre as aspas.
   - Para trocar a foto: coloque a nova imagem na pasta img/ com dois tamanhos
     (nome-480.webp e nome-800.webp) e escreva o "nome" no campo foto.
   - Para tirar um produto: apague o bloco { ... }, inclusive a vírgula.
   - Para esconder sem apagar: mude ativo: true para ativo: false.
   - Produtos com "opcoes" mostram escolhas (tamanho, kit...) e somam o preço
     na comanda. O valor de cada escolha fica em preco ou mais.
   ========================================================= */

window.CONFIG = {
  whatsapp: "5547988507487",           // <- TROQUE AQUI: 55 + DDD + número, só dígitos
  instagram: "ateliegramatura",
  tiktok: "ateliegramatura",
  prazoNatal: "2026-12-13",            // último dia para pedidos de Natal (ano-mês-dia)
  mensagemGeral: "Oi! Vim pelo site e quero fazer um pedido de Natal 🎄",

  // Oferta de primeira compra (aparece na faixa do topo, no rodapé e vai escrita na mensagem do WhatsApp).
  // Para desligar: ativo: false. Para mudar o valor: troque percentual e cupom.
  desconto: { ativo: true, percentual: 10, cupom: "PRIMEIRA10" },

  // Endereço mostrado no rodapé. Deixe "" no que não quiser mostrar.
  endereco: { cidade: "Brusque", estado: "Santa Catarina", cep: "88354-000", complemento: "" },
};

window.CATEGORIAS = [
  { id: "natal",      nome: "Especial de Natal",       destaque: "Natal",    nota: "pedidos até 13/12" },
  { id: "festa",      nome: "Festa infantil 3D",       destaque: "Festa",    nota: "no tema da sua festa" },
  { id: "convites",   nome: "Convites",                destaque: "Convites", nota: "casamento e save the date" },
  { id: "embalagens", nome: "Para presentear",         destaque: "Mimos",    nota: "embalagens de Natal" },
];

window.PRODUTOS = [
  {
    id: "bola-foto", categoria: "natal", ativo: true, selo: "Mais pedido",
    secao: "bolinhas",   // o cartão leva para a seção "Monte seu kit de bolinhas"
    nome: "Bolinha de acrílico com foto", nomeComanda: "Bolinhas com foto",
    curta: "Acrílico de 6,5 cm com a sua foto, cada uma na sua caixinha casinha. Kit 3 por R$ 28.",
    descricao: "Bolinha de acrílico transparente de 6,5 cm com a foto que você escolher: a família, o casal, o pet, o primeiro Natal do bebê. Na frente vai a sua foto; no verso, \"Feliz Natal\", uma mensagem, a sua própria frase (sem custo) ou a foto de novo. Leva flocos de neve de isopor, laço na cor da sua árvore e cordão dourado para pendurar. Cada bolinha vai na sua caixinha casinha com janelinha, pronta para presentear.",
    preco: "R$ 11", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Foto na frente", "Verso", "Cor do laço", "Caixinha casinha inclusa"],
    foto: "natal-bolinhas-laco-flocos",   // foto real de um pedido (a antiga era natal-bola-acrilico-com-foto)
    // Exemplos de frase que aparecem na simulação quando a pessoa escolhe "Sua frase" e ainda não escreveu nada.
    exemplosFrase: ["Os melhores momentos foram com você", "2021 · 2027", "Vovó, te amamos", "Nosso primeiro Natal juntos"],
    // QUANTIDADE: "preco" é o valor do kit; "bolas" diz quantas bolinhas vêm (usado na caixinha e na economia).
    // CAIXINHA: agora vem sempre (obrigatória) e já está no preço do kit. "caixinha: true" faz a simulação desenhar a caixinha.
    // LAÇO: "foto" escolhe a foto real que aparece na seção (img/NOME.webp, com fundo transparente).
    opcoes: [
      { id: "kit", nome: "Quantidade", itens: [
        { nome: "1 bolinha",       detalhe: "com caixinha", preco: 11, bolas: 1, caixinha: true },
        { nome: "Kit 3 bolinhas",  detalhe: "R$ 9,33 cada", preco: 28, bolas: 3, caixinha: true, selo: "mais pedido" },
        { nome: "Kit 5 bolinhas",  detalhe: "R$ 9 cada",    preco: 45, bolas: 5, caixinha: true },
        { nome: "Kit 10 bolinhas", detalhe: "R$ 8,50 cada", preco: 85, bolas: 10, caixinha: true },
      ]},
      { id: "verso", nome: "Verso da bolinha", prefixo: "Verso", nota: "A frente leva sempre a sua foto. A foto e a frase você combina pelo WhatsApp.", itens: [
        { nome: "Feliz Natal",       detalhe: "arte de Natal",        mais: 0 },
        { nome: "Mensagem",          detalhe: "frase de carinho",     mais: 0 },
        { nome: "Sua frase",         detalhe: "dedicatória, datas",   mais: 0, frase: true },
        { nome: "Foto dos 2 lados",  detalhe: "frente e verso",       mais: 0 },
      ]},
      { id: "laco", nome: "Cor do laço", prefixo: "Laço", nota: "Escolha a cor que combina com a sua árvore. Outra cor? É só pedir no WhatsApp.", itens: [
        { nome: "Vermelho",            cor: "#B8282E", amostra: ["#B8282E"], foto: "bolinha-par-vermelho" },
        { nome: "Vermelho com flocos", cor: "#B8282E", flocos: true, amostra: ["#B8282E", "#FFFFFF"], foto: "bolinha-par-vermelho" },
        { nome: "Verde",               cor: "#A7B43A", amostra: ["#A7B43A"], foto: "bolinha-laco-verde" },
        { nome: "Dourado",             cor: "#C9973A", amostra: ["#C9973A"], foto: "bolinha-laco-verde" },
        { nome: "Azul",                cor: "#1E3461", amostra: ["#1E3461"], foto: "bolinha-par-vermelho" },
        { nome: "Branco",              cor: "#F4F1EA", amostra: ["#F4F1EA"], foto: "bolinha-laco-verde" },
      ]},
    ],
  },
  // ÁRVORES DE CHENILLE (preços fechados em 10/12). O pisca-pisca soma R$ 12; a embalagem presente, R$ 7,90.
  {
    id: "arvore-mini-noel", categoria: "natal", ativo: true,
    nome: "Mini árvore Papai Noel", nomeComanda: "Mini árvore Papai Noel",
    curta: "Cerca de 15 cm, na base de Papai Noel com cinto e fivela.",
    descricao: "Mini árvore de Natal feita à mão em chenille, com base de Papai Noel (copinho vermelho com cinto e fivela), estrela, laço e enfeites coloridos. Cerca de 15 cm. Pode levar pisca-pisca de LED a pilha.",
    preco: "R$ 24,90", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Pisca-pisca", "Embalagem presente"],
    foto: "natal-arvores-chenille-cores" /* provisória: troca para natal-arvore-mini-noel quando a foto subir */,
    opcoes: [
      { id: "pisca", nome: "Pisca-pisca", itens: [
        { nome: "Sem pisca-pisca", detalhe: "só os enfeites", preco: 24.90 },
        { nome: "Com pisca-pisca", detalhe: "LED a pilha",    preco: 36.90 },
      ]},
      { id: "embalagem", nome: "Para presentear", itens: [
        { nome: "Sem embalagem",      detalhe: "só a árvore",                mais: 0 },
        { nome: "Embalagem presente", detalhe: "saco transparente, laço e tag", mais: 7.90 },
      ]},
    ],
  },
  {
    id: "arvore-mini-rosa", categoria: "natal", ativo: false /* liga quando chegarem as fotos: troque para true e ponha a foto */, selo: "Novidade",
    nome: "Mini árvore Rosa", nomeComanda: "Mini árvore Rosa",
    curta: "Cerca de 15 cm, em 3 tons de rosa, com tronco e base de madeira.",
    descricao: "Mini árvore de Natal feita à mão em chenille, em 3 tons de rosa, com tronco e base de madeira. Cerca de 15 cm. Pode levar pisca-pisca de LED a pilha.",
    preco: "R$ 29,90", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Pisca-pisca", "Embalagem presente"],
    foto: "natal-arvores-chenille-cores" /* provisória: troca para natal-arvore-mini-noel quando a foto subir */,   // <- troque pela foto da rosa (img/natal-arvore-mini-rosa-480.webp e -800.webp)
    opcoes: [
      { id: "pisca", nome: "Pisca-pisca", itens: [
        { nome: "Sem pisca-pisca", detalhe: "só os enfeites", preco: 29.90 },
        { nome: "Com pisca-pisca", detalhe: "LED a pilha",    preco: 41.90 },
      ]},
      { id: "embalagem", nome: "Para presentear", itens: [
        { nome: "Sem embalagem",      detalhe: "só a árvore",                mais: 0 },
        { nome: "Embalagem presente", detalhe: "saco transparente, laço e tag", mais: 7.90 },
      ]},
    ],
  },
  {
    id: "arvore-grande-bolacha", categoria: "natal", ativo: true, selo: "Com presentinhos",
    nome: "Árvore grande na bolacha", nomeComanda: "Árvore grande na bolacha",
    curta: "Na bolacha grande de madeira, lixada e polida, com presentinhos embaixo.",
    descricao: "Árvore de Natal feita à mão em chenille, sobre uma bolacha grande de madeira, lixada e polida, com presentinhos embaixo. Estrela, laço, bengalinhas e pompons coloridos. Pode levar pisca-pisca de LED a pilha.",
    preco: "R$ 79,90", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Pisca-pisca", "Embalagem presente"],
    foto: "natal-arvores-chenille-cores" /* provisória: troca para natal-arvore-grande-bolacha quando a foto subir */,
    opcoes: [
      { id: "pisca", nome: "Pisca-pisca", itens: [
        { nome: "Sem pisca-pisca", detalhe: "só os enfeites", preco: 79.90 },
        { nome: "Com pisca-pisca", detalhe: "LED a pilha",    preco: 91.90 },
      ]},
      { id: "embalagem", nome: "Para presentear", itens: [
        { nome: "Sem embalagem",      detalhe: "só a árvore",                mais: 0 },
        { nome: "Embalagem presente", detalhe: "saco transparente, laço e tag", mais: 7.90 },
      ]},
    ],
  },
  {
    id: "promo-dupla", categoria: "natal", ativo: true, selo: "Promoção",
    nome: "Promo Dupla de Natal", nomeComanda: "Promo Dupla de Natal (2 grandes com pisca + mini de brinde)",
    curta: "2 árvores grandes com pisca-pisca por R$ 169,90 e a mini Papai Noel de brinde.",
    descricao: "Leve 2 árvores grandes na bolacha, com pisca-pisca, e ganhe 1 mini árvore Papai Noel de brinde. Avulsas, as 3 peças sairiam por R$ 208,70: você economiza R$ 38,80. Promoção válida para pedidos de Natal.",
    preco: "R$ 169,90", unidade: "", prazo: "5 a 7 dias", minimo: "1 kit",
    personaliza: ["2 grandes com pisca-pisca", "Mini Papai Noel de brinde", "Embalagem presente"],
    foto: "natal-arvores-chenille-cores" /* provisória: troca para natal-promo-dupla quando a foto subir */,
    opcoes: [
      { id: "promo", nome: "O que vem", itens: [
        { nome: "2 grandes + mini de brinde", detalhe: "grandes com pisca-pisca", preco: 169.90 },
      ]},
      { id: "embalagem", nome: "Para presentear", itens: [
        { nome: "Sem embalagem",         detalhe: "só as árvores",            mais: 0 },
        { nome: "Embalar as 2 grandes",  detalhe: "R$ 7,90 cada",             mais: 15.80 },
        { nome: "Embalar as 3 árvores",  detalhe: "R$ 7,90 cada",             mais: 23.70 },
      ]},
    ],
  },
  {
    id: "monte-arvore", categoria: "natal", ativo: false /* montador antigo, desligado em 10/12 (catálogo simples) */, selo: "Monte a sua",
    nome: "Monte sua árvore de chenille", nomeComanda: "Árvore de chenille",
    curta: "Escolha tamanho, cores, pisca-pisca, base e fotos. O preço aparece na hora.",
    descricao: "Árvore de chenille montada do seu jeito: você escolhe o tamanho, as cores, se leva pisca-pisca e qual base. Acompanha laço e enfeites, e as cores exatas você combina com a gente no WhatsApp.",
    preco: "R$ 12,90", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Tamanho", "Cores", "Laço", "Pisca-pisca", "Base", "Fotos polaroid"],
    foto: "natal-arvores-chenille-cores",
    secao: "monte-sua-arvore", montador: true,   // abre a seção "Monte sua árvore" em vez da janela comum
    // A árvore do site é desenhada pelo app.js (camadas de chenille).
    // OPÇÕES: "preco" é o valor do tamanho; "mais" é o que soma por cima. Para mudar um valor, troque o número (use ponto: 12.90).
    opcoes: [
      { id: "tamanho", nome: "Tamanho", itens: [
        // "andares" = quantas camadas de laçinhos a árvore desenhada tem
        { nome: "Mini",   detalhe: "12 a 15 cm", preco: 12.90, escala: 0.8,  andares: 3 },
        { nome: "Média",  detalhe: "25 cm",      preco: 24.90, escala: 0.9,  andares: 4 },
        { nome: "Grande", detalhe: "40 cm",      preco: 44.90, escala: 1,    andares: 5 },
      ]},
      { id: "cor", nome: "Cores da árvore", nota: "A árvore tem 3 partes: base, meio e topo. As cores exatas você combina com a gente no WhatsApp.", itens: [
        // "camadas" = cores da base, do meio e do topo (de baixo para cima)
        { nome: "Verde clássica", tronco: "verde", camadas: ["#1E6A3A", "#7DAE38", "#B9D55C"], amostra: ["#1E6A3A", "#7DAE38", "#B9D55C"], selo: "como a da foto" },
        { nome: "Uma cor", tronco: "uma",       camadas: ["#2F7D4F", "#2F7D4F", "#2F7D4F"], amostra: ["#2F7D4F"] },
        { nome: "2 cores", tronco: "duas",       camadas: ["#2F7D4F", "#B8322E", "#2F7D4F"], amostra: ["#2F7D4F", "#B8322E"] },
        { nome: "3 cores", tronco: "tres",       camadas: ["#2F7D4F", "#B8322E", "#F2EEE4"], amostra: ["#2F7D4F", "#B8322E", "#F2EEE4"] },
        { nome: "Tons de verde", tronco: "verde", camadas: ["#1F5E3A", "#3E8A4E", "#8DBA5E"], amostra: ["#1F5E3A", "#3E8A4E", "#8DBA5E"] },
        { nome: "Tons de azul", tronco: "azul",  camadas: ["#1E3461", "#5E7BA8", "#A9BAD3"], amostra: ["#1E3461", "#5E7BA8", "#A9BAD3"] },
        { nome: "Tons de rosa", tronco: "rosa",  camadas: ["#C2577A", "#E79BB4", "#F6D3DF"], amostra: ["#C2577A", "#E79BB4", "#F6D3DF"] },
      ]},
      { id: "laco", nome: "Laço do topo", nota: "Laço incluso. Escolha o estilo que combina com a sua decoração.", itens: [
        { nome: "Vermelho brilhoso",       mais: 0, lacoArv: "vermelho",    amostra: ["#C21E2A"] },
        { nome: "Vermelho com flocos",     mais: 0, lacoArv: "flocos",      amostra: ["#C21E2A", "#FFFFFF"] },
        { nome: "Dourado brilhoso",        mais: 0, lacoArv: "dourado",     amostra: ["#D6A436"] },
        { nome: "Branco holográfico",      mais: 0, lacoArv: "holografico", amostra: ["#F4F8FF", "#BFD8FF"] },
        { nome: "Rosa brilhoso",           mais: 0, lacoArv: "rosa",        amostra: ["#E46A97"] },
        { nome: "Verde brilhoso",          mais: 0, lacoArv: "verde",       amostra: ["#1F7A45"] },
      ]},
      { id: "pisca", nome: "Pisca-pisca", itens: [
        { nome: "Sem pisca-pisca", detalhe: "só os enfeites", mais: 0 },
        { nome: "Com pisca-pisca", detalhe: "LED a pilha",        mais: 12, luzes: true },
      ]},
      { id: "base", nome: "Base", itens: [
        { nome: "Sem base",          detalhe: "tronco de chenille", mais: 0 },
        { nome: "Base de madeira",   detalhe: "tronco redondo",     mais: 6, base: "madeira" },
        { nome: "Base Papai Noel",   detalhe: "vermelha com cinto", mais: 9, base: "noel" },
      ]},
      { id: "polaroid", nome: "Fotos polaroid na árvore", nota: "Mini polaroids com as suas fotos, presas na árvore. Você manda as fotos no WhatsApp.", itens: [
        { nome: "Sem polaroid",  detalhe: "só os enfeites", mais: 0 },
        { nome: "1 polaroid",    detalhe: "1 foto sua",     mais: 4.50, polaroids: 1 },
        { nome: "2 polaroids",   detalhe: "2 fotos suas",   mais: 7,    polaroids: 2, selo: "recomendado" },
      ]},
    ],
  },
  {
    id: "arvore-laco", categoria: "natal", ativo: false,
    nome: "Árvore de chenille com laço",
    curta: "Modelos com laço rosa, azul ou do seu jeito.",
    descricao: "A nossa árvore de chenille com laço em destaque. Escolha uma das cores da vitrine ou peça a combinação da sua decoração.",
    preco: "R$ 35", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Cor do laço", "Cor da árvore", "Tamanho", "Tag com nome"],
    foto: "natal-arvores-chenille-lacos",
  },
  {
    id: "guirlanda", categoria: "natal", ativo: false /* fora do catálogo de Natal fechado em 10/12 */,
    nome: "Guirlanda de chenille",
    curta: "Guirlanda com laço e enfeites para a porta ou a parede.",
    descricao: "Guirlanda de chenille com laço e enfeites, leve e delicada. Pode levar o sobrenome da família ou uma frase de boas-vindas.",
    preco: "R$ 60", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Cores", "Laço", "Nome da família", "Enfeites"],
    foto: "natal-guirlanda-chenille",
  },
  {
    id: "noel-boneco", categoria: "natal", ativo: false,
    nome: "Noel e boneco de neve",
    curta: "Bonecos de chenille para enfeitar a mesa ou presentear.",
    descricao: "Papai Noel e boneco de neve feitos em chenille, perfeitos para a mesa de Natal, kits de presente ou lembrancinhas de amigo secreto.",
    preco: "R$ 30", unidade: "", prazo: "5 a 7 dias", minimo: "1 unidade",
    personaliza: ["Personagem", "Cores do cachecol", "Tag com nome"],
    foto: "natal-noel-e-boneco-de-neve",
  },
  {
    id: "topo-3d", categoria: "festa", ativo: false /* volta depois do Natal: troque para true */, selo: "Qualquer tema",
    nome: "Topo de bolo 3D",
    curta: "Camadas recortadas com o nome e a idade, em qualquer tema.",
    descricao: "Topo de bolo em camadas, com profundidade de verdade: nome, idade e os elementos do tema montados em relevo. Você aprova a prévia antes da produção.",
    preco: "R$ 45", unidade: "", prazo: "7 a 10 dias", minimo: "1 unidade",
    personaliza: ["Tema", "Nome", "Idade", "Paleta de cores"],
    foto: "festa-topo-3d-chapeuzinho",
  },
  {
    id: "kit-festa", categoria: "festa", ativo: false /* volta depois do Natal: troque para true */,
    nome: "Kit festa (topo + caixinhas)",
    curta: "Topo 3D e caixinhas combinando para a mesa.",
    descricao: "O topo de bolo 3D e as caixinhas da mesa criados juntos, na mesma arte. A mesa fica coesa e você resolve tudo em um pedido só.",
    preco: "R$ 120", unidade: "", prazo: "7 a 10 dias", minimo: "1 kit",
    personaliza: ["Tema", "Nome e idade", "Modelos de caixinha", "Quantidade"],
    foto: "festa-topo-3d-princesa",
  },
  {
    id: "caixinhas", categoria: "festa", ativo: false /* volta depois do Natal: troque para true */,
    nome: "Caixinhas personalizadas",
    curta: "Milk, pirâmide, sacolinha ou bala, no tema da festa.",
    descricao: "Caixinhas para doces e lembrancinhas nos modelos milk, pirâmide, sacolinha ou bala, com a arte da sua festa.",
    preco: "R$ 6", unidade: "/un", prazo: "7 a 10 dias", minimo: "20 unidades",
    personaliza: ["Modelo", "Tema", "Nome e idade", "Cores"],
    foto: "festa-topo-3d-princesa",
  },
  {
    id: "convite-casamento", categoria: "convites", ativo: false /* volta depois do Natal: troque para true */, selo: "Casamento",
    nome: "Convite de casamento com lacre",
    curta: "Papel texturizado, fita de cetim, lacre de cera e borlas.",
    descricao: "Convite em papel texturizado com fita de cetim, lacre de cera e borla. Criamos a arte com os nomes, a data e a paleta do casamento, e você aprova antes da impressão.",
    preco: "R$ 14", unidade: "/un", prazo: "20 a 30 dias", minimo: "50 unidades",
    personaliza: ["Nomes e data", "Paleta", "Cor do lacre", "Fita e borla", "Envelope"],
    foto: "convite-casamento-azul",
  },
  {
    id: "save-the-date", categoria: "convites", ativo: false /* volta depois do Natal: troque para true */,
    nome: "Save the date",
    curta: "Cartão ou tag com lacre, combinando com o convite.",
    descricao: "Cartão ou tag para avisar a data com antecedência, no mesmo estilo do convite. Pode ser entregue junto com uma lembrancinha.",
    preco: "R$ 4", unidade: "/un", prazo: "10 dias", minimo: "30 unidades",
    personaliza: ["Nomes e data", "Formato", "Cor do lacre"],
    foto: "convite-casamento-azul",
  },
  {
    id: "embalagens-natal", categoria: "embalagens", ativo: false /* fora do catálogo de Natal fechado em 10/12 */,
    nome: "Embalagens de Natal",
    curta: "Sacolinha com janela, cone, caixinha xadrez e tag \"com amor\".",
    descricao: "Embalagens prontas para presentear: sacolinha com janela, cone, caixinha xadrez e tag. Ideais para doces, biscoitos e kits de fim de ano.",
    preco: "R$ 8", unidade: "/un", prazo: "5 a 7 dias", minimo: "10 unidades",
    personaliza: ["Modelo", "Tag com nome", "Frase", "Cores"],
    foto: "embalagens-natal",
  },
  {
    id: "caixa-presente", categoria: "embalagens", ativo: false /* volta depois do Natal: troque para true */,
    nome: "Caixa presente",
    curta: "Caixa com dedicatória, para kits de Natal ou de empresa.",
    descricao: "Caixa personalizada com dedicatória, pensada para kits de Natal, presentes de clientes e mimos de empresa. Pode levar a sua marca.",
    preco: "R$ 25", unidade: "", prazo: "7 a 10 dias", minimo: "1 unidade",
    personaliza: ["Dedicatória", "Logo da empresa", "Cores", "Tamanho"],
    foto: "embalagens-natal",
  },
];
