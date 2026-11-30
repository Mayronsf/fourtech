/*
 * Serviços da FOURTECH (grade da home, rodapé e páginas servico.html?id=...).
 *
 * Campos:
 *   id        identificador na URL (sem espaços nem acentos)
 *   nome      título do card e da página
 *   frase     linha curta do card na home
 *   col       largura do card na grade da home: 2 (estreito) ou 3 (largo).
 *             Cada linha soma 10. Ordem atual: 2 3 3 2 / 2 3 2 3
 *   forma     formato da imagem: "quadrado", "alto" ou "largo"
 *   imagem    { src, z (zoom), pos (enquadramento) } ou { video, poster, fundo }
 *             fundo: cor atrás do vídeo (use a mesma do fundo do vídeo, ex.: "#000")
 *             vertical: true para vídeos 9:16 (a página do serviço mostra o centro do vídeo)
 *             z: zoom do vídeo no card (abaixo de 1 afasta, útil quando o objeto é grande)
 *             inteiro: true mostra o vídeo inteiro na página do serviço (objetos muito altos)
 *             zPagina: zoom do vídeo só na página do serviço (acima de 1 aproxima)
 *   intro     abertura da página do serviço
 *   fazemos   parágrafo "O que fazemos"
 *   entregas  lista "O que entregamos"
 *   paraQuem  parágrafo "Para quem é"
 *   form      opções marcadas no formulário ao clicar em "Quero isso"
 *   tags      tags de projeto relacionadas (mostra cases com essas tags)
 */
