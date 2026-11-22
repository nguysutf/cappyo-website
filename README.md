# Cappyo

**Recurso Educacional Aberto para o ensino de SQL**

O **Cappyo** é um Recurso Educacional Aberto (REA) desenvolvido como projeto acadêmico da unidade curricular **Certificadora da Competência Comum**, da Universidade Tecnológica Federal do Paraná (UTFPR), campus Cornélio Procópio.

O projeto tem como objetivo tornar o aprendizado de **SQL (Structured Query Language)** mais acessível, interativo e envolvente, combinando materiais didáticos, exercícios práticos e elementos de gamificação.

Inspirado em plataformas de aprendizagem gamificada, como o Duolingo, o Cappyo propõe uma experiência progressiva, na qual estudantes desenvolvem conhecimentos sobre bancos de dados e SQL por meio de explicações, exemplos e desafios.

> **Estado do projeto:** em desenvolvimento. A landing page está implementada, enquanto os materiais didáticos e as funcionalidades da aplicação estão sendo desenvolvidos progressivamente.

## Acesso ao projeto

- **Website:** https://nguysutf.github.io/cappyo-website/
- **Documentação inicial:** https://nguysutf.github.io/cappyo-website/docs/
- **Repositório do website:** https://github.com/nguysutf/cappyo-website
- **Repositório da aplicação:** https://github.com/nguysutf/cappyo

## Objetivos

O Cappyo busca proporcionar uma experiência introdutória de aprendizagem de SQL, permitindo que pessoas sem experiência prévia em bancos de dados desenvolvam conhecimentos teóricos e práticos de maneira gradual.

Seus principais objetivos são:

- Apresentar os fundamentos de bancos de dados relacionais e da linguagem SQL.
- Disponibilizar materiais didáticos com linguagem simples e exemplos contextualizados.
- Organizar os conteúdos em uma trilha progressiva de aprendizagem.
- Desenvolver exercícios interativos para aplicação dos conhecimentos.
- Utilizar elementos de gamificação para incentivar o aprendizado contínuo.
- Disponibilizar publicamente os materiais educacionais produzidos pelo projeto.

### Público-alvo

O projeto é direcionado principalmente a estudantes iniciantes em tecnologia, programação e bancos de dados, além de pessoas interessadas em aprender SQL de forma autônoma.

## Organização do Cappyo

O projeto está dividido em dois ambientes complementares.

### Cappyo Website

O **Cappyo Website** é responsável pela apresentação pública do projeto e pela organização de sua documentação.

Está prevista a disponibilização de materiais teóricos, exemplos explicativos e videoaulas nesse ambiente, permitindo que estudantes consultem os conteúdos antes e durante as atividades práticas.

Atualmente, o website conta com uma landing page responsiva e uma página contendo a proposta acadêmica inicial do projeto.

### Cappyo App

O **Cappyo App** corresponde à aplicação educacional interativa, destinada à prática dos conhecimentos apresentados nos materiais didáticos.

Entre as funcionalidades previstas estão:

- Exercícios de múltipla escolha e preenchimento de comandos SQL.
- Organização e interpretação de consultas.
- Escrita e execução de comandos SQL.
- Feedback sobre as respostas dos estudantes.
- Progressão por lições, fases e níveis.
- Mecânicas de gamificação, como experiência (XP), vidas e acompanhamento do progresso.

Essas funcionalidades fazem parte do planejamento e não devem ser interpretadas como integralmente implementadas.

## Metodologia pedagógica

A proposta educacional do Cappyo está organizada em três elementos complementares:

| Elemento | Descrição |
|---|---|
| **Conteúdo textual** | Explicações teóricas e exemplos práticos organizados por assunto, disponibilizados no website. |
| **Videoaulas** | Vídeos curtos, planejados para ter entre 5 e 7 minutos, acompanhados de legendas como recurso de acessibilidade. |
| **Implementação prática** | Exercícios e atividades interativas desenvolvidos na aplicação Cappyo para reforçar os conhecimentos apresentados. |

A integração desses elementos busca proporcionar uma aprendizagem progressiva, associando a compreensão dos conceitos à sua aplicação prática.

## Conteúdos previstos

A trilha introdutória de SQL contempla os seguintes módulos:

1. **SQL Básico:** introdução aos bancos de dados relacionais e aos comandos fundamentais.
2. **Manipulação de Dados:** operações de inserção, atualização e exclusão de registros.
3. **WHERE Avançado:** condições, operadores e filtragem de informações.
4. **Gerenciamento de Tabelas:** criação e alteração de estruturas de tabelas.
5. **JOIN:** relacionamentos entre tabelas e combinação de informações.

Outros conceitos, como ordenação e agregação de dados, também fazem parte da proposta de aprendizagem.

A organização e a disponibilidade dos materiais poderão evoluir durante o desenvolvimento do projeto.

