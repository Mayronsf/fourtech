/* FOURTECH v2 — página de serviço (servico.html?id=...) */
(function () {
  "use strict";

  var FT = window.FT;
  var esc = FT.esc, text = FT.text;
  var box = document.getElementById("servico");
  var lista = window.FT_SERVICOS || [];
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  lista.forEach(function (x, i) { if (x.id === id) idx = i; });
  var s = lista[idx];
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var orb = '<span class="orb" aria-hidden="true"><svg class="arrow" viewBox="0 0 20 20"><use href="#i-arrow"/></svg></span>';
  var seta = '<svg class="arrow" aria-hidden="true" viewBox="0 0 20 20"><use href="#i-arrow"/></svg>';

  // Miniaturas dos outros serviços (pôster do vídeo)
  function outros(atual) {
    return '<ul class="sv-outros">' + lista.filter(function (x) { return x !== atual; }).map(function (x) {
      var m = x.imagem || {};
      var img = m.poster || m.src || "";
      return '<li><a href="' + FT.servicoUrl(x) + '">' +
        '<span class="sv-outro-img"' + (m.fundo ? ' style="background:' + esc(m.fundo) + '"' : "") + '>' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy" decoding="async">' : "") + "</span>" +
        "<b>" + esc(x.nome) + seta + "</b><small>" + esc(x.frase) + "</small></a></li>";
    }).join("") + "</ul>";
  }

  function topo(eyebrow, titulo, sub, acoes, visual) {
    return '<section class="page-palco sv-palco" data-header="dark" aria-labelledby="pp-titulo">' +
      '<div class="hero-bg" aria-hidden="true"></div>' +
      '<div class="wrap pp-grid">' +
        '<div class="pp-copy">' +
          '<a class="sv-voltar reveal" href="index.html#servicos"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Todos os serviços</a>' +
          '<p class="hero-eyebrow reveal"><span class="hero-eyebrow-line" aria-hidden="true"></span>' + eyebrow + "</p>" +
          '<h1 class="pp-title sv-title" id="pp-titulo"><span class="pp-l2 reveal" data-split>' + esc(titulo) + "</span></h1>" +
          '<p class="pp-sub reveal" style="--d:.25s">' + sub + "</p>" +
          (acoes ? '<div class="hero-actions reveal" style="--d:.35s">' + acoes + "</div>" : "") +
        "</div>" + visual +
      "</div>" +
    "</section>";
  }

  if (!s) {
    document.title = "Serviço não encontrado · FOURTECH";
    box.innerHTML = topo("Serviços", "Não encontramos", "Esse serviço não existe ou mudou de endereço. <strong>Veja tudo o que a FOURTECH faz:</strong>", "", "") +
      '<section class="section"><div class="wrap">' + outros(null) + "</div></section>";
    FT.initReveal();
    return;
  }

  document.title = s.nome + " · Serviços FOURTECH";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", s.intro);

  // Vídeo do serviço numa moldura com brilho (vertical 9:16 vira 4:5; horizontal fica 16:10)
  var m = s.imagem || {};
  var horizontal = m.video && !m.vertical;
  var media = m.video
    ? '<img src="' + esc(m.poster) + '" alt="" width="1600" height="1200" decoding="async"><video muted loop playsinline preload="none" data-src="' + esc(m.video) + '" aria-hidden="true"></video>'
    : '<img src="' + esc(m.src) + '" alt="" width="1600" height="1200" decoding="async">';
  var visual = '<div class="sv-visual reveal" style="--d:.15s"><div class="case-media sv-moldura' + (horizontal ? " sv-moldura--larga" : "") + '"' + (m.fundo ? ' style="background:' + esc(m.fundo) + '"' : "") + ">" + media + "</div></div>";

  var quero = "agendar.html?servico=" + encodeURIComponent((s.form || []).join(","));
  var acoes =
    '<a class="btn btn--light btn--lg btn--orb hero-cta" href="' + quero + '">Quero isso' + orb + "</a>" +
    '<a class="btn btn--lg btn--line hero-sec" href="como-trabalhamos.html">Como trabalhamos</a>';

  // Projetos com as tags deste serviço
  var cases = (window.FT_PROJETOS || []).filter(function (p) {
    return (s.tags || []).some(function (t) { return p.tags.indexOf(t) > -1; });
  }).slice(0, 3);
  var ETAPAS = ["Diagnóstico", "Proposta", "Desenvolvimento", "Lançamento", "Evolução"];
  var n = 1;
  var num = function () { return '<span class="s-num">' + pad(n++) + "</span>"; };

  box.innerHTML =
    topo("Serviço · " + pad(idx + 1) + " / " + pad(lista.length), s.nome, esc(s.intro), acoes, visual) +

    // O que fazemos + para quem é
    '<section class="section sv-sobre" aria-labelledby="sv-faz">' +
      '<div class="wrap">' +
        '<div class="s-head reveal"><p class="s-label">' + num() + 'O que fazemos</p><h2 class="s-title" id="sv-faz">' + esc(s.frase) + "</h2></div>" +
        '<div class="sv-faz">' +
          '<p class="sv-faz-texto reveal">' + esc(s.fazemos) + "</p>" +
          '<aside class="sv-para reveal" style="--d:.08s"><span>Para quem é</span><p>' + esc(s.paraQuem) + "</p></aside>" +
        "</div>" +
      "</div>" +
    "</section>" +

    // Entregas em cartões numerados
    '<section class="section sv-entregas" aria-labelledby="sv-ent">' +
      '<div class="wrap">' +
        '<div class="s-head reveal"><p class="s-label">' + num() + 'O que entregamos</p><h2 class="s-title" id="sv-ent">O que fica com você <span class="muted">no fim do projeto.</span></h2></div>' +
        '<ol class="sv-cards">' + s.entregas.map(function (e, i) {
          return '<li class="reveal" style="--d:' + (i % 4) * 0.06 + 's"><span class="sv-card-n">' + pad(i + 1) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><p>' + esc(e) + "</p></li>";
        }).join("") + "</ol>" +
      "</div>" +
    "</section>" +

    // Como começa: as 5 etapas resumidas
    '<section class="section sv-comeca dark" data-header="dark" aria-labelledby="sv-com">' +
      '<div class="wrap">' +
        '<div class="s-head reveal"><p class="s-label">' + num() + 'Como começa</p><h2 class="s-title" id="sv-com">Com uma consultoria <span class="muted">sem compromisso.</span></h2></div>' +
        '<ol class="sv-etapas reveal">' + ETAPAS.map(function (e, i) {
          return "<li><span>" + pad(i + 1) + "</span>" + e + "</li>";
        }).join("") + "</ol>" +
        '<div class="sec-cta sec-cta--dark reveal"><p>Escopo, prazo e investimento claros antes de começar.</p>' +
          '<a class="btn btn--light btn--lg btn--orb" href="como-trabalhamos.html">Ver cada etapa' + orb + "</a></div>" +
      "</div>" +
    "</section>" +

    // Projetos relacionados
    (cases.length
      ? '<section class="section sv-projetos" aria-labelledby="sv-proj">' +
          '<div class="wrap">' +
            '<div class="s-head reveal"><p class="s-label">' + num() + 'Na prática</p><h2 class="s-title" id="sv-proj">Projetos com <span class="muted">' + esc(s.nome.toLowerCase()) + ".</span></h2></div>" +
            '<ul class="sv-cases">' + cases.map(function (p, i) {
              return '<li class="reveal" style="--d:' + i * 0.06 + 's"><a href="projeto.html?id=' + encodeURIComponent(p.id) + '">' +
                '<span class="sv-case-img">' + (p.imagem ? '<img src="' + esc(p.imagem) + '" alt="" loading="lazy" decoding="async">' : "") + "</span>" +
                "<small>" + text(p.tipo) + "</small><b>" + text(p.nome) + seta + "</b></a></li>";
            }).join("") + "</ul>" +
            '<p class="sv-mais reveal"><a class="link-arrow" href="projetos.html">Ver a vitrine completa ' + seta + "</a></p>" +
          "</div>" +
        "</section>"
      : "") +

    // Outros serviços
    '<section class="section sv-more" aria-labelledby="outros-title">' +
      '<div class="wrap">' +
        '<div class="s-head reveal"><p class="s-label">' + num() + 'Serviços</p><h2 class="s-title" id="outros-title">Outros serviços <span class="muted">da FOURTECH.</span></h2></div>' +
        outros(s) +
      "</div>" +
    "</section>";

  FT.initCardVideos(box);
  FT.initReveal();
})();
