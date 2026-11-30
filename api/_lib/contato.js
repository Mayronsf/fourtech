/*
 * Regras do formulário de contato: valida, monta os e-mails e envia pela Brevo.
 * Usado por api/contato.js (Vercel) e por server.js (desenvolvimento local).
 *
 * Variáveis de ambiente: veja .env.example.
 *
 * Defesas (nesta ordem): só JSON, mesma origem, corpo pequeno, armadilha de robô
 * (campo escondido + tempo mínimo de preenchimento), validação com lista fechada,
 * limite por IP, por destinatário da confirmação e geral. Nenhum dado do
 * formulário é gravado: ele só existe na memória durante o envio.
 */
"use strict";

var crypto = require("crypto");
var emails = require("./emails");

var BREVO_URL = "https://api.brevo.com/v3/smtp/email";
var MAX_CORPO = 16 * 1024;
var TEMPO_MINIMO = 2500; // ms entre abrir a página e enviar; robôs enviam na hora

// Mesma lista de js/home.js (SERVICOS). Valor fora dela é descartado.
var SERVICOS = ["Estratégia", "Site", "Landing page", "Sistema", "SaaS", "Dados/Dashboard", "Consultoria", "Automação", "UI & AI", "Motion"];

function env(nome, padrao) {
  var v = process.env[nome];
  return v === undefined || v === "" ? padrao : v;
}

function config() {
  return {
    apiKey: env("BREVO_API_KEY", ""),
    remetente: env("EMAIL_REMETENTE", ""),
    remetenteNome: env("EMAIL_REMETENTE_NOME", "FOURTECH"),
    equipe: env("EMAIL_EQUIPE", "").split(",").map(function (s) { return s.trim(); }).filter(Boolean),
    confirmacao: env("ENVIAR_CONFIRMACAO", "true") !== "false",
    site: env("SITE_URL", ""),
    logoUrl: env("LOGO_URL", ""),
    iconeUrl: env("ICONE_URL", ""),
    whatsapp: env("WHATSAPP_EMPRESA", ""),
    cidade: "Recife – PE",
    redes: [
      { nome: "Instagram", url: "https://www.instagram.com/fourtechsl/" },
      { nome: "LinkedIn", url: "https://www.linkedin.com/company/fourtechsolucoes/" }
    ]
  };
}

/* ---------- Requisição: tipo, origem e tamanho ---------- */
// meta = { contentType, origin, host, tamanho }
function conferirRequisicao(meta) {
  meta = meta || {};
  if (!/^application\/json\b/i.test(meta.contentType || "")) {
    return { status: 415, body: { ok: false, erro: "Formato não aceito." } };
  }
  if (Number(meta.tamanho) > MAX_CORPO) {
    return { status: 413, body: { ok: false, erro: "Mensagem grande demais." } };
  }
  // Navegadores sempre mandam Origin num POST via fetch. Se vier de outro site, recusa.
  if (meta.origin) {
    var permitidos = [meta.host];
    var site = env("SITE_URL", "");
    try { if (site) permitidos.push(new URL(site).host); } catch (e) { /* SITE_URL inválido: ignora */ }
    var origem;
    try { origem = new URL(meta.origin).host; } catch (e) { origem = ""; }
    if (!origem || permitidos.indexOf(origem) === -1) {
      return { status: 403, body: { ok: false, erro: "Origem não permitida." } };
    }
  }
  return null;
}

/* ---------- Validação ---------- */
var EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

// Texto livre: tira caracteres de controle, mantém quebras de linha
function texto(v, max) {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";
}
// Campo de uma linha: também tira quebras e tabs (vão para assunto e cabeçalhos)
function linha(v, max) {
  return texto(v, max * 2).replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").slice(0, max);
}

function validar(b) {
  b = b && typeof b === "object" && !Array.isArray(b) ? b : {};
  var d = {
    nome: linha(b.nome, 120),
    empresa: linha(b.empresa, 120),
    whatsapp: linha(b.whatsapp, 30),
    email: linha(b.email, 160).toLowerCase(),
    servicos: (Array.isArray(b.servicos) ? b.servicos : []).filter(function (s) { return SERVICOS.indexOf(s) !== -1; })
      .filter(function (s, i, a) { return a.indexOf(s) === i; }),
    investimento: linha(b.investimento, 60),
    detalhes: texto(b.detalhes, 4000),
    recebidoEm: new Date().toLocaleString("pt-BR", { timeZone: "America/Recife", dateStyle: "short", timeStyle: "short" })
  };
  var erros = {};
  if (!d.nome) erros.nome = "Diga como podemos te chamar.";
  var dig = d.whatsapp.replace(/\D/g, "").length;
  if (dig < 10 || dig > 13 || /[^\d\s()+.-]/.test(d.whatsapp)) erros.whatsapp = "Informe o WhatsApp com DDD.";
  if (d.email && !EMAIL_RE.test(d.email)) erros.email = "Confira o e-mail.";
  if (b.lgpd !== true) erros.lgpd = "Autorize o uso dos dados para este contato.";
  var rapido = typeof b.t !== "number" || !isFinite(b.t) || b.t < TEMPO_MINIMO;
  return { dados: d, erros: erros, robo: !!texto(b.site, 200) || rapido };
}

/* ---------- Limites ---------- */
// Com UPSTASH_REDIS_REST_URL/TOKEN no ambiente, o limite vale para todas as instâncias e
// sobrevive ao "esfriar" da função. Sem eles (ou se o Redis falhar), cada instância conta na memória.
// IP e e-mail nunca vão crus para o Redis: viram um hash com sal (LIMITE_SAL).
function hash(s) {
  return crypto.createHmac("sha256", env("LIMITE_SAL", "fourtech")).update(String(s)).digest("hex").slice(0, 32);
}

