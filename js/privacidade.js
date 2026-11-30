/*
 * Política de Privacidade: preenche os dados da empresa (FT_EMPRESA, em data/contato.js),
 * marca o que falta como [A DEFINIR: ...], controla o modo rascunho e o sumário.
 */
(function () {
  "use strict";

  var empresa = window.FT_EMPRESA || {};
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  // Campos que precisam estar preenchidos para a página sair do rascunho
  var OBRIGATORIOS = ["razaoSocial", "emailContato", "encarregado.nome", "encarregado.email",
    "prazoRetencao", "prazoResposta", "hospedagem", "provedorEmail", "revisaoJuridica", "ultimaAtualizacao"];

  function valor(caminho) {
    return caminho.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, empresa);
  }
  function vazio(v) {
    if (Array.isArray(v)) return !v.filter(Boolean).length;
    return v === undefined || v === null || v === false || String(v).trim() === "";
  }
  function dataPorExtenso(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    return m ? Number(m[3]) + " de " + MESES[Number(m[2]) - 1] + " de " + m[1] : "";
  }

  /* ---------- Campos ---------- */
  // Linhas opcionais: data-opcional="caminho" some quando o valor está vazio
  document.querySelectorAll("[data-opcional]").forEach(function (el) {
    if (vazio(valor(el.getAttribute("data-opcional")))) el.remove();
  });

  document.querySelectorAll("[data-campo]").forEach(function (el) {
    var v = valor(el.getAttribute("data-campo"));
    if (el.tagName === "TIME") {
      var extenso = dataPorExtenso(v);
      if (extenso) { el.setAttribute("datetime", v); v = extenso; } else v = "";
    }
    if (vazio(v)) {
      el.textContent = "[A DEFINIR: " + el.getAttribute("data-rotulo") + "]";
      el.classList.add("todo");
      return;
    }
    el.classList.remove("todo");
    if (el.getAttribute("data-tipo") === "email") {
      var a = document.createElement("a");
      a.href = "mailto:" + v;
      a.textContent = v;
      el.replaceChildren(a);
    } else {
      el.textContent = v;
    }
  });

  // Marcas que dependem de uma condição: data-se="!revisaoJuridica" some quando revisaoJuridica é true
  document.querySelectorAll("[data-se]").forEach(function (el) {
    var cond = el.getAttribute("data-se"), neg = cond.charAt(0) === "!";
    var v = !vazio(valor(neg ? cond.slice(1) : cond));
    if (neg ? v : !v) el.remove();
  });

  /* ---------- Rascunho ---------- */
  var faltam = OBRIGATORIOS.filter(function (c) { return vazio(valor(c)); });
  var faixa = document.getElementById("rascunho");
  if (!faltam.length) {
    if (faixa) faixa.remove();
    var noindex = document.getElementById("meta-noindex");
    if (noindex) noindex.remove();
  } else {
    var total = document.getElementById("rascunho-total");
    var marcas = document.querySelectorAll(".policy-body .todo").length;
    if (total && marcas) total.textContent = marcas + (marcas === 1 ? " ponto marcado" : " pontos marcados") + " em destaque abaixo.";
  }

  /* ---------- Sumário ---------- */
  var sumario = document.getElementById("sumario");
  var largo = window.matchMedia("(min-width: 1080px)");
  function ajustar() { if (sumario) sumario.open = largo.matches; }
  ajustar();
  largo.addEventListener("change", ajustar);
  // No celular, escolher um item fecha o sumário
  if (sumario) sumario.addEventListener("click", function (e) {
    if (e.target.closest("a") && !largo.matches) sumario.open = false;
  });

  // Destaca no sumário a seção que está sendo lida
  var links = {};
  document.querySelectorAll(".toc a[href^='#']").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var titulos = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window && titulos.length) {
    var atual = null;
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) atual = en.target.id; });
      if (!atual) return;
      Object.keys(links).forEach(function (id) {
        if (id === atual) links[id].setAttribute("aria-current", "true");
        else links[id].removeAttribute("aria-current");
      });
    }, { rootMargin: "-90px 0px -65% 0px" });
    titulos.forEach(function (t) { io.observe(t); });
  }
})();
