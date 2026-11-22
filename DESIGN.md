---
name: Cappyo
description: Caderno de consultas para apresentar a prática de SQL.
colors:
  paper: "#faf6ef"
  ink: "#211a2f"
  muted: "#5b5366"
  violet: "#5632a2"
  violet-dark: "#352051"
  lavender: "#eee7fa"
  mint: "#e0f3eb"
  pine: "#135b50"
  rule: "#dacde3"
  frame-edge: "#c8b9da"
  off-white: "#fffdfa"
  white: "#ffffff"
  syntax-keyword: "#dbc5ff"
  syntax-literal: "#b7efd9"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 5.75rem)"
    fontWeight: 730
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.75rem)"
    fontWeight: 720
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.55
  code:
    fontFamily: "ui-monospace, Liberation Mono, monospace"
    fontSize: "0.875rem"
    lineHeight: 1.62
rounded:
  control-compact: "6px"
  action-code: "7px"
  frame: "8px"
  surface: "12px"
  status: "30px"
spacing:
  control-gap: "0.5rem"
  text-gap: "0.75rem"
  list-gap: "1.25rem"
  section-min: "2rem"
  section-max: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.action-code}"
    padding: "0.625rem 1.125rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.violet-dark}"
  button-close:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.control-compact}"
    padding: "0.375rem 0.75rem"
    height: "2.75rem"
  capture-action:
    textColor: "{colors.violet}"
    height: "2.75rem"
  status-chip:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.pine}"
    typography: "{typography.label}"
    rounded: "{rounded.status}"
    padding: "0.25rem 0.625rem"
  code-block:
    backgroundColor: "{colors.violet-dark}"
    textColor: "{colors.off-white}"
    typography: "{typography.code}"
    rounded: "{rounded.action-code}"
    padding: "0.75rem"
  demo-surface:
    backgroundColor: "{colors.lavender}"
    rounded: "{rounded.surface}"
    padding: "clamp(1rem, 1.9vw, 1.625rem)"
---

# Design System: Cappyo

## Overview

**Creative North Star: "Caderno de consultas"**

O marfim dá unidade à leitura. A tipografia densa dos títulos e o violeta das ações orientam o olhar. Linhas finas organizam listas, etapas e seções com a cadência de um caderno.

As capturas do Cappyo App mantêm suas cores e seus elementos. A área lavanda distingue a demonstração da leitura. A menta aproxima o feedback dos recursos de apoio.

**Key Characteristics:**

- Marfim, tinta e violeta nas superfícies principais.
- Títulos expressivos e leitura em fonte do sistema.
- Capturas reais legendadas e recortes adequados ao espaço disponível.
- Listas com divisórias finas e áreas de toque generosas.

## Colors

### Primary

- **Violeta de anotação:** marca, ação principal, links, foco e ênfase no título.
- **Violeta profundo:** fundo do código e estado de hover da ação principal.

### Secondary

- **Lavanda do caderno:** reúne o enunciado, a consulta e a captura na demonstração.
- **Menta de apoio e verde pinho:** dão contraste ao feedback, ao estado da lição e ao material complementar.

### Neutral

- **Marfim e papel claro:** separam o fundo contínuo das áreas de leitura e da moldura da captura.
- **Tinta e cinza violeta:** separam texto principal e informação secundária.
- **Linhas lavanda:** organizam divisórias e contornos.

**The Action and Feedback Rule.** Use violeta para ações e menta com verde pinho para informação de apoio e feedback.

## Typography

Bricolage Grotesque conduz os títulos e o nome Cappyo no rodapé. A fonte do sistema sustenta o texto corrido, e a monoespaçada mantém os comandos e a pontuação do SQL distinguíveis.

A assinatura horizontal no cabeçalho e na imagem de compartilhamento usa a arte fornecida pela equipe. O rodapé combina o mascote inteiro com o nome em texto. Os ícones pequenos usam um recorte do rosto. [Originais e formatos da marca](./assets/brand/README.md)

- **Display:** título principal fluido, com ajuste específico para celulares.
- **Headline:** títulos de seção em Bricolage, com entrelinha compacta e corpo menor que o destaque principal.
- **Title e body:** títulos de etapas com peso forte e descrições com entrelinha de leitura.
- **Label:** legendas e estados ficam próximos ao elemento que descrevem.

**The SQL Code Rule.** Use monoespaçada nos comandos e preserve a distinção de palavras-chave e literais no bloco SQL.

## Layout

A coluna de conteúdo tem largura máxima de 75 rem com margens laterais fluidas. Grades assimétricas reúnem uma explicação e sua evidência visual. As seções usam respiro vertical fluido entre 2 e 4 rem.

Até 980 px, as colunas se aproximam em largura. Entre 651 e 880 px, a demonstração ocupa a largura do bloco, com explicação e consulta lado a lado acima da captura. O feedback usa um recorte específico até 880 px. Até 650 px, os blocos passam a uma coluna, a navegação se recolhe em um controle nativo e a imagem ampliada ganha um recorte próprio. Até 480 px, a demonstração mostra um recorte compacto do resultado.

## Elevation & Depth

A profundidade vem das superfícies violeta, lavanda e menta, das molduras e das divisórias de 1 px. O diálogo usa papel marfim e uma camada escura para destacar a captura ampliada.

## Shapes

Cantos discretos ligam código e botões, molduras e superfícies. O raio maior pertence aos blocos de demonstração, vídeo e diálogo. As pílulas de menta ficam junto ao estado ou resultado que nomeiam.

## Components

### Buttons

A ação principal é violeta com texto branco e recebe violeta profundo no hover. O fechamento do diálogo usa a mesma cor em um botão compacto. A ampliação de captura aparece como texto violeta sublinhado. O foco visível tem contorno violeta de 3 px com afastamento de 4 px.

### Chips

Os indicadores de resultado e de lição usam texto verde-pinho e fundo menta. O rótulo explicita a informação apresentada em cada estado.

### Navigation

Links do cabeçalho em linha no desktop. No celular, o menu abre uma lista de links sobre papel marfim e fecha com Escape. As ações navegáveis têm área de toque de pelo menos 44 px.

### SQL e captura

O SQL fica em um bloco de violeta profundo com texto claro. A captura usa legenda e borda fina. O diálogo reúne a imagem maior e uma tabela HTML com os dados simulados.

## Do's and Don'ts

### Do

- **Do** mantenha o violeta de foco visível, com espaço entre o contorno e o controle.
- **Do** use recortes de captura que preservem o conteúdo e mantenha seu contexto em texto.
- **Do** conserve as distinções de cor e o rótulo dos estados da trilha.
