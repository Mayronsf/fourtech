/*
 * POST /api/contato — função serverless (Vercel detecta a pasta api/ sozinha).
 * Recebe o formulário em JSON e envia os e-mails pela Brevo.
 */
"use strict";

var contato = require("./_lib/contato");

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, erro: "Método não permitido." });
  }
  var body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  // Na Vercel, x-real-ip é preenchido pela própria plataforma (o visitante não consegue forjar)
  var ip = String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    (req.socket && req.socket.remoteAddress);
  var r = await contato.processar(body, ip, {
    contentType: req.headers["content-type"],
    origin: req.headers.origin,
    host: req.headers["x-forwarded-host"] || req.headers.host,
    tamanho: req.headers["content-length"]
  });
  res.status(r.status).json(r.body);
};