async function contarRedis(nome, chave, janela) {
  var url = env("UPSTASH_REDIS_REST_URL", ""), token = env("UPSTASH_REDIS_REST_TOKEN", "");
  if (!url || !token) return null;
  var k = "ft:limite:" + nome + ":" + hash(chave);
  try {
    var r = await fetch(url.replace(/\/$/, "") + "/pipeline", {
      method: "POST",
      headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify([["INCR", k], ["PEXPIRE", k, String(janela), "NX"]]),
      signal: AbortSignal.timeout(2000)
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    var n = (await r.json())[0].result;
    return typeof n === "number" ? n : null;
  } catch (e) {
    console.error("[contato] Limite persistente indisponível, usando o da memória:", e.message);
    return null;
  }
}

function limitador(nome, janela, maximo) {
  var mapa = new Map();
  function memoria(chave) {
    var agora = Date.now();
    var lista = (mapa.get(chave) || []).filter(function (t) { return agora - t < janela; });
    if (lista.length >= maximo) { mapa.set(chave, lista); return true; }
    lista.push(agora);
    mapa.set(chave, lista);
    if (mapa.size > 5000) mapa.clear();
    return false;
  }
  // Devolve true quando passou do limite
  return async function (chave) {
    var n = await contarRedis(nome, chave, janela);
    return n === null ? memoria(chave) : n > maximo;
  };
}
var porIp = limitador("ip", 10 * 60 * 1000, 5);                // 5 envios a cada 10 min por IP
var porDestino = limitador("destino", 24 * 60 * 60 * 1000, 2); // 2 confirmações por dia para o mesmo e-mail
var geral = limitador("geral", 10 * 60 * 1000, 60);            // teto geral, protege a cota da Brevo

/* ---------- Brevo ---------- */
async function enviarBrevo(cfg, para, email, responderPara) {
  var corpo = {
    sender: { name: cfg.remetenteNome, email: cfg.remetente },
    to: para,
    subject: email.assunto,
    htmlContent: email.html,
    textContent: email.texto,
    tags: ["site-contato"]
  };
  if (responderPara && responderPara.email) corpo.replyTo = responderPara;

  var r = await fetch(BREVO_URL, {
    method: "POST",
    headers: { "api-key": cfg.apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(corpo),
    signal: AbortSignal.timeout(10000)
  });
  // Só o status vai para o log: a resposta da Brevo pode repetir o e-mail do destinatário
  if (!r.ok) throw new Error("Brevo " + r.status);
  return r.json().catch(function () { return {}; });
}

/* ---------- Entrada única ---------- */
// Devolve { status, body } para quem chamou transformar em resposta HTTP.
async function processar(body, ip, meta) {
  var recusa = conferirRequisicao(meta);
  if (recusa) return recusa;

  var cfg = config();
  if (!cfg.apiKey || !cfg.remetente || !cfg.equipe.length) {
    console.error("[contato] Faltam BREVO_API_KEY, EMAIL_REMETENTE ou EMAIL_EQUIPE nas variáveis de ambiente.");
    return { status: 503, body: { ok: false, erro: "O envio por e-mail ainda não foi configurado." } };
  }

  var v = validar(body);
  // Robô: finge que deu certo e não envia nada
  if (v.robo) return { status: 200, body: { ok: true } };
  if (Object.keys(v.erros).length) return { status: 422, body: { ok: false, erro: "Confira os campos destacados.", campos: v.erros } };
  if (await porIp(ip || "?") || await geral("*")) return { status: 429, body: { ok: false, erro: "Muitas mensagens em pouco tempo. Tente de novo em alguns minutos." } };

  var d = v.dados;
  try {
    await enviarBrevo(cfg, cfg.equipe.map(function (e) { return { email: e }; }), emails.emailEquipe(d, cfg),
      d.email ? { email: d.email, name: d.nome } : null);
  } catch (err) {
    console.error("[contato] Falha ao enviar para a equipe:", err.message);
    return { status: 502, body: { ok: false, erro: "Não conseguimos enviar agora. Tente de novo ou fale com a gente pelo WhatsApp." } };
  }

  var confirmado = false;
  if (cfg.confirmacao && d.email && !(await porDestino(d.email))) {
    try {
      await enviarBrevo(cfg, [{ email: d.email }], emails.emailCliente(d, cfg), { email: cfg.equipe[0], name: cfg.remetenteNome });
      confirmado = true;
    } catch (err) {
      // A equipe já recebeu o contato: falha na confirmação não deve virar erro para a pessoa
      console.error("[contato] Falha ao enviar a confirmação:", err.message);
    }
  }
  return { status: 200, body: { ok: true, confirmacao: confirmado } };
}

// Dados de exemplo para pré-visualizar os modelos sem enviar nada
function exemplo() {
  return validar({
    nome: "Marina Albuquerque", empresa: "Padaria Boa Massa", whatsapp: "(81) 99876-5432", email: "marina@boamassa.com.br",
    servicos: ["Sistema", "Automação"], investimento: "R$ 10 mil a R$ 30 mil",
    detalhes: "Hoje controlamos os pedidos das 3 lojas numa planilha e perdemos tempo conferindo tudo à mão.\nQueremos um painel único.",
    lgpd: true, t: 60000
  }).dados;
}

module.exports = { processar: processar, config: config, exemplo: exemplo, emails: emails, MAX_CORPO: MAX_CORPO };
