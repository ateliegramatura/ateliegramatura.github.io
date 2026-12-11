/* Ateliê Gramatura² · catálogo estilo app de delivery.
   Não precisa mexer aqui: produtos, preços e fotos ficam no produtos.js. */
(() => {
  const C = window.CONFIG, CATS = window.CATEGORIAS;
  const PRODS = window.PRODUTOS.filter(p => p.ativo !== false);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const foto = nome => `img/cat/${nome}.webp`;
  const reais = v => "R$ " + (Math.round(v * 100) / 100).toFixed(2).replace(".", ",").replace(/,00$/, "");

  const D = C.desconto && C.desconto.ativo ? C.desconto : null;
  const cupomTxt = D ? `\n\nÉ a minha primeira compra: quero usar o cupom ${D.cupom} (${D.percentual}% de desconto).` : "";
  const wa = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg + cupomTxt)}`;

  // ---------- decoração e links gerais ----------
  const pisca = $(".js-pisca");
  if (pisca) {
    const cores = ["#E0403A", "#F2B544", "#3E9A5C", "#5E8FD6", "#F2B544"];
    const n = Math.max(10, Math.round(innerWidth / 64));
    pisca.innerHTML = `<svg class="pisca-fio" viewBox="0 0 ${n * 64} 26" preserveAspectRatio="none"><path d="${Array.from({ length: n }, (_, i) => `${i ? "" : "M0 4 "}Q${i * 64 + 32} 22 ${i * 64 + 64} 4`).join(" ")}"/></svg>` +
      Array.from({ length: n }, (_, i) => `<i style="--x:${(i + .5) / n * 100}%;--c:${cores[i % cores.length]};--d:${(i % 5) * .45}s"></i>`).join("");
  }
  $$(".js-wa-geral").forEach(a => (a.href = wa(C.mensagemGeral)));
  $$(".js-ig").forEach(a => (a.href = `https://instagram.com/${C.instagram}`));
  $$(".js-tt").forEach(a => (a.href = `https://www.tiktok.com/@${C.tiktok}`));
  const num = C.whatsapp.replace(/^55/, "");
  $$(".js-wa-numero").forEach(a => (a.textContent = `WhatsApp (${num.slice(0, 2)}) ${num.slice(2, -4)}-${num.slice(-4)}`));
  const E = C.endereco || {};
  $$(".js-endereco").forEach(li => (li.innerHTML = [[E.cidade, E.estado].filter(Boolean).join(" · "), E.cep && `CEP ${E.cep}`].filter(Boolean).map(esc).join("<br>")));

  if (D) {
    const faixa = $(".js-faixa-topo");
    faixa.hidden = false;
    faixa.innerHTML = `<strong>Pedidos de Natal abertos</strong> <span class="sep">·</span> <span class="brilho" aria-hidden="true">✦</span> Primeira compra com <strong>${D.percentual}% de desconto</strong> <span class="sep">·</span> <span class="faixa-cupom">cupom ${esc(D.cupom)}</span>`;
    const ro = $(".js-rodape-oferta");
    if (ro) { ro.hidden = false; ro.innerHTML = `<strong>Primeira compra?</strong> Ganhe ${D.percentual}% de desconto com o cupom <span>${esc(D.cupom)}</span>. Ele já vai escrito na sua mensagem.`; }
  }
  // aviso do topo da loja (texto fixo; para mudar, troque CONFIG.aviso no produtos.js)
  const statusTxt = $(".js-natal-txt");
  if (statusTxt && C.aviso) statusTxt.textContent = C.aviso;

  // neve caindo e luzinhas na capa
  const neve = $(".js-neve"), luzes = $(".js-luzes");
  if (neve) neve.innerHTML = Array.from({ length: 46 }, (_, i) => {
    const s = 3 + (i * 7) % 6;
    return `<i style="left:${(i * 37) % 100}%;width:${s}px;height:${s}px;animation-duration:${9 + (i * 5) % 9}s,${3 + i % 4}s;animation-delay:-${(i * 1.7) % 14}s,-${i % 3}s;opacity:${.45 + (i % 5) / 10}"></i>`;
  }).join("");
  if (luzes) luzes.innerHTML = Array.from({ length: 18 }, (_, i) =>
    `<i style="left:${(i * 53 + 7) % 100}%;top:${(i * 29 + 5) % 85}%;--t:${36 + (i * 13) % 50}px;animation-delay:-${(i * .9) % 5}s"></i>`).join("");

  // ---------- catálogo ----------
  const cats = CATS.filter(c => PRODS.some(p => p.categoria === c.id));
  const selo = p => p.selo ? `<span class="selo">${esc(p.selo)}</span>` : "";
  const precoHTML = p => `${p.precoDe ? `<s>${reais(p.precoDe)}</s> ` : ""}<strong>${reais(p.preco)}</strong>`;

  const linha = p => `
    <button class="item" type="button" data-id="${esc(p.id)}">
      <span class="item-txt">
        <span class="item-nome">${esc(p.nome)}</span>
        <span class="item-curta">${esc(p.curta || "")}</span>
        <span class="item-preco">${precoHTML(p)}</span>
      </span>
      <span class="item-foto">
        <img src="${foto(p.fotos[0])}" alt="" width="720" height="720" loading="lazy">
        ${selo(p)}
        <span class="item-mais" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
      </span>
    </button>`;

  const destaques = PRODS.filter(p => p.destaque);
  if (destaques.length) {
    $(".js-destaques").innerHTML = `
      <h2 class="cat-tit">Destaques</h2>
      <div class="dest-trilho">${destaques.map(p => `
        <button class="dest" type="button" data-id="${esc(p.id)}">
          <span class="dest-foto"><img src="${foto(p.fotos[0])}" alt="" width="720" height="720">${selo(p)}</span>
          <span class="dest-nome">${esc(p.nome)}</span>
          <span class="item-preco">${precoHTML(p)}</span>
        </button>`).join("")}</div>`;
  }
  $(".js-abas").innerHTML = cats.map((c, i) => `<a class="aba${i ? "" : " ativa"}" href="#cat-${esc(c.id)}" data-cat="${esc(c.id)}">${esc(c.nome)}</a>`).join("");
  const vitrine = c => {
    const v = c.vitrine; if (!v) return "";
    const ps = PRODS.filter(p => p.categoria === c.id);
    return `
      <div class="vitrine">
        <div class="vit-txt">
          <p class="vit-anota">${esc(v.anota || "")}</p>
          <h3>${esc(v.titulo)}</h3>
          <p class="vit-sub">${esc(v.texto || "")}</p>
          <div class="vit-kits">${ps.map(p => `
            <button type="button" class="vit-kit${p.destaque ? " on" : ""}" data-id="${esc(p.id)}">
              <span>${esc(p.rotulo || p.nome)}</span><strong>${reais(p.preco)}</strong>
            </button>`).join("")}</div>
        </div>
        <img class="vit-foto" src="${foto(v.foto)}" alt="" width="1080" height="1350" loading="lazy">
      </div>`;
  };
  $(".js-lista").innerHTML = cats.map(c => `
    <section class="cat-grupo" id="cat-${esc(c.id)}" data-cat="${esc(c.id)}">
      <h2 class="cat-tit">${esc(c.nome)}</h2>
      ${vitrine(c)}
      <div class="itens">${PRODS.filter(p => p.categoria === c.id).map(linha).join("")}</div>
    </section>`).join("");

  // aba ativa conforme a rolagem
  const abas = $$(".aba");
  const marcarAba = id => abas.forEach(a => {
    const on = a.dataset.cat === id;
    a.classList.toggle("ativa", on);
    if (on) a.parentElement.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
  });
  const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && marcarAba(e.target.dataset.cat)), { rootMargin: "-45% 0px -50% 0px" });
  $$(".cat-grupo").forEach(s => obs.observe(s));

  // ---------- janela do produto ----------
  const folha = $(".js-folha");
  let atual = null, esc_ = [], qtd = 1;
  const escolhidos = () => (atual.opcoes || []).map((g, gi) => g.itens[esc_[gi]]);
  const unit = () => atual.preco + escolhidos().reduce((t, it) => t + (it.mais || 0), 0);
  const resumo = () => escolhidos().map((it, gi) => `${atual.opcoes[gi].nome}: ${it.nome}`);

  const gal = $(".js-gal"), pontos = $(".js-gal-pontos");
  const atualizarPontos = () => {
    const i = Math.round(gal.scrollLeft / gal.clientWidth);
    $$("i", pontos).forEach((p, j) => p.classList.toggle("on", i === j));
  };
  gal.addEventListener("scroll", () => requestAnimationFrame(atualizarPontos), { passive: true });
  $(".js-gal-ant").addEventListener("click", () => gal.scrollBy({ left: -gal.clientWidth, behavior: "smooth" }));
  $(".js-gal-prox").addEventListener("click", () => gal.scrollBy({ left: gal.clientWidth, behavior: "smooth" }));

  const recalcular = () => {
    const total = unit() * qtd;
    $(".js-q").textContent = qtd;
    $(".js-q-menos").disabled = qtd <= 1;
    $(".js-f-total").textContent = reais(total);
    $(".js-f-wa").href = wa(mensagem([{ p: atual, q: qtd, ops: resumo(), obs: $(".js-f-obs").value.trim(), unit: unit() }]));
  };

  const abrir = id => {
    atual = PRODS.find(p => p.id === id);
    if (!atual) return;
    esc_ = (atual.opcoes || []).map(() => 0); qtd = 1;
    $(".js-f-nome").textContent = atual.nome;
    $(".js-f-desc").textContent = atual.descricao;
    $(".js-f-det").innerHTML = (atual.detalhes || []).map(d => `<li>${esc(d)}</li>`).join("");
    $(".js-f-de").textContent = atual.precoDe ? reais(atual.precoDe) : "";
    $(".js-f-preco").textContent = reais(atual.preco);
    gal.innerHTML = atual.fotos.map((f, i) => `<img src="${foto(f)}" alt="${esc(atual.nome)}, foto ${i + 1}" width="720" height="720">`).join("");
    pontos.innerHTML = atual.fotos.length > 1 ? atual.fotos.map(() => "<i></i>").join("") : "";
    folha.classList.toggle("uma-foto", atual.fotos.length < 2);
    gal.scrollLeft = 0; atualizarPontos();
    $(".js-f-opcoes").innerHTML = (atual.opcoes || []).map((g, gi) => `
      <fieldset class="grupo">
        <legend>${esc(g.nome)}<span class="obrig">escolha 1</span></legend>
        ${g.nota ? `<p class="grupo-nota">${esc(g.nota)}</p>` : ""}
        ${g.itens.map((it, ii) => `
        <label class="escolha">
          ${it.cor ? `<i class="amostra" style="background:${esc(it.cor)}"></i>` : ""}
          <span class="escolha-nome">${esc(it.nome)}</span>
          <span class="escolha-preco">${it.mais ? "+ " + reais(it.mais) : ""}</span>
          <input type="radio" name="g-${gi}" value="${ii}" data-g="${gi}"${ii === 0 ? " checked" : ""}>
        </label>`).join("")}
      </fieldset>`).join("");
    $(".js-f-obs").value = "";
    recalcular();
    folha.showModal();
    $(".folha-in", folha).scrollTop = 0;
    history.replaceState(null, "", "#" + atual.id);
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-id]");
    if (b) abrir(b.dataset.id);
  });
  $(".js-f-opcoes").addEventListener("change", e => { const g = e.target.dataset.g; if (g != null) { esc_[g] = +e.target.value; recalcular(); } });
  $(".js-f-obs").addEventListener("input", recalcular);
  $(".js-q-menos").addEventListener("click", () => { if (qtd > 1) { qtd--; recalcular(); } });
  $(".js-q-mais").addEventListener("click", () => { qtd++; recalcular(); });

  // fechar janelas (botão, tocar fora, voltar)
  $$("dialog").forEach(d => {
    $(".js-fechar", d).addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => { if (location.hash && d === folha) history.replaceState(null, "", location.pathname + location.search); });
  });

  // ---------- mensagem do WhatsApp ----------
  function mensagem(itens) {
    const L = ["Oi! Vim pelo site e quero fazer este pedido de Natal 🎄", ""];
    let total = 0;
    itens.forEach(it => {
      const sub = it.unit * it.q; total += sub;
      L.push(`• ${it.q}x ${it.p.nome}: ${reais(sub)}`);
      it.ops.forEach(o => L.push(`   ${o}`));
      if (it.obs) L.push(`   Obs.: ${it.obs}`);
    });
    L.push("", `Total: ${reais(total)} (mais o frete, se houver)`);
    return L.join("\n");
  }

  // ---------- sacola (fica salva no aparelho) ----------
  const CHAVE = "gramatura-sacola";
  let sacola = [];
  try { sacola = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (_) {}
  sacola = sacola.filter(s => PRODS.some(p => p.id === s.id));
  const itensSacola = () => sacola.map(s => ({ ...s, p: PRODS.find(p => p.id === s.id) }));
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch (_) {} desenharSacola(); };
  const sacolaDlg = $(".js-sacola"), barra = $(".js-sacola-barra");

  function desenharSacola() {
    const its = itensSacola();
    const total = its.reduce((t, s) => t + s.unit * s.q, 0);
    const n = its.reduce((t, s) => t + s.q, 0);
    barra.hidden = !its.length;
    document.body.classList.toggle("tem-sacola", its.length > 0);
    $(".js-sb-n").textContent = n;
    $(".js-sb-total").textContent = reais(total);
    $(".js-sacola-total").textContent = reais(total);
    $(".js-sacola-lista").innerHTML = its.map((s, i) => `
      <li>
        <img src="${foto(s.p.fotos[0])}" alt="" width="64" height="64">
        <div><b>${s.q}x ${esc(s.p.nome)}</b>${s.ops.map(o => `<small>${esc(o)}</small>`).join("")}${s.obs ? `<small>Obs.: ${esc(s.obs)}</small>` : ""}</div>
        <span class="sl-preco">${reais(s.unit * s.q)}</span>
        <button type="button" class="sl-tirar" data-i="${i}" aria-label="Tirar ${esc(s.p.nome)} da sacola">Tirar</button>
      </li>`).join("");
    $(".js-sacola-wa").href = its.length ? wa(mensagem(its)) : "#";
  }
  $(".js-f-add").addEventListener("click", () => {
    sacola.push({ id: atual.id, q: qtd, ops: resumo(), obs: $(".js-f-obs").value.trim(), unit: unit() });
    salvar(); folha.close(); avisar("Adicionado à sacola");
  });
  barra.addEventListener("click", () => sacolaDlg.showModal());
  $(".js-sacola-lista").addEventListener("click", e => {
    const b = e.target.closest(".sl-tirar"); if (!b) return;
    sacola.splice(+b.dataset.i, 1); salvar();
    if (!sacola.length) sacolaDlg.close();
  });
  $(".js-limpar").addEventListener("click", () => { sacola = []; salvar(); sacolaDlg.close(); });
  desenharSacola();

  const aviso = $(".js-aviso");
  let tAviso;
  function avisar(t) { aviso.textContent = t; aviso.classList.add("on"); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove("on"), 2200); }

  // abre direto um produto pelo link (ex.: ateliegramatura.github.io/#promo-dupla)
  const h = location.hash.slice(1);
  if (h && PRODS.some(p => p.id === h)) abrir(h);

  const topo = $("#topo");
  const onScroll = () => topo.classList.toggle("rolou", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
