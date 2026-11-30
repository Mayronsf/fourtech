/*
 * Modelos dos e-mails do formulário de contato, na identidade da FOURTECH.
 *
 * E-mail é HTML de 2005: tabelas, estilos inline e fontes do sistema. Geist não carrega
 * na maioria dos clientes (Gmail, Outlook), então cai para Helvetica/Arial.
 * Cores iguais aos tokens de css/style.css.
 */
"use strict";

var C = {
  dark: "#07090F",
  dark2: "#11141B",
  paper: "#FAF8F6",
  white: "#FFFFFF",
  ink: "#0A0B0D",
  ink2: "#4A4C52",
  ink3: "#6F7177",
  line: "#E6E4E0",
  onDark2: "#A3A7B0",
  blue: "#1A63F0",
  sky: "#4CC9FA"
};
var FONT = "'Geist','Helvetica Neue',Helvetica,Arial,sans-serif";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function nl2br(s) { return esc(s).replace(/\r?\n/g, "<br>"); }
function primeiroNome(nome) { return String(nome).trim().split(/\s+/)[0]; }
// Na confirmação o nome vai para um endereço que qualquer um pode digitar: só entra se
// parecer um nome (letras, até 30), para o e-mail não carregar link ou texto de terceiros.
function nomeSeguro(nome) {
  var n = primeiroNome(nome);
  return /^[A-Za-zÀ-ÖØ-öø-ÿ'-]{1,30}$/.test(n) ? n : "";
}

// Imagens só aparecem com endereço público (o Gmail não busca nada em localhost).
// Ordem: LOGO_URL/ICONE_URL do .env → SITE_URL/assets/email/ → sem imagem (letreiro em texto).
function publico(url) { return url && !/localhost|127\.0\.0\.1|SEU-DOMINIO/i.test(url) ? url : ""; }
function imagens(o) {
  var base = publico(o.site) ? o.site.replace(/\/$/, "") + "/assets/email/" : "";
  return {
    logo: publico(o.logoUrl) || (base && base + "logo-fourtech-email.png"),
    icone: publico(o.iconeUrl) || (base && base + "icone-fourtech-email.png")
  };
}

function botao(href, texto, tipo) {
  var bg = tipo === "linha" ? C.white : C.blue;
  var cor = tipo === "linha" ? C.ink : C.white;
  var borda = tipo === "linha" ? C.line : C.blue;
  return '<a href="' + esc(href) + '" target="_blank" style="display:inline-block;background:' + bg + ";color:" + cor +
    ";border:1px solid " + borda + ";border-radius:999px;padding:13px 24px;font-family:" + FONT +
    ';font-size:15px;font-weight:500;line-height:1;text-decoration:none;margin:0 8px 8px 0">' + esc(texto) + "</a>";
}

function linhaDado(rotulo, valor) {
  if (!valor) return "";
  return '<tr><td style="padding:12px 0;border-top:1px solid ' + C.line + ";width:140px;vertical-align:top;font-family:" + FONT +
    ";font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:" + C.ink3 + '">' + esc(rotulo) + "</td>" +
    '<td style="padding:12px 0;border-top:1px solid ' + C.line + ";vertical-align:top;font-family:" + FONT +
    ";font-size:15px;line-height:1.5;color:" + C.ink + '">' + valor + "</td></tr>";
}

function tabelaDados(d) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">' +
    linhaDado("Nome", esc(d.nome)) +
    linhaDado("Empresa", esc(d.empresa)) +
    linhaDado("WhatsApp", esc(d.whatsapp)) +
    linhaDado("E-mail", d.email ? '<a href="mailto:' + esc(d.email) + '" style="color:' + C.blue + ';text-decoration:none">' + esc(d.email) + "</a>" : "") +
    linhaDado("Serviços", d.servicos.length ? esc(d.servicos.join(" · ")) : "") +
    linhaDado("Investimento", esc(d.investimento)) +
    "</table>";
}

