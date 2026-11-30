# FOURTECH — site institucional

**FOURTECH Solutions** · Soluções em produtos digitais · Recife – PE

Site da FOURTECH: sites, sistemas, SaaS, automações com I.A. e dados para pequenas e médias empresas. Todo o site leva a uma ação: **agendar uma consultoria**.

> **No ar (provisório):** https://fourtech-xi.vercel.app · links da bio: https://fourtech-xi.vercel.app/links
>
> **Status:** em construção. Está no ar para testes, mas ainda faltam conteúdos e configurações. A lista completa está em [`PENDENCIAS.md`](PENDENCIAS.md).

![Início do site](docs/screenshots/home-hero.jpg)

---

## Sumário

- [Páginas](#páginas)
- [No celular](#no-celular)
- [Tecnologia](#tecnologia)
- [Rodar localmente](#rodar-localmente)
- [Deploy na Vercel](#deploy-na-vercel)
- [Onde editar o conteúdo](#onde-editar-o-conteúdo)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Animações e interações](#animações-e-interações)
- [Acessibilidade e desempenho](#acessibilidade-e-desempenho)

---

## Páginas

| Página | Arquivo | O que tem |
|---|---|---|
| Início | `index.html` | Hero com o F em 3D, "Como é hoje", projetos, serviços, processo, sobre, dúvidas, contato e fecho com o F |
| Projetos | `projetos.html` | Vitrine "Conheça por dentro" (um projeto por vez) e a grade com filtros |
| Case | `projeto.html?id=...` | Página de cada projeto: topo na cor do projeto, contexto, solução, entregas e galeria ampliável |
| Como trabalhamos | `como-trabalhamos.html` | As 5 etapas num carrossel, com ilustrações animadas |
| Serviços | `servicos.html` | Todos os serviços |
| Serviço | `servico.html?id=...` | Página de cada serviço, com vídeo, entregas e projetos relacionados |
| Sobre | `sobre.html` | O F em 3D, as 4 frentes e os princípios |
| Dúvidas | `duvidas.html` | Busca, filtros por tema e chat com perguntas reais |
| Agendar | `agendar.html` | Formulário de contato (WhatsApp ou e-mail) |
| Links da bio | `links.html` (ou `/links`) | Página para a bio do Instagram |
| Privacidade | `privacidade.html` | Política de Privacidade (LGPD) com resumo |
| Erro | `404.html` | Página não encontrada |

### Início

| | |
|---|---|
| ![Como é hoje](docs/screenshots/home-como-e-hoje.jpg) | ![Projetos](docs/screenshots/home-projetos.jpg) |
| **Como é hoje → Com a FOURTECH**: ao rolar, as ferramentas soltas se conectam ao F | **Projetos**: grade com filtros; o projeto em destaque ocupa a largura toda |
| ![Processo](docs/screenshots/home-processo.jpg) | ![Sobre](docs/screenshots/home-sobre.jpg) |
| **Processo**: a trilha avança com a rolagem e acende cada etapa | **Sobre**: as 4 frentes, cada uma com uma ilustração animada |

![Fecho](docs/screenshots/home-fecho.jpg)
**Fecho**: o F em 3D se monta conforme a seção sobe, segue o mouse e gira ao arrastar.

### Projetos e cases

| | |
|---|---|
| ![Projetos](docs/screenshots/projetos.jpg) | ![Vitrine](docs/screenshots/projetos-vitrine.jpg) |
| Topo com os números calculados dos dados | Vitrine: um projeto por vez, na cor de cada um, com troca automática |

![Case](docs/screenshots/case.jpg)
Página de case: imagem inteira, ficha do projeto, "Quero um projeto assim" e galeria em tela cheia.

### Processo, serviços e institucional

| | |
|---|---|
| ![Como trabalhamos](docs/screenshots/processo.jpg) | ![Etapas](docs/screenshots/processo-etapas.jpg) |
| ![Serviços](docs/screenshots/servicos.jpg) | ![Serviço](docs/screenshots/servico.jpg) |
| ![Sobre](docs/screenshots/sobre.jpg) | ![Dúvidas](docs/screenshots/duvidas.jpg) |
| ![Agendar](docs/screenshots/agendar.jpg) | ![Privacidade](docs/screenshots/privacidade.jpg) |

## No celular

O site foi pensado primeiro para o celular, que é onde mais vai ser acessado. Ele tem uma barra de abas fixa (Início, Projetos, Processo, Agendar), carrosséis que se arrastam com o dedo e o F em 3D, que gira com o toque.

![Celular](docs/screenshots/celular.jpg)

Da esquerda para a direita: início, vitrine de projetos, case, processo, dúvidas e a página de links da bio.

## Tecnologia

- **HTML, CSS e JavaScript puro.** Não há framework nem etapa de build.
- **[three.js](https://threejs.org/) r170** (MIT), em `js/vendor/`, só para o F em 3D. Ele é baixado sob demanda, quando o F chega perto da tela.
- **Fonte [Geist](https://vercel.com/font)** (Google Fonts).
- **Formulário:** função serverless da Vercel (`api/contato.js`) que envia e-mail pela [Brevo](https://www.brevo.com/), com proteção contra robôs e limite de envios.
- **Segurança:** cabeçalhos HTTP no `vercel.json` (CSP sem scripts de terceiros, HSTS, `X-Frame-Options`…).
- **Dados de visitantes:** o site não usa cookies, ferramentas de análise nem pixels.

## Rodar localmente

Requer Node.js 20.12 ou mais novo.

```bash
cp .env.example .env     # preencha as chaves (opcional: sem elas o formulário não envia e-mail)
npm run dev              # site + API em http://localhost:8080
```

Para ver só o site, sem a API: `npx serve .`

Prévia dos e-mails, sem enviar nada: `http://localhost:8080/__email/equipe` e `http://localhost:8080/__email/cliente`.

## Deploy na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe o repositório `Mayronsf/fourtech`.
2. **Framework Preset:** `Other`. **Root Directory:** a raiz do repositório. **Build Command** e **Output Directory:** em branco. O site é estático e a pasta `api/` vira função automaticamente.
3. Em **Settings → Environment Variables**, cadastre as variáveis do `.env.example`:

| Variável | Para quê | Obrigatória |
|---|---|---|
| `BREVO_API_KEY` | Chave da API da Brevo (envio dos e-mails) | Sim, para o formulário por e-mail |
| `EMAIL_REMETENTE` / `EMAIL_REMETENTE_NOME` | Remetente verificado na Brevo | Sim |
| `EMAIL_EQUIPE` | Quem recebe os contatos | Sim |
| `ENVIAR_CONFIRMACAO` | Manda confirmação para quem preencheu | Não |
| `SITE_URL` | Domínio público (logo e links nos e-mails) | Sim |
| `WHATSAPP_EMPRESA` | Botão de WhatsApp no e-mail de confirmação | Não |
| `LOGO_URL` / `ICONE_URL` | Imagens dos e-mails | Não |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` / `LIMITE_SAL` | Limite de envios compartilhado entre instâncias | Recomendado |

4. Faça o deploy. Cada `git push` na `main` publica de novo; os outros branches geram links de prévia.
5. Depois de ligar o domínio, troque `SEU-DOMINIO.com.br` pelo domínio real (veja `PENDENCIAS.md`).

Enquanto a Brevo não estiver configurada, o botão "Agendar uma consultoria" do formulário continua funcionando: ele abre o WhatsApp com a mensagem pronta. Só o botão "Enviar por e-mail" depende da Brevo.

O arquivo `.vercelignore` impede que os arquivos de trabalho (`*.md`, `docs/` e `server.js`) sejam publicados.

## Onde editar o conteúdo

Tudo o que muda fica em `data/`. Não é preciso mexer no HTML.

| Arquivo | O que controla |
|---|---|
| `data/contato.js` | WhatsApp, e-mail, Instagram, LinkedIn, TikTok, CNPJ e dados da Política de Privacidade. Campo vazio = o link some |
| `data/projetos.js` | Projetos: cards, vitrine e páginas de case. `destaque: true` = projeto em destaque; `cor` = cor do case |
| `data/servicos.js` | Os 8 serviços: cards, rodapé e páginas de serviço |
| `data/faq.js` | Perguntas e respostas, com `tema` para os filtros. Resposta começando com `[` fica oculta |
| `data/hero.js` | Textos do hero; `estilo: "claro"` volta para a versão branca do hero |
| `data/clientes.js` | Logos de clientes. Lista vazia = a seção some |
| `data/numeros.js` | Números da empresa. Lista vazia = a seção some |
| `data/time.js` | Sócios (seção oculta por enquanto) |
| `js/links.js` | Ordem e textos da página de links da bio |

### Adicionar um projeto

1. Coloque as imagens em `assets/projetos/<id>/`: `capa.webp` em 1600×900 e as telas da galeria, também em 1600×900.
2. Em `data/projetos.js`, copie um item e preencha os campos. O `id` vira o endereço: `projeto.html?id=<id>`.
3. Use só as tags listadas no topo do arquivo; o filtro é montado a partir delas.
4. Preencha `resultado` só com dado real. Vazio, o bloco não aparece.
5. Acrescente a URL no `sitemap.xml`.

## Estrutura de pastas

```
├── index.html, projetos.html, projeto.html, como-trabalhamos.html,
│   servicos.html, servico.html, sobre.html, duvidas.html,
│   agendar.html, links.html, privacidade.html, 404.html
├── css/style.css          todos os estilos (tokens de cor e tipo no topo)
├── js/
│   ├── site.js            header, menu, barra de abas, rodapé, entradas ao rolar, trilha do processo
│   ├── home.js            seções da home, formulário e o carregamento do F 3D
│   ├── paginas.js         vitrine, etapas, princípios, dúvidas, serviços
│   ├── projeto.js         página de case (com o visualizador de imagens)
│   ├── servico.js         página de serviço
│   ├── links.js           página de links da bio
│   ├── simbolo-3d.js      o F em 3D (three.js)
│   ├── privacidade.js     preenche a Política com os dados de data/contato.js
│   └── vendor/            three.js
├── data/                  conteúdo editável
├── assets/                logo, ícones, vídeos e imagens dos projetos e serviços
├── api/                   função de envio do formulário (Vercel)
├── docs/screenshots/      imagens deste README
├── vercel.json            cabeçalhos de segurança, cache e o atalho /links
├── server.js              servidor local (site + API)
└── PENDENCIAS.md          tudo o que falta para o site ficar completo
```

## Animações e interações

| Onde | O quê |
|---|---|
| Hero, Sobre, fecho e links | **F em 3D**: as peças se encaixam, ele segue o mouse e gira ao arrastar, com inércia |
| Títulos | As palavras sobem de dentro de uma máscara (`splitWords` em `js/site.js`) |
| Como é hoje | As ferramentas soltas se conectam ao F com a rolagem (`initConecta`) |
| Processo | A trilha avança com a rolagem; na página própria, um carrossel de etapas com ilustrações |
| Projetos | A vitrine troca a cada 7 s, com barra de progresso e pausa |
| Sobre | O número grande acompanha o princípio em leitura |
| Dúvidas | Chat que "digita" perguntas reais; busca sem acento, com o trecho destacado |
| Case | Galeria em tela cheia (setas, teclado e deslizar) |

## Acessibilidade e desempenho

- **"Reduzir movimento":** com essa preferência ligada, as animações param no estado final e o 3D não carrega.
- **Sem WebGL ou com economia de dados:** aparecem o F em SVG e os pôsteres no lugar dos vídeos.
- **Teclado:** navegação no menu, nos carrosséis, nas dúvidas e na galeria, com foco visível.
- **Contraste e toque:** contraste WCAG AA e áreas de toque de pelo menos 44 px no celular.
- **Vídeos:** só tocam visíveis, e o celular recebe versões mais leves.
- **Testes de layout:** 360, 390, 768 e 1440 px, sem rolagem lateral.

---

© FOURTECH 2026 · Fourtech Solutions Ltda · CNPJ 70.174.698/0001-47
