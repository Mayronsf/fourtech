# O que falta para o site ficar completo

Checklist de tudo o que ainda precisa ser feito, decidido ou fornecido. Marque `[x]` ao concluir.
Atualizado em 30/11/2026.

Legenda: 🔴 bloqueia o lançamento oficial · 🟡 importante · ⚪ melhoria futura

---

## 1. Publicação (Vercel e domínio)

- [ ] 🔴 Importar o repositório na Vercel (passo a passo no README, seção "Deploy na Vercel").
- [ ] 🔴 Comprar e configurar o domínio da empresa na Vercel (Settings → Domains).
- [ ] 🔴 Trocar `SEU-DOMINIO.com.br` pelo domínio real em todos os arquivos (busca e substitui). Aparece nos HTML (canonical, Open Graph, schema.org), em `robots.txt`, `sitemap.xml` e `.env.example`.
- [ ] 🔴 Cadastrar as variáveis de ambiente na Vercel (lista no README). `SITE_URL` precisa ter o domínio real, senão o logo não aparece nos e-mails.
- [ ] 🟡 Depois de publicar: conferir em securityheaders.com se os cabeçalhos do `vercel.json` estão chegando (meta: nota A).
- [ ] 🟡 Rodar o Lighthouse no domínio final (meta: 90 ou mais em todas as categorias).
- [ ] 🟡 Cadastrar o site no Google Search Console e enviar o `sitemap.xml`.
- [ ] ⚪ O deploy atual é provisório e pode mudar de conta ou de plataforma. Se mudar: a API (`api/contato.js`) precisa de funções serverless. Em hospedagem só estática, use `formularioApi: ""` em `data/contato.js`.

## 2. Contato e WhatsApp

- [x] WhatsApp provisório: **(81) 98136-7877**, do Mayron Ferreira (CMO), em `data/contato.js` e no `.env` local (30/11/2026).
- [ ] 🟡 Trocar pelo **WhatsApp Business da empresa** quando existir: `whatsapp` e `whatsappExibicao` em `data/contato.js`, e `WHATSAPP_EMPRESA` no `.env` e na Vercel.
- [ ] 🟡 TikTok: preencher `tiktok` e `tiktokUsuario` em `data/contato.js`. O botão da página de links só aparece preenchido.
- [ ] ⚪ Faixas de investimento do formulário (`faixasInvestimento`). Vazio, o campo fica oculto.
- [ ] ⚪ `siteExibicao` em `data/contato.js`: como o domínio aparece escrito na página de links. Sem ele, o site usa o endereço atual.
- [ ] 🟡 Colocar `seudominio.com.br/links` na bio do Instagram depois de publicar.

## 3. Formulário por e-mail (Brevo)

Enquanto isso não estiver pronto, o formulário funciona pelo WhatsApp. Só o botão "Enviar por e-mail" depende da Brevo.

- [ ] 🔴 Criar a chave da API na Brevo e preencher `BREVO_API_KEY` (no `.env` e na Vercel).
- [ ] 🔴 Autenticar o domínio na Brevo (registros DKIM, SPF e DMARC no DNS) e verificar o remetente `EMAIL_REMETENTE`.
- [ ] 🔴 Definir quem recebe os contatos (`EMAIL_EQUIPE`).
- [ ] 🟡 Mandar um contato de teste e conferir no Gmail e no Outlook (caixa de entrada, não spam).
- [ ] 🟡 Ligar o limite de envios persistente: criar um banco Redis gratuito na Upstash e cadastrar `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` e `LIMITE_SAL` na Vercel (o código já está pronto). Ao ligar, citar a Upstash na Política de Privacidade e revisar as frases "O site não tem banco de dados" e "Nada disso vai para um banco de dados".
- [ ] ⚪ Se aparecer spam mesmo assim: adicionar Cloudflare Turnstile. Isso exige liberar o domínio no CSP e citar o serviço na Política de Privacidade.

## 4. Política de Privacidade

Os dados ficam em `window.FT_EMPRESA`, no fim de `data/contato.js`.

- [ ] 🔴 O Breno (encarregado de dados) ler e aprovar a política.
- [ ] 🔴 Depois da aprovação: `revisaoJuridica: true` em `data/contato.js`, apagar `<meta name="robots" content="noindex" id="meta-noindex">` de `privacidade.html` e descomentar a linha da política no `sitemap.xml`.
- [ ] 🟡 Preencher o provedor de hospedagem (Vercel) e o provedor de e-mail onde ainda aparecem como "a definir".
- [ ] 🟡 Sempre que entrar algo novo (analytics, pixel, chat, script de terceiros, mudança no formulário): atualizar as seções correspondentes e o CSP do `vercel.json`.

