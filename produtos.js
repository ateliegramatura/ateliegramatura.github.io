/* =========================================================
   ATELIÊ GRAMATURA² · CATÁLOGO
   Este é o ÚNICO arquivo que você precisa editar no dia a dia.

   COMO EDITAR
   - Preço: troque o número em  preco: 24.90  (use PONTO, não vírgula).
   - Foto nova: coloque a imagem na pasta img/cat/ (em pé, 720 x 900, .webp) e escreva o nome em  fotos: [...]
     A PRIMEIRA foto da lista é a que aparece no catálogo; as outras aparecem ao abrir o produto.
   - Esconder um produto sem apagar: mude  ativo: true  para  ativo: false.
   - Produto em destaque (faixa "Mais pedidos" no topo): destaque: true.
   - Selo no cantinho da foto: selo: "Mais pedido"  (ou apague a linha).
   - Opções (pisca-pisca, embalagem, cor do laço...): cada item tem  mais: 12
     = quanto soma no preço. mais: 0 = sem custo.
   ========================================================= */

window.CONFIG = {
  whatsapp: "5547988507487",           // 55 + DDD + número, só dígitos
  instagram: "ateliegramatura",
  tiktok: "ateliegramatura",
  aviso: "Pedidos abertos para o Natal",   // frase com a bolinha verde no topo da loja
  mensagemGeral: "Oi! Vim pelo site e quero fazer um pedido de Natal 🎄",

  // Valores usados em várias árvores. Troque aqui e muda em todas.
  pisca: 12,                // pisca-pisca de LED, em qualquer árvore
  embalagemGrande: 6.90,    // embalagem presente da árvore grande (saco transparente + laço + tag)

  // Oferta de primeira compra (faixa do topo e mensagem do WhatsApp). Para desligar: ativo: false.
  desconto: { ativo: true, percentual: 10, cupom: "PRIMEIRA10" },

  endereco: { cidade: "Brusque", estado: "Santa Catarina", cep: "88354-000" },
};

// Abas do catálogo, na ordem em que aparecem.
window.CATEGORIAS = [
  { id: "bolinhas", nome: "Bolinhas com foto",
    // faixa de destaque que aparece no topo da categoria
    vitrine: { anota: "o presente mais pedido", titulo: "Sua foto vira enfeite de Natal",
      texto: "Acrílico transparente de 6,5 cm, flocos de neve por dentro, laço na cor da sua árvore e caixinha casinha inclusa.",
      foto: "bolinhas-par" } },
  { id: "arvores",  nome: "Árvores de chenille" },
  { id: "promo",    nome: "Promoções" },
];

// Opções que se repetem (não precisa mexer, a não ser para mudar cores/nomes).
const VERSO = { id: "verso", nome: "Verso da bolinha", nota: "Na frente vai sempre a sua foto. A foto e a frase você manda pelo WhatsApp.", itens: [
  { nome: "Feliz Natal", mais: 0 },
  { nome: "Mensagem de carinho", mais: 0 },
  { nome: "Sua frase (dedicatória, datas)", mais: 0 },
  { nome: "Foto dos 2 lados", mais: 0 },
]};
const LACO = { id: "laco", nome: "Cor do laço", nota: "Outra cor? É só pedir no WhatsApp.", itens: [
  { nome: "Vermelho", cor: "#B8282E", mais: 0 },
  { nome: "Vermelho com flocos", cor: "#B8282E", mais: 0 },
  { nome: "Verde", cor: "#A7B43A", mais: 0 },
  { nome: "Dourado", cor: "#C9973A", mais: 0 },
  { nome: "Azul", cor: "#1E3461", mais: 0 },
  { nome: "Branco", cor: "#F4F1EA", mais: 0 },
]};
const PISCA = () => ({ id: "pisca", nome: "Pisca-pisca", itens: [
  { nome: "Sem pisca-pisca", mais: 0 },
  { nome: "Com pisca-pisca de LED (a pilha)", mais: CONFIG.pisca },
]});
const DESC_BOLINHA = "Bolinha de acrílico transparente de 6,5 cm com a foto que você escolher: a família, o casal, o pet, o primeiro Natal do bebê. Leva flocos de neve por dentro, laço na cor da sua árvore e cordão dourado para pendurar. Cada bolinha vai na sua caixinha casinha com janelinha, pronta para presentear. Você manda a foto pelo WhatsApp e aprova a prévia antes da produção.";

