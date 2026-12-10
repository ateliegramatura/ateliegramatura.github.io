(() => {
  const C = window.CONFIG, CATS = window.CATEGORIAS;
  const PRODS = window.PRODUTOS.filter(p => p.ativo !== false);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc_ = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const D = C.desconto && C.desconto.ativo ? C.desconto : null;
  const cupomTxt = D ? `\n\nÉ a minha primeira compra: quero usar o cupom ${D.cupom} (${D.percentual}% de desconto).` : "";
  const wa = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg + cupomTxt)}`;
  const msgProduto = nome => `Oi! Vim pelo site e quero um orçamento de: ${nome} ✉️`;
  const img = (nome, w) => `img/${nome}-${w}.webp`;

  // ---------- opções e preços ----------
  const reais = v => "R$ " + (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ","));
  const reaisHTML = v => `<small class="rs">R$</small> ${reais(v).slice(3)}`;   // total grande: "R$" pequeno
  const temOpcoes = p => Array.isArray(p.opcoes) && p.opcoes.length > 0;
  const escPadrao = p => (p.opcoes || []).map(() => 0);
  const escolhidos = (p, esc) => (p.opcoes || []).map((g, gi) => g.itens[esc[gi]] || g.itens[0]);
  // quantas bolinhas o kit tem (para a caixinha "maisPorBola" e a economia)
  const qtdBolas = (p, esc) => escolhidos(p, esc).reduce((n, it) => it.bolas || n, 1);
  const precoUnit = (p, esc) => { const nb = qtdBolas(p, esc); return escolhidos(p, esc).reduce((t, it) => t + (it.preco || 0) + (it.mais || 0) + (it.maisPorBola || 0) * nb, 0); };
  // "prefixo" no grupo deixa o resumo claro: "Verso: Feliz Natal · Laço: vermelho"
  const resumo = (p, esc) => escolhidos(p, esc).map((it, gi) => p.opcoes[gi].prefixo ? `${p.opcoes[gi].prefixo}: ${it.nome}` : it.nome).join(" · ");
  // camadas da árvore: tronco (pela cor), luzes e base
  const camadas = (p, esc) => {
    const c = { tronco: "verde", luzes: false, base: "", escala: 1, tam: null, andares: 3, polaroids: 0, laco: "vermelho" };
    escolhidos(p, esc).forEach(it => {
      if (it.tronco) c.tronco = it.tronco;
      if (it.luzes) c.luzes = true;
      if (it.base) c.base = it.base;
      if (it.escala) { c.escala = it.escala; c.tam = it; }
      if (it.andares) c.andares = it.andares;
      if (it.polaroids) c.polaroids = it.polaroids;
      if (it.lacoArv) c.laco = it.lacoArv;
    });
    return c;
  };
  const fotoArvore = (p, esc) => `img/arvore-tronco-${camadas(p, esc).tronco}.webp`;
  const rotuloPreco = it => it.preco != null ? reais(it.preco) : it.maisPorBola ? `+ ${reais(it.maisPorBola)} cada` : it.mais ? `+ ${reais(it.mais)}` : (it.mais === 0 ? "incluso" : "");
  // desenha os grupos de escolha (usado na seção "Monte sua árvore" e na janela do produto)
  const desenharOpcoes = (alvo, p, esc, prefixo) => {
    alvo.innerHTML = p.opcoes.map((g, gi) => `
      <fieldset class="opc opc-${esc_(g.id)}">
        <legend><span class="opc-n">${gi + 1}</span>${esc_(g.nome)}</legend>
        <div class="opc-itens" data-n="${g.itens.length}">
          ${g.itens.map((it, ii) => `
          <label class="opc-item">
            <input type="radio" name="${prefixo}-${esc_(g.id)}" value="${ii}" data-g="${gi}"${esc[gi] === ii ? " checked" : ""}>
            <span class="opc-cx">
              ${it.selo ? `<span class="opc-selo">${esc_(it.selo)}</span>` : ""}
              ${it.amostra ? `<span class="opc-amostra" aria-hidden="true">${it.amostra.map(c => `<i style="background:${esc_(c)}"></i>`).join("")}</span>` : ""}
              <span class="opc-nome">${esc_(it.nome)}</span>
              ${it.detalhe ? `<span class="opc-det">${esc_(it.detalhe)}</span>` : ""}
              ${rotuloPreco(it) && !it.amostra ? `<span class="opc-preco">${esc_(rotuloPreco(it))}</span>` : ""}
            </span>
          </label>`).join("")}
        </div>
        ${g.nota ? `<p class="opc-nota">${esc_(g.nota)}</p>` : ""}
      </fieldset>`).join("");
  };

  // pisca-pisca do topo (decoração)
  const pisca = $(".js-pisca");
  if (pisca) {
    const cores = ["#E0403A", "#F2B544", "#3E9A5C", "#5E8FD6", "#F2B544"];
    const n = Math.max(10, Math.round(innerWidth / 64));
    pisca.innerHTML = `<svg class="pisca-fio" viewBox="0 0 ${n * 64} 26" preserveAspectRatio="none"><path d="${Array.from({ length: n }, (_, i) => `${i ? "" : "M0 4 "}Q${i * 64 + 32} 22 ${i * 64 + 64} 4`).join(" ")}"/></svg>` +
      Array.from({ length: n }, (_, i) => `<i style="--x:${(i + .5) / n * 100}%;--c:${cores[i % cores.length]};--d:${(i % 5) * .45}s"></i>`).join("");
  }

  // links gerais
  $$(".js-wa-geral").forEach(a => (a.href = wa(C.mensagemGeral)));
  $$(".js-ig").forEach(a => (a.href = `https://instagram.com/${C.instagram}`));
  $$(".js-tt").forEach(a => (a.href = `https://www.tiktok.com/@${C.tiktok}`));

  // número do WhatsApp formatado no rodapé
  const n = C.whatsapp.replace(/^55/, "");
  $$(".js-wa-numero").forEach(a => (a.textContent = `WhatsApp (${n.slice(0, 2)}) ${n.slice(2, -4)}-${n.slice(-4)}`));

  // endereço no rodapé
  const E = C.endereco || {};
  const end = [[E.cidade, E.estado].filter(Boolean).join(" · "), E.cep && `CEP ${E.cep}`, E.complemento].filter(Boolean);
  $$(".js-endereco").forEach(li => (li.innerHTML = end.map(esc_).join("<br>")));

  // oferta de primeira compra
  if (D) {
    const faixa = $(".js-faixa-topo");
    faixa.hidden = false;
    faixa.innerHTML = `<strong>Pedidos de Natal abertos</strong> <span class="sep">·</span> <span class="brilho" aria-hidden="true">✦</span> Sua primeira compra tem <strong>${D.percentual}% de desconto</strong> <span class="sep">·</span> <span class="faixa-cupom">cupom ${esc_(D.cupom)}</span>`;
    const ro = $(".js-rodape-oferta");
    ro.hidden = false;
    ro.innerHTML = `<strong>Primeira compra?</strong> Ganhe ${D.percentual}% de desconto com o cupom <span>${esc_(D.cupom)}</span>. Ele já vai escrito na sua mensagem.`;
  }

  // aviso de Natal com contagem
  const fim = new Date(C.prazoNatal + "T23:59:59");
  const dias = Math.ceil((fim - new Date()) / 864e5);
  if (dias >= 0) {
    const el = $(".js-natal");
    el.hidden = false;
    $(".js-natal-txt").textContent = dias === 0
      ? "Hoje é o último dia para pedidos de Natal"
      : `Pedidos abertos até ${fim.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })} · faltam ${dias} ${dias === 1 ? "dia" : "dias"}`;
  }

  // ---------- catálogo ----------
  const chips = $(".js-chips"), faixas = $(".js-faixas");
  const seta = d => `<svg viewBox="0 0 24 24"><path d="${d ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"}"/></svg>`;

  CATS.forEach(cat => {
    const itens = PRODS.filter(p => p.categoria === cat.id);
    if (!itens.length) return;
    chips.insertAdjacentHTML("beforeend", `<a class="chip" href="#cat-${cat.id}" data-cat="${cat.id}">${esc_(cat.nome)}</a>`);
    faixas.insertAdjacentHTML("beforeend", `
      <section class="faixa" id="cat-${cat.id}" aria-labelledby="h-${cat.id}">
        <div class="faixa-cab">
          <div><h3 id="h-${cat.id}">${esc_(cat.nome)}</h3>${cat.nota ? `<p class="nota">${esc_(cat.nota)}</p>` : ""}</div>
          <div class="setas">
            <button class="seta-btn" type="button" data-dir="-1" aria-label="Ver anteriores em ${esc_(cat.nome)}">${seta(0)}</button>
            <button class="seta-btn" type="button" data-dir="1" aria-label="Ver mais em ${esc_(cat.nome)}">${seta(1)}</button>
          </div>
        </div>
        <div class="trilho" tabindex="0" role="list" aria-label="${esc_(cat.nome)}">
          ${itens.map(p => `
          <article class="card" role="listitem">
            <button class="card-abrir" type="button" data-id="${p.id}" aria-label="Ver detalhes: ${esc_(p.nome)}">
              <div class="card-foto"><img src="${img(p.foto, 480)}" srcset="${img(p.foto, 480)} 480w, ${img(p.foto, 800)} 800w" sizes="280px" alt="${esc_(p.nome)}" width="480" height="600" loading="lazy" decoding="async"></div>
              ${p.selo ? `<span class="selo">${esc_(p.selo)}</span>` : ""}
              <div class="card-txt"><h4>${esc_(p.nome)}</h4><p>${esc_(p.curta)}</p></div>
            </button>
            <div class="card-rodape">
              <p class="preco">a partir de <strong>${esc_(p.preco)}</strong>${esc_(p.unidade || "")}</p>
              <div class="card-acoes">
                <a class="btn btn-tinta" href="${wa(msgProduto(p.nome))}" target="_blank" rel="noopener">
                  <svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg><span>Pedir no WhatsApp</span>
                </a>
                <button class="btn-mais js-add" type="button" data-id="${p.id}" aria-label="Adicionar ${esc_(p.nome)} à comanda"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>
              </div>
            </div>
          </article>`).join("")}
        </div>
      </section>`);
  });

  // setas das faixas (computador)
  $$(".faixa").forEach(f => {
    const t = $(".trilho", f), [ant, prox] = $$(".seta-btn", f);
    const atualiza = () => {
      ant.disabled = t.scrollLeft < 8;
      prox.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8;
    };
    $$(".seta-btn", f).forEach(b => b.addEventListener("click", () =>
      t.scrollBy({ left: +b.dataset.dir * t.clientWidth * 0.85, behavior: "smooth" })));
    t.addEventListener("scroll", atualiza, { passive: true });
    window.addEventListener("resize", atualiza);
    atualiza();
  });

  // chip ativo conforme a rolagem
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id.replace("cat-", "");
    $$(".chip").forEach(c => {
      const on = c.dataset.cat === id;
      c.setAttribute("aria-current", on);
      if (on) chips.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" }); // so rola as abas, nunca a pagina
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$(".faixa").forEach(f => io.observe(f));

  // ---------- modal ----------
  const modal = $(".js-modal");
  const mOpc = $(".js-m-opcoes");
  let atual = null, mEsc = [];
  const msgEscolha = (p, esc) => `Oi! Vim pelo site e quero um orçamento de: ${p.nomeComanda || p.nome} (${resumo(p, esc)}, ${reais(precoUnit(p, esc))}) ✉️`;
  const atualizaModal = () => {
    const p = atual, com = temOpcoes(p);
    $(".js-m-apartir").hidden = com;
    $(".js-m-preco").textContent = com ? reais(precoUnit(p, mEsc)) : p.preco + (p.unidade || "");
    $(".js-m-wa").href = wa(com ? msgEscolha(p, mEsc) : msgProduto(p.nome));
  };
  const abrir = p => {
    const sec = p.secao && document.getElementById(p.secao);
    if (sec && !sec.hidden) { sec.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (p.montador) { irMontador(); return; }
    atual = p; mEsc = escPadrao(p);
    const cat = CATS.find(c => c.id === p.categoria);
    $(".js-m-img").src = img(p.foto, 800);
    $(".js-m-img").alt = p.nome;
    $(".js-m-cat").textContent = cat ? cat.nome : "";
    $(".js-m-nome").textContent = p.nome;
    $(".js-m-desc").textContent = p.descricao;
    $(".js-m-prazo").textContent = p.prazo;
    $(".js-m-min").textContent = p.minimo;
    $(".js-m-tags").innerHTML = (p.personaliza || []).map(t => `<li>${esc_(t)}</li>`).join("");
    mOpc.hidden = !temOpcoes(p);
    if (temOpcoes(p)) desenharOpcoes(mOpc, p, mEsc, "m");
    atualizaModal();
    modal.showModal();
    modal.scrollTop = 0;
    history.pushState({ modal: p.id }, "", "#" + p.id);
  };
  mOpc.addEventListener("change", e => {
    if (!e.target.matches("input[type=radio]")) return;
    mEsc[+e.target.dataset.g] = +e.target.value;
    atualizaModal();
  });
  const fechar = () => { if (modal.open) modal.close(); };
  faixas.addEventListener("click", e => {
    const b = e.target.closest(".card-abrir");
    if (b) abrir(PRODS.find(p => p.id === b.dataset.id));
  });
  $(".js-fechar").addEventListener("click", fechar);
  modal.addEventListener("click", e => { if (e.target === modal) fechar(); });
  modal.addEventListener("close", () => { if (history.state && history.state.modal) history.back(); });
  window.addEventListener("popstate", () => { if (modal.open) modal.close(); });
  $(".js-m-add").addEventListener("click", () => { if (atual) { adicionar(atual.id, temOpcoes(atual) ? mEsc.slice() : null); fechar(); } });

  // ---------- monte sua árvore ----------
  const ARV = PRODS.find(p => p.montador && temOpcoes(p));
  const secMontar = $("#monte-sua-arvore");
  let aEsc = ARV ? escPadrao(ARV) : [];
  function irMontador() {
    if (!secMontar || secMontar.hidden) return;
    secMontar.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  // ----- palco animado: cada escolha entra pela direita e encaixa na árvore -----
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  const ENTRA = [
    { transform: "translateX(150%) rotate(10deg) scale(.9)", opacity: 0 },
    { transform: "translateX(-5%) rotate(-2deg) scale(1.02)", opacity: 1, offset: .72 },
    { transform: "none", opacity: 1 },
  ];
  const SAI = [{ transform: "none", opacity: 1 }, { transform: "translateX(-150%) rotate(-10deg) scale(.9)", opacity: 0 }];
  const mover = (el, quadros, ms, depois) => {
    if (calmo.matches || !el.animate) { if (depois) depois(); return; }
    const an = el.animate(quadros, { duration: ms, easing: "cubic-bezier(.22,.8,.25,1)", fill: "both" });
    an.onfinish = () => { if (depois) depois(); an.cancel(); };
  };
  const faiscas = () => {
    if (calmo.matches) return;
    const box = $(".js-faiscas");
    box.innerHTML = Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45 + Math.random() * 20}deg;--d:${50 + Math.random() * 40}px;--t:${Math.round(Math.random() * 120)}ms">✦</i>`).join("");
    box.classList.remove("on"); void box.offsetWidth; box.classList.add("on");
  };
  const quica = el => { el.classList.remove("quica"); void el.offsetWidth; el.classList.add("quica"); };
  // ----- árvore desenhada (3 partes: base, meio e topo) -----
  let cenaAnt = null;
  const tomA = (c, f) => { const n = parseInt(c.slice(1), 16); const m = v => Math.max(0, Math.min(255, Math.round(v * f))); return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };
  // ----- árvore desenhada no estilo chenille (limpador de cachimbo) -----
  // cada camada é uma "saia" de laçinhos compridos pendurados, como a árvore de verdade
  const sorteio = semente => () => { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; };
  const f1 = v => v.toFixed(1);
  // um laçinho em U: sai do alto da camada (ax, ay) e desce até a ponta (tx, ty)
  // um laçinho de chenille dobrado (as duas pernas juntinhas): desce do alto da camada
  // e no fim a pontinha vira para fora e um pouco para cima
  const laco1 = (ax, ay, tx, ty, lado, curva) => {
    const kx = ax + (tx - ax) * .78, ky = ay + (ty - ay) * .45;
    // pé do "L": dobra quase em ângulo reto para fora, com a pontinha levemente para cima
    const px = tx + lado * curva, py = ty - curva * .22;
    return `M${f1(ax)} ${f1(ay)}Q${f1(kx)} ${f1(ky)} ${f1(tx)} ${f1(ty)}Q${f1(tx + lado * 1.5)} ${f1(ty + 4.5)} ${f1(tx + lado * curva * .55)} ${f1(ty + 2)}L${f1(px)} ${f1(py)}`;
  };
  // pinta os laçinhos: contorno, cor, a "costura" entre as 2 pernas, fiapos e brilho
  const chenille = (ds, cor, sw) => {
    const d = ds.join(""), cap = `stroke-linecap="round" stroke-linejoin="round" fill="none"`;
    return `<path d="${d}" ${cap} stroke="${tomA(cor, .5)}" stroke-width="${sw + 2.2}"/>`
      + `<path d="${d}" ${cap} stroke="${cor}" stroke-width="${sw}"/>`
      + `<path d="${d}" fill="none" stroke="${tomA(cor, .74)}" stroke-width="${sw}" stroke-dasharray=".7 1.6" opacity=".5"/>`
      + `<path d="${d}" ${cap} stroke="${tomA(cor, .6)}" stroke-width=".9" opacity=".75"/>`
      + `<path d="${d}" fill="none" stroke="${tomA(cor, 1.32)}" stroke-width="${(sw * .2).toFixed(1)}" stroke-dasharray="1.4 1" opacity=".55" transform="translate(-${(sw * .22).toFixed(1)} -.6)"/>`;
  };
  // uma camada: fileira de trás (mais escura) e fileira da frente; devolve as pontas para pendurar enfeites
  const camadaArvore = (topo, barra, meia, cor, idx, rnd, fecha = .3) => {
    const cx = 150, sw = 10, tras = [], frente = [], pontas = [];
    const n = Math.max(5, Math.round((meia * 2) / 9.2));
    for (let fila = 0; fila < 2; fila++) {
      const m = fila ? n : n - 1, w = fila ? meia : meia * .88;
      for (let i = 0; i < m; i++) {
        const u = m === 1 ? 0 : (fila ? i / (m - 1) : (i + .5) / m) * 2 - 1;   // -1 (esq.) a 1 (dir.)
        const tx = cx + u * w * .9 + (rnd() - .5) * 2.5;
        const ty = barra + (fila ? 6 : -5) * Math.sqrt(Math.max(0, 1 - u * u)) + (rnd() - .5) * 5 - Math.abs(u) * 6;
        const ax = cx + u * meia * fecha, ay = topo + Math.abs(u) * (fecha > .2 ? 10 : 4);
        const lado = Math.abs(u) > .12 ? Math.sign(u) : (rnd() < .5 ? -1 : 1);
        const curva = (8 + Math.abs(u) * 6 + rnd() * 2.5) * (fila ? 1 : .8);
        (fila ? frente : tras).push(laco1(ax, ay, tx, ty, lado, curva));
        if (fila) pontas.push([tx + lado * curva * .7, ty - curva * .2, u]);
      }
    }
    return { svg: `<g class="mt-parte" style="--i:${idx}" filter="url(#fiapos)">${chenille(tras, tomA(cor, .8), sw)}${chenille(frente, cor, sw)}</g>`, pontas };
  };
  const CORES_POMPOM = ["#F0628A", "#F3D23A", "#6A3E9E", "#8CCBEB", "#D9262E", "#F6A7C6"];
  const pompom = (x, y, cor, r = 6.4) => `<g class="mt-pompom"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}" filter="url(#fiapos)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="url(#pompomLuz)"/></g>`;
  const guirlandaBengala = (x, y, r = 15) => `<g class="mt-guirlanda" filter="url(#fiapos)">
      <circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="8.4"/>
      <circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="#F7F3EC" stroke-width="6.4"/>
      <circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="#D3202C" stroke-width="6.4" stroke-dasharray="4.2 4.2" transform="rotate(20 ${f1(x)} ${f1(y)})"/></g>`;
  const polaroid = (x, y, ang, i) => `<g class="mt-polaroid" transform="translate(${f1(x)} ${f1(y)}) rotate(${ang})">
      <rect x="-17" y="-19" width="34" height="40" rx="1.5" fill="#fff" stroke="rgba(0,0,0,.2)"/>
      <clipPath id="pol${i}"><rect x="-14" y="-16" width="28" height="27"/></clipPath>
      <image href="img/foto-exemplo.webp" x="-17" y="-18" width="34" height="34" preserveAspectRatio="xMidYMid slice" clip-path="url(#pol${i})"/>
      <circle cx="0" cy="-21" r="3.2" fill="#C9973A"/></g>`;
  const ALT_BASE = { "": 24, madeira: 34, noel: 82 };
  const arvoreSVG = c => {
    const [cBase, cMeio, cTopo] = c.cores, chao = 432, hb = ALT_BASE[c.base] || 24, pe = chao - hb;
    const N = c.andares || 3, rnd = sorteio(7 + N * 13);
    // cores por camada (de baixo para cima): base, meio(s), topo
    const corDe = i => i === 0 ? cBase : i === N - 1 ? cTopo : (N > 3 && i === 1 ? tomA(cBase, 1.15) : cMeio);
    const T = 292 - (c.base === "noel" ? 40 : 0), passo = T / (N - 1 + 1.75), comp = passo * 1.75;
    const W = c.base === "noel" ? 116 : 120;
    const camadas = [];
    for (let i = 0; i < N; i++) {
      const t = N === 1 ? 0 : i / (N - 1), barra = pe - 4 - i * passo, meia = W * (1 - (N > 3 ? .62 : .52) * t) * (i === N - 1 ? .82 : 1);
      camadas.push(Object.assign(camadaArvore(barra - comp * (i === N - 1 ? .78 : 1), barra, meia, corDe(i), i, rnd, i === N - 1 ? .03 : .3), { barra, meia }));
    }
    const pico = camadas[N - 1].barra - comp * .78;
    // enfeites: pompons nas pontas dos laçinhos, guirlanda de bengala no meio
    let enf = "", k = 0;
    camadas.forEach((cam, i) => {
      const q = i === N - 1 ? 1 : i === 0 ? 4 : 3, pts = cam.pontas;
      for (let j = 0; j < q; j++) {
        const pos = Math.round(((j + .5) / q) * (pts.length - 1) + (rnd() - .5) * 2);
        const p = pts[Math.max(0, Math.min(pts.length - 1, pos))];
        enf += pompom(p[0], p[1] - 1, CORES_POMPOM[(k++ * 5 + i) % CORES_POMPOM.length], i === 0 ? 6.8 : 6);
      }
    });
    [[-.42, .5, 0], [.46, .45, 5]].forEach(([u, v, ci]) => { const cm = camadas[0]; enf += pompom(150 + u * cm.meia, cm.barra - comp * (1 - v) + 10, CORES_POMPOM[ci], 7.4); });
    const gi = Math.min(N - 2, Math.floor(N / 2)), gc = camadas[gi];
    enf += guirlandaBengala(150 + (N % 2 ? 0 : -14), gc.barra - comp * .42, N > 3 ? 16 : 15);
    if (N >= 5) enf += guirlandaBengala(150 + 18, camadas[0].barra - comp * .42, 13);
    // polaroids
    let pol = "";
    if (c.polaroids >= 1) { const cm = camadas[Math.min(1, N - 1)]; pol += polaroid(150 + cm.meia * .55, cm.barra - comp * .3, 9, 1); }
    if (c.polaroids >= 2) { const cm = camadas[0]; pol += polaroid(150 - cm.meia * .52, cm.barra - comp * .28, -10, 2); }
    // pisca-pisca colorido espalhado (um pouco aqui, um pouco lá)
    const CL = ["#FF5A5F", "#FFD43B", "#5AC8FA", "#7CF29A", "#FF8AD8", "#FFA94D"];
    const luz = c.luzes ? Array.from({ length: 12 + N * 5 }, (_, i) => {
      const y = pico + 26 + rnd() * (pe - pico - 34), t = (pe - y) / (pe - pico);
      const w = W * (1 - .8 * t) * .85, x = 150 + (rnd() * 2 - 1) * w, cor = CL[i % CL.length];
      return `<g class="mt-luz" style="--d:${f1(rnd() * 1.8)}s"><circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${cor}" opacity=".35" filter="url(#brilho)"/><circle cx="${f1(x)}" cy="${f1(y)}" r="2.8" fill="${cor}"/><circle cx="${f1(x - .8)}" cy="${f1(y - .9)}" r=".9" fill="#fff"/></g>`;
    }).join("") : "";
    // estrela de chenille amarela e laço vermelho com glitter
    const estrela = (() => {
      const R = 21, r = 9.5, cy = pico - 24;
      const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; return `${f1(150 + Math.cos(a) * rr)} ${f1(cy + Math.sin(a) * rr)}`; });
      return `<g class="mt-estrela" filter="url(#fiapos)">${chenille([`M${pts.join("L")}Z`], "#EFE04A", 4.6)}</g>`;
    })();
    const laco = `<g class="mt-laco" transform="translate(150 ${f1(pico + 8)})" fill="url(#laco-${c.laco || "vermelho"})">
      <path d="M-4 3C-20 18-38 40-52 64l10-1 1 11C-26 48-12 24 3 7z"/><path d="M4 3C20 18 38 40 54 62l-10 0 0 11C26 46 12 24-3 7z"/>
      <path d="M0 0C-14-16-56-22-60-4C-62 12-22 12 0 0z"/><path d="M0 0C14-16 56-22 60-4C62 12 22 12 0 0z"/>
      <path d="M-50-8C-36-13-16-9-4-1" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6" opacity=".55"/><path d="M50-8C36-13 16-9 4-1" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6" opacity=".55"/>
      <rect x="-8" y="-8" width="16" height="15" rx="4.5"/></g>`;
    // bases
    const ondas = (x0, x1, y, r) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1 - .1; x += r * 2) d += `q${r} ${r * 1.5} ${r * 2} 0`; return d; };
    const base = c.base === "madeira"
      ? `<g class="mt-base"><rect x="143" y="${pe - 6}" width="14" height="16" fill="#6E4425" filter="url(#fiapos)"/>
         <path d="M84 ${chao - 24}v14a66 12 0 0 0 132 0v-14z" fill="#8A5A33"/><path d="M84 ${chao - 16}a66 12 0 0 0 132 0" fill="none" stroke="#5E3A1E" stroke-width="2" opacity=".5"/>
         <ellipse cx="150" cy="${chao - 24}" rx="66" ry="12" fill="#D9B07A"/><ellipse cx="150" cy="${chao - 24}" rx="46" ry="8" fill="none" stroke="#B98A55" stroke-width="1.5"/><ellipse cx="150" cy="${chao - 24}" rx="24" ry="4.5" fill="none" stroke="#B98A55" stroke-width="1.5"/></g>`
      : c.base === "noel"
      ? (() => {
          const top = pe - 8, bx0 = 90, bx1 = 210, h = chao - top;
          let costelas = "";
          for (let x = bx0 + 6; x < bx1 - 3; x += 7.5) { const xb = 150 + (x - 150) * .9; costelas += `M${f1(x)} ${top + 4}L${f1(xb)} ${chao - 4}`; }
          const cinto = top + h * .5;
          return `<g class="mt-base">
            <path d="M${bx0} ${top}L${150 - 52} ${chao - 6}Q150 ${chao + 6} ${150 + 52} ${chao - 6}L${bx1} ${top}z" fill="#C3202B"/>
            <g filter="url(#fiapos)"><path d="${costelas}" stroke="#E0353D" stroke-width="4" fill="none" stroke-linecap="round"/><path d="${costelas}" stroke="#8E1219" stroke-width="1" fill="none" transform="translate(3.6 0)" opacity=".55"/></g>
            <path d="M${bx0 + 3} ${cinto}Q150 ${cinto + 9} ${bx1 - 3} ${cinto}" fill="none" stroke="#6B3B22" stroke-width="9" filter="url(#fiapos)"/>
            <rect x="134" y="${cinto - 9}" width="32" height="24" rx="4" fill="none" stroke="#B9A21E" stroke-width="7.4" filter="url(#fiapos)"/>
            <rect x="134" y="${cinto - 9}" width="32" height="24" rx="4" fill="none" stroke="#F0DC3A" stroke-width="5.6" filter="url(#fiapos)"/>
            <g filter="url(#fiapos)"><path d="${ondas(bx0 + 2, bx1 - 2, top + 17, 6.5)}" fill="none" stroke="#D9D2C6" stroke-width="9.5" stroke-linecap="round"/><path d="${ondas(bx0 + 2, bx1 - 2, top + 17, 6.5)}" fill="none" stroke="#FBF8F2" stroke-width="7.5" stroke-linecap="round"/></g></g>`;
        })()
      : `<g class="mt-base"><rect x="142" y="${pe - 6}" width="16" height="${hb + 4}" rx="4" fill="#7A4B2A" filter="url(#fiapos)"/></g>`;
    return `<defs>
      <filter id="fiapos" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
      <filter id="brilho"><feGaussianBlur stdDeviation="2.2"/></filter>
      <radialGradient id="pompomLuz" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
      <pattern id="laco-vermelho" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#C21E2A"/><circle cx="1.5" cy="1.5" r=".9" fill="#F0606A"/><circle cx="4.5" cy="4" r=".7" fill="#FF9AA0"/><circle cx="4" cy="1" r=".6" fill="#8E1219"/><circle cx="1" cy="4.6" r=".5" fill="#8E1219"/></pattern>
      <pattern id="laco-flocos" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#C21E2A"/><g stroke="#fff" stroke-width=".9" stroke-linecap="round"><path d="M4 1.5v5M1.8 2.8l4.4 2.4M1.8 5.2l4.4-2.4"/><path d="M11 8.5v4M9.3 9.5l3.4 2M9.3 11.5l3.4-2"/></g></pattern>
      <pattern id="laco-dourado" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#D6A436"/><circle cx="1.5" cy="1.5" r=".9" fill="#FFF0B0"/><circle cx="4.5" cy="4" r=".8" fill="#FFE27A"/><circle cx="4" cy="1" r=".6" fill="#9C6F18"/><circle cx="1" cy="4.6" r=".5" fill="#9C6F18"/></pattern>
      <linearGradient id="holo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F8FF"/><stop offset=".35" stop-color="#CFE3FF"/><stop offset=".55" stop-color="#FFFFFF"/><stop offset=".75" stop-color="#D9D2FF"/><stop offset="1" stop-color="#BFE8FF"/></linearGradient>
      <pattern id="laco-holografico" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="url(#holo)"/><circle cx="1.5" cy="1.5" r=".8" fill="#8FC2FF"/><circle cx="5" cy="4.5" r=".7" fill="#C9B8FF"/><circle cx="4.5" cy="1" r=".5" fill="#fff"/><circle cx="1.5" cy="5.5" r=".6" fill="#A7E0FF"/></pattern>
      <pattern id="laco-rosa" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#E46A97"/><circle cx="1.5" cy="1.5" r=".9" fill="#FFC2D7"/><circle cx="4.5" cy="4" r=".7" fill="#FFE0EA"/><circle cx="4" cy="1" r=".6" fill="#B23F6A"/><circle cx="1" cy="4.6" r=".5" fill="#B23F6A"/></pattern>
      <pattern id="laco-verde" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#1F7A45"/><circle cx="1.5" cy="1.5" r=".9" fill="#6FD39A"/><circle cx="4.5" cy="4" r=".7" fill="#B6F0CC"/><circle cx="4" cy="1" r=".6" fill="#124E2B"/></pattern>
    </defs>
      <ellipse cx="150" cy="${chao + 2}" rx="${c.base ? 84 : 70}" ry="9" fill="rgba(30,52,97,.16)"/>
      <g class="mt-arv" style="transform:scale(${c.escala})">${base}<g class="mt-corpo">${camadas.map(x => x.svg).join("")}${enf}${pol}${luz}${estrela}${laco}</g></g>`;
  };
  const atualizaMontador = () => {
    const c = camadas(ARV, aEsc), tam = c.tam || escolhidos(ARV, aEsc)[0];
    c.cores = (escolhidos(ARV, aEsc).find(it => it.camadas) || {}).camadas || ["#2F7D4F", "#2F7D4F", "#2F7D4F"];
    const svgA = $(".js-mt-svg");
    if (cenaAnt && cenaAnt.escala !== c.escala) {      // tamanho: a árvore cresce ou diminui suave
      const g = $(".mt-arv", svgA); if (g) g.style.transform = `scale(${c.escala})`;
      setTimeout(() => { svgA.innerHTML = arvoreSVG(c); }, 620);
      faiscas();
    } else {
      svgA.innerHTML = arvoreSVG(c);
      if (cenaAnt) {
        const anim = c.base !== cenaAnt.base ? "nova-base" : c.cores.join() !== cenaAnt.cores.join() ? "novas-cores" : c.luzes !== cenaAnt.luzes || c.polaroids !== cenaAnt.polaroids || c.laco !== cenaAnt.laco ? "novas-luzes" : "";
        if (anim) { svgA.classList.remove("nova-base", "novas-cores", "novas-luzes"); void svgA.offsetWidth; svgA.classList.add(anim); faiscas(); }
      }
    }
    cenaAnt = c;
    const etiqueta = $(".js-mt-tam"), etTxt = `${tam.nome} · ${tam.detalhe || ""}`;
    if (etiqueta.textContent !== etTxt) { etiqueta.textContent = etTxt; quica(etiqueta); }
    $(".js-mt-resumo").textContent = resumo(ARV, aEsc);
    const tot = $(".js-mt-total"), novoTxt = reaisHTML(precoUnit(ARV, aEsc));
    if (tot.innerHTML !== novoTxt) { tot.innerHTML = novoTxt; quica(tot); }
    $(".js-mt-wa").href = wa(msgEscolha(ARV, aEsc));
  };
  if (ARV && secMontar) {
    secMontar.hidden = false;
    $$(".js-link-montar").forEach(a => (a.hidden = false));
    desenharOpcoes($(".js-mt-opcoes"), ARV, aEsc, "mt");
    $(".js-mt-opcoes").addEventListener("change", e => {
      if (!e.target.matches("input[type=radio]")) return;
      aEsc[+e.target.dataset.g] = +e.target.value;
      atualizaMontador();
    });
    $(".js-mt-add").addEventListener("click", () => {
      adicionar(ARV.id, aEsc.slice());
      quica($(".js-cena-pulo")); faiscas();
    });
    atualizaMontador();
  }

  // ---------- monte seu kit de bolinhas (simulação desenhada) ----------
  const BOLA = PRODS.find(p => p.secao === "bolinhas" && temOpcoes(p));
  const secBola = $("#bolinhas");
  if (BOLA && secBola) {
    secBola.hidden = false;
    const bEsc = escPadrao(BOLA);
    const ki = BOLA.opcoes.findIndex(g => g.itens.some(it => it.selo));   // começa no kit "mais pedido"
    if (ki >= 0) bEsc[ki] = BOLA.opcoes[ki].itens.findIndex(it => it.selo);
    const avulsa = (BOLA.opcoes.flatMap(g => g.itens).find(it => it.bolas === 1) || {}).preco;
    const svg = $(".js-bl-svg"), btVirar = $(".js-bl-virar");
    const FOTO = "img/foto-exemplo.webp";                       // foto de exemplo dentro da bolinha
    const MSG = BOLA.mensagemVerso || ["Que a vida", "nos presenteie", "com mais momentos", "assim!"];
    let lado = "frente", antes = null, uid = 0, frase = "", exN = 0;
    const EXEMPLOS = BOLA.exemplosFrase || ["Os melhores momentos foram com você"];
    const textoFrase = () => frase || EXEMPLOS[exN % EXEMPLOS.length];
    // quebra a frase em até 4 linhas curtas
    const linhasFrase = (t, max) => { const ws = t.split(/\s+/), ls = []; let l = "";
      ws.forEach(w => { if ((l + " " + w).trim().length > max && l) { ls.push(l); l = w; } else l = (l + " " + w).trim(); });
      if (l) ls.push(l); return ls.slice(0, 4); };

    const laco = () => escolhidos(BOLA, bEsc).find(it => it.cor) || { cor: "#B8282E", nome: "Vermelho" };
    const comCaixa = () => escolhidos(BOLA, bEsc).some(it => it.caixinha);
    const verso = () => {
      const g = BOLA.opcoes.findIndex(o => o.id === "verso");
      return g < 0 ? "Feliz Natal" : BOLA.opcoes[g].itens[bEsc[g]].nome;
    };
    const escuro = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 150; };
    const tom = (c, f) => { const n = parseInt(c.slice(1), 16); const m = v => Math.max(0, Math.min(255, Math.round(v * f))); return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };

    // miolo da bolinha: frente (foto) ou verso (arte, mensagem ou foto)
    const miolo = (r, id, ver) => {
      const clip = `<clipPath id="c${id}"><circle r="${r * .9}"/></clipPath>`;
      const foto = `<image href="${FOTO}" x="${-r * .9}" y="${-r * .9}" width="${r * 1.8}" height="${r * 1.8}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${id})"/>`;
      let conteudo = foto;
      if (ver && /feliz/i.test(verso())) conteudo = `<g clip-path="url(#c${id})"><circle r="${r}" fill="#FBF3EA"/>
        <text y="${-r * .12}" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="${r * .42}" fill="#B8282E">Feliz</text>
        <text y="${r * .3}" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="${r * .42}" fill="#B8282E">Natal</text>
        <path d="M0 ${-r * .6}l${r * .05} ${r * .1}l${r * .1} ${r * .02}l${-r * .08} ${r * .07}l${r * .02} ${r * .11}l${-r * .09} ${-r * .06}l${-r * .09} ${r * .06}l${r * .02} ${-r * .11}l${-r * .08} ${-r * .07}l${r * .1} ${-r * .02}z" fill="#C9973A"/></g>`;
      else if (ver && /mensagem/i.test(verso())) conteudo = `<g clip-path="url(#c${id})"><circle r="${r}" fill="#FBF3EA"/>
        ${MSG.slice(0, 3).map((l, i) => `<text y="${-r * .42 + i * r * .2}" text-anchor="middle" font-family="Gloock, Georgia, serif" font-size="${r * .14}" fill="#1E3461">${esc_(l)}</text>`).join("")}
        <text y="${r * .3}" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="${r * .34}" fill="#B8282E">${esc_(MSG[3] || "")}</text>
        <path d="M${-r * .3} ${r * .48}h${r * .6}" stroke="#C9973A" stroke-width="${Math.max(1, r * .015)}"/></g>`;
      else if (ver && /sua frase/i.test(verso())) {
        const t = textoFrase(), curto = t.length <= 14, ls = linhasFrase(t, 15).slice(0, 3), fs = curto ? r * .3 : r * .15;
        conteudo = `<g clip-path="url(#c${id})"><circle r="${r}" fill="#FBF3EA"/>
          <path transform="translate(0 ${r * .1}) scale(.8)" d="M0 ${-r * .5}c${-r * .05} ${-r * .07} ${-r * .15} ${-r * .04} ${-r * .12} ${r * .04}c${r * .02} ${r * .05} ${r * .12} ${r * .1} ${r * .12} ${r * .12}c0 ${-r * .02} ${r * .1} ${-r * .07} ${r * .12} ${-r * .12}c${r * .03} ${-r * .08} ${-r * .07} ${-r * .11} ${-r * .12} ${-r * .04}z" fill="#B8282E"/>
          ${curto ? `<text y="${r * .12}" text-anchor="middle" font-family="${/\d/.test(t) ? "Gloock, Georgia, serif" : "Pinyon Script, cursive"}" font-size="${/\d/.test(t) ? r * .22 : fs}" fill="#1E3461">${esc_(t)}</text>`
            : ls.map((l, i) => `<text y="${r * .08 + (i - (ls.length - 1) / 2) * fs * 1.25 + fs * .35}" text-anchor="middle" font-family="Gloock, Georgia, serif" font-size="${fs}" fill="#1E3461">${esc_(l)}</text>`).join("")}
</g>`;
      }
      else if (ver) conteudo = `<g transform="scale(-1 1)">${foto}</g>`;
      return `<defs>${clip}</defs><circle r="${r * .92}" fill="#fff"/>${conteudo}`;
    };
    // flocos de neve (bolinhas de isopor) por dentro
    const isopor = (r, id) => {
      let s = "", seed = 7;
      const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 26; i++) {
        const a = Math.PI * (.12 + .76 * rnd()), d = r * (.55 + .32 * rnd());
        const x = Math.cos(a) * d * (rnd() > .5 ? 1 : -1) * .95, y = r * .45 + rnd() * r * .42;
        if (x * x + y * y < (r * .86) ** 2) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * (.07 + .05 * rnd())).toFixed(1)}" fill="url(#iso)" />`;
      }
      return `<g clip-path="url(#c${id})">${s}</g>`;
    };
    // laço: duas alças, duas pontas e o nó
    const lacoSVG = (r, cor, flocos) => {
      const k = r / 125, esc2 = tom(cor, .78);
      const pontos = flocos ? [[-46, -8], [-30, 4], [44, -10], [28, 6], [-44, 28], [44, 26]].map(([x, y]) => `<circle cx="${x * k}" cy="${y * k}" r="${2.6 * k}" fill="#fff"/>`).join("") : "";
      return `<g transform="translate(0 ${-r * .98})">
        <path d="M${-5 * k} ${3 * k}C${-24 * k} ${14 * k} ${-48 * k} ${22 * k} ${-70 * k} ${40 * k}l${16 * k} ${2 * k}l${2 * k} ${14 * k}C${-36 * k} ${34 * k} ${-16 * k} ${18 * k} ${3 * k} ${7 * k}z" fill="${esc2}"/>
        <path d="M${5 * k} ${3 * k}C${24 * k} ${14 * k} ${46 * k} ${20 * k} ${68 * k} ${36 * k}l${-16 * k} ${3 * k}l${-1 * k} ${14 * k}C${34 * k} ${32 * k} ${16 * k} ${18 * k} ${-3 * k} ${7 * k}z" fill="${esc2}"/>
        <path d="M0 0C${-18 * k} ${-26 * k} ${-58 * k} ${-30 * k} ${-60 * k} ${-6 * k}C${-62 * k} ${16 * k} ${-24 * k} ${14 * k} 0 0z" fill="${cor}"/>
        <path d="M0 0C${18 * k} ${-26 * k} ${58 * k} ${-30 * k} ${60 * k} ${-6 * k}C${62 * k} ${16 * k} ${24 * k} ${14 * k} 0 0z" fill="${cor}"/>
        <path d="M${-8 * k} ${-6 * k}C${-24 * k} ${-16 * k} ${-46 * k} ${-18 * k} ${-50 * k} ${-6 * k}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${3 * k}"/>
        ${pontos}
        <rect x="${-9 * k}" y="${-9 * k}" width="${18 * k}" height="${17 * k}" rx="${5 * k}" fill="${esc2}"/>
        ${cor.toUpperCase() === "#F4F1EA" ? `<path d="M${-60 * k} ${-6 * k}C${-58 * k} ${-30 * k} ${-18 * k} ${-26 * k} 0 0C${18 * k} ${-26 * k} ${58 * k} ${-30 * k} ${60 * k} ${-6 * k}" fill="none" stroke="#C9B9A2" stroke-width="${1.2 * k}"/>` : ""}</g>`;
    };
    // uma bolinha completa, pendurada pelo cordão
    const bolinha = (x, y, r, fio, i, cor, flocos, ver, comLaco = true) => {
      const id = ++uid;
      return `<g class="bl-b" style="--i:${i};transform-origin:${x}px ${y - r - fio}px">
        ${fio ? `<path d="M${x} ${y - r - fio}V${y - r * .9}" stroke="#C9973A" stroke-width="${Math.max(1.4, r * .025)}"/>` : ""}
        <g transform="translate(${x} ${y})"><g class="bl-vira">
          ${miolo(r, id, ver)}${isopor(r, id)}
          <circle r="${r}" fill="rgba(220,230,242,.10)" stroke="rgba(30,52,97,.28)" stroke-width="${Math.max(1, r * .018)}"/>
          <ellipse cx="${-r * .38}" cy="${-r * .42}" rx="${r * .2}" ry="${r * .32}" transform="rotate(35 ${-r * .38} ${-r * .42})" fill="#fff" opacity=".55"/>
          <path d="M${r * .55} ${r * .52}A${r * .78} ${r * .78} 0 0 1 ${-r * .2} ${r * .8}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${r * .04}" stroke-linecap="round"/>
          <rect x="${-r * .12}" y="${-r * 1.04}" width="${r * .24}" height="${r * .1}" rx="${r * .03}" fill="#E2E7EE" stroke="rgba(30,52,97,.2)"/>
        </g>${comLaco ? lacoSVG(r, cor, flocos) : ""}</g></g>`;
    };
    // caixinha casinha com a bolinha na janela
    const casinha = (x, base, w, i, cor, flocos, ver) => {
      const id = ++uid, h = w * 1.18, top = base - h, tel = w * .42, rj = w * .3, cy = top + tel + (h - tel) * .52;
      const bola = `<g transform="translate(${x} ${cy})">${miolo(rj * 1.02, id, ver)}${isopor(rj * 1.02, id)}<ellipse cx="${-rj * .4}" cy="${-rj * .45}" rx="${rj * .18}" ry="${rj * .3}" transform="rotate(35 ${-rj * .4} ${-rj * .45})" fill="#fff" opacity=".5"/></g>`;
      const parede = `M${x - w / 2} ${top + tel}H${x + w / 2}V${base}H${x - w / 2}Z M${x} ${cy - rj}A${rj} ${rj} 0 1 0 ${x} ${cy + rj}A${rj} ${rj} 0 1 0 ${x} ${cy - rj}Z`;
      const neve = Array.from({ length: 9 }, (_, j) => `<circle cx="${x - w / 2 + w * (j + .5) / 9}" cy="${top + tel + 1}" r="${w / 18}" fill="#fff"/>`).join("");
      const bolinhasGuirlanda = Array.from({ length: 10 }, (_, j) => { const a = j / 10 * Math.PI * 2; return `<circle cx="${x + Math.cos(a) * rj * 1.13}" cy="${cy + Math.sin(a) * rj * 1.13}" r="${w * .018}" fill="${["#E0403A", "#F2B544"][j % 2]}"/>`; }).join("");
      return `<g class="bl-b bl-casa" style="--i:${i};transform-origin:${x}px ${base}px">
        <ellipse cx="${x}" cy="${base + 4}" rx="${w * .58}" ry="${w * .06}" fill="rgba(30,52,97,.16)"/>
        <rect x="${x - w / 2}" y="${top + tel}" width="${w}" height="${h - tel}" fill="#F7F1E8"/>
        ${bola}
        <path d="${parede}" fill="#C0312F" fill-rule="evenodd"/>
        <path d="${parede}" fill="url(#papel)" fill-rule="evenodd" opacity=".5"/>
        <circle cx="${x}" cy="${cy}" r="${rj * 1.13}" fill="none" stroke="#2F7D4F" stroke-width="${w * .07}"/>
        <circle cx="${x}" cy="${cy}" r="${rj * 1.13}" fill="none" stroke="#3E9A5C" stroke-width="${w * .02}" stroke-dasharray="${w * .02} ${w * .03}"/>
        ${bolinhasGuirlanda}
        <circle cx="${x}" cy="${cy}" r="${rj}" fill="none" stroke="#fff" stroke-width="${w * .012}"/>
        <path d="M${x - w / 2} ${base - w * .05}h${w * .14}a${w * .05} ${w * .05} 0 0 1 ${w * .1} 0h${w * .52}a${w * .05} ${w * .05} 0 0 1 ${w * .1} 0h${w * .14}V${base}H${x - w / 2}z" fill="#F4F1EA"/>
        <path d="M${x - w / 2 - w * .04} ${top + tel}L${x - w / 2 + w * .06} ${top}H${x + w / 2 - w * .06}L${x + w / 2 + w * .04} ${top + tel}Z" fill="#1E3461"/>
        ${neve}
        <rect x="${x - w * .3}" y="${top + tel * .4}" width="${w * .6}" height="${tel * .46}" rx="${w * .03}" fill="#F7F1E8" stroke="#B8282E" stroke-width="${w * .008}"/>
        <text x="${x}" y="${top + tel * .57}" text-anchor="middle" font-family="Inter, sans-serif" font-size="${w * .045}" letter-spacing="${w * .012}" fill="#1E3461">ATELIÊ</text>
        <text x="${x}" y="${top + tel * .78}" text-anchor="middle" font-family="Gloock, Georgia, serif" font-size="${w * .11}" fill="#1E3461">Gramatura²</text>
        <circle cx="${x - w * .38}" cy="${top + tel * .35}" r="${w * .02}" fill="#fff" opacity=".8"/><circle cx="${x + w * .38}" cy="${top + tel * .7}" r="${w * .02}" fill="#fff" opacity=".8"/>
        <g transform="translate(${x} ${top + w * .04})">${lacoSVG(w * .36, "#B8282E", true).replace(/translate\(0 [^)]*\)/, "translate(0 0)")}</g>
      </g>`;
    };
    // posições na cena (600 x 520) conforme a quantidade
    const cena = (nb, cx) => {
      const cor = laco().cor, fl = !!laco().flocos, ver = lado === "verso";
      const defs = `<defs><radialGradient id="iso" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE2EA"/></radialGradient>
        <pattern id="papel" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#8E1B22" stroke-width=".6" opacity=".35"/></pattern></defs>`;
      if (cx) {
        const lay = nb === 1 ? [[300, 470, 250]] : nb === 3 ? [[110, 450, 170], [300, 470, 180], [490, 450, 170]]
          : nb === 5 ? [[64, 440, 110], [182, 460, 112], [300, 440, 110], [418, 460, 112], [536, 440, 110]]
          : Array.from({ length: 10 }, (_, i) => [64 + (i % 5) * 118, i < 5 ? 245 : 480, 98]);
        return defs + lay.map(([x, b, w], i) => casinha(x, b, w, i, cor, fl, ver)).join("");
      }
      const fio = (y, x0 = 0, x1 = 600) => `<path d="M${x0} ${y}Q300 ${y + 26} ${x1} ${y}" fill="none" stroke="#2C4A3A" stroke-width="2" opacity=".55"/>`;
      const lay = nb === 1 ? [[300, 250, 150, 52]] : nb === 3 ? [[140, 280, 92, 120], [300, 320, 104, 130], [460, 280, 92, 120]]
        : nb === 5 ? [[72, 270, 58, 150], [186, 330, 60, 205], [300, 280, 60, 155], [414, 330, 60, 205], [528, 270, 58, 150]]
        : Array.from({ length: 10 }, (_, i) => [70 + (i % 5) * 115, i < 5 ? 160 : 400, 50, i < 5 ? 60 : 64]);
      const fios = nb === 10 ? fio(46) + fio(286) : fio(40);
      return defs + fios + lay.map(([x, y, r, f], i) => bolinha(x, y, r, f, i, cor, fl, ver)).join("");
    };

    const desenhaCena = anim => {
      const nb = qtdBolas(BOLA, bEsc);
      svg.innerHTML = cena(nb, comCaixa());
      try {                                                   // aproxima a câmera do que está desenhado
        const b = svg.getBBox(), m = 14;
        svg.setAttribute("viewBox", `${b.x - m} ${b.y - m} ${b.width + 2 * m} ${b.height + 2 * m}`);
      } catch (e) {}
      if (anim) { svg.classList.remove(...["cai", "vira"]); void svg.offsetWidth; svg.classList.add(anim); }
    };

    const atualizaBola = () => {
      const nb = qtdBolas(BOLA, bEsc), lc = laco(), cx = comCaixa(), vs = verso();
      let anim = null;
      if (antes) {
        if (antes.nb !== nb || antes.cx !== cx) anim = "cai";
        else if (antes.vs !== vs) { lado = "verso"; anim = "vira"; }
        else anim = "brilha";
      }
      btVirar.setAttribute("aria-pressed", lado === "verso");
      $("span", btVirar).textContent = lado === "verso" ? "Ver a frente" : "Ver o verso";
      desenhaCena(anim);
      const etq = $(".js-bl-etq"), etTxt = `${nb} ${nb === 1 ? "bolinha" : "bolinhas"}${cx ? " na caixinha" : ""} · ${lado === "verso" ? (/sua frase/i.test(vs) && !frase ? "verso (frase de exemplo)" : "verso") : "frente"}`;
      if (etq.textContent !== etTxt) { etq.textContent = etTxt; if (antes) quica(etq); }
      const total = precoUnit(BOLA, bEsc);
      const tot = $(".js-bl-total"), txt = reaisHTML(total);
      if (tot.innerHTML !== txt) { tot.innerHTML = txt; if (antes) { quica(tot); bFaiscas(); } }
      $(".js-bl-resumo").textContent = resumo(BOLA, bEsc);
      const kit = escolhidos(BOLA, bEsc).reduce((t, it) => t + (it.preco || 0), 0);
      const eco = avulsa ? avulsa * nb - kit : 0;
      const ecoEl = $(".js-bl-eco");
      ecoEl.hidden = !(eco > 0);
      if (eco > 0) ecoEl.textContent = `Você economiza ${reais(Math.round(eco * 100) / 100)} em relação a ${nb} avulsas`;
      const comFrase = /sua frase/i.test(verso()) && frase;
      $(".js-bl-wa").href = wa(msgEscolha(BOLA, bEsc) + (comFrase ? `\nFrase do verso: “${frase}”` : ""));
      antes = { nb, cx, vs, cor: lc.cor };
    };
    const bFaiscas = () => {
      if (calmo.matches) return;
      const box = $(".js-bl-faiscas");
      box.innerHTML = Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45 + Math.random() * 20}deg;--d:${50 + Math.random() * 40}px;--t:${Math.round(Math.random() * 120)}ms">✦</i>`).join("");
      box.classList.remove("on"); void box.offsetWidth; box.classList.add("on");
    };
    btVirar.addEventListener("click", () => {
      lado = lado === "verso" ? "frente" : "verso";
      antes = { ...antes };                       // força só a animação de virar
      btVirar.setAttribute("aria-pressed", lado === "verso");
      $("span", btVirar).textContent = lado === "verso" ? "Ver a frente" : "Ver o verso";
      desenhaCena("vira");
      const nb = qtdBolas(BOLA, bEsc);
      $(".js-bl-etq").textContent = `${nb} ${nb === 1 ? "bolinha" : "bolinhas"}${comCaixa() ? " na caixinha" : ""} · ${lado === "verso" ? "verso" : "frente"}`;
    });
    // fotos reais (de pedidos de verdade), atrás do botão
    const real = $(".js-bl-real-box");
    $(".js-bl-real").addEventListener("click", () => {
      const cx = comCaixa(), foto = cx ? "bolinha-caixinhas" : (laco().foto || "bolinha-par-vermelho");
      $(".js-bl-real-img").src = `img/${foto}.webp`;
      $(".js-bl-real-leg").textContent = cx ? "Caixinhas casinha de um pedido real" : "Bolinhas de pedidos reais";
      real.hidden = false; $(".js-bl-real-fechar").focus();
    });
    $(".js-bl-real-fechar").addEventListener("click", () => { real.hidden = true; $(".js-bl-real").focus(); });

    desenharOpcoes($(".js-bl-opcoes"), BOLA, bEsc, "bl");
    // campo da frase (opcional, sem custo), logo abaixo do grupo "Verso"
    const gVerso = BOLA.opcoes.findIndex(o => o.id === "verso");
    const iFrase = gVerso < 0 ? -1 : BOLA.opcoes[gVerso].itens.findIndex(it => it.frase);
    const fsVerso = $(".js-bl-opcoes .opc-verso");
    if (fsVerso && iFrase >= 0) {
      fsVerso.insertAdjacentHTML("beforeend", `<label class="campo bl-frase"><span>Quer uma frase no verso? <em>(opcional, sem custo)</em></span>
        <input class="js-bl-frase" type="text" maxlength="60" autocomplete="off" placeholder="Ex.: Os melhores momentos foram com você"></label>
        <div class="bl-exemplos">${EXEMPLOS.map(t => `<button type="button" class="bl-ex" data-t="${esc_(t)}">${esc_(t)}</button>`).join("")}</div>`);
      const inp = $(".js-bl-frase");
      const usarFrase = t => {
        frase = t.trim();
        if (bEsc[gVerso] !== iFrase) { bEsc[gVerso] = iFrase; $(`input[name="bl-verso"][value="${iFrase}"]`).checked = true; }
        lado = "verso"; antes = antes && { ...antes, vs: verso() };
        atualizaBola(); desenhaCena(null);
      };
      inp.addEventListener("input", () => usarFrase(inp.value));
      $$(".bl-ex").forEach(b => b.addEventListener("click", () => { inp.value = b.dataset.t; usarFrase(b.dataset.t); desenhaCena("vira"); }));
    }
    // sem frase escrita, a simulação vai trocando os exemplos
    setInterval(() => {
      if (frase || lado !== "verso" || !/sua frase/i.test(verso()) || document.hidden) return;
      exN++; desenhaCena("vira");
    }, 3200);
    $(".js-bl-opcoes").addEventListener("change", e => {
      if (!e.target.matches("input[type=radio]")) return;
      bEsc[+e.target.dataset.g] = +e.target.value;
      atualizaBola();
    });
    $(".js-bl-add").addEventListener("click", () => { adicionar(BOLA.id, bEsc.slice(), /sua frase/i.test(verso()) ? frase : ""); bFaiscas(); });
    atualizaBola();
  }

  // abrir direto por link (ex.: site/#bola-foto)
  const inicial = PRODS.find(p => "#" + p.id === location.hash);
  if (inicial) { history.replaceState(null, "", location.pathname); abrir(inicial); }

  // ---------- comanda ----------
  const CHAVE = "gramatura-comanda";
  let comanda = [];
  try {
    comanda = JSON.parse(localStorage.getItem(CHAVE) || "[]").filter(i => PRODS.some(p => p.id === i.id));
    comanda.forEach(i => { const p = PRODS.find(x => x.id === i.id); if (temOpcoes(p) && !Array.isArray(i.esc)) i.esc = escPadrao(p); });
  } catch (e) { comanda = []; }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(comanda)); } catch (e) {} };
  const minimo = p => (temOpcoes(p) ? 1 : parseInt(p.minimo, 10) || 1);
  const passo = p => (minimo(p) >= 20 ? 10 : 1);
  const mesmo = (a, b) => a.id === b.id && (a.esc || []).join() === (b.esc || []).join() && (a.nota || "") === (b.nota || "");
  const lista = $(".js-comanda-lista"), vazia = $(".js-comanda-vazia"), totalEl = $(".js-comanda-total");
  const pilula = $(".js-pilula"), aviso = $(".js-aviso");
  let avisoT;
  const avisar = txt => {
    aviso.textContent = txt; aviso.classList.add("on");
    clearTimeout(avisoT); avisoT = setTimeout(() => aviso.classList.remove("on"), 2200);
  };

  const desenhar = () => {
    lista.innerHTML = comanda.map((i, n) => {
      const p = PRODS.find(x => x.id === i.id), com = temOpcoes(p);
      const foto = p.montador ? `<img class="item-arv" src="${fotoArvore(p, i.esc)}" alt="" width="48" height="60" loading="lazy">` : `<img src="${img(p.foto, 480)}" alt="" width="56" height="70" loading="lazy">`;
      return `<li class="item" data-i="${n}">
        ${foto}
        <div class="item-txt"><strong>${esc_(p.nomeComanda || p.nome)}</strong>${com
          ? `<span>${esc_(resumo(p, i.esc))}</span>${i.nota ? `<span>Frase: “${esc_(i.nota)}”</span>` : ""}<span class="item-preco">${reais(precoUnit(p, i.esc))}${i.qtd > 1 ? " cada" : ""}</span>`
          : `<span>a partir de ${esc_(p.preco)}${esc_(p.unidade || "")}</span>`}</div>
        <div class="qtd" role="group" aria-label="Quantidade de ${esc_(p.nome)}">
          <button type="button" data-acao="menos" aria-label="Diminuir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>
          <input type="number" inputmode="numeric" min="${minimo(p)}" step="${passo(p)}" value="${i.qtd}" aria-label="Quantidade">
          <button type="button" data-acao="mais" aria-label="Aumentar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>
        </div>
        <button class="item-tirar" type="button" data-acao="tirar" aria-label="Tirar ${esc_(p.nome)} da comanda"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button>
      </li>`;
    }).join("");
    const n = comanda.length;
    const comPreco = comanda.filter(i => temOpcoes(PRODS.find(x => x.id === i.id)));
    const total = comPreco.reduce((t, i) => t + precoUnit(PRODS.find(x => x.id === i.id), i.esc) * i.qtd, 0);
    totalEl.hidden = comPreco.length === 0;
    totalEl.innerHTML = `<span>Total ${comPreco.length < n ? "das peças com preço definido" : "estimado"}</span><strong>${reais(Math.round(total * 100) / 100)}</strong>${comPreco.length < n ? `<small>Os demais itens são orçados no WhatsApp.</small>` : ""}`;
    vazia.hidden = n > 0;
    $(".js-limpar").hidden = n === 0;
    pilula.hidden = n === 0;
    $(".js-pilula-n").textContent = n;
    $$(".js-add").forEach(b => b.classList.toggle("na-comanda", comanda.some(i => i.id === b.dataset.id)));
    salvar();
  };

  const adicionar = (id, esc, nota) => {
    const p = PRODS.find(x => x.id === id);
    const novo = { id, qtd: minimo(p) };
    if (nota) novo.nota = nota;
    if (esc) novo.esc = esc;
    const it = comanda.find(i => mesmo(i, novo));
    if (it) it.qtd += passo(p); else comanda.push(novo);
    desenhar();
    pilula.classList.remove("pulo"); void pilula.offsetWidth; pilula.classList.add("pulo");
    avisar(`${p.nomeComanda || p.nome} na comanda ✓`);
  };

  faixas.addEventListener("click", e => {
    const b = e.target.closest(".js-add"); if (!b) return;
    const p = PRODS.find(x => x.id === b.dataset.id);
    if (temOpcoes(p)) abrir(p); else adicionar(p.id);   // com opções: primeiro escolhe
  });

  lista.addEventListener("click", e => {
    const b = e.target.closest("button[data-acao]"); if (!b) return;
    const n = +b.closest(".item").dataset.i, it = comanda[n], p = PRODS.find(x => x.id === it.id);
    if (b.dataset.acao === "tirar") comanda.splice(n, 1);
    if (b.dataset.acao === "mais") it.qtd += passo(p);
    if (b.dataset.acao === "menos") {
      if (it.qtd - passo(p) < minimo(p)) comanda.splice(n, 1);
      else it.qtd -= passo(p);
    }
    desenhar();
  });
  lista.addEventListener("change", e => {
    if (!e.target.matches("input")) return;
    const it = comanda[+e.target.closest(".item").dataset.i], p = PRODS.find(x => x.id === it.id);
    it.qtd = Math.max(minimo(p), parseInt(e.target.value, 10) || minimo(p));
    desenhar();
  });
  $(".js-limpar").addEventListener("click", () => { comanda = []; desenhar(); });
  // esconde o botao da comanda quando a propria comanda esta na tela
  new IntersectionObserver(([e]) => document.body.classList.toggle("vendo-comanda", e.isIntersecting), { threshold: 0.15 }).observe($("#pedido"));

  $(".js-form").addEventListener("submit", e => {
    e.preventDefault();
    const ideia = (new FormData(e.target).get("ideia") || "").toString().trim();
    if (!comanda.length && !ideia) {
      vazia.classList.remove("chama"); void vazia.offsetWidth; vazia.classList.add("chama");
      avisar("Adicione um produto ou conte a sua ideia");
      return;
    }
    const linhas = ["Oi! Vim pelo site e quero um orçamento ✉️"];
    if (comanda.length) {
      linhas.push("", "Minha comanda:");
      let total = 0, comPreco = 0;
      comanda.forEach(i => {
        const p = PRODS.find(x => x.id === i.id);
        if (temOpcoes(p)) {
          const u = precoUnit(p, i.esc); total += u * i.qtd; comPreco++;
          linhas.push(`• ${i.qtd}x ${p.nomeComanda || p.nome}: ${resumo(p, i.esc)} (${reais(u)}${i.qtd > 1 ? " cada" : ""})${i.nota ? `\n   Frase do verso: “${i.nota}”` : ""}`);
        } else linhas.push(`• ${i.qtd}x ${p.nome}`);
      });
      if (comPreco) linhas.push("", `Total ${comPreco < comanda.length ? "das peças com preço definido" : "estimado"}: ${reais(Math.round(total * 100) / 100)}`);
    }
    if (ideia) linhas.push("", `Minha ideia: ${ideia}`);
    location.href = wa(linhas.join("\n"));
  });
  desenhar();

  // topo com sombra ao rolar
  const topo = $("#topo");
  const onScroll = () => topo.classList.toggle("rolou", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

})();
