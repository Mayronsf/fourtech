/*
 * Contatos da FOURTECH — um único lugar para WhatsApp, e-mail e redes.
 * Campo vazio ("") = o link correspondente não aparece no site.
 */
window.FT_CONTATO = {
  // Só números, com DDI e DDD. Ex.: "5581999999999"
  // Provisório: WhatsApp do Mayron Ferreira (CMO). Trocar pelo WhatsApp Business da empresa.
  whatsapp: "5581981367877",
  // Como o número aparece escrito no site. Ex.: "(81) 99999-9999"
  whatsappExibicao: "(81) 98136-7877",
  email: "fourtechsls@gmail.com",
  // API que envia o formulário por e-mail (Brevo). Vazio ("") = volta a usar só WhatsApp/mailto.
  formularioApi: "/api/contato",
  instagram: "https://www.instagram.com/fourtechsl/", // URL completa. Ex.: "https://instagram.com/fourtech"
  instagramUsuario: "@fourtechsl", // Ex.: "@fourtech"
  linkedin: "https://www.linkedin.com/company/fourtechsolucoes/", // URL completa da página da empresa
  tiktok: "", // URL completa. Ex.: "https://www.tiktok.com/@fourtech". Vazio = o botão some da página de links
  tiktokUsuario: "", // Ex.: "@fourtech"
  // Endereço do site como aparece escrito na página de links. Ex.: "fourtech.com.br"
  siteExibicao: "",
  cidade: "Recife – PE",
  cnpj: "70.174.698/0001-47",

  // Faixas de investimento do formulário. Lista vazia = o campo some.
  // Ex.: ["Até R$ 10 mil", "R$ 10 mil a R$ 30 mil", "Acima de R$ 30 mil", "Ainda não sei"]
  faixasInvestimento: []
};

/*
 * Dados da empresa usados na Política de Privacidade (privacidade.html).
 * Campo vazio ("") aparece na página como [A DEFINIR: ...], em destaque; linhas
 * marcadas com data-opcional (como o CNPJ) somem em vez disso.
 * Enquanto houver campo obrigatório vazio, a página fica em rascunho:
 * faixa no topo + noindex. Não preencha nada que não esteja confirmado.
 */
window.FT_EMPRESA = {
  nomeFantasia: "FOURTECH",
  razaoSocial: "Fourtech Solutions Ltda",          // conforme o contrato social
  cnpj: window.FT_CONTATO.cnpj,
  emailContato: "fourtechsls@gmail.com",
  encarregado: {
    nome: "Breno Odlanireb",
    email: "fourtechsls@gmail.com"
  },
  prazoRetencao: "12 meses após o último contato",
  prazoResposta: "até 15 dias, contados do seu pedido (art. 19, II, da LGPD)",
  hospedagem: "Vercel",                             // ver 1.5
  provedorEmail: "Gmail, do Google",
  revisaoJuridica: false,   // Só o Breno (encarregado) troca para true, depois de ler e aprovar a política
  ultimaAtualizacao: "2026-11-19"
};