## Tecnologias utilizadas

### Website

- **HTML5:** estruturação semântica do conteúdo.
- **CSS3:** estilização, responsividade e apresentação visual.
- **GitHub Pages:** publicação do website e da documentação.
- **Git e GitHub:** versionamento e colaboração.

A versão publicada no GitHub Pages, na branch `main`, utiliza HTML e CSS estáticos. A versão em desenvolvimento na `redesign-vercel` usa Vite multipágina, Bun e JavaScript pontual.

### Aplicação

A proposta técnica inicial prevê a utilização de React com TypeScript e SCSS no frontend, além de Node.js e TypeScript no backend.

O desenvolvimento da aplicação é mantido em um repositório independente.

## Executando o website localmente

**1. Clone o repositório:**

`git clone https://github.com/nguysutf/cappyo-website.git`

**2. Acesse o diretório:**

`cd cappyo-website`

**3. Na versão do GitHub Pages, abra `index.html` em um navegador.** Para executar a versão da `redesign-vercel`, use os comandos a seguir.

### Ambiente de desenvolvimento da branch `redesign-vercel`

Use Node.js 24 e Bun 1.4.0. O Vite serve e compila as páginas HTML existentes. O build gera `dist/` com a landing page, as páginas em `/docs/` e o roteiro original em Markdown.

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun run preview
```

`check` executa o lint das páginas-fonte, o build e a validação do HTML gerado da landing page. O mesmo comando está no workflow de GitHub Actions para pushes na `redesign-vercel` e PRs que tenham essa branch como destino. A configuração de lint preserva as âncoras, os estilos em atributos e as convenções de marcação das páginas acadêmicas existentes. Adicione checagem de tipos se o projeto passar a incluir código TypeScript.

O Dialog do UI SDK Web Components só é carregado ao acionar **Ampliar captura**. A ação abre a imagem diretamente quando o JavaScript está desativado. O menu mobile usa `<details>`.

As imagens da demonstração e do feedback vêm da lição **Comandos básicos**, no desafio **Usuários Ativos**, e a imagem da trilha mostra uma sessão de demonstração com dados simulados. [Revisão do Cappyo App usada nas capturas](https://github.com/nguysutf/cappyo/tree/3b2dad4bbe8e913806203e4b4d7e83e7137effea)

#### Videoaulas na landing page

Os cinco módulos seguem a ordem do [roteiro pedagógico](./docs/roteiro.html). Os títulos dos módulos ficam em `scripts/video-lessons.js`. Quando publicar uma aula, adicione o objeto `video` ao módulo correspondente com ID do YouTube, título publicado, descrição, duração em segundos, informação sobre as legendas e caminho da miniatura local em 16:9. As entradas que ainda não têm vídeo aparecem como **Em breve**.

As cinco aulas publicadas estão disponíveis na landing page. A lista local segue a numeração do roteiro pedagógico, mesmo que a playlist no YouTube apareça em outra ordem. O link **Abrir playlist no YouTube** fica ao fim da lista de aulas. [Playlist do Cappyo](https://www.youtube.com/playlist?list=PLAzgd3suwIbg)

O Vite gera a lista e o conteúdo inicial. No celular, **Selecionar aula** abre e fecha a lista quando há vídeos publicados. Com todas as aulas indisponíveis, o botão aparece como **Ver lista de aulas**. Ao trocar para outra aula disponível, o player anterior é removido, o link externo é atualizado e a nova aula fica na miniatura até o próximo acionamento.

A miniatura é servida pelo Cappyo e permanece visível durante o carregamento do iframe oficial em modo de privacidade aprimorada. Clique ou toque na miniatura, ou acione **Carregar player** pelo teclado, e use o botão de reprodução do YouTube quando os controles aparecerem. A reprodução começa dentro do iframe por ação do visitante. O link **Abrir aula no YouTube** fica disponível durante todo o processo, inclusive com JavaScript desativado ou quando a incorporação é bloqueada. O iframe envia a origem do site como Referer com a política `strict-origin-when-cross-origin`. Ao cadastrar uma aula, confira em desktop e mobile a incorporação, a reprodução, as legendas e a tela cheia. Valide também o HTML gerado com `bunx --no-install html-validate dist/index.html`. [Incorporação de vídeos no YouTube](https://support.google.com/youtube/answer/171780?hl=pt-BR)

Para usar o Impeccable no Codex de outra máquina, confirme a presença de `$impeccable`. Se o skill estiver ausente, execute `bunx impeccable install`, selecione Codex, o escopo do projeto e recuse os hooks opcionais. Reabra a sessão para carregar a instalação. [Instalação do Impeccable](https://impeccable.style/tutorials/getting-started/)

O repositório guarda o contexto de produto e design e a configuração da superfície do Impeccable. Os mockups e relatórios com capturas de teste ficam nas pastas locais `.impeccable/mocks/` e `.impeccable/review/`. As capturas do aplicativo exibidas no site fazem parte dos assets versionados.

Antes de liberar uma alteração, abra o build em tamanhos de celular, tablet e desktop. Verifique o foco visível, a ordem de Tab e Shift+Tab, o acionamento por Enter ou Espaço e o fechamento por Escape e retorno do foco em diálogos. Rode axe ou Lighthouse para acessibilidade. Confira títulos, descrições, canônicos e links indexáveis. Em Lighthouse mobile, compare LCP, CLS e TBT com a referência inicial. Avalie INP com dados de campo quando houver tráfego suficiente. Ao incluir a videoaula, confira as legendas e a alternativa de abrir o vídeo no YouTube. [Web Vitals](https://web.dev/articles/vitals)

#### Futura publicação na Vercel

O GitHub Pages publica a raiz da `main`. A Vercel usará uma branch própria e a configuração versionada em [vercel.json](./vercel.json).

| Configuração | Valor |
| --- | --- |
| Repositório | `nguysutf/cappyo-website` |
| Framework Preset | Vite |
| Root Directory | Raiz do repositório (`.`) |
| Node.js | 24.x |
| Gerenciador de pacotes | Bun 1.4.0, com `bun.lock` |
| Install Command | `bun x --package=bun@1.4.0 -- bun install --frozen-lockfile` |
| Build Command | `bun run build` |
| Output Directory | `dist` |
| Barra final | `trailingSlash: true` preserva `/docs/` e os endereços com extensão |
| Branch de produção proposta | `production-vercel`, criada a partir do commit aprovado quando a equipe autorizar a publicação |
| Branch de Preview | `redesign-vercel` |

Em **Environment Variables**, habilite o acesso às variáveis de sistema da Vercel. O build usa `VERCEL_PROJECT_PRODUCTION_URL` para gerar o link canônico, `og:url` e `og:image` com URLs absolutas. Para escolher um endereço público diferente, defina `CAPPYO_SITE_URL` com a URL HTTPS completa. O título e a descrição vêm do HTML. Builds com `VERCEL_ENV=preview` recebem `noindex`. [Variáveis de sistema da Vercel](https://vercel.com/docs/environment-variables/system-environment-variables)

A importação pelo Git usa `main` por padrão, e o primeiro deploy de um projeto novo é de produção. Após a autorização da equipe, confirme que a fonte da primeira publicação é `production-vercel`. Se a importação selecionar `main` sem opção de alterar a branch antes do deploy, crie primeiro o projeto sem integração Git com `vercel link` e faça o primeiro deploy autorizado com `vercel deploy --prod` a partir da versão aprovada. Depois de conectar o repositório, selecione `production-vercel` em **Settings → Environments → Production → Branch Tracking** antes de novos pushes. [Integração Git](https://vercel.com/docs/git) · [Primeiro deploy pela CLI](https://vercel.com/docs/projects/deploy-from-cli)

Ainda é preciso confirmar a conta da equipe, a branch de produção e o domínio público. No primeiro deploy autorizado, confira `/`, `/docs/`, `/docs/roteiro.html`, `/docs/roteiros-videoaulas-cappyo.md` e `/media/compartilhar-cappyo.png`. Valide o canônico e o Open Graph em produção e o `noindex` em Preview.

## Estrutura do repositório

Os principais arquivos e diretórios são:

- `index.html` — página inicial de apresentação do Cappyo.
- `assets/css/style.css` — estilos e regras de responsividade da landing page.
- `docs/index.html` — documentação contendo a proposta acadêmica original do projeto.
- `README.md` — apresentação e orientações gerais do repositório.

A estrutura poderá ser ampliada conforme novos materiais didáticos forem incorporados.

## Acessibilidade

O website foi desenvolvido considerando práticas de acessibilidade e usabilidade, incluindo:

- Utilização de elementos HTML semânticos.
- Adaptação a diferentes tamanhos de tela.
- Navegação por teclado.
- Indicação visual de foco nos elementos interativos.
- Link para acesso direto ao conteúdo principal.
- Respeito à preferência do usuário por movimento reduzido.

A acessibilidade também integra o planejamento dos materiais educacionais, especialmente por meio da previsão de legendas nas videoaulas.

## Desenvolvimento e organização

O desenvolvimento do Cappyo é realizado de forma colaborativa, com acompanhamento das atividades por meio do GitHub e do Trello.

O planejamento contempla etapas de definição de escopo, estruturação dos conteúdos, desenvolvimento das funcionalidades, produção de materiais didáticos, testes, documentação e publicação.

**Quadro de atividades:** https://trello.com/b/4BRoHoeM/cappyo

## Equipe

Projeto desenvolvido por estudantes da Universidade Tecnológica Federal do Paraná (UTFPR), campus Cornélio Procópio:

| Integrante | Área de contribuição | Perfis públicos e evidência |
| --- | --- | --- |
| Caelayne Aparecida Ribeiro Soares | Apoio à arquitetura do app | [GitHub](https://github.com/caelayne7) · [LinkedIn](https://www.linkedin.com/in/caelayne-aparecida-ribeirosoares7ab68235a/). A conta do GitHub publica esse LinkedIn, que identifica a integrante pelo nome completo e pelo vínculo com a UTFPR. A atribuição de apoio consta na proposta acadêmica. |
| Iandê de Freitas Richalski | Frontend e gamificação | [GitHub](https://github.com/ianderichalski) · [LinkedIn](https://www.linkedin.com/in/ianderichalski/), publicado pela conta. As contribuições ao app incluem [a trilha SQL](https://github.com/nguysutf/cappyo/commit/2b3f17f03) e [o sistema de XP e níveis](https://github.com/nguysutf/cappyo/commit/ba0c7e41b). |
| João Vitor de Oliveira Pinho | Desenvolvimento e exercícios de SQL | [GitHub](https://github.com/jvopinho) · [LinkedIn](https://www.linkedin.com/in/jvopinho/), publicado pela conta. A autoria do [exercício de escrita de SQL](https://github.com/nguysutf/cappyo/commit/2b0ee38d1) está associada ao mesmo GitHub. |
| Luiz Felipe Fernandes Ramos | Website, documentação e testes | [GitHub](https://github.com/LFelipeRamos) · [LinkedIn](https://www.linkedin.com/in/luizfelipefernanderamos/), publicado pela conta. O histórico registra [a landing page original](https://github.com/nguysutf/cappyo-website/commit/ffb8bf06e) e [a navegação da documentação](https://github.com/nguysutf/cappyo-website/commit/a48e59686). A atribuição de testes consta na proposta. |
| Pedro Lucas Sales Larini | Roteiros e produção de videoaulas | [GitHub](https://github.com/peluca2007) · [LinkedIn](https://www.linkedin.com/in/pedro-lucas-sales-larini-7a885b1a4/), publicado pela conta. O histórico vincula essa conta ao [roteiro de videoaulas](https://github.com/nguysutf/cappyo-website/commit/bc44c069a). A proposta registra gravação e edição. |

As áreas seguem a [atribuição de responsabilidades da proposta acadêmica](./docs/index.html#6-atribui-o-de-responsabilidades) e o histórico disponível. As atribuições compartilhadas são áreas de atuação e precisam ser confirmadas com a equipe caso sejam detalhadas por entrega ou autoria. A correspondência dos dez perfis foi conferida em novembro de 2026. Os cinco Currículos Lattes ficam pendentes de confirmação.

Cada perfil usa o avatar público da conta GitHub verificada, servido pelo próprio GitHub em tamanho reduzido, com iniciais do Cappyo como alternativa se a imagem falhar. Os ícones sob o nome e a contribuição abrem os perfis confirmados em nova aba. Os links são acessíveis por teclado e funcionam com JavaScript desativado. Um ícone de Currículo Lattes só será incluído quando a identidade e a URL estiverem confirmadas.

Os cartões usam o Invertocat preto oficial do GitHub e o ícone azul [in]® do LinkedIn, preservando as cores e proporções originais. [Diretrizes do GitHub](https://brand.github.com/foundations/logo) · [Diretrizes do LinkedIn](https://brand.linkedin.com/in-logo)

### Assinatura institucional

A seção **Criado na UTFPR** usa a aplicação reduzida do logotipo colorido. O SVG local contém os cinco contornos originais extraídos do PDF vetorial da versão horizontal e conserva suas cores e proporções. O manual de 2024 orienta retirar o nome por extenso do desenho em aplicações reduzidas. O nome da universidade e o campus continuam em texto na seção. A marca é aplicada sobre branco com largura de 112 a 144 px, junto à descrição da origem acadêmica. [PDF oficial da versão horizontal](https://www.utfpr.edu.br/comunicacao/design/marca-da-utfpr/utfpr-identidade-visual_horizontalcolorida.pdf/@@download/file) · [Manual da UTFPR, p. 10 e 13](https://www.utfpr.edu.br/comunicacao/design/manual-de-uso-da-identidade-visual-da-utfpr/identidade-visual-utfpr-2016-a4-1.pdf/@@display-file/file#page=10)

## Licença

O Cappyo foi concebido como um Recurso Educacional Aberto, com o propósito de facilitar o acesso ao conhecimento.

A licença de distribuição e reutilização do código e dos materiais didáticos ainda precisa ser formalmente definida e documentada no repositório.

---

**Cappyo — Aprenda SQL de forma interativa.**

Projeto acadêmico desenvolvido na UTFPR — Campus Cornélio Procópio, 2026.