window.PRODUTOS = [
  // ---------- BOLINHAS COM FOTO (sempre com caixinha) ----------
  {
    id: "bolinhas-kit-3", categoria: "bolinhas", ativo: true, destaque: true, selo: "Mais pedido",
    nome: "Kit 3 bolinhas com foto",
    curta: "3 bolinhas de acrílico com as suas fotos, cada uma na sua caixinha. R$ 9,33 cada.",
    descricao: DESC_BOLINHA,
    preco: 28,
    detalhes: ["Acrílico 6,5 cm", "Caixinha inclusa", "Prazo 5 a 7 dias"],
    rotulo: "Kit 3", fotos: ["bolinhas-kit3", "bolinhas-par", "bolinha-casal", "bolinha-caixinha", "bolinha-mesa"],
    opcoes: [VERSO, LACO],
  },
  {
    id: "bolinha-1", categoria: "bolinhas", ativo: true,
    nome: "1 bolinha com foto",
    curta: "Bolinha de acrílico com a sua foto, na caixinha casinha.",
    descricao: DESC_BOLINHA,
    preco: 11,
    detalhes: ["Acrílico 6,5 cm", "Caixinha inclusa", "Prazo 5 a 7 dias"],
    rotulo: "1 bolinha", fotos: ["bolinha-casal", "bolinha-caixinha", "bolinhas-par", "bolinhas-kit3", "bolinha-mesa"],
    opcoes: [VERSO, LACO],
  },
  {
    id: "bolinhas-kit-5", categoria: "bolinhas", ativo: true,
    nome: "Kit 5 bolinhas com foto",
    curta: "5 bolinhas com as suas fotos, cada uma na sua caixinha. R$ 9 cada.",
    descricao: DESC_BOLINHA,
    preco: 45,
    detalhes: ["Acrílico 6,5 cm", "Caixinha inclusa", "Prazo 5 a 7 dias"],
    rotulo: "Kit 5", fotos: ["bolinhas-par", "bolinhas-kit3", "bolinha-casal", "bolinha-caixinha", "bolinha-mesa"],
    opcoes: [VERSO, LACO],
  },
  {
    id: "bolinhas-kit-10", categoria: "bolinhas", ativo: true, selo: "Melhor preço",
    nome: "Kit 10 bolinhas com foto",
    curta: "10 bolinhas com as suas fotos, cada uma na sua caixinha. R$ 8,50 cada.",
    descricao: DESC_BOLINHA,
    preco: 85,
    detalhes: ["Acrílico 6,5 cm", "Caixinha inclusa", "Prazo 5 a 7 dias"],
    rotulo: "Kit 10", fotos: ["bolinha-caixinha", "bolinhas-kit3", "bolinhas-par", "bolinha-casal", "bolinha-mesa"],
    opcoes: [VERSO, LACO],
  },

  // ---------- ÁRVORES DE CHENILLE ----------
  {
    id: "arvore-mini-noel", categoria: "arvores", ativo: true, destaque: true,
    nome: "Mini árvore Papai Noel",
    curta: "19 cm, feita à mão em chenille, na base de Papai Noel com cinto e fivela.",
    descricao: "Mini árvore de Natal feita à mão em chenille, com base de Papai Noel (copinho vermelho com cinto e fivela), estrela, laço no topo e pompons coloridos. Tem 19 cm de altura. Pode levar pisca-pisca de LED a pilha.",
    preco: 24.90,
    detalhes: ["19 cm", "Feita à mão", "Prazo 5 a 7 dias"],
    fotos: ["mini-noel-1", "mini-noel-2", "mini-e-grande"],
    opcoes: [PISCA()],
  },
  {
    id: "arvore-grande-bolacha", categoria: "arvores", ativo: true, destaque: true, selo: "Com presentinhos",
    nome: "Árvore grande na bolacha de madeira",
    curta: "32 cm, sobre bolacha de madeira lixada e polida, com presentinhos embaixo.",
    descricao: "Árvore de Natal feita à mão em chenille, sobre uma bolacha grande de madeira (18 x 14 cm), lixada e polida, com presentinhos embaixo. Estrela, laço, bengalinhas e pompons coloridos. Tem 32 cm de altura no total. Pode levar pisca-pisca de LED a pilha e embalagem de presente (saco transparente com laço e tag do ateliê).",
    preco: 79.90,
    detalhes: ["32 cm no total", "Base 18 x 14 cm", "Prazo 5 a 7 dias"],
    fotos: ["grande-1", "grande-2", "grande-3", "grande-4", "grande-medidas"],
    opcoes: [
      PISCA(),
      { id: "embalagem", nome: "Embalagem de presente", itens: [
        { nome: "Sem embalagem", mais: 0 },
        { nome: "Saco transparente com laço e tag", mais: CONFIG.embalagemGrande },
      ]},
    ],
  },
  {
    id: "arvore-mini-rosa", categoria: "arvores", ativo: false /* liga quando chegarem as fotos */, selo: "Novidade",
    nome: "Mini árvore Rosa",
    curta: "Em 3 tons de rosa, com tronco e base de madeira.",
    descricao: "Mini árvore de Natal feita à mão em chenille, em 3 tons de rosa, com tronco e base de madeira. Pode levar pisca-pisca de LED a pilha.",
    preco: 29.90,
    detalhes: ["Feita à mão", "Prazo 5 a 7 dias"],
    fotos: ["mini-noel-1"],   // <- troque pelas fotos da rosa
    opcoes: [PISCA()],
  },

  // ---------- PROMOÇÕES ----------
  {
    id: "promo-dupla", categoria: "promo", ativo: true, destaque: true, selo: "Promoção",
    nome: "Promo Dupla de Natal",
    curta: "2 árvores grandes com pisca-pisca e 1 mini Papai Noel de brinde.",
    descricao: "Leve 2 árvores grandes na bolacha de madeira, já com pisca-pisca, e ganhe 1 mini árvore Papai Noel de brinde. Avulsas, as 3 peças sairiam por R$ 208,70.",
    preco: 169.90, precoDe: 208.70,
    detalhes: ["2 grandes com pisca", "Mini de brinde", "Prazo 5 a 7 dias"],
    fotos: ["promo-1", "promo-2", "promo-3"],
    opcoes: [
      { id: "embalagem", nome: "Embalagem de presente", itens: [
        { nome: "Sem embalagem", mais: 0 },
        { nome: "Embalar as 2 grandes", mais: CONFIG.embalagemGrande * 2 },
      ]},
    ],
  },
];
