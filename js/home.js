/* FOURTECH v2 — página inicial */
(function () {
  "use strict";

  var FT = window.FT;
  var esc = FT.esc, text = FT.text, arrow = FT.arrow;
  var contato = FT.contato;
  var reduce = FT.reduceMotion.matches;

  var TAGS = ["Site", "Landing page", "Sistema", "SaaS", "Automação", "I.A.", "Dados/Dashboard", "Motion"];
  var SERVICOS = ["Estratégia", "Site", "Landing page", "Sistema", "SaaS", "Dados/Dashboard", "Consultoria", "Automação", "UI & AI", "Motion"];
  var WORDS = ["Sites", "Sistemas", "SaaS", "Automação", "I.A.", "Dados"];

  /* ---------- Hero: vídeo do "F" ---------- */
  function initHeroVideo() {
    var video = document.querySelector(".hero-media video");
    if (!video) return;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) { video.remove(); return; }
    // Só carrega depois da página pronta
    window.addEventListener("load", function () {
      video.preload = "auto";
      video.src = video.getAttribute("data-src");
      video.addEventListener("playing", function () { video.classList.add("is-playing"); }, { once: true });
      var p = video.play();
      if (p && p.catch) p.catch(function () { /* autoplay bloqueado: fica o pôster */ });
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!video.src) return;
          if (e.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
          else video.pause();
        });
      }).observe(video);
    }
  }

  /* ---------- Hero: palavra que gira no título ---------- */
  // Uma palavra por vez, com a mesma entrada das palavras da seção escura (CSS .is-on/.is-past).
  // A primeira entra junto com o título. Para quando a aba ou o hero saem de vista
  // e não gira com "reduzir movimento" (fica "sua empresa.", via CSS).
  function initHeroRotator() {
    var track = document.getElementById("hero-rotator");
    if (!track || reduce) return;
    var words = track.children, total = words.length;
    if (!total) return;
    var i = -1, timer = null, visible = true, started = false;

    function show(n) {
      for (var k = 0; k < total; k++) {
        words[k].classList.toggle("is-on", k === n);
        words[k].classList.toggle("is-past", k !== n && k === i);
      }
      i = n;
    }
    // Entrada: espera o título começar a subir (.reveal) e então traz a primeira palavra
    setTimeout(function () { show(0); started = true; sync(); }, 350);
    if (total < 2) return;
    function next() { show((i + 1) % total); }
    function sync() {
      if (total < 2) return;
      var run = started && visible && !document.hidden;
      if (run && !timer) timer = setInterval(next, 2200);
      else if (!run && timer) { clearInterval(timer); timer = null; }
    }
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }).observe(track.parentNode);
    }
    sync();
  }

  /* ---------- Hero: cards flutuantes em volta do "F" ---------- */
  // Textos em data/hero.js. x/y em fração do .hero-media; depth = força do parallax;
  // ax/ay = ponto da borda do card (voltada para o F) de onde sai a linha.
  var HERO_CARDS = [
    { tipo: "site", icone: "globe", x: -0.04, y: 0.04, w: 224, depth: 0.55, bob: 7.5, bd: 0, ax: 1, ay: 0.55 },
    { tipo: "automacao", icone: "bolt", x: -0.06, y: 0.68, w: 240, depth: 1, bob: 8.5, bd: -2, ax: 1, ay: 0.5 },
    { tipo: "dados", icone: "chart", x: 0.69, y: 0.02, w: 224, depth: 0.8, bob: 8, bd: -1, ax: 0, ay: 0.6 },
    { tipo: "ia", icone: "spark", x: 0.67, y: 0.71, w: 244, depth: 0.5, bob: 9, bd: -3, ax: 0, ay: 0.45 }
  ];
  var HC_ICONS = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2.5L4.5 14h7l-1 7.5 9-11.5h-7l1-7.5z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 17v-5M12 17V7M18 17v-8"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.3L20.5 10.5l-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2L12 2z"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  // data/hero.js → estilo: "claro" volta para o hero branco (versão anterior, com cards em volta do F)
  var heroEl = document.querySelector(".hero");
  var heroPalco = !!heroEl && (window.FT_HERO || {}).estilo !== "claro";
  if (heroEl && !heroPalco) {
    heroEl.classList.remove("hero--palco");
    heroEl.removeAttribute("data-header");
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", "#FFFFFF");
  }

  function initHeroCards() {
    if (heroPalco) return;
    var media = document.querySelector(".hero-media");
    var hero = media && media.closest(".hero");
    var txt = window.FT_HERO;
    if (!media || !hero || !txt) return;

    // Miolo de cada tipo de card
    var body = {
      site: function (t) {
        return '<div class="hc-url"><i></i><i></i><i></i><span>' + esc(t.url) + "</span></div>" +
          '<div class="hc-hero"></div><div class="hc-sk" style="width:78%"></div><div class="hc-sk" style="width:52%"></div>' +
          '<div class="hc-status"><div class="hc-bar"><b></b></div><span class="hc-pill">' + HC_ICONS.check + esc(t.selo) + "</span></div>";
      },
      automacao: function (t) {
        return t.passos.map(function (s, i) {
          return '<div class="hc-step"><span class="hc-dot" style="--sd:' + i * 0.9 + 's"></span>' + esc(s) + "</div>";
        }).join("");
      },
      dados: function (t) {
        return '<div class="hc-bars">' + [42, 64, 50, 80, 62, 96, 74].map(function (h, i) {
          return '<span style="height:' + h + "%;--gd:" + (i * 0.08).toFixed(2) + 's"></span>';
        }).join("") + "</div>" +
          '<div class="hc-foot"><span>' + esc(t.legenda) + '</span><span class="hc-live">' + esc(t.aoVivo) + "</span></div>";
      },
      ia: function (t) {
        return '<div class="hc-msg hc-me">' + esc(t.pergunta) + "</div>" +
          '<div class="hc-msg hc-ai"><span class="hc-typing"><i></i><i></i><i></i></span><span class="hc-reply">' + esc(t.resposta) + "</span></div>";
      }
    };
    var cards = HERO_CARDS.filter(function (c) { return txt[c.tipo]; });

    var layer = document.createElement("div");
    layer.className = "hc-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<svg class="hc-lines"><defs><linearGradient id="hc-grad" x1="0" x2="1">' +
        '<stop offset="0" stop-color="#1A63F0" stop-opacity=".15"/><stop offset=".5" stop-color="#1A63F0" stop-opacity=".55"/><stop offset="1" stop-color="#1A63F0" stop-opacity=".15"/>' +
      "</linearGradient></defs></svg>" +
      cards.map(function (c, i) {
        var t = txt[c.tipo];
        return '<div class="hc-pos" style="left:' + c.x * 100 + "%;top:" + c.y * 100 + '%">' +
          '<div class="hc-float" style="--bob:' + c.bob + "s;--bd:" + c.bd + 's">' +
            '<div class="hc-card" style="--w:' + c.w + "px;--hd:" + (i * 0.12).toFixed(2) + 's">' +
              '<div class="hc-label"><span class="hc-ic">' + HC_ICONS[c.icone] + "</span>" + esc(t.rotulo) + "</div>" + body[c.tipo](t) +
            "</div>" +
          "</div>" +
        "</div>";
      }).join("");
    media.appendChild(layer);

    var svg = layer.querySelector(".hc-lines");
    var pos = layer.querySelectorAll(".hc-pos");
    var boxes = layer.querySelectorAll(".hc-card");
    var NS = "http://www.w3.org/2000/svg";
    var lines = cards.map(function () {
      var path = document.createElementNS(NS, "path"), dot = document.createElementNS(NS, "circle");
      dot.setAttribute("r", "3");
      svg.appendChild(path);
      svg.appendChild(dot);
      return { path: path, dot: dot };
    });

    // Linhas: saem da borda do card voltada para o F e terminam a 150px do centro
    var mx = 0, my = 0, cx = 0, cy = 0;
    function draw() {
      // Escreve todos os transforms antes de ler as medidas: um só cálculo de layout por quadro
      cards.forEach(function (c, i) {
        pos[i].style.transform = "translate3d(" + (cx * 26 * c.depth).toFixed(2) + "px," + (cy * 18 * c.depth).toFixed(2) + "px,0)";
      });
      var R = media.getBoundingClientRect();
      var fx = R.width / 2, fy = R.height / 2;
      cards.forEach(function (c, i) {
        var b = boxes[i].getBoundingClientRect();
        var sx = b.left - R.left + b.width * c.ax, sy = b.top - R.top + b.height * c.ay;
        var tx = fx + (c.ax ? -120 : 120), ty = fy + (sy < fy ? -40 : 40);
        var k = (tx - sx) * 0.55;
        lines[i].path.setAttribute("d", "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " C" + (sx + k).toFixed(1) + "," + sy.toFixed(1) + " " + (tx - k).toFixed(1) + "," + ty + " " + tx + "," + ty);
        lines[i].dot.setAttribute("cx", sx.toFixed(1));
        lines[i].dot.setAttribute("cy", sy.toFixed(1));
      });
    }

    // Reduzir movimento: cards já no lugar, sem loop nem parallax
    if (reduce) {
      layer.classList.add("is-on");
      draw();
      window.addEventListener("resize", draw);
      return;
    }

    // O loop só roda com o hero na tela e a camada visível (acima de 900px)
    var wide = window.matchMedia("(min-width: 1200px)");
    var visible = !("IntersectionObserver" in window), running = false;
    function loop() {
      if (!visible || !wide.matches) { running = false; return; }
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      draw();
      requestAnimationFrame(loop);
    }
    function start() { if (!running && visible && wide.matches) { running = true; requestAnimationFrame(loop); } }

    hero.addEventListener("pointermove", function (e) {
      var R = media.getBoundingClientRect();
      mx = Math.max(-1, Math.min(1, ((e.clientX - R.left) / R.width - 0.5) * 2));
      my = Math.max(-1, Math.min(1, ((e.clientY - R.top) / R.height - 0.5) * 2));
    });
    hero.addEventListener("pointerleave", function () { mx = 0; my = 0; });
    window.addEventListener("resize", function () { if (wide.matches) draw(); });
    if (wide.addEventListener) wide.addEventListener("change", start);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        layer.classList.toggle("is-paused", !visible);
        start();
      }).observe(media);
    }
    start();

    // Entrada: cada card com 0,12s de diferença (--hd), meio segundo depois do load
    window.addEventListener("load", function () {
      setTimeout(function () { layer.classList.add("is-on"); }, 500);
    });
  }

  /* ---------- Proposta: comparativo Agência comum × FOURTECH ---------- */
  var WP_CAP = {
    ag: "O pedido passa <b>de mão em mão</b> até chegar em quem desenvolve.",
    ft: "Você fala <b>direto com o sócio</b> que constrói o seu projeto."
  };
  var WP_END = { ag: "Dev terceirizado", ft: "Sócio que constrói" };
  var WP_F = '<svg class="wp-f" viewBox="0 0 595 765"><polygon fill="currentColor" points="0,271 595,0 595,160 0,425"/><polygon fill="currentColor" points="0,486 505,270 505,425 153,571 153,690 0,765"/></svg>';

  function initWhyPath() {
    var box = document.querySelector(".why-path");
    if (!box) return;
    var sec = box.closest("section");
    var btns = [].slice.call(box.querySelectorAll(".wp-tog button"));
    var knob = box.querySelector(".wp-knob"), cap = box.querySelector(".wp-cap");
    var chain = box.querySelector(".wp-chain"), dot = box.querySelector(".wp-dot");
    var endav = box.querySelector(".wp-endav"), endtx = box.querySelector(".wp-endtx");
    var userIcon = endav.innerHTML;
    var mode = "ag", timer = null, swap = null, t0 = 0, visible = false;

    function place() {
      var b = btns.filter(function (x) { return x.getAttribute("data-m") === mode; })[0];
      knob.style.width = b.offsetWidth + "px";
      knob.style.transform = "translateX(" + b.offsetLeft + "px)";
    }
    function set(m) {
      mode = m;
      box.classList.toggle("is-ft", m === "ft");
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === m)); });
      place();
      cap.innerHTML = WP_CAP[m];
      // O nó final troca depois que o meio começa a recolher; na volta, na hora
      clearTimeout(swap);
      swap = setTimeout(function () {
        endav.innerHTML = m === "ft" ? WP_F : userIcon;
        endtx.textContent = WP_END[m];
      }, m === "ft" ? 220 : 0);
      t0 = performance.now();
    }
    // Ponto viajante: do centro de "Você" ao centro do nó final. A altura muda durante a transição,
    // então é medida a cada quadro.
    function tick(now) {
      if (!visible) return;
      var dur = mode === "ft" ? 1100 : 3400, pause = 600;
      var k = ((now - t0) % (dur + pause)) / dur, H = chain.offsetHeight - 46;
      if (k <= 1) {
        dot.style.top = (23 + k * H - 4.5) + "px";
        dot.style.opacity = Math.min(1, k * 6, (1 - k) * 6);
      } else dot.style.opacity = 0;
      requestAnimationFrame(tick);
    }
    function cycle() {
      clearInterval(timer);
      if (!reduce && visible) timer = setInterval(function () { set(mode === "ag" ? "ft" : "ag"); }, 5200);
    }

    btns.forEach(function (b) {
      b.addEventListener("click", function () { set(b.getAttribute("data-m")); cycle(); });
    });
    set("ag");
    // O knob depende da largura dos botões, que muda quando a Geist termina de carregar
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    window.addEventListener("resize", place);

    // Reduzir movimento: sem ponto e sem ciclo automático; o seletor segue funcionando no clique
    if (reduce || !("IntersectionObserver" in window)) return;
    // Ponto e ciclo só com a seção na tela e o diagrama visível (acima de 860px)
    var wide = window.matchMedia("(min-width: 861px)"), inView = false;
    function update() {
      var was = visible;
      visible = inView && wide.matches;
      if (visible && !was) { requestAnimationFrame(tick); cycle(); }
      if (!visible) clearInterval(timer);
    }
    if (wide.addEventListener) wide.addEventListener("change", update);
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      update();
    }, { threshold: 0.3 }).observe(sec);
  }

  /* ---------- Manifesto: "Do rascunho ao digital" ---------- */
  // Um rascunho de tela desenhado à mão vira, com uma linha de scan, a solução digital pronta. Loop de 9s.
  function initManifestoSketch() {
    var host = document.querySelector("[data-manifesto-sketch]");
    if (!host) return;
    var NS = "http://www.w3.org/2000/svg";
    var W = 600, H = 500, T = 9;
    var F = { x: 92, y: 70, w: 416, h: 356 }; // moldura de navegador, comum ao rascunho e ao digital

    // Traço "à mão" com semente fixa: o rascunho sai sempre igual
    var seed = 7;
    function rr() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function j(a) { return (rr() - 0.5) * 2 * a; }
    function rline(x1, y1, x2, y2, a) {
      a = a == null ? 1.6 : a;
      var mx = (x1 + x2) / 2 + j(a * 1.5), my = (y1 + y2) / 2 + j(a * 1.5);
      return "M" + (x1 + j(a)) + "," + (y1 + j(a)) + " Q" + mx + "," + my + " " + (x2 + j(a)) + "," + (y2 + j(a));
    }
    function rrect(x, y, w, h, a) {
      return rline(x - 3, y, x + w + 2, y, a) + rline(x + w, y - 2, x + w, y + h + 3, a) +
        rline(x + w + 2, y + h, x - 2, y + h, a) + rline(x, y + h + 2, x, y - 3, a);
    }
    function rcircle(cx, cy, r) {
      var d = "", n = 14;
      for (var i = 0; i <= n + 1; i++) {
        var t = i / n * Math.PI * 2, rad = r + j(1.2);
        d += (i ? " L" : "M") + (cx + Math.cos(t) * rad).toFixed(1) + "," + (cy + Math.sin(t) * rad).toFixed(1);
      }
      return d;
    }
    function squiggle(x, y, w) {
      var d = "M" + x + "," + y, n = Math.max(3, Math.round(w / 16));
      for (var i = 1; i <= n; i++) d += " Q" + (x + (i - 0.5) * w / n) + "," + (y + (i % 2 ? -4 : 4)) + " " + (x + i * w / n) + "," + (y + j(1));
      return d;
    }

    // Rascunho, na ordem em que é desenhado: [d, classe]
    var SK = [
      [rrect(F.x, F.y, F.w, F.h, 1.8)],
      [rline(F.x, F.y + 40, F.x + F.w, F.y + 40)],
      [rcircle(F.x + 22, F.y + 20, 9)],
      [rline(F.x + 300, F.y + 20, F.x + 330, F.y + 20, 0.8), "soft"], [rline(F.x + 342, F.y + 20, F.x + 372, F.y + 20, 0.8), "soft"],
      [squiggle(F.x + 26, F.y + 78, 170)], [squiggle(F.x + 26, F.y + 102, 130)],
      [rrect(F.x + 26, F.y + 122, 92, 28, 1.2)],
      [rrect(F.x + 250, F.y + 64, 140, 92, 1.4)],
      [rline(F.x + 268, F.y + 140, F.x + 268, F.y + 118) + rline(F.x + 292, F.y + 140, F.x + 292, F.y + 100) + rline(F.x + 316, F.y + 140, F.x + 316, F.y + 110) + rline(F.x + 340, F.y + 140, F.x + 340, F.y + 86) + rline(F.x + 364, F.y + 140, F.x + 364, F.y + 96)],
      [rrect(F.x + 26, F.y + 190, 112, 92, 1.4)], [rrect(F.x + 152, F.y + 190, 112, 92, 1.4)], [rrect(F.x + 278, F.y + 190, 112, 92, 1.4)],
      [squiggle(F.x + 40, F.y + 246, 70) + squiggle(F.x + 166, F.y + 246, 60) + squiggle(F.x + 292, F.y + 246, 74), "soft"],
      [rline(F.x + 26, F.y + 314, F.x + 230, F.y + 314, 1) + rline(F.x + 26, F.y + 332, F.x + 160, F.y + 332, 1), "soft"]
    ];

    // Versão digital, no mesmo layout
    function rect(x, y, w, h, rx, extra) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '"' + (extra || "") + "/>";
    }
    var dg =
      '<g class="ms-dg">' +
        rect(F.x, F.y, F.w, F.h, 16, ' class="ms-win"') +
        '<path d="M' + (F.x + 16) + "," + F.y + " h" + (F.w - 32) + " a16,16 0 0 1 16,16 v24 h-" + F.w + ' v-24 a16,16 0 0 1 16,-16z" fill="#F4F5F8"/>' +
        '<g class="ms-blue" transform="translate(' + (F.x + 16) + "," + (F.y + 12) + ') scale(.026)"><polygon points="0,271 595,0 595,160 0,425"/><polygon points="0,486 505,270 505,425 153,571 153,690 0,765"/></g>' +
        rect(F.x + 300, F.y + 17, 30, 6, 3, ' fill="#D9DCE3"') + rect(F.x + 342, F.y + 17, 30, 6, 3, ' fill="#D9DCE3"') +
        rect(F.x + 26, F.y + 70, 176, 14, 7, ' class="ms-ink"') +
        rect(F.x + 26, F.y + 94, 124, 14, 7, ' class="ms-ink"') +
        rect(F.x + 26, F.y + 122, 92, 28, 14, ' class="ms-blue ms-btn"') +
        rect(F.x + 250, F.y + 64, 140, 92, 12, ' fill="#F4F7FF" stroke="#DCE6FB"') +
        [118, 100, 110, 86, 96].map(function (top, i) {
          return rect(F.x + 261 + i * 24, F.y + top, 14, 140 - top, 4, i % 2 ? ' class="ms-bar ms-blue"' : ' class="ms-bar" fill="#8DB5FF"');
        }).join("") +
        [0, 1, 2].map(function (i) {
          var x = F.x + 26 + i * 126;
          return rect(x, F.y + 190, 112, 92, 12, ' class="ms-win"') +
            rect(x + 12, F.y + 202, 24, 24, 7, ' class="ms-blue" opacity="' + (1 - i * 0.25) + '"') +
            rect(x + 12, F.y + 240, [72, 62, 78][i], 8, 4, ' fill="#C9CDD5"') +
            rect(x + 12, F.y + 256, [52, 66, 44][i], 8, 4, ' fill="#E2E5EA"');
        }).join("") +
        rect(F.x + 26, F.y + 310, 204, 8, 4, ' fill="#E2E5EA"') + rect(F.x + 26, F.y + 328, 134, 8, 4, ' fill="#E2E5EA"') +
      "</g>";

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Um rascunho de tela desenhado à mão se transforma em um sistema digital pronto.");
    // Durante o scan, dois recortes: o digital à esquerda da linha, o rascunho à direita
    svg.innerHTML =
      '<defs><clipPath id="ms-clipD"><rect class="ms-cd" x="0" y="0" width="0" height="' + H + '"/></clipPath>' +
        '<clipPath id="ms-clipS"><rect class="ms-cs" x="0" y="0" width="' + W + '" height="' + H + '"/></clipPath>' +
        '<linearGradient class="ms-scan" id="ms-scan" x1="0" x2="1"><stop offset="0" stop-opacity="0"/><stop offset=".8" stop-opacity=".18"/><stop offset="1" stop-opacity=".5"/></linearGradient>' +
        '<filter id="ms-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#10285F" flood-opacity=".16"/></filter></defs>' +
      '<g clip-path="url(#ms-clipS)"><g class="ms-sk"></g>' +
        '<g class="ms-note"><path class="ms-arrow"/><text x="452" y="52">ideia</text></g></g>' +
      '<g clip-path="url(#ms-clipD)" filter="url(#ms-sh)">' + dg + "</g>" +
      '<rect class="ms-glow" x="0" y="40" width="70" height="420" fill="url(#ms-scan)"/><rect class="ms-line" x="0" y="40" width="2" height="420"/>';
    host.appendChild(svg);

    var gSk = svg.querySelector(".ms-sk");
    var paths = SK.map(function (s) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", s[0]);
      if (s[1]) p.setAttribute("class", s[1]);
      gSk.appendChild(p);
      var L = p.getTotalLength();
      p.style.strokeDasharray = L;
      return { p: p, L: L };
    });
    var arrow = svg.querySelector(".ms-arrow");
    arrow.setAttribute("d", rline(466, 60, 430, 104, 1) + rline(430, 104, 442, 96, 0.5) + rline(430, 104, 432, 91, 0.5));
    var AL = arrow.getTotalLength();
    arrow.style.strokeDasharray = AL;
    var noteTx = svg.querySelector(".ms-note text");
    var cd = svg.querySelector(".ms-cd"), cs = svg.querySelector(".ms-cs");
    var glow = svg.querySelector(".ms-glow"), line = svg.querySelector(".ms-line");
    var btn = svg.querySelector(".ms-btn");
    var bars = [].slice.call(svg.querySelectorAll(".ms-bar"));
    // As barras crescem a partir da base do gráfico
    bars.forEach(function (b) {
      b.style.transformBox = "view-box";
      b.style.transformOrigin = "center " + (F.y + 140) + "px";
    });

    var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
    var io = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    var out = function (x) { return 1 - Math.pow(1 - x, 3); };
    var r = function (t, a, b, e) { return (e || io)(cl((t - a) / (b - a), 0, 1)); };

    function render(time) {
      var t = time % T;
      // Traços em sequência; invisíveis até começarem, para o linecap não deixar pontinhos
      paths.forEach(function (o, i) {
        var k = r(t, 0.15 + i * 0.16, 0.55 + i * 0.16, out);
        o.p.style.strokeDashoffset = (o.L * (1 - k)).toFixed(1);
        o.p.style.opacity = k > 0.001 ? 1 : 0;
      });
      var na = r(t, 2.5, 3.0, out);
      arrow.style.strokeDashoffset = (AL * (1 - na)).toFixed(1);
      arrow.style.opacity = na > 0.001 ? 1 : 0;
      noteTx.style.opacity = r(t, 2.4, 2.8);
      // Scan da esquerda para a direita
      var s = r(t, 3.5, 5.0, io), X = -20 + s * (W + 40);
      cd.setAttribute("width", Math.max(0, X).toFixed(1));
      cs.setAttribute("x", X.toFixed(1));
      cs.setAttribute("width", Math.max(0, W - X).toFixed(1));
      line.setAttribute("x", (X - 1).toFixed(1));
      glow.setAttribute("x", (X - 70).toFixed(1));
      line.style.opacity = glow.style.opacity = s > 0 && s < 1 ? 1 : 0;
      // Vida no digital: barras em cascata e brilho no botão
      bars.forEach(function (b, i) {
        b.style.transform = "scaleY(" + (0.15 + 0.85 * r(t, 4.6 + i * 0.08, 5.4 + i * 0.08, out)).toFixed(3) + ")";
      });
      var pulse = r(t, 6.0, 6.4, out) - r(t, 6.4, 6.9, io);
      btn.style.filter = "drop-shadow(0 0 " + (pulse * 10).toFixed(1) + "px rgba(26,99,240,.7))";
      svg.style.opacity = (1 - r(t, 8.2, 9, io)).toFixed(3);
    }

    // Reduzir movimento: direto no estado final (digital completo)
    if (reduce || !("IntersectionObserver" in window)) { render(7); return; }
    // O rAF só roda com o componente na tela; o relógio pausa junto
    var visible = false, running = false, last = null, clock = 0;
    function loop(now) {
      if (!visible) { running = false; last = null; return; }
      if (last !== null) clock += (now - last) / 1000;
      last = now;
      render(clock);
      requestAnimationFrame(loop);
    }
    render(0);
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(loop); }
    }).observe(host);
  }

  /* ---------- Clientes ---------- */
  function renderClientes() {
    var lista = window.FT_CLIENTES || [];
    var ul = document.getElementById("clientes-lista");
    if (!ul || !lista.length) return;
    ul.innerHTML = lista.map(function (c) {
      var img = '<img src="' + esc(c.logo) + '" alt="' + esc(c.nome) + '" loading="lazy" decoding="async" height="48">';
      return "<li>" + (c.url ? '<a href="' + esc(c.url) + '" rel="noopener" target="_blank">' + img + "</a>" : img) + "</li>";
    }).join("");
  }

  /* ---------- Projetos + filtro ---------- */
  function renderProjetos() {
    var lista = window.FT_PROJETOS || [];
    var grid = document.getElementById("projetos-grade");
    var filtros = document.getElementById("projetos-filtro");
    if (!grid) return;

    // O projeto com "destaque: true" ocupa a largura toda, logo depois do primeiro par
    function ordenar(items) {
      var dest = items.filter(function (p) { return p.destaque; });
      var resto = items.filter(function (p) { return !p.destaque; });
      return resto.slice(0, 2).concat(dest, resto.slice(2));
    }

    function cards(items) {
      return ordenar(items).map(function (p, i) {
        var wide = !!p.destaque;
        var media = p.imagem
          ? '<img src="' + esc(p.imagem) + '" alt="Tela do projeto ' + esc(p.nome) + '" loading="lazy" decoding="async" width="1600" height="900">' +
            (p.video ? '<video muted loop playsinline preload="none" data-src="' + esc(p.video) + '"' + (p.videoCelular ? ' data-src-sm="' + esc(p.videoCelular) + '"' : "") + ' aria-hidden="true"></video>' : "")
          :'<div class="mock-ph"><img src="assets/glass-f-' + (i % 2 + 1) + '.webp" alt="" loading="lazy" decoding="async"><span class="ph">mockup do projeto</span></div>';
        return (
          '<a class="project reveal' + (wide ? " project--wide" : "") + '" href="projeto.html?id=' + encodeURIComponent(p.id) + '">' +
            '<div class="project-media"><div class="mz">' + media + "</div>" + (p.exemplo ? '<span class="badge-exemplo">Exemplo</span>' : "") + "</div>" +
            '<ul class="project-tags" aria-label="Tipo de projeto">' + p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
            "<h3><span>" + text(p.nome) + "</span>" + arrow() + "</h3>" +
            '<p class="summary">' + text(p.resumo) + "</p>" +
          "</a>"
        );
      }).join("");
    }

    function show(tag) {
      var items = tag ? lista.filter(function (p) { return p.tags.indexOf(tag) > -1; }) : lista;
      grid.innerHTML = items.length ? cards(items) : '<p class="projects-empty">Nenhum projeto com essa tag ainda.</p>';
      grid.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      FT.initCardVideos(grid);
      var status = document.getElementById("projetos-status");
      if (status && tag !== undefined) status.textContent = items.length + (items.length === 1 ? " projeto" : " projetos") + (tag ? " com a tag " + tag : "");
    }

    grid.innerHTML = cards(lista);
    FT.initCardVideos(grid);

    if (!filtros) return;
    var usadas = TAGS.filter(function (t) { return lista.some(function (p) { return p.tags.indexOf(t) > -1; }); });
    if (usadas.length < 2) { filtros.hidden = true; return; }
    var count = function (t) { return lista.filter(function (p) { return p.tags.indexOf(t) > -1; }).length; };
    filtros.innerHTML = ['<button type="button" class="chip" aria-pressed="true" data-tag="">Todos <span class="count">' + lista.length + "</span></button>"]
      .concat(usadas.map(function (t) {
        return '<button type="button" class="chip" aria-pressed="false" data-tag="' + esc(t) + '">' + esc(t) + ' <span class="count">' + count(t) + "</span></button>";
      })).join("");
    filtros.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      filtros.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      show(btn.getAttribute("data-tag"));
    });
  }

  /* ---------- Serviços ---------- */
  function renderServicos() {
    var grid = document.getElementById("servicos-grade");
    if (!grid) return;
    grid.innerHTML = (window.FT_SERVICOS || []).map(FT.servicoCard).join("");
    FT.initCardVideos(grid);
  }

  /* ---------- Palavras: trocam conforme a rolagem ---------- */
  function initWords() {
    var section = document.querySelector(".words");
    var stage = document.getElementById("words-stage");
    var counter = document.getElementById("words-count");
    if (!section || !stage || reduce) return;
    section.style.setProperty("--n", WORDS.length);
    stage.innerHTML = WORDS.map(function (w) { return '<span class="word">' + esc(w) + "</span>"; }).join("");
    var words = stage.querySelectorAll(".word");
    var current = -1, ticking = false;
    function update() {
      ticking = false;
      var r = section.getBoundingClientRect();
      var total = section.offsetHeight - window.innerHeight;
      var p = Math.min(Math.max(-r.top / total, 0), 0.999);
      var idx = Math.floor(p * WORDS.length);
      if (idx === current) return;
      current = idx;
      words.forEach(function (w, i) {
        w.classList.toggle("is-on", i === idx);
        w.classList.toggle("is-past", i < idx);
      });
      counter.textContent = String(idx + 1).padStart(2, "0") + " / " + String(WORDS.length).padStart(2, "0");
    }
    update();
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ---------- Números ---------- */
  function renderNumeros() {
    var lista = window.FT_NUMEROS || [];
    var box = document.getElementById("numeros-lista");
    if (!box || !lista.length) return;
    box.innerHTML = lista.map(function (n, i) {
      return '<div class="number reveal" style="--d:' + i * 0.08 + 's"><strong data-count="' + Number(n.valor) + '" data-prefix="' + esc(n.prefixo || "") + '" data-suffix="' + esc(n.sufixo || "") + '">' +
        esc((n.prefixo || "") + n.valor + (n.sufixo || "")) + "</strong><span>" + esc(n.rotulo) + "</span></div>";
    }).join("");
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, end = Number(el.getAttribute("data-count")), start = performance.now(), dur = 1400;
        var pre = el.getAttribute("data-prefix"), suf = el.getAttribute("data-suffix");
        (function step(now) {
          var t = Math.min((now - start) / dur, 1), eased = 1 - Math.pow(2, -10 * t);
          el.textContent = pre + Math.round(end * (t === 1 ? 1 : eased)) + suf;
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.6 });
    box.querySelectorAll("[data-count]").forEach(function (el) { io.observe(el); });
  }

  /* ---------- Time ---------- */
  function renderTime() {
    var lista = window.FT_TIME || [];
    var box = document.getElementById("time-lista");
    if (!box) return;
    box.innerHTML = lista.map(function (m, idx) {
      var initials = m.nome.split(" ").map(function (w) { return w.charAt(0); }).slice(0, 2).join("");
      var photo = m.foto
        ? '<img src="' + esc(m.foto) + '" alt="Foto de ' + esc(m.nome) + '" loading="lazy" decoding="async" width="800" height="1000">'
        : '<span class="initials" aria-hidden="true">' + esc(initials) + '</span><span class="ph">foto de ' + esc(m.nome.split(" ")[0]) + "</span>";
      return '<article class="member reveal" style="--d:' + idx * 0.08 + 's">' +
        '<div class="member-photo">' + photo + "</div>" +
        "<h3>" + esc(m.nome) + "</h3>" +
        '<p class="role">' + esc(m.cargo) + "</p>" +
        "<p>" + esc(m.linha) + "</p>" +
        (m.linkedin
          ? '<a class="link-arrow" href="' + esc(m.linkedin) + '" rel="noopener" target="_blank">LinkedIn <span class="sr-only">de ' + esc(m.nome) + "</span>" + arrow() + "</a>"
          : "") +
        "</article>";
    }).join("");
  }

  /* ---------- Dúvidas ---------- */
  function renderFaq() {
    // Resposta que começa com "[" ainda é placeholder: a pergunta fica fora do site
    var lista = (window.FT_FAQ || []).filter(function (f) { return !/^\s*\[/.test(f.resposta || ""); });
    var box = document.getElementById("faq-lista");
    if (!box) return;
    box.innerHTML = lista.map(function (f) {
      return '<details class="faq-item"><summary><span>' + esc(f.pergunta) + '</span><span class="faq-plus" aria-hidden="true"></span></summary>' +
        '<div class="faq-answer"><p>' + text(f.resposta) + (f.confirmar ? '<span class="ph">a confirmar</span>' : "") + "</p></div></details>";
    }).join("");
    var first = box.querySelector("details");
    if (first) first.open = true;
    // Uma resposta aberta por vez
    box.addEventListener("toggle", function (e) {
      if (!e.target.open) return;
      box.querySelectorAll("details[open]").forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }

  /* ---------- Contato ---------- */
  function renderContato() {
    var chips = document.getElementById("servicos-chips");
    if (chips) {
      chips.innerHTML = SERVICOS.map(function (s, i) {
        return '<input class="chip-input" type="checkbox" name="servico" id="sv-' + i + '" value="' + esc(s) + '">' +
          '<label class="chip" for="sv-' + i + '">' + esc(s) + "</label>";
      }).join("");
    }

    var faixas = contato.faixasInvestimento || [];
    var campo = document.getElementById("campo-investimento");
    if (campo) {
      if (!faixas.length) campo.remove();
      else document.getElementById("investimento-chips").innerHTML = faixas.map(function (f, i) {
        return '<input class="chip-input" type="radio" name="investimento" id="inv-' + i + '" value="' + esc(f) + '">' +
          '<label class="chip" for="inv-' + i + '">' + esc(f) + "</label>";
      }).join("");
    }

    var direct = document.getElementById("contato-direto");
    if (direct) {
      var html = "";
      if (contato.email) html += '<a href="mailto:' + esc(contato.email) + '"><svg aria-hidden="true"><use href="#i-mail"/></svg>' + esc(contato.email) + "</a>";
      if (contato.whatsapp) html += '<a class="btn btn--blue" href="https://wa.me/' + esc(contato.whatsapp) + '" rel="noopener" target="_blank">Atendimento no WhatsApp</a>';
      if (html) direct.innerHTML = html;
      else direct.remove();
    }

    var emailBtn = document.getElementById("enviar-email");
    // Só é alternativa quando o principal abre o WhatsApp; sem WhatsApp, o principal já envia por e-mail
    if (emailBtn && (!contato.whatsapp || (!contato.email && !contato.formularioApi))) emailBtn.hidden = true;

    // Sem WhatsApp configurado, o botão principal também envia pela API
    var note = document.getElementById("form-note");
    if (note && contato.formularioApi) note.textContent = contato.whatsapp
      ? "Agendar abre o WhatsApp com sua mensagem pronta. Por e-mail, a mensagem chega direto aos sócios."
      : "Sua mensagem chega direto aos sócios. Se informar o e-mail, você recebe uma confirmação.";
  }

  function selectServices(list) {
    list.forEach(function (s) {
      var input = document.querySelector('#servicos-chips .chip-input[value="' + s.replace(/"/g, "") + '"]');
      if (input) input.checked = true;
    });
  }

  function initQueroIsso() {
    document.addEventListener("click", function (e) {
      var link = e.target.closest("[data-servico]");
      if (!link) return;
      selectServices(link.getAttribute("data-servico").split(","));
      setTimeout(function () { var n = document.getElementById("f-nome"); if (n) n.focus({ preventScroll: true }); }, reduce ? 0 : 800);
    });
    var param = new URLSearchParams(location.search).get("servico");
    if (param) selectServices(param.split(","));
  }

  function initForm() {
    var form = document.getElementById("form-contato");
    if (!form) return;
    var aberto = Date.now(); // a API descarta envios feitos rápido demais (robôs)
    var status = document.getElementById("form-status");
    function field(id) { return document.getElementById(id); }
    function setError(input, msg) {
      var err = document.getElementById(input.id + "-erro");
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    }
    function validate() {
      var ok = true, first = null;
      var nome = field("f-nome"), wpp = field("f-whatsapp"), email = field("f-email"), lgpd = field("f-lgpd");
      [nome, wpp, email].forEach(function (i) { setError(i, ""); });
      if (!nome.value.trim()) { setError(nome, "Diga como podemos te chamar."); ok = false; first = first || nome; }
      if (wpp.value.replace(/\D/g, "").length < 10) { setError(wpp, "Informe o WhatsApp com DDD, por exemplo (81) 99999-9999."); ok = false; first = first || wpp; }
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setError(email, "Confira o e-mail: falta o @ ou o domínio."); ok = false; first = first || email; }
      var lgpdErr = document.getElementById("f-lgpd-erro");
      lgpd.setAttribute("aria-invalid", lgpd.checked ? "false" : "true");
      lgpdErr.textContent = lgpd.checked ? "" : "Para enviar, autorize o uso dos dados para este contato.";
      if (!lgpd.checked) { ok = false; first = first || lgpd; }
      if (first) first.focus();
      return ok;
    }
    function message() {
      var servicos = Array.prototype.map.call(form.querySelectorAll('input[name="servico"]:checked'), function (i) { return i.value; });
      var inv = form.querySelector('input[name="investimento"]:checked');
      var lines = [
        "Olá, FOURTECH! Quero agendar uma consultoria.",
        "",
        "Nome: " + field("f-nome").value.trim(),
        field("f-empresa").value.trim() ? "Empresa: " + field("f-empresa").value.trim() : "",
        "WhatsApp: " + field("f-whatsapp").value.trim(),
        field("f-email").value.trim() ? "E-mail: " + field("f-email").value.trim() : "",
        servicos.length ? "Procuro: " + servicos.join(", ") : "",
        inv ? "Investimento: " + inv.value : "",
        field("f-detalhes").value.trim() ? "\nSobre o projeto:\n" + field("f-detalhes").value.trim() : ""
      ];
      return lines.filter(function (l) { return l !== ""; }).join("\n");
    }

    // Máscara leve para WhatsApp
    field("f-whatsapp").addEventListener("input", function (e) {
      var d = e.target.value.replace(/\D/g, "").slice(0, 11), out = d;
      if (d.length > 2) out = "(" + d.slice(0, 2) + ") " + d.slice(2);
      if (d.length > 7) out = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
      e.target.value = out;
    });

    function payload() {
      var inv = form.querySelector('input[name="investimento"]:checked');
      return {
        nome: field("f-nome").value, empresa: field("f-empresa").value, whatsapp: field("f-whatsapp").value,
        email: field("f-email").value, detalhes: field("f-detalhes").value, site: field("f-site").value,
        servicos: Array.prototype.map.call(form.querySelectorAll('input[name="servico"]:checked'), function (i) { return i.value; }),
        investimento: inv ? inv.value : "", lgpd: field("f-lgpd").checked, t: Date.now() - aberto
      };
    }
    function setStatus(msg, tipo) {
      status.textContent = msg;
      status.classList.toggle("is-ok", tipo === "ok");
      status.classList.toggle("is-erro", tipo === "erro");
    }

    var enviando = false;
    function enviarApi() {
      if (enviando) return;
      enviando = true;
      var botoes = form.querySelectorAll('button[type="submit"]');
      botoes.forEach(function (b) { b.disabled = true; });
      setStatus("Enviando sua mensagem…");
      var temEmail = !!field("f-email").value.trim();
      fetch(contato.formularioApi, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload()) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }).then(function (j) { j.status = r.status; return j; }); })
        .then(function (j) {
          if (j.ok) {
            form.reset();
            setStatus(temEmail && j.confirmacao
              ? "Mensagem enviada! Mandamos uma confirmação para o seu e-mail. Um dos sócios vai falar com você em breve."
              : "Mensagem enviada! Um dos sócios vai falar com você em breve.", "ok");
            return;
          }
          if (j.campos) Object.keys(j.campos).forEach(function (k) { var i = field("f-" + k); if (i) setError(i, j.campos[k]); });
          setStatus(j.erro || "Não conseguimos enviar agora. Tente de novo em instantes.", "erro");
        })
        .catch(function () { setStatus("Sem conexão com o servidor. Confira sua internet e tente de novo.", "erro"); })
        .then(function () { enviando = false; botoes.forEach(function (b) { b.disabled = false; }); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var msg = message();
      var via = e.submitter && e.submitter.id === "enviar-email" ? "email" : "whatsapp";
      if (contato.formularioApi && (via === "email" || !contato.whatsapp)) {
        enviarApi();
      } else if (via === "whatsapp" && contato.whatsapp) {
        window.open("https://wa.me/" + contato.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
        status.textContent = "Abrimos o WhatsApp com sua mensagem pronta. É só tocar em enviar.";
      } else if (contato.email) {
        location.href = "mailto:" + contato.email + "?subject=" + encodeURIComponent("Consultoria FOURTECH — " + field("f-nome").value.trim()) + "&body=" + encodeURIComponent(msg);
        status.textContent = "Abrimos seu app de e-mail com a mensagem pronta.";
      } else {
        status.textContent = "Formulário em modo de teste: o número de WhatsApp e o e-mail ainda não foram configurados em data/contato.js.";
      }
    });
  }

  /* ---------- Âncora vinda de outra página (index.html#contato) ---------- */
  // O navegador pula para a âncora antes de imagens, fontes e seções montadas por JS
  // terminarem de crescer, e o alvo vai descendo. Mantém o alvo no lugar até a página
  // carregar, a menos que a pessoa role por conta própria antes.
  function initHashLanding() {
    var id = location.hash.slice(1);
    var alvo = id && document.getElementById(id);
    if (!alvo || !("ResizeObserver" in window)) return;
    var ro, done = false;
    function jump() { if (!done) alvo.scrollIntoView({ behavior: "instant", block: "start" }); }
    function stop() { if (done) return; done = true; ro.disconnect(); ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { window.removeEventListener(ev, stop); }); }
    ro = new ResizeObserver(jump);
    ro.observe(document.body);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { window.addEventListener(ev, stop, { passive: true }); });
    jump();
    window.addEventListener("load", function () { jump(); setTimeout(function () { jump(); stop(); }, 600); });
  }

  /* ---------- Menu: destaca a seção visível ---------- */
  function initActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll('.nav a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = links[e.target.id];
        if (!a || !e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
        a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Como é hoje → com a FOURTECH ---------- */
  // Fichas espalhadas (cada ferramenta num canto, ligações partidas) que, com a rolagem,
  // se organizam num anel em volta do F e passam a se ligar a ele. Só ilustração: sem números nem clientes.
  var CX_FICHAS = [
    { nome: "WhatsApp", ic: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', solto: [15, 17, -7] },
    { nome: "Planilhas", ic: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>', solto: [66, 9, 5] },
    { nome: "E-mail", ic: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', solto: [88, 38, -4] },
    { nome: "Vendas", ic: '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>', solto: [62, 56, 6] },
    { nome: "Financeiro", ic: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.6-.6-3-1.6M12 6v2M12 16v2"/>', solto: [84, 84, 7] },
    { nome: "Anotações", ic: '<path d="M5 3h11a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M9 8h5M9 12h5"/>', solto: [42, 90, -5] },
    { nome: "Ligações", ic: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>', solto: [9, 66, 6] },
    { nome: "Estoque", ic: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>', solto: [33, 36, -3] }
  ];
  // Pares que "tentam" se falar no estado solto: a linha para no meio
  var CX_PARTIDAS = [[0, 7], [1, 2], [3, 4], [5, 6], [7, 3]];

  function initConecta() {
    var sec = document.getElementById("como-e-hoje");
    var palco = document.getElementById("conecta-palco");
    if (!sec || !palco) return;
    var NS = "http://www.w3.org/2000/svg";

    palco.innerHTML =
      '<svg class="cx-lines"><g class="cx-g-break"></g><g class="cx-g-line"></g></svg>' +
      CX_FICHAS.map(function (f, i) {
        return '<div class="cx-chip-float" style="--bob:' + (6 + (i % 3)) + "s;--bd:" + (-i * 0.9) + 's"><span class="cx-chip">' +
          '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + f.ic + "</svg></i>" +
          esc(f.nome) + "</span></div>";
      }).join("") +
      '<div class="cx-core"><svg viewBox="-11 0 100 100"><use href="#i-mark"/></svg></div>';

    var svg = palco.querySelector(".cx-lines");
    var gBreak = svg.querySelector(".cx-g-break"), gLine = svg.querySelector(".cx-g-line");
    var chips = Array.prototype.slice.call(palco.querySelectorAll(".cx-chip"));
    var W = 0, H = 0;

    // Anel: oito posições em volta do centro, começando no alto
    function anel(i) {
      var a = -Math.PI / 2 + i * (Math.PI * 2 / CX_FICHAS.length);
      var rx = W < 520 ? 36 : 38, ry = W < 520 ? 40 : 39;
      return [50 + rx * Math.cos(a), 50 + ry * Math.sin(a)];
    }
    function el(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }

    var linhas = [], fluxos = [], partidas = [];
    function montarLinhas() {
      W = palco.clientWidth; H = palco.clientHeight;
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      gLine.innerHTML = ""; gBreak.innerHTML = "";
      linhas = []; fluxos = []; partidas = [];
      CX_FICHAS.forEach(function (_, i) {
        var q = anel(i), x = q[0] / 100 * W, y = q[1] / 100 * H, cx = W / 2, cy = H / 2;
        // Curva leve: controle deslocado na perpendicular
        var mx = (cx + x) / 2 - (y - cy) * 0.12, my = (cy + y) / 2 + (x - cx) * 0.12;
        var d = "M" + cx + " " + cy + "Q" + mx + " " + my + " " + x + " " + y;
        linhas.push(gLine.appendChild(el("path", { d: d, class: "cx-line", pathLength: "1" })));
        fluxos.push(gLine.appendChild(el("path", { d: d, class: "cx-flow", pathLength: "1", style: "--fd:" + (-i * 0.33) + "s" })));
      });
      CX_PARTIDAS.forEach(function () {
        partidas.push([gBreak.appendChild(el("path", { class: "cx-break" })), gBreak.appendChild(el("path", { class: "cx-break" }))]);
      });
    }

    var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };

    function desenhar(p) {
      var t = ease(clamp((p - 0.3) / 0.42));
      sec.style.setProperty("--p", p.toFixed(4));
      sec.style.setProperty("--t", t.toFixed(4));
      // As ligações só nascem quando as fichas já estão chegando ao anel
      sec.style.setProperty("--l", ease(clamp((p - 0.56) / 0.24)).toFixed(4));
      sec.classList.toggle("is-b", p >= 0.5);
      var pos = CX_FICHAS.map(function (f, i) {
        var ti = ease(clamp((p - 0.28 - i * 0.018) / 0.4));
        var q = anel(i);
        // Em telas estreitas as fichas soltas ficam mais perto do centro, para não sair da tela
        var sx = W < 520 ? 50 + (f.solto[0] - 50) * 0.74 : f.solto[0];
        return [sx + (q[0] - sx) * ti, f.solto[1] + (q[1] - f.solto[1]) * ti, f.solto[2] * (1 - ti)];
      });
      chips.forEach(function (c, i) {
        var q = pos[i];
        c.style.transform = "translate(" + (q[0] / 100 * W).toFixed(1) + "px," + (q[1] / 100 * H).toFixed(1) + "px) rotate(" + q[2].toFixed(2) + "deg)";
      });
      // Ligações partidas: cada ponta vai 34% do caminho e para
      CX_PARTIDAS.forEach(function (par, k) {
        var a = pos[par[0]], b = pos[par[1]];
        var ax = a[0] / 100 * W, ay = a[1] / 100 * H, bx = b[0] / 100 * W, by = b[1] / 100 * H;
        partidas[k][0].setAttribute("d", "M" + ax + " " + ay + "L" + (ax + (bx - ax) * 0.34) + " " + (ay + (by - ay) * 0.34));
        partidas[k][1].setAttribute("d", "M" + bx + " " + by + "L" + (bx + (ax - bx) * 0.34) + " " + (by + (ay - by) * 0.34));
      });
    }

    function progresso() {
      var r = sec.getBoundingClientRect(), total = r.height - window.innerHeight;
      return total > 0 ? clamp(-r.top / total) : 1;
    }

    montarLinhas();
    if (reduce) { sec.classList.add("is-in"); desenhar(1); return; }

    // O desenho persegue a rolagem com amortecimento: a roda do mouse anda aos saltos,
    // mas as fichas deslizam sem degraus
    var perto = false, atual = progresso(), raf = 0, ultimo = 0;
    function quadro(agora) {
      raf = 0;
      var dt = Math.min((agora - (ultimo || agora)) / 1000, 0.05);
      ultimo = agora;
      var alvo = progresso();
      atual += (alvo - atual) * (1 - Math.exp(-dt * 6.5));
      if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
      desenhar(atual);
      if (atual !== alvo) raf = requestAnimationFrame(quadro); else ultimo = 0;
    }
    function pedir() { if (!raf && perto) raf = requestAnimationFrame(quadro); }
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", function () { montarLinhas(); perto = true; pedir(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        perto = e[0].isIntersecting;
        if (perto) { sec.classList.add("is-in"); pedir(); }
        palco.classList.toggle("is-paused", !perto);
      }, { rootMargin: "10% 0px" }).observe(sec);
    } else { perto = true; sec.classList.add("is-in"); }
    desenhar(progresso());
  }

  /* ---------- O F em 3D: hero e fecho ---------- */
  // O módulo (js/simbolo-3d.js + three.js) só é baixado quando uma das vagas chega perto da tela.
  // Sem WebGL, com "reduzir movimento" ou economia de dados, ficam o vídeo do hero e o F em SVG do fecho.
  // data/hero.js → simbolo3d: false volta o hero para o vídeo.
  function podeUsar3D() {
    if (reduce || !("IntersectionObserver" in window)) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    try {
      var c = document.createElement("canvas"), gl = c.getContext("webgl2") || c.getContext("webgl");
      var lose = gl && gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      return !!gl;
    } catch (e) { return false; }
  }

  var modulo3D = null;
  function carregar3D() {
    modulo3D = modulo3D || import(new URL("js/simbolo-3d.js", document.baseURI).href);
    return modulo3D;
  }

  function vaga3D(vaga, opcoes, margem) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      carregar3D().then(function (m) {
        m.montar(vaga, Object.assign({
          aoPronto: function () {
            vaga.classList.add("has-3d");
            var dica = vaga.parentNode.querySelector(".f3d-hint");
            if (dica) dica.hidden = false;
          },
          aoFalhar: function () { vaga.classList.remove("has-3d", "is-3d"); }
        }, opcoes));
      }).catch(function () { vaga.classList.remove("is-3d"); /* fica a reserva */ });
    }, { rootMargin: margem });
    io.observe(vaga);
  }

  var usa3D = false;
  function initSimbolo3D() {
    if (!podeUsar3D()) return;
    var hero = document.getElementById("hero-f");
    if (hero && (window.FT_HERO || {}).simbolo3d !== false) {
      usa3D = true;
      hero.classList.add("is-3d");
      vaga3D(hero, { tema: heroPalco ? "escuro" : "claro", entrada: "tempo", giro: true }, "0px");
    }
    // Outras páginas (Sobre): qualquer vaga com data-f3d
    document.querySelectorAll("[data-f3d]").forEach(function (v) {
      v.classList.add("is-3d");
      vaga3D(v, { tema: "escuro", entrada: "tempo", giro: true }, "0px");
    });
    var fecho = document.getElementById("fecho-f");
    if (fecho) vaga3D(fecho, { tema: "escuro", entrada: "rolagem" }, "120% 0px");
  }

  // No celular, o CTA do header aparece quando o CTA do hero sai da tela
  (function () {
    var header = document.querySelector(".header"), heroCta = document.querySelector(".hero-actions");
    if (!header || !heroCta || !("IntersectionObserver" in window)) { if (header) header.classList.add("show-cta"); return; }
    new IntersectionObserver(function (e) { header.classList.toggle("show-cta", !e[0].isIntersecting); }).observe(heroCta);
  })();

  // Sobre: as ilustrações das frentes só animam com a seção na tela
  (function () {
    var fr = document.getElementById("frentes");
    if (!fr || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (e) { fr.classList.toggle("is-vivo", e[0].isIntersecting); }, { rootMargin: "0px 0px -10% 0px" }).observe(fr);
  })();
  initSimbolo3D();
  if (!usa3D && !heroPalco) initHeroVideo();
  initHeroRotator();
  initHeroCards();
  initConecta();
  renderClientes();
  renderProjetos();
  renderServicos();
  initWords();
  initWhyPath();
  renderNumeros();
  initManifestoSketch();
  // renderTime(); // time oculto por decisão dos sócios, 17/10/2026
  renderFaq();
  renderContato();
  initQueroIsso();
  initForm();
  initActiveNav();
  FT.initReveal();
  initHashLanding();
})();
