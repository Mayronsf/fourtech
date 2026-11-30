/* FOURTECH v2 — página de links da bio (links.html) */
(function () {
  "use strict";

  var c = window.FT_CONTATO || {};
  var projetos = window.FT_PROJETOS || [];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[x]; }); }
  function usuario(url) { var m = String(url || "").match(/(?:instagram\.com|tiktok\.com)\/(@?[\w.]+)/); return m ? (m[1][0] === "@" ? m[1] : "@" + m[1]) : ""; }

  var I = {
    agendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M9 15.5l2 2 4-4"/>',
    site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    whats: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/><path d="M9 9.5c.3 2 2.2 4.2 4.6 4.8l1.1-1.2 1.8.8c-.2 1-1.2 1.8-2.2 1.6-3.3-.6-6-3.2-6.6-6.5-.2-1 .6-2 1.6-2.2l.8 1.8z" stroke-width="1.2"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 13c0-1.5 1-2.5 2.4-2.5s2.1 1 2.1 2.5v3.5"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + "</svg>"; }

  // Canais: só aparecem os que estiverem preenchidos em data/contato.js (o site sempre aparece)
  var dominio = c.siteExibicao || location.host.replace(/^www\./, "") || "fourtech";
  var canais = [
    { k: "agendar", t: "Consultoria", v: "Agendar uma conversa", href: "agendar.html", interno: true },
    { k: "site", t: "Site", v: dominio, href: "index.html", interno: true },
    c.whatsapp && { k: "whats", t: "WhatsApp", v: c.whatsappExibicao || "Fale com os sócios", href: "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent("Olá! Vim pelo Instagram da FOURTECH e quero conversar sobre um projeto.") },
    c.instagram && { k: "instagram", t: "Instagram", v: c.instagramUsuario || usuario(c.instagram), href: c.instagram },
    c.tiktok && { k: "tiktok", t: "TikTok", v: c.tiktokUsuario || usuario(c.tiktok), href: c.tiktok },
    c.linkedin && { k: "linkedin", t: "LinkedIn", v: "FOURTECH", href: c.linkedin },
    c.email && { k: "email", t: "E-mail", v: c.email, href: "mailto:" + c.email, interno: true }
  ].filter(Boolean);

  document.getElementById("lk-canais").innerHTML = canais.map(function (x, i) {
    return '<li class="lk-ent" style="--i:' + (6 + i) + '"><a class="lk-canal lk-canal--' + x.k + '" href="' + esc(x.href) + '"' + (x.interno ? "" : ' target="_blank" rel="noopener"') + ">" +
      '<span class="lk-ic">' + ic(x.k) + "</span>" +
      '<span class="lk-txt"><small>' + esc(x.t) + "</small><b>" + esc(x.v) + "</b></span>" +
      '<svg class="lk-seta" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-out"/></svg></a></li>';
  }).join("");

  // Projeto em destaque (destaque: true em data/projetos.js), com o vídeo dele quando houver
  var d = projetos.filter(function (p) { return p.destaque; })[0] || projetos[0];
  if (d && d.imagem) {
    var a = document.getElementById("lk-dest");
    a.href = "projeto.html?id=" + encodeURIComponent(d.id);
    a.style.setProperty("--cor", d.cor || "#0B2A8A");
    var video = d.videoCelular || d.video;
    a.innerHTML =
      '<span class="lk-dest-media"><img src="' + esc(d.imagem) + '" alt="" width="1600" height="900" loading="lazy" decoding="async">' +
        (video && !reduce ? '<video muted loop playsinline preload="none" data-src="' + esc(video) + '" aria-hidden="true"></video>' : "") + "</span>" +
      '<span class="lk-dest-info"><small>' + esc((d.tags || [])[0] || "Projeto") + "</small>" +
        "<b>" + esc(String(d.nome).replace(/^\[|\]$/g, "")) + "</b>" +
        "<span>" + esc(String(d.resumo || "").replace(/^\[|\]$/g, "")) + "</span>" +
        '<em>Ver projeto <svg viewBox="0 0 20 20" aria-hidden="true"><use href="#i-arrow"/></svg></em></span>';
    document.getElementById("lk-dest-bloco").hidden = false;
    var v = a.querySelector("video");
    if (v && "IntersectionObserver" in window && !(navigator.connection && navigator.connection.saveData)) {
      new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) {
          if (!v.src) { v.src = v.getAttribute("data-src"); v.addEventListener("playing", function () { v.classList.add("is-playing"); }, { once: true }); }
          var pl = v.play(); if (pl && pl.catch) pl.catch(function () {});
        } else v.pause();
      }, { threshold: 0.3 }).observe(v);
    }
  }

  // O F em 3D: mesmo módulo do site, carregado depois da página pronta
  var vaga = document.getElementById("lk-f");
  var ok = !reduce && !(navigator.connection && navigator.connection.saveData);
  if (ok) {
    try {
      var cv = document.createElement("canvas"), gl = cv.getContext("webgl2") || cv.getContext("webgl");
      var lose = gl && gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      ok = !!gl;
    } catch (e) { ok = false; }
  }
  if (ok) {
    vaga.classList.add("is-3d");
    import(new URL("js/simbolo-3d.js", document.baseURI).href).then(function (m) {
      m.montar(vaga, {
        tema: "claro", entrada: "tempo",
        aoPronto: function () { vaga.classList.add("has-3d"); },
        aoFalhar: function () { vaga.classList.remove("is-3d", "has-3d"); }
      });
    }).catch(function () { vaga.classList.remove("is-3d"); });
  }
})();