## 5. Conteúdo e textos

- [ ] 🟡 Dúvidas: escrever as respostas de "O código e os acessos ficam comigo?" e "Vocês dão suporte depois que o projeto vai ao ar?" (`data/faq.js`). Enquanto começarem com `[`, ficam ocultas.
- [ ] 🟡 Sobre → "Como pensamos": revisar os 4 princípios (textos novos, escritos a partir do site), em `sobre.html`.
- [ ] 🟡 Serviços: confirmar se a FOURTECH oferece **manutenção mensal** de sites e sistemas.
- [ ] 🟡 Revisar os textos de "Como trabalhamos" (`como-trabalhamos.html`), que estão mais completos que os da home.
- [x] Manifesto (sobre.html): "Ninguém precisa reparar na tecnologia. Só no que ela muda na sua empresa." (30/11/2026).
- [x] Dúvidas "Como funciona a comunicação?" e "Atendem empresas fora de Recife?" confirmadas (30/11/2026).

## 6. Prova social (seções ocultas enquanto vazias)

- [ ] 🟡 **Clientes** (`data/clientes.js`): logos em SVG ou WebP, com autorização de uso da marca.
- [ ] 🟡 **Números** (`data/numeros.js`): projetos entregues, clientes, anos de experiência… apenas dados verificáveis.
- [ ] 🟡 **Resultados dos cases** (`resultado` em `data/projetos.js`): somente dados reais.
- [ ] ⚪ Depoimentos de clientes (seção ainda não existe; criar quando houver depoimentos reais).

## 7. Time

A seção do time está oculta por decisão dos sócios (17/10/2026). Para mostrar:
- [ ] ⚪ Foto de cada sócio (retrato 4:5, mesma luz e fundo para os quatro), em `assets/time/`.
- [ ] ⚪ LinkedIn de cada sócio (`data/time.js`).
- [ ] ⚪ Reativar `renderTime()` em `js/home.js`.

## 8. Projetos

- [ ] 🟡 Novos cases: imagens em `assets/projetos/<id>/` (1600×900) e um item em `data/projetos.js` (passo a passo no README). Incluir a URL no `sitemap.xml`.
- [ ] ⚪ Case Cais: entra quando houver `assets/projetos/cais/` (tags Sistema, Automação e I.A.; tipo "Projeto conceito").
- [ ] ⚪ Tecnologias dos cases: hoje não são exibidas (lista vazia). Preencher se quiserem mostrar.

## 9. Marca e mídia

- [ ] 🟡 Substituir `assets/logo-fourtech.svg` e `assets/icon-fourtech.svg` pelos arquivos oficiais (os atuais foram redesenhados a partir do PNG).
- [ ] 🟡 Vídeo do Peter Parker: em 1080p ficou com 15 MB (o celular recebe 6,8 MB). Encurtar para uns 25 s com os melhores trechos.
- [ ] 🟡 Conferir a imagem de compartilhamento (`assets/og-fourtech.png`) com o visual novo (fundo escuro, FOURTECH SOLUTIONS).
- [ ] ⚪ Versões `.webm` dos vídeos (mais leves).
- [x] Arquivos sem uso retirados do repositório (30/11/2026); guardados fora do projeto, em `_arquivo-v2`.

## 10. Testes em aparelho real

- [ ] 🔴 Testar o formulário pelo WhatsApp num celular (a mensagem chega pronta no número).
- [ ] 🟡 Testar o F em 3D no celular (hero, Sobre, fecho e links): girar com o dedo e conferir se a rolagem segue fluida.
- [ ] 🟡 Testar no iPhone (Safari) e no Android (Chrome).
- [x] Layout em 360, 390, 768 e 1440 px: sem rolagem lateral, sem links ou imagens quebradas, sem erros de console (30/11/2026).

## 11. Próximas funcionalidades

- [ ] ⚪ Blog.
- [ ] ⚪ Analytics que respeite a LGPD (ex.: Vercel Analytics), atualizando a Política de Privacidade e o CSP.
- [ ] ⚪ Página "Trabalhe conosco".
- [ ] ⚪ Demos navegáveis dos projetos (como a Synar faz).
- [ ] ⚪ Versão em inglês.

---

## Decisões já tomadas (para referência)

- O hero usa o estilo "palco" (escuro, F 3D). A versão branca anterior está guardada: `estilo: "claro"` em `data/hero.js`.
- A página de links fica no mesmo site e no mesmo deploy (`/links`), não num serviço separado.
- Todos os botões "Agendar uma consultoria" levam para `agendar.html`. Os botões de envio do formulário continuam enviando.
- Política de Privacidade só no rodapé, fora do menu do topo.
- Projeto em destaque: FOURTECH Motion (`destaque: true`).
