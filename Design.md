---
name: "Kestrel Hair Studio — Ochre Sunlit"
description: "Warm editorial design system pairing sunlit ochre and indigo accents with high-contrast serif headlines and organic pill geometry."
---

## Overview

Kestrel Hair Studio is a neighborhood hair studio built around technical precision—dry-cut geometry, bond-building color formulation, and unhurried one-on-one appointments. The design system balances editorial poise with everyday approachability: sunlit warm surfaces keep the experience calm and inviting, while crisp serif display typography and generous negative space frame hair craft as intentional architecture.

The target audience is local neighborhood regulars seeking transparent pricing, clear service durations, and effortless direct booking.

## Colors

The palette pairs a rich burnt-ochre primary (`#712C00` / `#92400E`) with a deep indigo secondary accent (`#4E45D5`) over sunlit cream surfaces (`#FFF8F6`). Neutral ink (`#231A15`) replaces stark black for softer contrast, while warm container steps separate service ledgers, lookbook frames, and booking panels without heavy borders.

```yaml
colors:
  light:
    primary: "#712C00"
    on-primary: "#FFFFFF"
    primary-container: "#92400E"
    on-primary-container: "#FFC2A5"
    secondary: "#4E45D5"
    on-secondary: "#FFFFFF"
    secondary-container: "#6860EF"
    on-secondary-container: "#FFFBFF"
    tertiary: "#00446D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#005C92"
    on-tertiary-container: "#A8D3FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#231A15"
    surface: "#FFF8F6"
    surface-dim: "#E8D6CF"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EB"
    surface-container: "#FDEAE3"
    surface-container-high: "#F7E4DD"
    surface-container-highest: "#F1DFD8"
    on-surface: "#231A15"
    surface-variant: "#F9DDD1"
    on-surface-variant: "#55433A"
    outline: "#887269"
    outline-variant: "#DCC1B6"
    inverse-surface: "#392E2A"
    inverse-on-surface: "#FFEDE6"
    inverse-primary: "#FFB693"
  dark:
    primary: "#FFB693"
    on-primary: "#562000"
    primary-container: "#92400E"
    on-primary-container: "#FFC2A5"
    secondary: "#C3C0FF"
    on-secondary: "#1F00A4"
    secondary-container: "#3A2DC2"
    on-secondary-container: "#B4B0FF"
    tertiary: "#98CBFF"
    on-tertiary: "#003354"
    tertiary-container: "#005C92"
    on-tertiary-container: "#A8D3FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A110E"
    on-background: "#F1DFD8"
    surface: "#1A110E"
    surface-dim: "#1A110E"
    surface-bright: "#423732"
    surface-container-lowest: "#140C09"
    surface-container-low: "#231A15"
    surface-container: "#271E19"
    surface-container-high: "#322823"
    surface-container-highest: "#3D322E"
    on-surface: "#F1DFD8"
    surface-variant: "#55433A"
    on-surface-variant: "#DCC1B6"
    outline: "#A38C82"
    outline-variant: "#55433A"
    inverse-surface: "#F1DFD8"
    inverse-on-surface: "#392E2A"
    inverse-primary: "#9A4614"
```

## Typography

**Cormorant Garamond** anchors display statements and section titles with high-contrast editorial grace. **Lato** handles navigation, service descriptions, and booking controls for crisp legibility at every size. **Source Code Pro** formats pricing, appointment durations, and studio hours with tabular alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 70px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a centered fixed-max-width 12-column grid (`1200px` max width) with `24px` gutters and generous `64px` vertical section rhythm. Mobile viewports collapse to a single fluid column with `20px` horizontal page margins. Internal component padding stays on a strict `4px`/`8px` step, keeping card interiors distinct from page-level section gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container`) and soft ambient elevation (`0 8px 24px -6px rgba(35, 26, 21, 0.08)`) on interactive cards and floating booking controls. Hairline `outline-variant` rules separate service ledger rows without boxing every item.

## Shapes

Organic, welcoming geometry defines every interactive and editorial surface. Buttons and availability pills use full-pill corners (`9999px`), while lookbook frames and service cards use generous `24px` (`lg`) and `16px` (`md`) radii.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are unhurried and tactile. Button hovers and pill selections settle in `120ms`, while booking drawers or lookbook panels decelerate smoothly over `260ms`. Only `transform`, `opacity`, and color properties animate, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Technically precise, warm, and transparent—never salesy or cliché. Example: _"Dry-cut geometry shaped to your natural fall, paired with bond-building gloss."_
- **Capitalisation:** Sentence case for headlines, navigation links, and service descriptions; title case reserved only for proper stylist names and studio name.
- **Button and action labels:** Action-oriented verb phrases naming the outcome (_"Book a Chair"_, _"Reserve with Maya"_, _"View Full Menu"_).
- **Numbers, dates, and units:** Durations in minutes (`75 min`), prices in whole dollars (`$115`), and studio hours in 12-hour format (`9:00 AM – 7:00 PM`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
