---
name: Cappyo
description: Landing page alinhada à identidade visual, tipografia e padrões de interface do Cappyo App (nguysutf/cappyo).
colors:
  bg: "#f8fafc"
  surface: "#ffffff"
  surface-hover: "#f1f5f9"
  ink: "#0f172a"
  muted: "#475569"
  border: "#e2e8f0"
  border-dark: "#cbd5e1"
  violet: "#7c3aed"
  violet-edge: "#5b21b6"
  violet-link: "#6d28d9"
  violet-deep: "#2e1065"
  violet-tint: "#f5f3ff"
  violet-border: "#ddd6fe"
  success: "#0b7a5e"
  success-edge: "#075c46"
  success-light: "#d1fae5"
  warning: "#b45309"
  warning-light: "#fef3c7"
  info: "#1d6fb8"
  info-light: "#e0f2fe"
  secondary: "#be185d"
  secondary-light: "#fce7f3"
  editor-bg: "#181822"
  editor-ink: "#f8fafc"
typography:
  display:
    fontFamily: "Nunito Variable, Nunito, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Nunito Variable, Nunito, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.8vw, 3rem)"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Nunito Variable, Nunito, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: "Nunito Variable, Nunito, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  code:
    fontFamily: "Fira Code, ui-monospace, Liberation Mono, monospace"
    fontSize: "0.875rem"
    lineHeight: 1.65
rounded:
  control: "12px"
  action: "14px"
  card: "16px"
  hero-card: "18px"
  pill: "999px"
---

# Design System: Cappyo Website (App-Aligned)

## Overview

A landing page compartilha a mesma linguagem visual do **Cappyo App** (`nguysutf/cappyo`, PR #7 `refactor/ui-ux`): fundo clean `#f8fafc`, cartões brancos com borda de `2px solid #e2e8f0`, botões táteis 3D em violeta vibrante (`#7c3aed` com base `#5b21b6`), tipografia **Nunito Variable** em pesos altos (`800`/`900`), paleta dos cinco módulos da trilha e o mascote **Cappy** atualizado com bandana roxa e cilindro de banco de dados.

## Colors

- **Canvas & Surfaces:** `#f8fafc` (`--bg`), `#ffffff` (`--surface`), `#f1f5f9` (`--surface-hover`), bordas `2px solid #e2e8f0` (`--border`).
- **Brand Violet:** `#7c3aed` (`--violet`), base 3D `#5b21b6` (`--violet-edge`), links acessíveis `#6d28d9` (`--violet-link`), destaque suave `#f5f3ff` (`--violet-tint`) com borda `#ddd6fe` (`--violet-border`) e texto `#2e1065` (`--violet-deep`).
- **Módulos da Trilha (espelhados de `ModuleSection.module.scss`):**
  1. SQL Básico: `#7c3aed`
  2. Manipulação de Dados: `#0b7a5e`
  3. WHERE Avançado: `#b45309`
  4. Gerenciamento de Tabelas: `#1d6fb8`
  5. JOIN: `#be185d`
- **SQL Editor:** `#181822` com palavras-chave `#7dd3fc` e literais `#a7f3d0`.

## Brand Assets

- **Logo principal (`assets/brand/cappyo-horizontal.webp`):** extraída diretamente de `apps/web/public/logo.png` (Cappy piscando sobre wordmark Cappyo + cilindro de banco de dados roxo).
- **Mascote / Favicon (`assets/brand/cappyo-mascote.webp` e `public/favicon*.png`):** extraída de `apps/web/public/favicon.png` (Cappy com joinha e bandana roxa).
- **Cappy espiando (`assets/brand/cappy-espiando.webp`):** extraída de `apps/web/src/assets/cappy/cappy-espiando.png`, apoiada sobre a borda superior do cartão de demonstração como no `.heroCappy` da trilha do app.
