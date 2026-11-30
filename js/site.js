/* FOURTECH v2 — comportamento comum a todas as páginas */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var contato = window.FT_CONTATO || {};
  var projetos = window.FT_PROJETOS || [];
  var isHome = document.body.classList.contains("page-home");
  var is404 = document.body.classList.contains("page-404");
  var base = isHome ? "" : is404 ? "/index.html" : "index.html";
  var root = is404 ? "/" : ""; // prefixo dos links entre páginas
  var agendar = root + "agendar.html"; // "Agendar uma consultoria"

  /* ---------- Utilitários ---------- */
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Texto entre colchetes vira placeholder visível: "[PROJETO 1]" → <span class="ph">PROJETO 1</span>
  function text(str) {
    var s = String(str == null ? "" : str);
    if (/^\s*\[.*\]\s*$/.test(s)) return '<span class="ph">' + esc(s.trim().slice(1, -1)) + "</span>";
    return esc(s);
  }

  function arrow() {
    return '<svg class="arrow" aria-hidden="true" viewBox="0 0 20 20"><use href="#i-arrow"/></svg>';
  }

  /* ---------- Seções que dependem de dados reais somem quando vazias ---------- */
  var sources = { clientes: window.FT_CLIENTES, numeros: window.FT_NUMEROS };
  document.querySelectorAll("[data-requires]").forEach(function (el) {
    var list = sources[el.getAttribute("data-requires")];
    if (!list || !list.length) el.hidden = true;
  });

  /* ---------- Header ---------- */
  function initHeader() {
    var header = document.querySelector(".header");
    if (!header) return;

    // O header inverte as cores quando passa sobre uma seção escura
    // Item do menu da página atual (Projetos, Processo...)
    var pagina = location.pathname.split("/").pop() || "index.html";
    header.querySelectorAll(".nav a").forEach(function (a) {
      var alvo = a.getAttribute("href").split("#")[0].split("/").pop();
      if (alvo && alvo === pagina) a.setAttribute("aria-current", "page");
      if (alvo === "projetos.html" && pagina === "projeto.html") a.setAttribute("aria-current", "page");
      if (alvo === "servicos.html" && pagina === "servico.html") a.setAttribute("aria-current", "page");
    });
    var darks = document.querySelectorAll("[data-header='dark']");
    var ticking = false;
    function update() {
      ticking = false;
      var y = header.offsetHeight / 2, onDark = false;
      document.querySelectorAll("[data-header='dark']").forEach(function (s) {
        if (s.hidden || s.getAttribute("data-header") !== "dark") return;
        var r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y) onDark = true;
      });
      header.classList.toggle("on-dark", onDark && !doc.classList.contains("menu-open"));
      // Sobre o hero escuro o header fica transparente: o fundo do hero continua por trás dele
      var palco = document.querySelector(".hero--palco, .page-palco");
      header.classList.toggle("on-hero", !!palco && window.scrollY < 24 && !doc.classList.contains("menu-open"));
      // Páginas internas: no celular, a marca aparece no topo e o CTA assume depois da primeira rolagem
      if (!isHome) header.classList.toggle("show-cta", window.scrollY > 160);
    }
    update();
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);

    // Menu mobile em tela cheia
    var toggle = header.querySelector(".menu-toggle");
    var menu = document.getElementById("menu-mobile");
    if (!toggle || !menu) return;

    var list = "";
    header.querySelectorAll(".nav li").forEach(function (li) {
      if (li.hidden) return;
      var a = li.querySelector("a");
      var label = a.textContent.charAt(0).toUpperCase() + a.textContent.slice(1);
      list += '<li><a class="mm-link" href="' + a.getAttribute("href") + '">' + esc(label) + arrow() + "</a></li>";
    });
    menu.innerHTML =
      '<nav aria-label="Menu principal"><ul>' + list + "</ul></nav>" +
      '<div class="mm-foot"><a class="btn btn--lg" href="' + agendar + '">Agendar uma consultoria</a>' +
      "<p>" + esc(contato.cidade || "Recife – PE") + " · Soluções em produtos digitais</p></div>";

    function setOpen(open) {
      doc.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menu.setAttribute("aria-hidden", String(!open));
      if (open) {
        menu.removeAttribute("inert");
        var first = menu.querySelector("a");
        if (first) first.focus();
      } else {
        menu.setAttribute("inert", "");
      }
      update();
    }
    setOpen(false);
    toggle.addEventListener("click", function () { setOpen(!doc.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (!doc.classList.contains("menu-open")) return;
      if (e.key === "Escape") { setOpen(false); toggle.focus(); }
      // Mantém o foco dentro do menu aberto
      if (e.key === "Tab") {
        var items = [toggle].concat(Array.prototype.slice.call(menu.querySelectorAll("a")));
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 960 && doc.classList.contains("menu-open")) setOpen(false); });
  }

  /* ---------- Serviços: card usado na home e nas páginas de serviço ---------- */
  function servicoUrl(s) { return root + "servico.html?id=" + encodeURIComponent(s.id); }

  function servicoCard(s, i) {
    var m = s.imagem || {};
    var media = m.video
      ? '<img src="' + root + esc(m.poster) + '" alt="" width="1600" height="1200" loading="lazy" decoding="async">' +
        '<video muted loop playsinline preload="none" data-src="' + root + esc(m.video) + '" aria-hidden="true"></video>'
      : '<img src="' + root + esc(m.src) + '" alt="" width="1600" height="1200" loading="lazy" decoding="async" style="--z:' + (m.z || 1) + ";--pos:" + esc(m.pos || "50% 50%") + '">';
    return '<a class="service service--' + esc(s.forma || "quadrado") + ' reveal" href="' + servicoUrl(s) + '" style="--col:' + (s.col || 2) + ";--d:" + (i % 4) * 0.06 + 's">' +
      '<div class="service-media' + (m.vertical ? " service-media--vertical" : "") + '"' + (m.video && (m.fundo || m.z) ? ' style="' + (m.fundo ? "background:" + esc(m.fundo) + ";" : "") + (m.z ? "--z:" + m.z : "") + '"' : "") + '><div class="mz">' + media + "</div></div>" +
      "<h3><span>" + esc(s.nome) + "</span>" + arrow() + "</h3>" +
      "<p>" + esc(s.frase) + "</p>" +
      "</a>";
  }

  // Vídeos dos cards: só tocam visíveis, e nunca com "reduzir movimento" ou economia de dados.
  // Aceita data-src no <video> ou em cada <source> (WebM primeiro, MP4 de reserva).
  function initCardVideos(scope) {
    var videos = (scope || document).querySelectorAll(".service-media video, .project-media video, .case-media video, .about-media video");
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!videos.length) return;
    if (reduceMotion.matches || saveData || !("IntersectionObserver" in window)) { videos.forEach(function (v) { v.remove(); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.hasAttribute("data-loaded")) {
            v.setAttribute("data-loaded", "");
            var sources = v.querySelectorAll("source[data-src]");
            if (sources.length) { sources.forEach(function (s) { s.src = s.getAttribute("data-src"); }); v.load(); }
            else v.src = (window.innerWidth <= 760 && v.getAttribute("data-src-sm")) || v.getAttribute("data-src");
            v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true });
          }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (v.hasAttribute("data-loaded")) v.pause();
      });
    }, { rootMargin: "120px 0px" });
    videos.forEach(function (v) { io.observe(v); });
  }

  /* ---------- Rodapé ---------- */
  function renderFooter() {
    var footer = document.getElementById("rodape");
    if (!footer) return;
    var cidade = esc(contato.cidade || "Recife – PE");
    function li(href, label, ext) {
      return '<li><a href="' + href + '"' + (ext ? ' rel="noopener" target="_blank"' : "") + ">" + label + "</a></li>";
    }

    var social = [];
    if (contato.instagram) social.push(li(esc(contato.instagram), "Instagram", true));
    if (contato.linkedin) social.push(li(esc(contato.linkedin), "LinkedIn", true));
    if (contato.whatsapp) social.push(li("https://wa.me/" + esc(contato.whatsapp), "WhatsApp", true));
    if (contato.email) social.push(li("mailto:" + esc(contato.email), "E-mail"));
    var empresa = window.FT_EMPRESA || {};

    var servicos = (window.FT_SERVICOS || []).map(function (s) { return li(servicoUrl(s), esc(s.nome)); }).join("");
    var cases = projetos.slice(0, 5).map(function (p) {
      return li(root + "projeto.html?id=" + encodeURIComponent(p.id), text(p.nome));
    }).join("");

    footer.innerHTML =
      '<div class="wrap">' +
        (isHome ? "" :
          '<div class="footer-cta"><h2>Qual processo vamos simplificar primeiro?</h2>' +
          '<a class="btn btn--light btn--lg" href="' + agendar + '">Agendar uma consultoria</a></div>') +
        '<div class="footer-cols">' +
          '<div class="footer-about">' +
            '<a class="brand" href="' + (isHome ? "#topo" : base) + '" aria-label="FOURTECH, página inicial">' +
              '<svg class="brand-mark" aria-hidden="true" viewBox="-11 0 100 100"><use href="#i-mark"/></svg>' +
              '<span class="brand-name">FOURTECH</span>' +
            "</a>" +
            "<p>" + cidade + "<br>Soluções em produtos digitais." + (contato.cnpj ? "<br>" + (empresa.razaoSocial ? esc(empresa.razaoSocial) + " · " : "") + "CNPJ " + esc(contato.cnpj) : "") + "</p>" +
            '<p class="footer-copy">© FOURTECH 2026</p>' +
          "</div>" +
          "<nav aria-label=\"Serviços\"><h3>Serviços</h3><ul>" + servicos + "</ul></nav>" +
          "<nav aria-label=\"Projetos\"><h3>Projetos</h3><ul>" + cases + li(root + "projetos.html", "Ver todos os projetos" + arrow()).replace("<a ", '<a class="footer-all" ') + "</ul></nav>" +
          "<nav aria-label=\"Empresa\"><h3>Empresa</h3><ul>" +
            li(root + "sobre.html", "Sobre") +
            li(root + "como-trabalhamos.html", "Como trabalhamos") +
            li(root + "duvidas.html", "Dúvidas") +
            li(root + "privacidade.html", "Política de Privacidade") +
          "</ul></nav>" +
          (social.length ? "<nav aria-label=\"Redes sociais\"><h3>Redes sociais</h3><ul>" + social.join("") + "</ul></nav>" : "") +
        "</div>" +
      "</div>";
  }

  /* ---------- Títulos: cada palavra (ou letra) sobe de dentro de uma máscara ---------- */
  // Mantém os <span> internos (ex.: .muted); só os nós de texto são divididos.
  // data-split="chars" divide em letras (título curto do fecho).
  function splitWords(scope) {
    if (reduceMotion.matches) return;
    (scope || document).querySelectorAll(".s-title, .cx-title, .manifesto-copy h2, .faq-side h2, .contact-info h2, .case-cta h2, .footer-cta h2, [data-split]").forEach(function (el) {
      if (el.hasAttribute("data-split-done")) return;
      el.setAttribute("data-split-done", "");
      var chars = el.getAttribute("data-split") === "chars", n = 0;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          (chars ? part.split("") : [part]).forEach(function (piece) {
            var outer = document.createElement("span"), inner = document.createElement("span");
            outer.className = chars ? "sw sw--c" : "sw";
            if (chars) outer.setAttribute("aria-hidden", "true");
            inner.textContent = piece;
            inner.style.setProperty("--i", n++);
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
        });
        node.parentNode.replaceChild(frag, node);
      });
      // Precisa de um gatilho: o próprio título (se for .reveal) ou um bloco .reveal acima dele
      if (el.classList.contains("reveal")) el.classList.add("is-split");
      else if (!el.closest(".reveal")) el.classList.add("reveal", "is-split");
    });
  }

  /* ---------- Barra de abas do celular ---------- */
  // Fixa embaixo (até 760px): Início, Projetos (página), Processo (página) e Agendar.
  // Some com o menu aberto e enquanto alguém digita (o teclado ocupa a tela).
  function initDock() {
    if (is404) return;
    var page = location.pathname.split("/").pop() || "index.html";
    var I = {
      inicio: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
      projetos: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
      processo: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',
      agendar: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>'
    };
    var itens = [
      { k: "inicio", t: "Início", href: isHome ? "#topo" : root + "index.html", on: isHome },
      { k: "projetos", t: "Projetos", href: root + "projetos.html", on: page === "projetos.html" || page === "projeto.html" },
      { k: "processo", t: "Processo", href: root + "como-trabalhamos.html", on: page === "como-trabalhamos.html" },
      { k: "agendar", t: "Agendar", href: agendar, on: page === "agendar.html" }
    ];
    var nav = document.createElement("nav");
    nav.className = "dock";
    nav.setAttribute("aria-label", "Atalhos");
    nav.innerHTML = '<span class="dock-ind" aria-hidden="true"></span>' + itens.map(function (it) {
      return '<a class="dock-item' + (it.k === "agendar" ? " dock-item--cta" : "") + '" href="' + it.href + '" data-k="' + it.k + '"' + (it.on ? ' aria-current="page"' : "") + ">" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[it.k] + "</svg>" +
        "<span>" + it.t + "</span></a>";
    }).join("");
    document.body.appendChild(nav);
    document.body.classList.add("has-dock");

    var links = Array.prototype.slice.call(nav.querySelectorAll(".dock-item"));
    function marcar(k) {
      var i = -1;
      links.forEach(function (a, n) { var on = a.getAttribute("data-k") === k; a.classList.toggle("is-on", on); if (on) i = n; });
      nav.style.setProperty("--i", Math.max(0, i));
      nav.classList.toggle("no-ind", i < 0);
    }
    var inicial = itens.filter(function (it) { return it.on; })[0];
    marcar(inicial ? inicial.k : "");

    // Na home, "Agendar" acende quando o contato está na tela
    var contatoSec = document.getElementById("contato");
    if (isHome && contatoSec && "IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { marcar(e[0].isIntersecting ? "agendar" : "inicio"); }, { rootMargin: "-40% 0px -40% 0px" }).observe(contatoSec);
    }
    // Teclado aberto: a barra sai da frente
    document.addEventListener("focusin", function (e) { if (e.target.matches("input, textarea, select")) document.body.classList.add("dock-off"); });
    document.addEventListener("focusout", function () { document.body.classList.remove("dock-off"); });
  }

  /* ---------- Processo: trilha que avança com a rolagem ---------- */
  // A linha azul cresce até a "linha de leitura" da tela; cada etapa acende quando a linha passa pelo
  // seu ponto. Horizontal no desktop, vertical até 1080px. O valor persegue a rolagem com amortecimento.
  function initTrilha() {
    document.querySelectorAll("[data-trilha]").forEach(function (box) {
      var steps = Array.prototype.slice.call(box.querySelectorAll(".step"));
      var track = box.querySelector(".trilha-track");
      if (!steps.length || !track) return;
      if (reduceMotion.matches || !("IntersectionObserver" in window)) {
        steps.forEach(function (st) { st.classList.add("is-on"); });
        steps[steps.length - 1].classList.add("is-now");
        return;
      }
      var horizontal = window.matchMedia("(min-width: 1081px)");
      var atual = 0, raf = 0, ultimo = 0, perto = false;

      function alvo() {
        var r = track.getBoundingClientRect(), vh = window.innerHeight;
        if (horizontal.matches) return Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (vh * 0.42)));
        return r.height > 0 ? Math.max(0, Math.min(1, (vh * 0.62 - r.top) / r.height)) : 0;
      }
      function aplicar(f) {
        box.style.setProperty("--f", f.toFixed(4));
        var r = track.getBoundingClientRect(), ultimaAcesa = -1;
        steps.forEach(function (st, i) {
          var n = st.querySelector(".step-node").getBoundingClientRect();
          var pos = horizontal.matches ? (n.left - r.left) / (r.width || 1) : (n.top - r.top) / (r.height || 1);
          var on = f >= pos - 0.001 && f > 0.005;
          st.classList.toggle("is-on", on);
          if (on) ultimaAcesa = i;
        });
        steps.forEach(function (st, i) { st.classList.toggle("is-now", i === ultimaAcesa); });
      }
      function quadro(agora) {
        raf = 0;
        var dt = Math.min((agora - (ultimo || agora)) / 1000, 0.05);
        ultimo = agora;
        var a = alvo();
        atual += (a - atual) * (1 - Math.exp(-dt * 5));
        if (Math.abs(a - atual) < 0.0005) atual = a;
        aplicar(atual);
        if (atual !== a) raf = requestAnimationFrame(quadro); else ultimo = 0;
      }
      function pedir() { if (!raf && perto) raf = requestAnimationFrame(quadro); }
      new IntersectionObserver(function (e) { perto = e[0].isIntersecting; pedir(); }, { rootMargin: "10% 0px" }).observe(box);
      window.addEventListener("scroll", pedir, { passive: true });
      window.addEventListener("resize", pedir);
      aplicar(0);
    });
  }

  /* ---------- Entradas ao rolar ---------- */
  function initReveal() {
    splitWords();
    var items = document.querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  window.FT = { esc: esc, text: text, arrow: arrow, reduceMotion: reduceMotion, contato: contato, base: base, initReveal: initReveal, servicoCard: servicoCard, servicoUrl: servicoUrl, initCardVideos: initCardVideos };

  renderFooter();
  initHeader();
  initTrilha();
  initDock();

  // Páginas sem script próprio já podem revelar (as outras chamam FT.initReveal)
  if (!document.body.hasAttribute("data-own-js")) initReveal();
})();
