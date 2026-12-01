---
name: "AgentBazaar"
description: "A high-contrast dark-mode developer marketplace design system built on Noir minuit (#0B0B0C), Blanc pur (#FFFFFF), and Vert citron (#C6F432)."
---

## Overview

AgentBazaar is built for software engineers who build, share, and buy AI coding agent extensions—skills, hooks, slash commands, sub-agents, MCP servers, and plugins. The interface pairs a razor-sharp **Noir minuit** (`#0B0B0C`) canvas with **Blanc pur** (`#FFFFFF`) typography and electric **Vert citron** (`#C6F432`) accents for primary actions, pricing highlights, and security verification.

The visual direction blends **Minimalism** with **High-Contrast Technical Craft**: pure dark neutrals keep code blocks and cards crisp without glare, hairline zinc borders separate modular cards, and **Vert citron** cuts through cleanly for interactive focus.

## Colors

The palette is built directly from three anchor brand colors—`noir-minuit` (`#0B0B0C`), `blanc-pur` (`#FFFFFF`), and `vert-citron` (`#C6F432`)—supported by neutral charcoal surface steps for cards and inputs.

- **Noir minuit (`#0B0B0C`):** Primary page canvas (`surface`, `background`) and foreground text on `Vert citron` buttons (`on-primary`).
- **Blanc pur (`#FFFFFF`):** Primary headings, body text (`on-surface`), and high-contrast secondary badges.
- **Vert citron (`#C6F432`):** Primary CTAs (`primary`), paid pricing, terminal prompts, and `CI scanned` / `Reviewed` verification signals (`success`).
- **Surface Hierarchy:** Steps from `surface-container-lowest` (`#070708`) and `surface` (`#0B0B0C`) up through `surface-container-low` (`#121214`), `surface-container` (`#161618`), and `surface-container-high` (`#1E1E21`).

```yaml
colors:
  noir-minuit: "#0B0B0C"
  blanc-pur: "#FFFFFF"
  vert-citron: "#C6F432"
  primary: "#C6F432"
  on-primary: "#0B0B0C"
  primary-container: "#D4F762"
  on-primary-container: "#0B0B0C"
  secondary: "#FFFFFF"
  on-secondary: "#0B0B0C"
  secondary-container: "#27272A"
  on-secondary-container: "#FFFFFF"
  tertiary: "#C6F432"
  on-tertiary: "#0B0B0C"
  tertiary-container: "#283500"
  on-tertiary-container: "#C6F432"
  success: "#C6F432"
  on-success: "#0B0B0C"
  success-container: "#1F260B"
  on-success-container: "#C6F432"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  warning: "#F59E0B"
  on-warning: "#0B0B0C"
  info: "#FFFFFF"
  on-info: "#0B0B0C"
  background: "#0B0B0C"
  on-background: "#FFFFFF"
  surface: "#0B0B0C"
  surface-dim: "#0B0B0C"
  surface-bright: "#28282C"
  surface-container-lowest: "#070708"
  surface-container-low: "#121214"
  surface-container: "#161618"
  surface-container-high: "#1E1E21"
  surface-container-highest: "#28282C"
  on-surface: "#FFFFFF"
  surface-variant: "#27272A"
  on-surface-variant: "#A1A1AA"
  outline: "#929091"
  outline-variant: "#27272A"
  inverse-surface: "#FFFFFF"
  inverse-on-surface: "#0B0B0C"
  inverse-primary: "#506600"
```

## Typography

AgentBazaar uses a three-font technical pairing: **Alata** for geometric display and section headlines, **Instrument Sans** for crisp UI and documentation body copy, and **Spline Sans Mono** for package slugs, version tags, CLI commands, license identifiers, and numeric metrics (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) with `24px` gutters and `32px` outer page padding. On tablet and mobile, multi-column card grids collapse cleanly to 2 columns and 1 column respectively, and filter sidebars fold into a drawer or horizontal filter bar. All spacing adheres to a strict `4px` / `8px` base scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers and Low-Contrast Hairline Outlines** (`1px solid` using `outline-variant` `#27272A`) rather than heavy drop shadows. Cards sit on `surface-container` (`#161618`) over `surface` (`#0B0B0C`), and interactive hover states step up to `surface-container-high` (`#1E1E21`) with a brighter `outline` border. Code blocks and CLI snippets recess into `surface-container-lowest` (`#070708`).

## Shapes

Corners are crisp and technical—restrained radii keep cards and badges feeling like modular software components rather than consumer bubbles.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is immediate and mechanical. Hover states, filter toggles, and copy-to-clipboard feedback land within `100ms` (`ease-out`), while drawers and modal overlays enter over `200ms`. Nothing loops or pulses decoratively.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and verifiable. Write like a package registry (`v2.4.1`, `MIT`, `CI scanned 2h ago`), never like marketing fluff. Avoid buzzwords ("supercharge", "revolutionize", "seamless").
- **Capitalisation:** Sentence case for headings, descriptions, and navigation; `UPPERCASE` or `mono-sm` only for short technical tags (`MCP`, `MIT`, `v1.4.0`).
- **Terminology:** Use consistent extension types: `Skill`, `Hook`, `Slash Command`, `Sub-Agent`, `MCP Server`, `Plugin`. Use `Compatible with` for agent targets (`Claude Code`, `Cursor`, `Windsurf`, `Codex CLI`, `Aider`).
- **Button labels:** Action-oriented verb phrases (`Download Extension`, `Buy License · $19`, `Copy Install Command`, `Browse Catalog`).
- **Numbers & units:** Always use `tabular-nums` for prices (`$19`, `Free`), download counts (`14.2k`), versions (`v2.4.1`), and star ratings (`4.9`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
