---
name: "FITONE — The Human Performance Experience"
description: "Industrial luxury athletic performance design system built on Obsidian Black, Ice White, Titanium Mint, kinetic Anton display typography, and 12-degree diagonal geometry."
---

## Overview

FITONE is a next-generation human performance centre combining the emotional intensity of an international sports campaign with the precision of luxury automotive engineering. The visual language is **High-Contrast Editorial Brutalism**: 70% deep Obsidian and Carbon blacks, 20% Ice White and stark monochromatic photography, and 10% disciplined Titanium Mint (`#00E5A3`) accents. Every layout relies on architectural 12-column grid discipline, intentional asymmetry, oversized kinetic typography layered with photography, and a signature 12-degree diagonal cut.

## Colors

The palette anchors on deep obsidian and graphite neutrals for maximum photographic contrast, punctuated by Titanium Mint for primary actions, kinetic moments, and active performance states.

- **Obsidian Black & Carbon Black:** Primary ground and architectural surfaces.
- **Graphite & Industrial Grey:** Technical lab surfaces, structural grid lines, and subtle tonal elevation.
- **Ice White & Titanium Silver:** High-contrast primary typography and technical metadata.
- **Titanium Mint:** High-precision longevity and performance accent used sparingly for primary CTAs, active indicators, and high-impact contrast bands.

```yaml
colors:
  obsidian-black: "#060707"
  on-obsidian-black: "#F5F5F2"
  carbon-black: "#0C0E0F"
  on-carbon-black: "#F5F5F2"
  graphite-grey: "#171A1C"
  on-graphite-grey: "#F5F5F2"
  industrial-grey: "#292D30"
  on-industrial-grey: "#F5F5F2"
  titanium-silver: "#A4A8AB"
  on-titanium-silver: "#060707"
  ice-white: "#F5F5F2"
  on-ice-white: "#060707"
  electric-volt: "#00E5A3"
  on-electric-volt: "#060707"
  primary: "#00E5A3"
  on-primary: "#060707"
  secondary: "#F5F5F2"
  on-secondary: "#060707"
  surface: "#060707"
  on-surface: "#F5F5F2"
  on-surface-variant: "#A4A8AB"
  surface-container-low: "#0C0E0F"
  surface-container: "#171A1C"
  surface-container-high: "#292D30"
  outline: "#292D30"
  outline-variant: "#A4A8AB"
```

## Typography

A three-voice typographic system pairing compressed kinetic display lettering (**Anton**) with clean geometric sans-serif body copy (**Manrope**) and precision technical telemetry (**Space Mono**). All display levels maintain tight negative tracking and uppercase impact.

```yaml
typography:
  display-hero:
    fontFamily: "Anton"
    fontSize: 160px
    fontWeight: 400
    lineHeight: 144px
    letterSpacing: -3px
  display-hero-mobile:
    fontFamily: "Anton"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.5px
  display-xl:
    fontFamily: "Anton"
    fontSize: 112px
    fontWeight: 400
    lineHeight: 104px
    letterSpacing: -2px
  display-xl-mobile:
    fontFamily: "Anton"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Anton"
    fontSize: 80px
    fontWeight: 400
    lineHeight: 78px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Anton"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Anton"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 58px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Anton"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Anton"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0px
  headline-md-mobile:
    fontFamily: "Anton"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Anton"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.25px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Space Mono"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 1.5px
  label-md:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 1px
```

## Layout & Spacing

Desktop layouts anchor on a 1440px canvas with a 12-column architectural grid, 64px horizontal page margins, and 24px column gutters. Full-bleed photographic sections break out edge-to-edge while typographic content aligns strictly to grid tracks. An 8px base spacing unit governs all vertical rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: 64px
```

## Elevation & Depth

Hierarchy is achieved through **Liquid Glassmorphism**: multi-layered optical crystal surfaces (`backdrop-filter: blur(24px) saturate(190%) brightness(1.08)`) with high background visibility (`rgba(255,255,255,0.05–0.14)`), directional top-left specular highlights, Fresnel glass edge reflections, soft internal depth shadows, and subtle environmental reflections over full-bleed sports photography and Electric Volt rim lighting. Navigation floats as a spatial frosted glass capsule, while membership passes render as physical crystal cards with visible thickness.

## Shapes

Sharp architectural geometry defines the brand. Corners default to `0px`, paired with a signature 12-degree diagonal cut on primary buttons, section transitions, and membership passes. Circular geometry (`9999px`) is restricted strictly to the hero "WATCH THE FILM" playback control and technical telemetry indicators.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 0px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and purposeful. Micro-interactions snap in 120ms, image reveals and colour transitions glide in 320ms, and parallax/scroll-driven shifts follow an automotive deceleration curve. All animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Powerful, disciplined, direct, and inspirational. Short declarative sentences ("Strength is earned. Confidence is built."). Zero fitness clichés or buzzwords.
- **Capitalisation:** All-caps for Anton display headlines, Space Mono technical labels, and primary CTA buttons. Sentence case for Manrope editorial body copy and trainer biographies.
- **Action labels:** Direct outcome verbs paired with directional arrows (`START MY JOURNEY ↗`, `EXPLORE THE GYM →`, `CONTINUE TO WHATSAPP ↗`).
- **Numbers:** Tabular numerals (`tabular-nums`) for all performance indices, pricing, calculator outputs, and day counters.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Slider** → `@components/slider.html` — `slider-continuous`, `slider-discrete`, `slider-range`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
