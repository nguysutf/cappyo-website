<div align="center">

![Vite](https://img.shields.io/badge/vite-8-646cff)
![Bun](https://img.shields.io/badge/bun-1.4-f9f1e1)
![HTML5](https://img.shields.io/badge/html5-css3-e34f26)
![Cloudflare Pages](https://img.shields.io/badge/cloudflare-pages-f38020)
![Status](https://img.shields.io/badge/status-publicado-10b981)

</div>

<h1 align="center">
  <img src="assets/brand/originais/cappyo-horizontal.png" alt="Cappyo" width="200">
</h1>

<h4 align="center">Cappyo Website: landing page e documentação do Recurso Educacional Aberto para aprender SQL jogando</h4>

<p align="center">
  <a href="https://cappyo.pages.dev/">Website</a> •
  <a href="https://cappyo-3k56.vercel.app/">Cappyo App</a> •
  <a href="#funcionalidades">Funcionalidades</a> •
  <a href="#dependências">Dependências</a> •
  <a href="#instalação">Instalação</a> •
  <a href="#publicação">Publicação</a>
</p>

<h1 align="center"></h1>

## Resumo

Este repositório reúne a landing page oficial, o roteiro pedagógico das videoaulas e a documentação acadêmica do **Cappyo**, um Recurso Educacional Aberto (REA) para o ensino introdutório de Structured Query Language (SQL).

A landing page segue a mesma identidade visual, tipografia (`Nunito Variable`), paleta de cores dos módulos e animações do mascote **Cappy** presentes na aplicação principal ([nguysutf/cappyo](https://github.com/nguysutf/cappyo)). Ela apresenta a proposta do projeto e oferece prévias interativas da trilha de SQL, do feedback imediato e do Laboratório de SQL antes de encaminhar o visitante para o [Cappyo App](https://cappyo-3k56.vercel.app/).

Projeto desenvolvido na disciplina Certificadora de Competência Comum da Universidade Tecnológica Federal do Paraná (UTFPR), Campus Cornélio Procópio.

## Autores

* Caelayne Aparecida Ribeiro Soares, Iandê de Freitas Richalski, João Vitor de Oliveira Pinho, Luiz Felipe Fernandes Ramos e Pedro Lucas Sales Larini.

## Funcionalidades

- **Apresentação com o Cappy:** entrada direta alinhada ao estilo visual do app, com acesso rápido ao [Cappyo App](https://cappyo-3k56.vercel.app/) no cabeçalho fixo (desktop e mobile).
- **Trilha interativa de SQL:** prévia fiel da trilha em curva SVG com botões circulares 3D clicáveis e alternância entre os cinco módulos (**SQL Básico**, **Manipulação de Dados**, **WHERE Avançado**, **Gerenciamento de Tabelas** e **JOIN** — 29 lições no app).
- **Demonstração de feedback animado:** barra de resposta correta com o Cappy comemorando (`acertou`) e confetes disparados ao entrar na tela ou ao clicar em **Continuar**.
- **Laboratório de SQL interativo:** janela integrada com as tabelas retráteis da base **Loja** (`clientes`, `produtos` e `pedidos`), cinco consultas de exemplo executáveis na hora, tabela de resultados em HTML e a animação do Cappy espiando (`espiando`) no topo do quadro.
- **Videoaulas de SQL:** lista das cinco aulas em ordem pedagógica, com miniaturas locais, carregamento sob demanda do player oficial do YouTube (`youtube-nocookie.com`), legendas em português e link direto para a playlist.
- **Documentação e roteiro pedagógico:** proposta acadêmica disponível em `/docs/` e roteiro detalhado das videoaulas em `/docs/roteiro.html` (e Markdown original em `/docs/roteiros-videoaulas-cappyo.md`).
- **Acessibilidade e desempenho:** HTML semântico validado com `html-validate`, navegação por teclado, fonte `Nunito Variable` hospedada localmente, layout responsivo e respeito a `prefers-reduced-motion`.

## Dependências

- Node.js (`24.x`)
- Bun (`1.4.0`)
- Vite 8 (build multipágina)
- HTML5, CSS3 e JavaScript vanilla (Web Animations API e `ResizeObserver`)
- `html-validate` (validação do código-fonte e do HTML gerado)

## Instalação

Considera-se que o Node.js e o Bun já estão instalados. Caso contrário, acesse [nodejs.org](https://nodejs.org/) e [bun.sh](https://bun.sh/).

```sh
$ git clone https://github.com/nguysutf/cappyo-website.git

$ cd cappyo-website

$ bun install --frozen-lockfile
```

## Executar o website

```sh
$ bun run dev
```

O website fica disponível em `http://localhost:5173`.

Outros comandos disponíveis na raiz do repositório:

| Comando | Descrição |
| --- | --- |
| `bun run build` | Gera a versão de produção multipágina em `dist/` |
| `bun run preview` | Serve a versão de produção localmente |
| `bun run lint` | Valida `index.html` e `docs/**/*.html` com `html-validate` |
| `bun run check` | Executa `lint`, `build` e valida `dist/index.html` |

### Metadados canônicos e Open Graph

Para gerar `<link rel="canonical">`, `og:url` e `og:image` com URLs absolutas no build de produção, defina a variável `CAPPYO_SITE_URL`:

```sh
$ CAPPYO_SITE_URL="https://cappyo.pages.dev/" bun run check
```

## Publicação

O website está publicado na **Cloudflare Pages** em [https://cappyo.pages.dev/](https://cappyo.pages.dev/), expondo as rotas:

- `/` — landing page principal
- `/docs/` — documentação acadêmica do projeto
- `/docs/roteiro.html` — roteiro pedagógico das cinco videoaulas
- `/docs/roteiros-videoaulas-cappyo.md` — fonte em Markdown do roteiro
- `/media/compartilhar-cappyo.png` — imagem de compartilhamento Open Graph (`1200×630`)

## Estrutura

- `index.html` — landing page principal do Cappyo.
- `assets/css/style.css` — tokens de design alinhados ao app, layout responsivo e componentes interativos.
- `assets/js/landing.js` — trilha interativa em curva SVG, animações do Cappy (`espiando` e `acertou`), laboratório interativo e player sob demanda das videoaulas.
- `assets/brand/` e `assets/fonts/` — logo oficial, poses do Cappy e fonte `Nunito Variable` hospedada localmente.
- `docs/` — documentação acadêmica (`index.html`), roteiro pedagógico (`roteiro.html`) e fonte Markdown.
- `scripts/video-lessons.js` — catálogo e renderização em tempo de build das cinco videoaulas.
- `public/` — favicons (`cappy-circulo`), `apple-touch-icon.png` e imagem Open Graph.
- `DESIGN.md` e `PRODUCT.md` — documentação de design tokens e contexto do produto.

## Licença

Recurso Educacional Aberto desenvolvido na UTFPR. A aplicação principal ([nguysutf/cappyo](https://github.com/nguysutf/cappyo)) é distribuída sob a licença MIT; a inclusão formal do arquivo `LICENSE` neste repositório segue o mesmo padrão do projeto.
