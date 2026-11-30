/* FOURTECH v2 — página de case (projeto.html?id=...) */
(function () {
  "use strict";

  var FT = window.FT;
  var esc = FT.esc, text = FT.text;
  var box = document.getElementById("case");
  var lista = window.FT_PROJETOS || [];
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  lista.forEach(function (x, i) { if (x.id === id) idx = i; });
  var p = lista[idx];
  var reduce = FT.reduceMotion.matches;
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var plain = function (s) { return String(s || "").replace(/^\s*\[|\]\s*$/g, ""); };
  var orb = '<span class="orb" aria-hidden="true"><svg class="arrow" viewBox="0 0 20 20"><use href="#i-arrow"/></svg></span>';
  var check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var voltar = '<a class="pj-voltar reveal" href="projetos.html"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Todos os projetos</a>';

  if (!p) {
    document.title = "Projeto não encontrado · FOURTECH";
    box.innerHTML =
      '<section class="page-palco pj-palco" data-header="dark" aria-labelledby="pp-titulo"><div class="hero-bg" aria-hidden="true"></div><div class="wrap">' + voltar +
        '<h1 class="pp-title" id="pp-titulo"><span class="pp-l1">Projeto</span> <span class="pp-l2">não encontrado</span></h1>' +
        '<p class="pp-sub">O link pode estar incompleto ou o case saiu do ar.</p>' +
        '<div class="hero-actions"><a class="btn btn--light btn--lg btn--orb hero-cta" href="projetos.html">Ver todos os projetos' + orb + "</a></div>" +
      "</div></section>";
    FT.initReveal();
    return;
  }

  document.title = plain(p.nome) + " · Projeto FOURTECH";
  var meta = document.querySelector('meta[name="description"]');
  if (meta && p.resumo) meta.setAttribute("content", plain(p.resumo));
  var cor = p.cor || "#0B2A8A";
  var arr = function (t) { return !t ? [] : Array.isArray(t) ? t : [t]; };
  var galeria = p.galeria || [];
  var entregas = p.entregas || [];

  // Mídia do topo: imagem inteira (16:9), com o vídeo por cima quando houver
  var media = p.imagem
    ? '<img src="' + esc(p.imagem) + '" alt="Tela do projeto ' + esc(plain(p.nome)) + '" width="1600" height="900" decoding="async" fetchpriority="high">' +
      (p.video ? '<video muted loop playsinline preload="none" data-src="' + esc(p.video) + '"' + (p.videoCelular ? ' data-src-sm="' + esc(p.videoCelular) + '"' : "") + ' aria-hidden="true"></video>' : "")
    : '<div class="mock-ph"><img src="assets/glass-f-1.webp" alt=""><span class="ph">mockup do projeto</span></div>';

  var n = 1;
  function cab(rotulo, titulo) {
    return '<div class="s-head reveal"><p class="s-label"><span class="s-num">' + pad(n++) + "</span>" + rotulo + "</p>" + (titulo ? '<h2 class="s-title">' + titulo + "</h2>" : "") + "</div>";
  }

  // Ficha: só o que existe
  var ficha = [
    p.tipo && ["Tipo", text(p.tipo)],
    p.ano && ["Ano", esc(p.ano)],
    ["Frentes", p.tags.map(esc).join(" · ")],
    entregas.length && ["Entregas", entregas.length + " itens"]
  ].filter(Boolean);

  var html =
    // ---------- Topo ----------
    '<section class="page-palco pj-palco" data-header="dark" style="--cor:' + esc(cor) + '" aria-labelledby="pp-titulo">' +
      '<div class="hero-bg" aria-hidden="true"></div><div class="pj-tinta" aria-hidden="true"></div>' +
      '<div class="wrap">' + voltar +
        '<div class="pj-topo">' +
          '<div class="pj-copy">' +
            '<p class="hero-eyebrow reveal"><span class="hero-eyebrow-line" aria-hidden="true"></span>Projeto ' + pad(idx + 1) + " / " + pad(lista.length) + "</p>" +
            '<h1 class="pj-title" id="pp-titulo"><span class="reveal" data-split>' + text(p.nome) + "</span></h1>" +
            '<p class="pj-resumo reveal" style="--d:.2s">' + text(p.resumo) + "</p>" +
            '<ul class="pj-tags reveal" style="--d:.28s" aria-label="Frentes do projeto">' + p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
            '<div class="pj-acoes reveal" style="--d:.34s">' +
              '<a class="btn btn--light btn--lg btn--orb hero-cta" href="agendar.html">Quero um projeto assim' + orb + "</a>" +
              (galeria.length ? '<a class="btn btn--lg hero-sec pj-ver" href="#galeria">Ver as telas</a>' : "") +
            "</div>" +
          "</div>" +
          '<div class="pj-media reveal" style="--d:.15s">' +
            '<div class="pj-moldura case-media">' + media + (p.exemplo ? '<span class="badge-exemplo">Exemplo</span>' : "") + "</div>" +
          "</div>" +
        "</div>" +
        '<dl class="pj-ficha reveal" style="--d:.3s">' + ficha.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("") + "</dl>" +
      "</div>" +
    "</section>";

  // ---------- Contexto e desafio ----------
  if (p.contexto || p.desafio) {
    html += '<section class="section pj-sec"><div class="wrap">' + cab("O projeto", "O ponto de partida <span class=\"muted\">e o desafio.</span>") +
      '<div class="pj-duo">' +
        (p.contexto ? '<article class="pj-card reveal"><span class="pj-card-n">A</span><h3>Contexto</h3>' + arr(p.contexto).map(function (x) { return "<p>" + text(x) + "</p>"; }).join("") + "</article>" : "") +
        (p.desafio ? '<article class="pj-card reveal" style="--d:.08s"><span class="pj-card-n">B</span><h3>Desafio</h3>' + arr(p.desafio).map(function (x) { return "<p>" + text(x) + "</p>"; }).join("") + "</article>" : "") +
      "</div></div></section>";
  }

  // ---------- Solução (com a primeira tela da galeria em destaque) ----------
  var sol = arr(p.solucao);
  if (sol.length) {
    html += '<section class="section pj-sec pj-sec--sol"><div class="wrap">' + cab("Solução", "O que <span class=\"muted\">fizemos.</span>") +
      '<div class="pj-sol">' +
        '<p class="pj-lead reveal">' + text(sol[0]) + "</p>" +
        (sol.length > 1 ? '<div class="pj-sol-resto">' + sol.slice(1).map(function (x, i) { return '<p class="reveal" style="--d:' + i * 0.06 + 's">' + text(x) + "</p>"; }).join("") + "</div>" : "") +
      "</div>" +
      (galeria[0] ? '<figure class="pj-figura reveal"><button type="button" class="pj-zoom" data-g="0" aria-label="Ampliar: ' + esc(galeria[0].alt || "imagem") + '"><img src="' + esc(galeria[0].src) + '" alt="' + esc(galeria[0].alt || "") + '" width="1600" height="900" loading="lazy" decoding="async"></button>' + (galeria[0].alt ? "<figcaption>" + esc(galeria[0].alt) + "</figcaption>" : "") + "</figure>" : "") +
      "</div></section>";
  }

  // ---------- Entregas ----------
  if (entregas.length) {
    html += '<section class="section pj-sec pj-sec--paper"><div class="wrap">' + cab("O que entregamos", "Tudo o que foi <span class=\"muted\">entregue.</span>") +
      '<ol class="pj-entregas">' + entregas.map(function (e, i) {
        return '<li class="reveal" style="--d:' + (i % 6) * 0.04 + 's"><span class="pj-ent-n">' + pad(i + 1) + "</span><p>" + text(e) + "</p>" + check + "</li>";
      }).join("") + "</ol>" +
      (p.tecnologias && p.tecnologias.length ? '<ul class="pj-tech reveal">' + p.tecnologias.map(function (t) { return "<li>" + text(t) + "</li>"; }).join("") + "</ul>" : "") +
      "</div></section>";
  }

  if (p.resultado) {
    html += '<section class="section pj-sec"><div class="wrap">' + cab("Resultado", "") + '<p class="pj-lead pj-lead--res reveal">' + text(p.resultado) + "</p></div></section>";
  }

  // ---------- Galeria (o resto das telas) ----------
  var resto = galeria.slice(1);
  if (resto.length) {
    html += '<section class="section pj-sec" id="galeria"><div class="wrap">' + cab("Galeria", "As telas <span class=\"muted\">por dentro.</span>") +
      '<div class="pj-gal">' + resto.map(function (g, i) {
        return '<figure class="pj-shot reveal" style="--d:' + (i % 2) * 0.06 + 's"><button type="button" class="pj-zoom" data-g="' + (i + 1) + '" aria-label="Ampliar: ' + esc(g.alt || "imagem") + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(g.alt || "") + '" width="1600" height="900" loading="lazy" decoding="async"></button>' +
          (g.alt ? "<figcaption>" + esc(g.alt) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div></div></section>";
  } else if (galeria.length) {
    // Só uma imagem: o atalho "Ver as telas" leva à solução
    html = html.replace('href="#galeria"', 'href="#pj-sol"');
  }

  // ---------- Próximo projeto ----------
  var prox = lista.length > 1 ? lista[(idx + 1) % lista.length] : null;
  if (prox) {
    html += '<section class="pj-prox" data-header="dark" style="--cor:' + esc(prox.cor || "#0B2A8A") + '"><a class="wrap pj-prox-link" href="projeto.html?id=' + encodeURIComponent(prox.id) + '">' +
      '<span class="pj-prox-txt"><span class="hero-eyebrow"><span class="hero-eyebrow-line" aria-hidden="true"></span>Próximo projeto</span>' +
        '<strong class="pj-prox-nome">' + text(prox.nome) + "</strong>" +
        '<span class="pj-prox-tipo">' + text(prox.tipo) + "</span>" +
        '<span class="btn btn--light btn--lg btn--orb">Ver projeto' + orb + "</span></span>" +
      (prox.imagem ? '<span class="pj-prox-img"><img src="' + esc(prox.imagem) + '" alt="" loading="lazy" decoding="async"></span>' : "") +
      "</a></section>";
  }

  box.innerHTML = html;
  var solSec = box.querySelector(".pj-sec--sol");
  if (solSec) solSec.id = "pj-sol";

  /* ---------- Ampliar imagens (galeria em tela cheia) ---------- */
  if (galeria.length) {
    var lb = document.createElement("div");
    lb.className = "pj-lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Imagens do projeto");
    lb.hidden = true;
    lb.innerHTML =
      '<button type="button" class="pj-lb-x" aria-label="Fechar"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<button type="button" class="pj-lb-seta pj-lb-prev" aria-label="Imagem anterior"><svg viewBox="0 0 20 20"><path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
      '<figure class="pj-lb-fig"><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="pj-lb-seta pj-lb-next" aria-label="Próxima imagem"><svg viewBox="0 0 20 20"><use href="#i-arrow"/></svg></button>' +
      '<span class="pj-lb-conta"></span>';
    document.body.appendChild(lb);
    var img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), conta = lb.querySelector(".pj-lb-conta");
    var atual = 0, origem = null;
    function mostrar(i) {
      atual = (i + galeria.length) % galeria.length;
      img.src = galeria[atual].src;
      img.alt = galeria[atual].alt || "";
      cap.textContent = galeria[atual].alt || "";
      conta.textContent = pad(atual + 1) + " / " + pad(galeria.length);
    }
    function abrir(i, btn) {
      origem = btn;
      mostrar(i);
      lb.hidden = false;
      document.documentElement.classList.add("lb-aberto");
      requestAnimationFrame(function () { lb.classList.add("is-on"); });
      lb.querySelector(".pj-lb-x").focus();
    }
    function fechar() {
      lb.classList.remove("is-on");
      document.documentElement.classList.remove("lb-aberto");
      setTimeout(function () { lb.hidden = true; }, reduce ? 0 : 250);
      if (origem) origem.focus();
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".pj-zoom");
      if (b) abrir(+b.getAttribute("data-g"), b);
    });
    lb.querySelector(".pj-lb-x").addEventListener("click", fechar);
    lb.querySelector(".pj-lb-prev").addEventListener("click", function () { mostrar(atual - 1); });
    lb.querySelector(".pj-lb-next").addEventListener("click", function () { mostrar(atual + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") mostrar(atual + 1);
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "Tab") { // foco preso no visualizador
        var f = Array.prototype.slice.call(lb.querySelectorAll("button"));
        var k = f.indexOf(document.activeElement);
        if (e.shiftKey && k <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && k === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    // Deslizar no celular
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  FT.initReveal();
  FT.initCardVideos(box);
})();
