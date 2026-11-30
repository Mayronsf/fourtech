/* FOURTECH v2 — recursos das páginas Projetos (vitrine) e Como trabalhamos (etapas) */
(function () {
  "use strict";

  var FT = window.FT;
  var esc = FT.esc, text = FT.text;
  var reduce = FT.reduceMotion.matches;
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ---------- Arrastar com o mouse (toque e trackpad já rolam sozinhos) ---------- */
  function arrastar(trilho, aoSoltar) {
    var x0 = 0, s0 = 0, ativo = false, moveu = false;
    trilho.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      ativo = true; moveu = false; x0 = e.clientX; s0 = trilho.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!ativo) return;
      var dx = e.clientX - x0;
      if (!moveu && Math.abs(dx) > 6) { moveu = true; trilho.classList.add("is-drag"); }
      if (moveu) trilho.scrollLeft = s0 - dx;
    });
    window.addEventListener("pointerup", function (e) {
      if (!ativo) return;
      ativo = false;
      if (!moveu) return;
      trilho.classList.remove("is-drag");
      aoSoltar(e.clientX - x0);
    });
    // Depois de arrastar, o clique não abre o link embaixo do ponteiro
    trilho.addEventListener("click", function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
  }

  // Índice do item mais perto do ponto de referência do trilho (borda esquerda ou centro)
  function maisPerto(trilho, itens, centro) {
    var r = trilho.getBoundingClientRect();
    var ref = centro ? r.left + r.width / 2 : r.left + (parseFloat(getComputedStyle(trilho).scrollPaddingLeft) || 0);
    var melhor = 0, dist = Infinity;
    itens.forEach(function (it, i) {
      var b = it.getBoundingClientRect();
      var d = Math.abs((centro ? b.left + b.width / 2 : b.left) - ref);
      if (d < dist) { dist = d; melhor = i; }
    });
    return melhor;
  }

  /* ---------- Projetos: números, leque de capas e vitrine ---------- */
  function initVitrine() {
    var trilho = document.getElementById("vitrine-trilho");
    if (!trilho) return;
    var lista = (window.FT_PROJETOS || []).slice();
    // O destaque abre a vitrine
    lista.sort(function (a, b) { return (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0); });
    var n = lista.length;

    var total = document.getElementById("vitrine-total");
    if (total) total.textContent = n + (n === 1 ? " projeto" : " projetos");

    // Números: tudo calculado dos dados, nada digitado à mão
    var tags = {};
    lista.forEach(function (p) { (p.tags || []).forEach(function (t) { tags[t] = 1; }); });
    var nums = [
      [n, "projetos", "explicados"],
      [Object.keys(tags).length, "tipos de", "solução"],
      [lista.filter(function (p) { return p.video; }).length, "projetos", "em vídeo"],
      [(window.FT_SERVICOS || []).length, "serviços", "da FOURTECH"]
    ].filter(function (x) { return x[0] > 0; });
    var box = document.getElementById("vitrine-numeros");
    if (box) {
      box.innerHTML = nums.map(function (x, i) {
        return '<div class="pp-num reveal" style="--d:' + (0.35 + i * 0.08) + 's"><dt data-n="' + x[0] + '">' + (reduce ? x[0] : 0) + "</dt><dd>" + esc(x[1]) + "<br>" + esc(x[2]) + "</dd></div>";
      }).join("");
      if (!reduce && "IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (e) {
          if (!e[0].isIntersecting) return;
          io.disconnect();
          box.querySelectorAll("dt").forEach(function (dt, k) {
            var fim = +dt.getAttribute("data-n"), t0 = performance.now() + 350 + k * 80, dur = 1200;
            (function passo(agora) {
              var t = Math.max(0, Math.min(1, (agora - t0) / dur));
              dt.textContent = Math.round(fim * (1 - Math.pow(1 - t, 3)));
              if (t < 1) requestAnimationFrame(passo);
            })(performance.now());
          });
        }, { threshold: 0.4 });
        io.observe(box);
      } else box.querySelectorAll("dt").forEach(function (dt) { dt.textContent = dt.getAttribute("data-n"); });
    }

    // Leque: três capas que se abrem com o mouse
    var leque = document.getElementById("vitrine-leque");
    if (leque) {
      leque.innerHTML = lista.filter(function (p) { return p.imagem; }).slice(0, 3).map(function (p, i) {
        return '<figure class="pp-capa" style="--k:' + (i - 1) + '"><img src="' + esc(p.imagem) + '" alt="" width="1600" height="900" decoding="async"></figure>';
      }).join("");
      if (!reduce) {
        var palco = leque.closest(".page-palco");
        palco.addEventListener("pointermove", function (e) {
          if (e.pointerType !== "mouse") return;
          var r = palco.getBoundingClientRect();
          leque.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          leque.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
        palco.addEventListener("pointerleave", function () { leque.style.setProperty("--mx", 0); leque.style.setProperty("--my", 0); });
      }
    }

    // Slides
    var cel = window.innerWidth <= 760;
    trilho.innerHTML = lista.map(function (p, i) {
      var url = "projeto.html?id=" + encodeURIComponent(p.id);
      var media = p.imagem
        ? '<img src="' + esc(p.imagem) + '" alt="" width="1600" height="900" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async">' +
          (p.video ? '<video muted loop playsinline preload="none" data-src="' + esc(cel && p.videoCelular ? p.videoCelular : p.video) + '" aria-hidden="true"></video>' : "")
        : '<span class="ph">mockup do projeto</span>';
      return '<article class="vt-slide" style="--cor:' + esc(p.cor || "#0B2A8A") + '" data-i="' + i + '" aria-roledescription="slide" aria-label="' + (i + 1) + " de " + n + ": " + esc(p.nome) + '">' +
        '<div class="vt-card">' +
          '<a class="vt-media" href="' + url + '" tabindex="-1" aria-hidden="true">' + media + "</a>" +
          '<div class="vt-info">' +
            '<div class="vt-topo"><span class="vt-chip">' + esc((p.tags || [])[0] || "Projeto") + '</span><span class="vt-conta">' + pad(i + 1) + " / " + pad(n) + "</span></div>" +
            '<p class="vt-tipo">' + text(p.tipo) + "</p>" +
            '<h3 class="vt-nome">' + text(p.nome) + "</h3>" +
            '<p class="vt-resumo">' + text(p.resumo) + "</p>" +
            '<ul class="vt-tags">' + (p.tags || []).map(function (t) {
              return '<li><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(t) + "</li>";
            }).join("") + "</ul>" +
            '<a class="btn btn--light btn--lg btn--orb vt-cta" href="' + url + '">Ver por dentro<span class="orb" aria-hidden="true"><svg class="arrow" viewBox="0 0 20 20"><use href="#i-arrow"/></svg></span></a>' +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    var abas = document.getElementById("vitrine-abas");
    abas.innerHTML = lista.map(function (p, i) {
      return '<button type="button" role="tab" data-ir="' + i + '" aria-selected="false"><i><b></b></i><span class="vt-tab-n">' + pad(i + 1) + '</span><span class="vt-tab-nome">' + text(p.nome) + "</span></button>";
    }).join("");

    var slides = Array.prototype.slice.call(trilho.children);
    var tabs = Array.prototype.slice.call(abas.children);
    var pausa = document.getElementById("vitrine-pausa");
    var atual = -1, timer = 0, parado = reduce, emCima = false, visivel = true, TEMPO = 7000;

    function ir(i, suave) {
      i = (i + n) % n;
      var alvo = slides[i];
      var pad0 = (parseFloat(getComputedStyle(trilho).scrollPaddingLeft) || 0);
      trilho.scrollTo({ left: alvo.offsetLeft - pad0, behavior: suave === false || reduce ? "auto" : "smooth" });
      marcar(i);
    }
    function marcar(i) {
      if (i === atual) return;
      atual = i;
      slides.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle("is-on", on);
        s.setAttribute("aria-hidden", String(!on));
        s.querySelectorAll("a").forEach(function (a) { if (!a.classList.contains("vt-media")) a.tabIndex = on ? 0 : -1; });
        var v = s.querySelector("video");
        if (!v) return;
        if (on && !reduce) {
          if (!v.src) { v.src = v.getAttribute("data-src"); v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true }); }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else v.pause();
      });
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", String(k === i)); t.classList.toggle("is-on", k === i); });
      // Aba ativa visível na faixa (celular)
      var t = tabs[i];
      abas.scrollTo({ left: t.offsetLeft - abas.clientWidth / 2 + t.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
      relogio();
    }
    // Troca automática: a barra da aba ativa enche em 7s
    function relogio() {
      clearTimeout(timer);
      var rodando = !parado && !emCima && visivel;
      abas.classList.toggle("is-run", rodando);
      tabs.forEach(function (t) { var b = t.querySelector("b"); b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; });
      if (rodando) timer = setTimeout(function () { ir(atual + 1); }, TEMPO);
    }

    tabs.forEach(function (t, k) { t.addEventListener("click", function () { ir(k); }); });
    document.querySelectorAll("[data-vt]").forEach(function (b) {
      b.addEventListener("click", function () { ir(atual + (b.getAttribute("data-vt") === "next" ? 1 : -1)); });
    });
    pausa.addEventListener("click", function () {
      parado = !parado;
      pausa.setAttribute("aria-pressed", String(parado));
      pausa.setAttribute("aria-label", parado ? "Retomar a troca automática" : "Pausar a troca automática");
      relogio();
    });
    if (reduce) { pausa.setAttribute("aria-pressed", "true"); }
    trilho.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
    });
    var vitrine = trilho.closest(".vt-sec");
    vitrine.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { emCima = true; relogio(); } });
    vitrine.addEventListener("pointerleave", function () { emCima = false; relogio(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; relogio(); }, { threshold: 0.3 }).observe(trilho);
    }
    // Rolagem pelo dedo/trackpad: marca o slide que parou na frente
    var fim = 0;
    trilho.addEventListener("scroll", function () {
      clearTimeout(fim);
      fim = setTimeout(function () { marcar(maisPerto(trilho, slides, false)); }, 90);
    }, { passive: true });
    arrastar(trilho, function (dx) {
      var k = maisPerto(trilho, slides, false);
      if (k === atual && Math.abs(dx) > 60) k = atual + (dx < 0 ? 1 : -1);
      ir(k);
    });
    window.addEventListener("resize", function () { ir(atual, false); });
    marcar(0);
  }

  /* ---------- Como trabalhamos: etapas no carrossel ---------- */
  function initEtapas() {
    var trilho = document.getElementById("etapas-trilho");
    if (!trilho) return;
    var cards = Array.prototype.slice.call(trilho.querySelectorAll(".et-card"));
    var pontos = Array.prototype.slice.call(document.querySelectorAll("#etapas-pontos button"));
    var atual = -1, n = cards.length;

    function ir(i, suave) {
      i = Math.max(0, Math.min(n - 1, i));
      var c = cards[i];
      trilho.scrollTo({ left: c.offsetLeft - (trilho.clientWidth - c.clientWidth) / 2, behavior: suave === false || reduce ? "auto" : "smooth" });
      marcar(i);
    }
    function marcar(i) {
      if (i === atual) return;
      atual = i;
      cards.forEach(function (c, k) {
        c.classList.toggle("is-on", k === i);
        c.classList.toggle("is-past", k < i);
        c.querySelector(".et-next").tabIndex = k === i ? 0 : -1;
      });
      pontos.forEach(function (p, k) {
        p.setAttribute("aria-selected", String(k === i));
        p.classList.toggle("is-on", k === i);
        p.classList.toggle("is-past", k < i);
      });
      var et = document.getElementById("etapas");
      if (et) et.style.setProperty("--p", n > 1 ? (i / (n - 1)).toFixed(3) : 1);
    }

    pontos.forEach(function (p, k) { p.addEventListener("click", function () { ir(k); }); });
    cards.forEach(function (c, k) {
      c.addEventListener("click", function (e) { if (k !== atual && !e.target.closest("button")) ir(k); });
      c.querySelector(".et-next").addEventListener("click", function () { ir(+this.getAttribute("data-ir")); });
    });
    document.querySelectorAll("[data-et]").forEach(function (b) {
      b.addEventListener("click", function () { ir(atual + (b.getAttribute("data-et") === "next" ? 1 : -1)); });
    });
    trilho.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
    });
    var fim = 0;
    trilho.addEventListener("scroll", function () {
      clearTimeout(fim);
      fim = setTimeout(function () { marcar(maisPerto(trilho, cards, true)); }, 90);
    }, { passive: true });
    arrastar(trilho, function (dx) {
      var k = maisPerto(trilho, cards, true);
      if (k === atual && Math.abs(dx) > 60) k = atual + (dx < 0 ? 1 : -1);
      ir(k);
    });
    window.addEventListener("resize", function () { ir(atual, false); });
    // As ilustrações só animam com a seção na tela
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { trilho.classList.toggle("is-paused", !e[0].isIntersecting); }).observe(trilho);
    }
    marcar(0);
    requestAnimationFrame(function () { ir(0, false); });
  }

  /* ---------- Sobre: o número grande acompanha o princípio na tela ---------- */
  function initPrincipios() {
    var itens = Array.prototype.slice.call(document.querySelectorAll(".pr-item"));
    var big = document.getElementById("pr-big"), barra = document.getElementById("pr-barra");
    if (!itens.length || !big) return;
    function marcar(k) {
      itens.forEach(function (it, i) { it.classList.toggle("is-on", i === k); });
      if (big.textContent !== itens[k].getAttribute("data-n")) {
        big.classList.remove("is-troca"); void big.offsetWidth;
        big.textContent = itens[k].getAttribute("data-n");
        big.classList.add("is-troca");
      }
      if (barra) barra.style.transform = "scaleY(" + (itens.length > 1 ? (k + 1) / itens.length : 1) + ")";
    }
    marcar(0);
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) marcar(itens.indexOf(e.target)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    itens.forEach(function (it) { io.observe(it); });
  }

  /* ---------- Dúvidas: busca, temas e o chat do topo ---------- */
  // Busca sem acento e sem diferença de maiúsculas; o trecho encontrado fica marcado
  function semAcento(c) { return c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function marcarTermo(str, q) {
    if (!q) return text(str);
    var base = String(str), norm = base.split("").map(semAcento).join(""), out = "", i = 0, p;
    while ((p = norm.indexOf(q, i)) > -1) {
      out += esc(base.slice(i, p)) + "<mark>" + esc(base.slice(p, p + q.length)) + "</mark>";
      i = p + q.length;
    }
    return out + esc(base.slice(i));
  }

  function initDuvidas() {
    var box = document.getElementById("dv-lista");
    if (!box) return;
    var lista = (window.FT_FAQ || []).filter(function (f) { return !/^\s*\[/.test(f.resposta || ""); });
    var c = FT.contato || {};
    var total = document.getElementById("dv-total");
    if (total) total.textContent = lista.length + (lista.length === 1 ? " pergunta" : " perguntas");

    var temas = [];
    lista.forEach(function (f) { if (f.tema && temas.indexOf(f.tema) < 0) temas.push(f.tema); });
    var chips = document.getElementById("dv-temas");
    var tema = "";
    if (temas.length > 1) {
      chips.innerHTML = [""].concat(temas).map(function (t) {
        var nTema = t ? lista.filter(function (f) { return f.tema === t; }).length : lista.length;
        return '<button type="button" class="chip" data-t="' + esc(t) + '" aria-pressed="' + (t ? "false" : "true") + '">' + (t ? esc(t) : "Todas") + ' <span class="count">' + nTema + "</span></button>";
      }).join("");
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        tema = b.getAttribute("data-t");
        chips.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        mostrar();
      });
    } else chips.hidden = true;

    var campo = document.getElementById("dv-q"), status = document.getElementById("dv-status"), vazio = document.getElementById("dv-vazio");
    var rolou = false;
    function mostrar() {
      var q = semAcento((campo && campo.value || "").trim());
      var achadas = lista.filter(function (f) {
        if (tema && f.tema !== tema) return false;
        if (!q) return true;
        return (semAcento(f.pergunta) + " " + semAcento(f.resposta)).indexOf(q) > -1;
      });
      box.innerHTML = achadas.map(function (f, i) {
        return '<details class="faq-item"' + (i === 0 && (q || !tema) ? " open" : "") + '><summary><span>' + marcarTermo(f.pergunta, q) + '</span><span class="faq-plus" aria-hidden="true"></span></summary>' +
          '<div class="faq-answer"><p>' + marcarTermo(f.resposta, q) + (f.confirmar ? '<span class="ph">a confirmar</span>' : "") + "</p>" +
          (f.tema ? '<span class="dv-tag">' + esc(f.tema) + "</span>" : "") + "</div></details>";
      }).join("");
      vazio.hidden = achadas.length > 0;
      status.textContent = q || tema ? achadas.length + (achadas.length === 1 ? " pergunta" : " perguntas") + (q ? " para “" + campo.value.trim() + "”" : "") + (tema ? " em " + tema : "") : "";
    }
    // Uma resposta aberta por vez
    box.addEventListener("toggle", function (e) {
      if (!e.target.open) return;
      box.querySelectorAll("details[open]").forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
    // Enter na busca não recarrega a página
    var formBusca = campo && campo.form;
    if (formBusca) formBusca.addEventListener("submit", function (e) { e.preventDefault(); campo.blur(); });
    if (campo) {
      campo.addEventListener("input", function () {
        mostrar();
        // Na primeira busca, a lista sobe para a tela
        var sec = document.getElementById("duvidas");
        if (!rolou && sec && sec.getBoundingClientRect().top > window.innerHeight * 0.7) {
          rolou = true;
          sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }
      });
    }
    mostrar();

    var links = document.getElementById("dv-links");
    if (links) {
      var l = [];
      if (c.whatsapp) l.push('<a href="https://wa.me/' + esc(c.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
      if (c.email) l.push('<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>");
      links.innerHTML = l.length ? "Ou fale com a gente: " + l.join(" · ") : "";
      links.hidden = !l.length;
    }

    // Chat do topo: pergunta → digitando → primeira frase da resposta
    var p = document.getElementById("dv-p"), r = document.getElementById("dv-r");
    if (!p || !lista.length) return;
    var chat = p.parentNode, k = 0;
    // Primeira frase (ou as duas primeiras, se a primeira for curta como "Não.")
    function frase(t) {
      var m = String(t).match(/^.*?[.!?](\s|$)(.*?[.!?](\s|$))?/);
      if (!m) return t;
      return (m[0].split(/[.!?]/)[0].length < 20 ? m[0] : m[0].replace(m[2] || "", "")).trim();
    }
    function rodada() {
      var f = lista[k % Math.min(lista.length, 4)];
      k++;
      p.textContent = f.pergunta;
      r.textContent = frase(f.resposta);
      chat.classList.remove("is-resp", "is-ve");
      void chat.offsetWidth;
      chat.classList.add("is-ve");
      if (reduce) { chat.classList.add("is-resp"); return; }
      setTimeout(function () { chat.classList.add("is-resp"); }, 1500);
      setTimeout(rodada, 6500);
    }
    rodada();
  }

  /* ---------- Privacidade: progresso de leitura no sumário ---------- */
  function initLeitura() {
    var corpo = document.querySelector(".policy-body"), toc = document.querySelector(".toc-box");
    if (!corpo || !toc) return;
    var pedido = false;
    function atualizar() {
      pedido = false;
      var r = corpo.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.35 - r.top) / Math.max(1, r.height - vh * 0.5)));
      toc.style.setProperty("--lido", p.toFixed(3));
    }
    window.addEventListener("scroll", function () { if (!pedido) { pedido = true; requestAnimationFrame(atualizar); } }, { passive: true });
    atualizar();
  }

  /* ---------- Serviços: nomes flutuando no topo ---------- */
  function initNuvem() {
    var ul = document.getElementById("sv-nuvem");
    if (!ul) return;
    var lista = window.FT_SERVICOS || [];
    var t = document.getElementById("sv-total");
    if (t) t.textContent = lista.length + " frentes";
    ul.innerHTML = lista.map(function (x, i) {
      return '<li style="--b:' + (6 + (i % 3)) + "s;--bd:" + (-i * 0.8) + 's"><a href="' + FT.servicoUrl(x) + '" tabindex="-1"><i>' + pad(i + 1) + "</i>" + esc(x.nome) + "</a></li>";
    }).join("");
  }

  initNuvem();
  initVitrine();
  initEtapas();
  initPrincipios();
  initDuvidas();
  initLeitura();
  FT.initReveal();
})();
