/*
 * Projetos (grade da home + página de case em projeto.html?id=...).
 *
 * Tags aceitas (usadas no filtro):
 *   "Site", "Landing page", "Sistema", "SaaS", "Automação", "I.A.", "Dados/Dashboard", "Motion"
 *
 * Campos:
 *   id          identificador na URL (sem espaços nem acentos)
 *   nome        nome do projeto
 *   ano         ano de entrega (opcional)
 *   resumo      uma frase para o card
 *   tags        lista de tags
 *   tipo        tipo de projeto, aparece abaixo do título (opcional)
 *   imagem      capa do card e da página (WebP 1600×900). Vazio = placeholder
 *   video       MP4 16:9 que toca por cima da capa (opcional; a capa vira o pôster)
 *   videoCelular versão mais leve (720p) usada em telas de até 760px (opcional)
 *   galeria     imagens extras da página do case: [{ src, alt }] (opcional)
 *   contexto, desafio, solucao   textos da página de case (texto ou lista de parágrafos)
 *   entregas    lista do que foi entregue
 *   tecnologias lista de tecnologias
 *   resultado   SÓ com dado real. Vazio = o bloco não aparece
 *   cor         cor de fundo do cartão na vitrine de projetos.html (escura, com texto branco por cima)
 *   destaque    true = card em largura total na home (use em um projeto só)
 *   exemplo     true = card de exemplo. Remova o item ao trocar pelo case real.
 */