function blocoDetalhes(d, titulo) {
  if (!d.detalhes) return "";
  return '<p style="margin:28px 0 10px;font-family:' + FONT + ";font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:" + C.ink3 + '">' + esc(titulo) + "</p>" +
    '<div style="background:' + C.paper + ";border-radius:8px;padding:18px 20px;font-family:" + FONT + ";font-size:15px;line-height:1.6;color:" + C.ink2 + '">' + nl2br(d.detalhes) + "</div>";
}

/* Moldura comum: faixa escura com a marca, cartão branco, rodapé escuro. */
function layout(o) {
  var img = imagens(o);
  // Logo em PNG 3x (703×120) exibido a 234×40; sem imagem, o letreiro vira texto
  var marca = img.logo
    ? '<img src="' + esc(img.logo) + '" width="234" height="40" alt="FOURTECH · Soluções em produtos digitais" style="display:block;width:234px;height:40px;border:0;outline:none;color:' + C.white + ";font-family:" + FONT + ';font-size:17px;font-weight:600;letter-spacing:.14em">'
    : '<span style="font-family:' + FONT + ";font-size:17px;font-weight:600;letter-spacing:.24em;color:" + C.white + '">FOURTECH</span><br>' +
      '<span style="font-family:' + FONT + ";font-size:9px;font-weight:500;letter-spacing:.28em;color:" + C.onDark2 + '">SOLUÇÕES EM PRODUTOS DIGITAIS</span>';
  var selo = img.icone
    ? '<img src="' + esc(img.icone) + '" width="24" height="24" alt="" style="display:block;width:24px;height:24px;border:0;margin:0 0 14px">'
    : "";
  var redes = (o.redes || []).filter(function (r) { return r.url; }).map(function (r) {
    return '<a href="' + esc(r.url) + '" target="_blank" style="color:' + C.sky + ';text-decoration:none">' + esc(r.nome) + "</a>";
  }).join(' &nbsp;·&nbsp; ');

  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">' +
    "<title>" + esc(o.titulo) + "</title>" +
    "<style>@media (max-width:620px){.ft-pad{padding-left:24px!important;padding-right:24px!important}.ft-h1{font-size:26px!important}}</style>" +
    '</head><body style="margin:0;padding:0;background:' + C.paper + '">' +
    // Pré-cabeçalho: o texto que aparece ao lado do assunto na caixa de entrada
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">' + esc(o.preheader) + "&#847;&zwnj;&nbsp;".repeat(40) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:' + C.paper + '"><tr><td align="center" style="padding:32px 12px">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:separate">' +

    // Cabeçalho
    '<tr><td class="ft-pad" style="background:' + C.dark + ';border-radius:12px 12px 0 0;padding:28px 40px 40px">' +
    '<div style="margin:0 0 36px">' + marca + "</div>" +
    '<p style="margin:0 0 14px;font-family:' + FONT + ";font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:" + C.sky + '">' + esc(o.rotulo) + "</p>" +
    '<h1 class="ft-h1" style="margin:0;font-family:' + FONT + ";font-size:32px;line-height:1.15;font-weight:600;letter-spacing:-.02em;color:" + C.white + '">' + esc(o.titulo) + "</h1>" +
    (o.subtitulo ? '<p style="margin:14px 0 0;font-family:' + FONT + ";font-size:16px;line-height:1.55;color:" + C.onDark2 + '">' + esc(o.subtitulo) + "</p>" : "") +
    // Faixa azul → céu, o mesmo degradê do "F"
    '</td></tr><tr><td style="height:4px;line-height:4px;font-size:0;background:' + C.blue + ";background-image:linear-gradient(90deg," + C.blue + "," + C.sky + ')">&nbsp;</td></tr>' +

    // Corpo
    '<tr><td class="ft-pad" style="background:' + C.white + ';padding:36px 40px 40px">' + o.corpo + "</td></tr>" +

    // Rodapé
    '<tr><td class="ft-pad" style="background:' + C.dark2 + ";border-radius:0 0 12px 12px;padding:28px 40px;font-family:" + FONT + ";font-size:13px;line-height:1.7;color:" + C.onDark2 + '">' +
    selo +
    '<span style="color:' + C.white + ';font-weight:600;letter-spacing:.12em">FOURTECH</span> &nbsp;·&nbsp; Soluções em produtos digitais<br>' +
    esc(o.cidade || "Recife – PE") + (o.site && !/SEU-DOMINIO/.test(o.site) ? ' &nbsp;·&nbsp; <a href="' + esc(o.site) + '" target="_blank" style="color:' + C.sky + ';text-decoration:none">' + esc(o.site.replace(/^https?:\/\//, "").replace(/\/$/, "")) + "</a>" : "") +
    (redes ? "<br>" + redes : "") +
    (o.notaRodape ? '<p style="margin:16px 0 0;font-size:12px;color:' + C.ink3 + '">' + o.notaRodape + "</p>" : "") +
    "</td></tr>" +

    "</table></td></tr></table></body></html>";
}

/* ---------- 1. Aviso para a equipe ---------- */
function emailEquipe(d, cfg) {
  var digitos = d.whatsapp.replace(/\D/g, "");
  var wa = "https://wa.me/" + (digitos.length <= 11 ? "55" + digitos : digitos) +
    "?text=" + encodeURIComponent("Olá, " + primeiroNome(d.nome) + "! Aqui é da FOURTECH. Recebemos seu contato pelo site.");
  var botoes = botao(wa, "Responder no WhatsApp") +
    (d.email ? botao("mailto:" + d.email + "?subject=" + encodeURIComponent("Sua consultoria com a FOURTECH"), "Responder por e-mail", "linha") : "");

  var corpo = tabelaDados(d) + blocoDetalhes(d, "Sobre o projeto") +
    '<div style="margin-top:32px">' + botoes + "</div>" +
    '<p style="margin:20px 0 0;font-family:' + FONT + ";font-size:13px;line-height:1.6;color:" + C.ink3 + '">Enviado pelo formulário do site em ' + esc(d.recebidoEm) +
    ". A pessoa autorizou o uso destes dados apenas para responder a este contato (LGPD).</p>";

  return {
    assunto: "Nova consultoria: " + d.nome + (d.empresa ? " · " + d.empresa : ""),
    html: layout({
      site: cfg.site, cidade: cfg.cidade, redes: cfg.redes, logoUrl: cfg.logoUrl, iconeUrl: cfg.iconeUrl,
      rotulo: "Novo contato pelo site",
      titulo: d.nome + (d.empresa ? ", " + d.empresa : ""),
      subtitulo: d.servicos.length ? "Procura: " + d.servicos.join(", ") + "." : "Quer agendar uma consultoria.",
      preheader: (d.servicos.length ? d.servicos.join(", ") + ". " : "") + (d.detalhes || "Novo pedido de consultoria pelo site.").slice(0, 120),
      corpo: corpo
    }),
    texto: [
      "Novo contato pelo site da FOURTECH", "",
      "Nome: " + d.nome,
      d.empresa ? "Empresa: " + d.empresa : "",
      "WhatsApp: " + d.whatsapp,
      d.email ? "E-mail: " + d.email : "",
      d.servicos.length ? "Serviços: " + d.servicos.join(", ") : "",
      d.investimento ? "Investimento: " + d.investimento : "",
      d.detalhes ? "\nSobre o projeto:\n" + d.detalhes : "",
      "", "Responder no WhatsApp: " + wa,
      "Recebido em " + d.recebidoEm
    ].filter(function (l) { return l !== ""; }).join("\n")
  };
}

/* ---------- 2. Confirmação para quem preencheu ---------- */
function emailCliente(d, cfg) {
  var nome = nomeSeguro(d.nome);
  var passos = [
    ["01.", "Leitura", "Um dos sócios lê o que você contou e prepara as perguntas certas."],
    ["02.", "Conversa", "A gente fala com você pelo WhatsApp para marcar a consultoria."],
    ["03.", "Próximos passos", "Você sai da conversa com o problema entendido e um caminho claro."]
  ];
  var lista = passos.map(function (p) {
    return '<tr><td style="padding:14px 0;border-top:1px solid ' + C.line + ';width:44px;vertical-align:top;font-family:' + FONT + ";font-size:14px;color:" + C.blue + ';font-weight:600">' + p[0] + "</td>" +
      '<td style="padding:14px 0;border-top:1px solid ' + C.line + ";vertical-align:top;font-family:" + FONT + ";font-size:15px;line-height:1.5;color:" + C.ink2 + '"><strong style="color:' + C.ink + ';font-weight:600">' + esc(p[1]) + ".</strong> " + esc(p[2]) + "</td></tr>";
  }).join("");

  var corpo =
    '<p style="margin:0 0 16px;font-family:' + FONT + ";font-size:16px;line-height:1.6;color:" + C.ink2 + '">Oi' + (nome ? ", " + esc(nome) : "") + "! Obrigado por contar para a gente o que você quer resolver. Sua mensagem chegou direto aos sócios da FOURTECH.</p>" +
    '<p style="margin:28px 0 4px;font-family:' + FONT + ";font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:" + C.ink3 + '">O que acontece agora</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">' + lista + "</table>" +
    '<p style="margin:28px 0 0;font-family:' + FONT + ";font-size:15px;line-height:1.6;color:" + C.ink2 + '">Lembrou de algo? É só responder este e-mail.</p>' +
    (cfg.whatsapp ? '<div style="margin-top:20px">' + botao("https://wa.me/" + cfg.whatsapp, "Falar no WhatsApp") + "</div>" : "") +
    '<p style="margin:28px 0 0;font-family:' + FONT + ";font-size:15px;line-height:1.6;color:" + C.ink + '">Até já,<br><strong style="font-weight:600">Time FOURTECH</strong></p>';

  var privacidade = cfg.site && !/SEU-DOMINIO/.test(cfg.site) ? cfg.site.replace(/\/$/, "") + "/privacidade.html" : "";

  return {
    assunto: nome ? nome + ", recebemos seu contato" : "Recebemos seu contato",
    html: layout({
      site: cfg.site, cidade: cfg.cidade, redes: cfg.redes, logoUrl: cfg.logoUrl, iconeUrl: cfg.iconeUrl,
      rotulo: "Consultoria FOURTECH",
      titulo: "Recebemos sua mensagem.",
      subtitulo: "Agora é com a gente: vamos entender o seu processo antes de falar de tecnologia.",
      preheader: "Um dos sócios vai falar com você pelo WhatsApp para marcar a consultoria.",
      corpo: corpo,
      notaRodape: "Você recebeu este e-mail porque preencheu o formulário de contato no site da FOURTECH. Usamos seus dados só para responder a este contato" +
        (privacidade ? ', conforme a <a href="' + esc(privacidade) + '" style="color:' + C.onDark2 + '">Política de Privacidade</a>.' : ".")
    }),
    texto: [
      "Oi" + (nome ? ", " + nome : "") + "!", "",
      "Recebemos sua mensagem. Ela chegou direto aos sócios da FOURTECH.", "",
      "O que acontece agora:",
      passos.map(function (p) { return p[0] + " " + p[1] + ". " + p[2]; }).join("\n"), "",
      "Lembrou de algo? É só responder este e-mail.", "",
      "Até já,", "Time FOURTECH"
    ].join("\n")
  };
}

module.exports = { emailEquipe: emailEquipe, emailCliente: emailCliente };
