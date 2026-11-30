/*
 * Servidor de desenvolvimento: serve o site e o POST /api/contato, sem dependências.
 *   npm run dev            → http://localhost:8080
 *   PORT=3000 npm run dev  → outra porta
 *
 * Pré-visualizar os e-mails sem enviar nada:
 *   http://localhost:8080/__email/equipe
 *   http://localhost:8080/__email/cliente
 *
 * Em produção (Vercel) este arquivo não é usado: lá a pasta api/ vira função serverless.
 */
"use strict";

var http = require("http");
var fs = require("fs");
var path = require("path");

try { process.loadEnvFile(path.join(__dirname, ".env")); } catch (e) { /* sem .env: usa o ambiente */ }

var contato = require("./api/_lib/contato");
var RAIZ = __dirname;
var PORTA = Number(process.env.PORT) || 8080;

var TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2"
};
// Nunca servir segredos, código do servidor nem arquivos de trabalho (mesma regra do .vercelignore)
var BLOQUEADOS = /^\/(\.|api\/|server\.js|package(-lock)?\.json|vercel\.json|node_modules)|\.md$/i;

// Mesmos cabeçalhos de segurança da produção (vercel.json), para o CSP quebrar aqui antes de quebrar lá.
// HSTS e upgrade-insecure-requests ficam de fora: localhost é http.
var SEGURANCA = {};
try {
  JSON.parse(fs.readFileSync(path.join(RAIZ, "vercel.json"), "utf8")).headers
    .filter(function (h) { return h.source === "/(.*)"; })
    .forEach(function (h) { h.headers.forEach(function (x) { SEGURANCA[x.key] = x.value; }); });
  delete SEGURANCA["Strict-Transport-Security"];
  if (SEGURANCA["Content-Security-Policy"]) SEGURANCA["Content-Security-Policy"] = SEGURANCA["Content-Security-Policy"].replace(/;\s*upgrade-insecure-requests/, "");
} catch (e) { console.log("Aviso: não consegui ler os cabeçalhos do vercel.json:", e.message); }

function cabecalhos(extra) { return Object.assign({}, SEGURANCA, extra); }

function json(res, status, obj) {
  res.writeHead(status, cabecalhos({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }));
  res.end(JSON.stringify(obj));
}

function lerCorpo(req) {
  return new Promise(function (ok, falha) {
    var partes = [], total = 0;
    req.on("data", function (c) { total += c.length; if (total > contato.MAX_CORPO) { falha(new Error("grande demais")); req.destroy(); } else partes.push(c); });
    req.on("end", function () { ok(Buffer.concat(partes).toString("utf8")); });
    req.on("error", falha);
  });
}

function arquivo(res, caminho, status) {
  var tipo = TIPOS[path.extname(caminho).toLowerCase()] || "application/octet-stream";
  res.writeHead(status || 200, cabecalhos({ "content-type": tipo, "cache-control": "no-cache" }));
  fs.createReadStream(caminho).pipe(res);
}

http.createServer(async function (req, res) {
  var url = new URL(req.url, "http://localhost");
  var rota;
  try { rota = decodeURIComponent(url.pathname); } catch (e) { return arquivo(res, path.join(RAIZ, "404.html"), 404); }

  if (rota === "/api/contato") {
    if (req.method !== "POST") return json(res, 405, { ok: false, erro: "Método não permitido." });
    var body = null, bruto;
    if (Number(req.headers["content-length"]) > contato.MAX_CORPO) { res.setHeader("connection", "close"); return json(res, 413, { ok: false, erro: "Mensagem grande demais." }); }
    try { bruto = await lerCorpo(req); } catch (e) { return json(res, 413, { ok: false, erro: "Mensagem grande demais." }); }
    try { body = JSON.parse(bruto); } catch (e) { /* corpo inválido: a validação responde */ }
    var r = await contato.processar(body, req.socket.remoteAddress, {
      contentType: req.headers["content-type"], origin: req.headers.origin, host: req.headers.host, tamanho: req.headers["content-length"]
    });
    console.log("[contato]", r.status, JSON.stringify(r.body));
    return json(res, r.status, r.body);
  }

  var prev = rota.match(/^\/__email\/(equipe|cliente)$/);
  if (prev) {
    // Na prévia o navegador alcança o localhost, então usa os PNGs locais se não houver URL pública
    var cfgPrev = contato.config();
    cfgPrev.logoUrl = cfgPrev.logoUrl || "/assets/email/logo-fourtech-email.png";
    cfgPrev.iconeUrl = cfgPrev.iconeUrl || "/assets/email/icone-fourtech-email.png";
    var e = contato.emails[prev[1] === "equipe" ? "emailEquipe" : "emailCliente"](contato.exemplo(), cfgPrev);
    // Prévia de e-mail: sem o CSP do site (os modelos usam estilos e imagens como um cliente de e-mail)
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "x-content-type-options": "nosniff" });
    return res.end(e.html);
  }

  // No Windows "server.js." e "server.js::$DATA" abrem o mesmo arquivo que "server.js": recusa esses truques
  if (BLOQUEADOS.test(rota) || /[:\0]|[.\s]$/.test(rota)) return arquivo(res, path.join(RAIZ, "404.html"), 404);
  var alvo = path.normalize(path.join(RAIZ, rota === "/" ? "index.html" : rota === "/links" ? "links.html" : rota));
  if (alvo !== RAIZ && !alvo.startsWith(RAIZ + path.sep)) return arquivo(res, path.join(RAIZ, "404.html"), 404);
  fs.stat(alvo, function (err, st) {
    if (!err && st.isDirectory()) alvo = path.join(alvo, "index.html");
    fs.access(alvo, fs.constants.R_OK, function (err2) {
      if (err2) return arquivo(res, path.join(RAIZ, "404.html"), 404);
      arquivo(res, alvo);
    });
  });
}).listen(PORTA, function () {
  var cfg = contato.config();
  console.log("FOURTECH em http://localhost:" + PORTA);
  console.log("Prévia dos e-mails: /__email/equipe e /__email/cliente");
  if (!cfg.apiKey) console.log("Aviso: BREVO_API_KEY vazio no .env — o formulário vai responder 503.");
});
