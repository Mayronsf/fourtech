/*
 * Hero. Os cards flutuantes (em volta do "F") só aparecem no estilo "claro", em telas a partir de 1200px.
 * Ilustração do que a FOURTECH faz: NÃO coloque números, valores, logos nem nomes de clientes.
 *
 * Cada card tem um "tipo" fixo (site, automacao, dados, ia), que define o desenho e a animação.
 * Aqui só mudam os textos. Posição e tamanho ficam em js/home.js (initHeroCards).
 */
window.FT_HERO = {
  // "palco": fundo escuro, o nome em destaque e o F 3D grande (atual).
  // "claro": versão branca anterior, texto à esquerda e estes cards em volta do F.
  estilo: "palco",
  // true: o F do hero é 3D e pode ser girado. false: sem 3D (no "claro" volta o vídeo; no "palco", o F em SVG)
  simbolo3d: true,

  site: { rotulo: "Sites", url: "suaempresa.com.br", selo: "No ar" },
  automacao: { rotulo: "Automação", passos: ["Novo pedido recebido", "Estoque atualizado", "Cliente avisado no WhatsApp"] },
  dados: { rotulo: "Dados e dashboards", legenda: "Vendas da semana", aoVivo: "ao vivo" },
  ia: { rotulo: "Assistente com I.A.", pergunta: "Como foram as vendas hoje?", resposta: "Resumo pronto. Enviei o relatório no seu e-mail." }
};