window.FT_PROJETOS = [
  {
    id: "peter-parker",
    cor: "#9E1B2C", // fundo do cartão na vitrine (projetos.html)
    nome: "Peter Parker",
    tipo: "Site editorial · Projeto de fã",
    ano: "2026",
    resumo: "Fanzine digital sobre o Homem-Aranha de Tom Holland: filmes, trajes, elenco e textos de fã numa única página guiada pelo scroll.",
    tags: ["Site", "Motion"],
    imagem: "assets/projetos/peter-parker/capa.webp",
    video: "assets/projetos/peter-parker/video.mp4",
    videoCelular: "assets/projetos/peter-parker/video-celular.mp4",
    galeria: [
      { src: "assets/projetos/peter-parker/notebook.webp", alt: "Hero do Peter Parker no notebook, com metade do rosto revelando a máscara do Homem-Aranha" },
      { src: "assets/projetos/peter-parker/manifesto.webp", alt: "Texto de abertura em azul-noite no monitor, com palavras em vermelho serifado" },
      { src: "assets/projetos/peter-parker/trajes.webp", alt: "Hall da fama dos trajes no tablet, com os oito trajes de 2016 a 2026" },
      { src: "assets/projetos/peter-parker/telas.webp", alt: "Telas do fanzine: ficha do filme Um Novo Dia, letreiro do elenco e diário" },
      { src: "assets/projetos/peter-parker/tablet-mesa.webp", alt: "Seção “com máscara / sem máscara” no tablet" },
      { src: "assets/projetos/peter-parker/galeria.webp", alt: "Galeria de cenas espalhadas sobre fundo azul-noite no tablet" },
      { src: "assets/projetos/peter-parker/rodape.webp", alt: "Rodapé “Seu amigão da vizinhança” com o Homem-Aranha e o letreiro dos filmes" },
      { src: "assets/projetos/peter-parker/logo.webp", alt: "Logotipo do Peter Parker" }
    ],
    contexto: "O Peter Parker é um fanzine digital sobre o Homem-Aranha de Tom Holland, criado a partir do lançamento de Homem-Aranha: Um Novo Dia (2026). O site reúne filmes, trajes, elenco e textos de fã em uma única página, feita para ser explorada pelo scroll.",
    desafio: [
      "Criar uma experiência rica em animações sem copiar a referência. Cada efeito precisava fazer sentido dentro do universo do personagem, e não funcionar só como enfeite.",
      "Também era preciso equilibrar impacto e leitura: muitas imagens, tipografia grande e transições, sem perder a clareza da navegação, o desempenho e o funcionamento no celular."
    ],
    solucao: [
      "A ideia central é a identidade dupla do herói. Logo ao entrar, o visitante vê o rosto de Peter Parker. Ao passar o mouse, revela o Homem-Aranha de máscara e traje por baixo, em manchas orgânicas desenhadas em WebGL.",
      "A partir daí, o scroll conduz a narrativa. O retrato encolhe enquanto o lema “com grandes poderes vêm grandes responsabilidades” atravessa a tela. O texto de abertura é revelado por blocos vermelhos, linha a linha. Uma galeria horizontal percorre dez anos do personagem e ganha cor conforme cada cena chega ao centro.",
      "A direção visual combina fundo claro com linhas de teia, azul-noite, preto e vermelho, e uma tipografia sem serifa pesada em contraste com uma serifada. Os cards com recorte e o letreiro do elenco, que acelera com o scroll, mantêm a página em movimento sem atrapalhar a leitura."
    ],
    entregas: [
      "Landing page de rolagem contínua com navegação por seções",
      "Hero interativo em WebGL que revela a máscara sob o cursor, e pelo toque no celular",
      "Transição de scroll com o retrato encolhendo e letreiro em movimento",
      "Contagem regressiva para o lançamento em 4K e Blu-ray",
      "Texto de abertura revelado linha a linha",
      "Galeria horizontal fixa com transição de cor",
      "Seção “com máscara / sem máscara”",
      "Hall da fama com os oito trajes de 2016 a 2026, com cena revelada no hover",
      "Ficha do filme com estreia, bilheteria e lançamento em casa",
      "Letreiro do elenco que reage à velocidade do scroll",
      "Diário com cards em leque e leitor lateral para os textos",
      "Menu em tela cheia e transição animada entre seções",
      "Modo de edição para trocar as imagens arrastando arquivos, sem mexer no código",
      "Versão responsiva, com suporte a movimento reduzido e funcionamento offline"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  },
  {
    id: "pote",
    cor: "#0F4A33", // fundo do cartão na vitrine (projetos.html)
    nome: "Pote",
    tipo: "Projeto Financeiro",
    ano: "",
    resumo: "Sistema que divide a renda em seis potes e mostra, em segundos, quanto ainda dá para gastar no mês.",
    tags: ["Sistema", "Automação"],
    imagem: "assets/projetos/pote/capa.webp",
    galeria: [
      { src: "assets/projetos/pote/assinaturas.webp", alt: "Tela de assinaturas do Pote com custo mensal e anual" },
      { src: "assets/projetos/pote/componentes.webp", alt: "Componentes do Pote: orçamento disponível, metas, planejado x gasto e freio de impulso" },
      { src: "assets/projetos/pote/logo.webp", alt: "Logotipo do Pote" }
    ],
    contexto: "A Pote é uma marca de educação financeira voltada a pessoas que querem organizar o orçamento com mais simplicidade. O projeto apresenta uma experiência digital que transforma o planejamento financeiro em uma rotina visual e acessível.",
    desafio: "Entender para onde o dinheiro vai nem sempre é simples. Registros espalhados, assinaturas esquecidas e compras por impulso dificultam o controle do mês. O desafio era reunir essas informações em uma interface clara, sem depender de planilhas complexas.",
    solucao: [
      "Desenvolvemos o Pote: um sistema que organiza a renda em seis categorias, os “potes”, e ajuda o usuário a acompanhar limites, gastos e metas.",
      "A experiência reúne cálculos automáticos, controle de assinaturas e um freio de impulso para repensar compras. Os dados ficam armazenados no próprio navegador, sem necessidade de cadastro."
    ],
    entregas: [
      "Site de apresentação do produto e de seus recursos",
      "Sistema de organização financeira por potes",
      "Registro e consulta de receitas e despesas",
      "Controle de assinaturas e cálculo de custos anuais",
      "Freio de impulso com períodos de espera antes da compra",
      "Acompanhamento de metas e relatórios",
      "Exportação de lançamentos em CSV e modo escuro"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  },
  {
    id: "vanta",
    cor: "#26262A", // fundo do cartão na vitrine (projetos.html)
    nome: "VANTA",
    tipo: "Site institucional · Loja virtual",
    ano: "2025",
    resumo: "Site institucional e loja da marca em uma só experiência: conhecer a academia, agendar a primeira aula e comprar a coleção.",
    tags: ["Site"],
    imagem: "assets/projetos/vanta/capa.webp",
    galeria: [
      { src: "assets/projetos/vanta/store.webp", alt: "Vitrine da VANTA Store com camiseta, boné e garrafa térmica" },
      { src: "assets/projetos/vanta/produto.webp", alt: "Página de produto da Camiseta Signature com galeria, tamanhos e detalhes" },
      { src: "assets/projetos/vanta/aula-experimental.webp", alt: "Formulário de agendamento da aula experimental da VANTA" },
      { src: "assets/projetos/vanta/planos.webp", alt: "Planos da VANTA no celular: Básico, Ilimitado e Atleta" },
      { src: "assets/projetos/vanta/logo.webp", alt: "Logotipo da VANTA CrossFit" }
    ],
    contexto: "A VANTA é uma academia de CrossFit com uma proposta centrada em disciplina, comunidade e evolução. O projeto explora como traduzir essa identidade em uma presença digital que reúna a apresentação da academia e sua coleção de produtos.",
    desafio: [
      "Conectar duas jornadas em uma experiência consistente: a de quem deseja conhecer a academia e agendar uma aula experimental, e a de quem procura roupas e acessórios da marca.",
      "O desafio de design era organizar essas informações com clareza, mantendo uma identidade forte e uma navegação simples."
    ],
    solucao: [
      "Criamos uma experiência que conecta o site institucional à VANTA Store. A área da academia apresenta a marca, os planos e o convite para a primeira aula. A loja reúne produtos, informações detalhadas e opções de tamanho.",
      "A direção visual combina preto e branco, tipografia marcante e fotografias que valorizam as pessoas e os produtos. A navegação entre “Academia” e “Store” mantém as duas áreas próximas, sem confundir seus objetivos."
    ],
    entregas: [
      "Site institucional com identidade visual monocromática",
      "Apresentação de planos e benefícios",
      "Interface de solicitação de aula experimental",
      "Vitrine de roupas e acessórios da marca",
      "Páginas de produto com galeria, tamanhos e detalhes",
      "Seção “Faces of Vanta”, conectando fotografias da comunidade aos produtos"
    ],
    tecnologias: [], // A confirmar
    resultado: "Além de dar mais visibilidade à academia, a VANTA passou a contar com uma loja virtual própria para faturar com a venda de seus produtos."
  },
  {
    id: "nuar",
    cor: "#0F1A24", // fundo do cartão na vitrine (projetos.html)
    nome: "NUAR",
    tipo: "Sistema web · Dashboard e dados",
    ano: "",
    resumo: "Painel de gestão para agência de tráfego pago: financeiro da agência e resultados dos anúncios em uma só tela.",
    tags: ["Sistema", "Dados/Dashboard"],
    imagem: "assets/projetos/nuar/capa.webp",
    galeria: [
      { src: "assets/projetos/nuar/visao-geral.webp", alt: "Visão geral da NUAR no notebook: financeiro da agência, resultados dos clientes e alertas" },
      { src: "assets/projetos/nuar/vendas.webp", alt: "Tela de Vendas com funil de conversão, vendas por dia e resultados por plataforma" },
      { src: "assets/projetos/nuar/notebook-close.webp", alt: "Detalhe do dashboard com investimento x faturamento, vendas por dia da semana e verba por plataforma" },
      { src: "assets/projetos/nuar/grid.webp", alt: "Grid do sistema NUAR: 12 colunas fluidas e sidebar fixa" },
      { src: "assets/projetos/nuar/dashboard.webp", alt: "Dashboard da NUAR no monitor com receita x despesas e investimento x faturamento" },
      { src: "assets/projetos/nuar/telas.webp", alt: "Telas de Vendas, Visão geral e Financeiro do sistema NUAR" },
      { src: "assets/projetos/nuar/tablet-close.webp", alt: "Detalhe da carteira de clientes no tablet com fee mensal, verba, plataformas e gestor" },
      { src: "assets/projetos/nuar/logo.webp", alt: "Logotipo da NUAR" }
    ],
    contexto: "A NUAR é uma agência de marketing digital especializada em tráfego pago, com foco em Meta Ads (Facebook e Instagram) e atuação também em Google Ads e TikTok Ads. Ela gerencia a verba de anúncios de vários clientes. Ao mesmo tempo, precisa cuidar das próprias finanças: mensalidades a receber, custos com equipe e ferramentas, e a margem de cada contrato. O projeto mostra como reunir tudo isso num sistema único, pensado para o dia a dia de uma agência de performance.",
    desafio: [
      "O sistema precisa organizar duas camadas de dados que costumam se misturar em planilhas: o financeiro da agência, com o que ela recebe e o que ela gasta, e os resultados dos clientes, com quanto foi investido em anúncios e quanto isso gerou em leads, vendas e faturamento.",
      "O desafio de design era fazer com que, em poucos segundos, a equipe conseguisse responder três perguntas: a agência está lucrando? Os anúncios estão dando resultado? O que precisa de atenção agora? Tudo isso com muitos números na tela e sem perder a clareza."
    ],
    solucao: [
      "Criamos um painel de gestão com sete áreas: Dashboard, Financeiro, Clientes, Campanhas, Vendas, Relatórios e Metas. A tela inicial reúne os principais indicadores do mês: receita, despesas, lucro e margem; valores a receber; verba investida e vendas geradas; e ROAS médio. Logo abaixo fica um bloco de alertas: pagamentos atrasados, campanhas com custo acima da meta e verba perto de acabar.",
      "A direção visual usa preto e branco, com o verde da marca reservado para o que importa: resultados positivos, metas batidas e o dado principal de cada gráfico. A tipografia deixa os números em primeiro plano, e há modo claro e escuro. Filtros de período, cliente e plataforma valem para todas as telas, então a mesma pergunta pode ser feita para a agência inteira ou para um cliente só."
    ],
    entregas: [
      "Dashboard com indicadores do mês, comparação com o período anterior e alertas",
      "Controle financeiro com entradas (fee, setup, comissão sobre verba), saídas por categoria, fluxo de caixa e receita recorrente",
      "Carteira de clientes com contrato, fee, verba gerenciada, gestor responsável e vencimentos",
      "Painel de campanhas com as métricas de tráfego pago (CPM, CTR, CPC, CPL, CPA, ROAS) e ranking de criativos",
      "Painel de vendas com funil (impressões → cliques → leads → vendas), ticket médio e taxa de conversão",
      "Relatórios por cliente, prontos para exportar em PDF",
      "Metas da agência e de cada cliente, com acompanhamento de progresso",
      "Tela de integrações com Meta Ads, Google Ads, TikTok Ads e GA4. Nesta versão é só interface, sem conexão real"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  },
  {
    id: "radar",
    cor: "#1B2233", // fundo do cartão na vitrine (projetos.html)
    nome: "Radar",
    tipo: "Projeto interno · Agente de I.A. e dashboard",
    ano: "",
    resumo: "Agente de I.A. que encontra empresas, analisa a presença digital de cada uma e organiza as melhores oportunidades para a prospecção.",
    tags: ["I.A.", "Automação", "Dados/Dashboard"],
    imagem: "assets/projetos/radar/capa.webp",
    galeria: [
      { src: "assets/projetos/radar/telas.webp", alt: "Telas do Radar: painel de oportunidades, missões e conversa com o agente" },
      { src: "assets/projetos/radar/missoes.webp", alt: "Lista de missões do Radar no monitor, com missões recorrentes, frequência e empresas encontradas" },
      { src: "assets/projetos/radar/nova-missao.webp", alt: "Tela de nova missão do Radar com objetivo, região e bairros" },
      { src: "assets/projetos/radar/ficha-lead.webp", alt: "Ficha de lead fictícia no tablet com pontuação, leitura do agente, primeira mensagem e histórico" },
      { src: "assets/projetos/radar/agente.webp", alt: "Conversa com o agente do Radar sugerindo quais leads contatar primeiro" },
      { src: "assets/projetos/radar/logo.webp", alt: "Logotipo do Radar FOURTECH" }
    ],
    contexto: [
      "O Radar nasceu para apoiar a prospecção comercial da FOURTECH. A proposta é reunir, em uma plataforma, a descoberta de empresas, a análise de sua presença digital e a organização de oportunidades para serviços de sites, sistemas, automação e dados.",
      "As telas apresentadas fazem parte de uma prévia demonstrativa, com empresas e dados fictícios."
    ],
    desafio: [
      "Buscar possíveis clientes exige mais do que reunir contatos. É necessário entender cada negócio, identificar necessidades e decidir quais empresas fazem sentido para uma abordagem.",
      "O desafio era transformar essa pesquisa em um processo organizado, com critérios claros de prioridade e informações úteis para iniciar uma conversa."
    ],
    solucao: [
      "Desenvolvemos uma plataforma orientada por missões: a equipe define o objetivo, a região, os segmentos e os serviços que deseja oferecer. O agente pesquisa empresas, inspeciona seus sites e organiza os sinais encontrados em fichas de leads com pontuação e justificativas.",
      "O Radar também prepara uma primeira mensagem de abordagem e permite acompanhar missões recorrentes. A equipe mantém o controle do contato: as mensagens são revisadas e enviadas por uma pessoa, nunca automaticamente pelo agente.",
      "A identidade visual combina preto, branco e cinza, com verde pontual para destacar prioridades e ações."
    ],
    entregas: [
      "Dashboard com oportunidades, prioridades e etapas do funil comercial",
      "Configuração de missões por região, bairro, segmento e objetivo",
      "Fichas de leads com contatos, análise do site e histórico",
      "Qualificação de oportunidades para as quatro frentes da FOURTECH",
      "Conversa com o agente para consultar a carteira e ajustar abordagens",
      "Preparação de mensagens para revisão e envio manual pelo WhatsApp",
      "Missões recorrentes e acompanhamento de mudanças",
      "Modo alternativo de avaliação por regras, sem depender da I.A.",
      "Prévia navegável com empresas fictícias para apresentação do projeto"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  },
  {
    id: "diretrizes-ia",
    cor: "#3A3027", // fundo do cartão na vitrine (projetos.html)
    nome: "diretrizes.ia",
    tipo: "Site educacional · Projeto acadêmico (TCC em Sistemas de Informação, UNIFACOL)",
    ano: "2026",
    resumo: "Site educacional com sete diretrizes para revisar o código sugerido pela I.A. antes de aceitá-lo, com base em Clean Code e SOLID.",
    tags: ["Site"],
    imagem: "assets/projetos/diretrizes-ia/capa.webp",
    galeria: [
      { src: "assets/projetos/diretrizes-ia/telas.webp", alt: "Telas do diretrizes.ia: página inicial, diretriz D1 e SOLID como lente de revisão" },
      { src: "assets/projetos/diretrizes-ia/d1-definir.webp", alt: "Diretriz D1 Definir no tablet, com o que fazer, pergunta que responde e o que registrar" },
      { src: "assets/projetos/diretrizes-ia/d4-revisar.webp", alt: "Diretrizes D4 Revisar e D5 Refatorar com ilustrações geométricas de cubos" },
      { src: "assets/projetos/diretrizes-ia/percurso.webp", alt: "Diagrama do percurso de revisão, do código gerado com I.A. até a decisão" },
      { src: "assets/projetos/diretrizes-ia/solid.webp", alt: "Seção SOLID como lente de revisão, com os cinco princípios e uma pergunta para cada um" },
      { src: "assets/projetos/diretrizes-ia/fundamentos.webp", alt: "Seção de fundamentos sobre Clean Code e Robert C. Martin" },
      { src: "assets/projetos/diretrizes-ia/logo.webp", alt: "Logotipo do diretrizes.ia" }
    ],
    contexto: [
      "O diretrizes.ia nasceu de uma pesquisa sobre o impacto da inteligência artificial generativa na qualidade estrutural do código, sob a ótica de Clean Code e SOLID.",
      "O site traduz essa discussão acadêmica em orientações acessíveis para quem já utiliza I.A. no desenvolvimento de software, incentivando a compreensão, a revisão e a responsabilidade sobre o código produzido."
    ],
    desafio: [
      "Transformar conceitos técnicos em uma experiência educativa clara, sem reduzir a qualidade do código a uma nota automática ou à ideia de que funcionar é suficiente.",
      "O desafio era organizar o conteúdo para ajudar o visitante a entender o que verificar, quais evidências registrar e como justificar a decisão de incorporar uma sugestão da I.A. ao projeto."
    ],
    solucao: [
      "Criamos uma experiência organizada em sete diretrizes: definir, preservar, validar, revisar, refatorar, proteger e decidir.",
      "Cada etapa apresenta ações práticas, uma pergunta orientadora e os registros necessários à revisão. O conteúdo conecta fundamentos de engenharia de software a exemplos de aplicação e termina com uma checklist que pode ser utilizada em pull requests, issues ou documentos da equipe.",
      "A direção visual combina fundo claro, tipografia sóbria e detalhes laranja. Diagramas de percurso e ilustrações geométricas ajudam a explicar a sequência das etapas e os conceitos de estrutura e organização."
    ],
    entregas: [
      "Site educacional com navegação por seções",
      "Apresentação das sete diretrizes de revisão de código assistido por I.A.",
      "Conteúdo expansível com ações, perguntas e registros para cada etapa",
      "Explicações de Clean Code e dos princípios SOLID",
      "Diagramas visuais do percurso de revisão",
      "Exemplos de decisões: aceitar, devolver para correção ou rejeitar",
      "Checklist disponível para copiar e baixar em Markdown",
      "Apresentação da pesquisa, dos autores e do orientador",
      "Perguntas frequentes sobre o uso e os limites da proposta"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  },
  {
    id: "fourtech-motion",
    cor: "#0B2A8A", // fundo do cartão na vitrine (projetos.html)
    destaque: true, // card em largura total na home
    nome: "FOURTECH Motion",
    tipo: "Animação 3D de marca",
    ano: "",
    resumo: "Animação 3D de 45 segundos que apresenta os serviços e o processo de trabalho da FOURTECH.",
    tags: ["Motion"],
    imagem: "assets/servicos/motion-poster.webp",
    video: "assets/servicos/motion.mp4",
    contexto: "A FOURTECH desenvolve sites, sistemas, automações e dashboards. Para apresentar a própria forma de trabalhar, precisávamos de uma peça que mostrasse o processo sem depender de textos longos.",
    desafio: "Explicar um processo com várias etapas, do diagnóstico à evolução depois do lançamento, de forma rápida, clara e com a identidade da marca.",
    solucao: [
      "Criamos uma animação que parte da frase “Tecnologia para simplificar seus processos” e chega a um pedido de projeto, com arquivos anexados. A partir dele, os serviços da FOURTECH surgem em cartões de vidro: estratégia, sites, sistemas e SaaS, automação e I.A., dados e dashboards.",
      "Em seguida, o pedido se desdobra nas etapas do projeto (diagnóstico, proposta, desenvolvimento, lançamento e evolução contínua), cercado por painéis com gráficos que flutuam em profundidade. A peça fecha com “Tecnologia para simplificar sua empresa”, na paleta escura com azul da marca."
    ],
    entregas: [
      "Animação 3D de 45 segundos em Full HD (1920×1080)",
      "Cena de abertura e encerramento com a assinatura da marca",
      "Apresentação animada dos serviços em cartões de vidro",
      "Etapas do processo de trabalho com painéis de dados em profundidade",
      "Aplicação no site da FOURTECH"
    ],
    tecnologias: [], // A confirmar
    resultado: "" // Só com dado real
  }
];