window.FT_SERVICOS = [
  {
    id: "estrategia",
    nome: "Estratégia",
    frase: "Definimos prioridades e direcionamos os próximos passos.",
    col: 2, forma: "quadrado",
    imagem: { video: "assets/servicos/estrategia.mp4", poster: "assets/servicos/estrategia-poster.webp", fundo: "#000", vertical: true },
    intro: "Antes de construir, a gente ajuda a decidir o que construir. Estratégia é sobre escolher o problema certo e o caminho mais curto até o resultado.",
    fazemos: "Mapeamos como sua empresa funciona hoje, onde estão os gargalos e quais iniciativas digitais trazem mais retorno. O resultado é um plano priorizado, com etapas, responsáveis e o que medir em cada uma.",
    entregas: ["Diagnóstico do negócio e dos processos", "Mapa de oportunidades digitais", "Priorização por impacto e esforço", "Roadmap com etapas e indicadores"],
    paraQuem: "Empresas que sabem que precisam evoluir no digital, mas ainda não têm clareza de por onde começar ou do que vale a pena fazer primeiro.",
    form: ["Estratégia"],
    tags: []
  },
  {
    id: "sites",
    nome: "Sites",
    frase: "Sua empresa no digital, com sites rápidos e feitos para converter.",
    col: 3, forma: "alto",
    imagem: { video: "assets/servicos/sites.mp4", poster: "assets/servicos/sites-poster.webp", fundo: "#000", vertical: true },
    intro: "O site é o primeiro contato de muita gente com a sua empresa. A gente faz com que essa primeira impressão seja clara, rápida e leve o visitante até o contato.",
    fazemos: "Criamos sites institucionais e landing pages do layout ao código, com foco em velocidade, SEO técnico e conversão. Você recebe um site fácil de atualizar e pronto para crescer junto com a empresa.",
    entregas: ["Sites institucionais", "Landing pages para campanhas", "SEO técnico e performance", "Integração com WhatsApp, formulários e análise"],
    paraQuem: "Empresas que ainda não têm site, que têm um site desatualizado ou que precisam de páginas para campanhas e lançamentos.",
    form: ["Site", "Landing page"],
    tags: ["Site", "Landing page"]
  },
  {
    id: "sistemas-e-saas",
    nome: "Sistemas e SaaS",
    frase: "Desenvolvemos sistemas sob medida e plataformas SaaS para o seu negócio.",
    col: 3, forma: "alto",
    imagem: { video: "assets/servicos/sistemas-e-saas.mp4", poster: "assets/servicos/sistemas-e-saas-poster.webp", fundo: "#000", vertical: true },
    intro: "Quando a planilha e as ferramentas prontas não dão mais conta, um sistema feito para o seu processo coloca a operação no lugar.",
    fazemos: "Projetamos e desenvolvemos sistemas internos, painéis administrativos e produtos SaaS completos, da arquitetura à publicação. Entregamos por etapas, para você usar e validar desde cedo.",
    entregas: ["Sistemas sob medida", "Plataformas SaaS", "Painéis administrativos", "Integrações entre sistemas e APIs"],
    paraQuem: "Empresas com processos próprios que não cabem em ferramentas genéricas e empreendedores que querem lançar um produto digital.",
    form: ["Sistema", "SaaS"],
    tags: ["Sistema", "SaaS"]
  },
  {
    id: "dados-e-dashboards",
    nome: "Dados e dashboards",
    frase: "Informações organizadas para decidir melhor.",
    col: 2, forma: "quadrado",
    imagem: { video: "assets/servicos/dados-e-dashboards.mp4", poster: "assets/servicos/dados-e-dashboards-poster.webp", fundo: "#000", vertical: true, z: 0.86 },
    intro: "Os dados da sua empresa já existem. Espalhados em planilhas e sistemas, eles não ajudam ninguém a decidir.",
    fazemos: "Reunimos as fontes de dados do negócio, organizamos a informação e montamos dashboards com os indicadores que importam para cada área, atualizados sem trabalho manual.",
    entregas: ["Engenharia e integração de dados", "BI e dashboards", "Definição de indicadores do negócio", "Relatórios automáticos"],
    paraQuem: "Gestores que passam horas montando relatórios ou que tomam decisões sem uma visão clara dos números.",
    form: ["Dados/Dashboard"],
    tags: ["Dados/Dashboard"]
  },
  {
    id: "consultorias",
    nome: "Consultorias",
    frase: "Ajudamos sua empresa a tomar decisões de tecnologia mais seguras.",
    col: 2, forma: "quadrado",
    imagem: { video: "assets/servicos/consultorias.mp4", poster: "assets/servicos/consultorias-poster.webp", fundo: "#000", vertical: true },
    intro: "Nem toda decisão de tecnologia precisa virar um projeto. Às vezes, o que falta é alguém técnico olhando junto com você.",
    fazemos: "Avaliamos ferramentas, fornecedores, sistemas atuais e propostas que você recebeu. Apoiamos na escolha, na contratação e na implantação, com uma visão independente e técnica.",
    entregas: ["Avaliação de ferramentas e fornecedores", "Revisão de sistemas e propostas", "Plano de digitalização", "Acompanhamento de implantação"],
    paraQuem: "Empresas que vão investir em tecnologia e querem uma segunda opinião técnica antes de decidir.",
    form: ["Consultoria"],
    tags: []
  },
  {
    id: "automacoes",
    nome: "Automações",
    frase: "Menos tarefas manuais e ferramentas conversando entre si.",
    col: 3, forma: "alto",
    imagem: { video: "assets/servicos/automacoes.mp4", poster: "assets/servicos/automacoes-poster.webp", fundo: "#000", vertical: true, inteiro: true, z: 0.9 },
    intro: "Copiar dados de um lugar para outro, conferir pedido por pedido, mandar a mesma mensagem todo dia: isso é trabalho que uma automação faz por você.",
    fazemos: "Identificamos as tarefas repetitivas da equipe e criamos fluxos automáticos que conectam suas ferramentas: planilhas, CRM, ERP, WhatsApp, e-mail e sistemas próprios.",
    entregas: ["Automação de processos", "Integrações entre ferramentas", "Fluxos de aprovação e notificação", "Rotinas automáticas de dados"],
    paraQuem: "Equipes que perdem horas com tarefas operacionais e empresas que usam várias ferramentas que não se conversam.",
    form: ["Automação"],
    tags: ["Automação"]
  },
  {
    id: "ui-ai",
    nome: "UI & AI",
    frase: "Conectamos design e I.A. para criar soluções eficientes.",
    col: 2, forma: "quadrado",
    imagem: { video: "assets/servicos/ui-ai.mp4", poster: "assets/servicos/ui-ai-poster.webp", fundo: "#000", zPagina: 1.4 },
    intro: "Inteligência artificial só gera valor quando as pessoas conseguem usar. Por isso a gente desenha a I.A. junto com a interface.",
    fazemos: "Criamos interfaces, assistentes e agentes com I.A. integrados aos seus processos e dados: atendimento, triagem, busca em documentos, geração de conteúdo e apoio à decisão.",
    entregas: ["Design de interfaces (UI/UX)", "Assistentes e agentes com I.A.", "I.A. integrada aos seus dados", "Protótipos e testes com usuários"],
    paraQuem: "Empresas que querem usar I.A. de forma prática no dia a dia, com uma experiência que a equipe e os clientes entendem.",
    form: ["UI & AI"],
    tags: ["I.A."]
  },
  {
    id: "motion",
    nome: "Motion",
    frase: "Transformamos ideias em movimento para destacar produtos e fortalecer marcas.",
    col: 3, forma: "largo",
    imagem: { video: "assets/servicos/motion.mp4", poster: "assets/servicos/motion-poster.webp", fundo: "#000", inteiro: true },
    intro: "Movimento prende o olhar e explica em segundos o que um texto leva parágrafos para dizer.",
    fazemos: "Criamos animações 3D, vídeos de produto e microinterações para sites, redes sociais e apresentações, alinhados à identidade da sua marca.",
    entregas: ["Animações 3D e loops de marca", "Vídeos de produto", "Microinterações para sites e apps", "Peças animadas para redes sociais"],
    paraQuem: "Marcas que querem apresentar produtos com mais impacto e empresas que precisam de conteúdo visual de alto nível.",
    form: ["Motion"],
    tags: []
  }
];
