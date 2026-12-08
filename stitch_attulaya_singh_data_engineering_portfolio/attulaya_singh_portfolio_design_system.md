---
name: "Attulaya Singh — Data Engineering Portfolio"
description: "Minimal, futuristic dark-mode engineering design system with electric lime accents, crisp 1px borders, and high-contrast technical typography."
---

## Overview

A minimal, futuristic engineering-inspired design system built for a Data Engineer and Analytics Engineer. Inspired by Linear's precision, Vercel's typographic hierarchy, and modern data platform consoles, the system pairs deep obsidian-forest neutrals with high-energy electric lime (`#B6F56A`) to communicate technical credibility, analytical rigor, and production-grade clarity.

The aesthetic relies on generous negative space, crisp 1px structural borders, subtle grid textures, and tabular numerical metrics rather than decorative gradients or heavy shadows.

## Colors

The palette is dark-mode by default, anchored by three stepped neutral surfaces (`#0B0F0E` base canvas, `#111816` secondary surface, `#151D19` card surface) and an electric lime primary accent (`#B6F56A`) reserved for key actions, active pipeline nodes, and focal highlights.

- **Primary (`#B6F56A`):** Electric lime used for primary CTAs, active pipeline indicators, and highlighted headline keywords. Paired with `#102000` (`on-primary`) for high-contrast legible text on accent fills.
- **Surface Hierarchy:** `#0B0F0E` (`surface`), `#111816` (`surface-container-low`), and `#151D19` (`surface-container`) step outward cleanly without pure black halation.
- **Text Hierarchy:** `#F5F7F4` (`on-surface`) for primary headings and body copy; `#929B95` (`on-surface-variant`) for secondary descriptions and metadata.
- **Borders:** `#26312B` (`outline`) for crisp 1px card edges, timeline rails, and structural dividers.

```yaml
colors:
  primary: "#B6F56A"
  on-primary: "#102000"
  primary-container: "#1F3700"
  on-primary-container: "#D2FF9B"
  secondary: "#9BD851"
  on-secondary: "#102000"
  surface: "#0B0F0E"
  surface-container-low: "#111816"
  surface-container: "#151D19"
  surface-container-high: "#1C2621"
  on-surface: "#F5F7F4"
  on-surface-variant: "#929B95"
  outline: "#26312B"
  outline-variant: "#1B241F"
  success: "#B6F56A"
  on-success: "#102000"
  warning: "#F5C26B"
  on-warning: "#241800"
  error: "#FF897D"
  on-error: "#410002"
```

## Typography

A three-font technical hierarchy: **Space Grotesk** for geometric, authoritative display and section headings; **Inter** for clean, highly legible body copy and descriptions; and **Space Mono** for SQL snippets, pipeline node tags, timestamps, and technical metadata. All numerical metrics use `tabular-nums` for vertical alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 66px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (`1200px` max container) on desktop with a 12-column structure and `24px` gutters, collapsing cleanly to a single-column **Fluid Grid** on mobile (`390px`) with `20px` horizontal page padding and `0px` horizontal overflow. A strict `8px` base spacing rhythm (with `4px` micro-steps) governs all internal card padding and vertical section cadence.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is communicated through **tonal surface stepping** (`#0B0F0E` -> `#111816` -> `#151D19`) paired with **crisp 1px ghost borders** (`#26312B`), rather than heavy drop shadows. Interactive cards brighten their border subtly toward `#B6F56A` at low opacity on hover and lift by `2px` without blurring text. Sticky navigation uses a translucent `#0B0F0E` surface with minimal `backdrop-blur` and a bottom `1px` border.

## Shapes

Controlled, precision-machined corners: `8px` (`DEFAULT`) for buttons and interactive controls, `12px` (`md`) for data cards and terminal panels, `16px` (`lg`) for featured project and experience containers, and `9999px` (`full`) for status pills and skill tags.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and restrained. Hover transitions on buttons, links, and cards resolve within `150ms` using `ease-out`. Scroll-triggered section reveals decelerate smoothly over `300ms` without layout shifts. Pipeline flow indicators in the hero console animate continuously along SVG paths while respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and grounded in measurable outcomes. Avoids marketing buzzwords ("revolutionize", "seamlessly", "elevate") in favor of concrete engineering facts (PySpark migrations, 7,000+ assets catalogued, 99.5% AUC).
- **Capitalisation:** Title Case for major section headings and navigation items; sentence case for body copy and achievement bullets; uppercase `Space Mono` for eyebrow metadata tags.
- **Numbers & metrics:** All metrics use `tabular-nums` and exact figures supplied by the engineer's actual experience.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
