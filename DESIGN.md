---
name: Grace Cafe
description: Warm editorial Ethiopian espresso & bakery web experience in deep forest, warm gold, and cream paper.
colors:
  forest: "#1a3530"
  forest-deep: "#152c28"
  forest-mid: "#24453f"
  forest-border: "#3b5c55"
  gold: "#e3c38e"
  ochre: "#7a521a"
  cream: "#f3ede2"
  paper-warm: "#e5dccb"
  stone-border: "#d9d1c0"
  stone-muted: "#c9bfa9"
  ink-body: "#3a4a45"
  ink-muted: "#5d6b66"
  status-open: "#7fd18b"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(50px, 7vw, 116px)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.045em"
  heading:
    fontFamily: "Poppins, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.09
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.67
    letterSpacing: "0em"
rounded:
  pill: "9999px"
  card-lg: "32px"
  card-md: "16px"
  leaf-sm: "14px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  card-menu-mobile:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.card-md}"
    padding: "14px"
---

## Overview
Grace Cafe uses an editorial, high-contrast warm palette pairing deep forest green (`#1a3530`) with sunlit cream (`#f3ede2` / `#e5dccb`) and warm gold (`#e3c38e`) accents.

## Colors
- **Primary ground (dark sections):** `#1a3530` (`forest`), `#24453f` (`forest-mid`) for elevated pills/surfaces, `#3b5c55` for hairlines.
- **Primary ground (light sections):** `#e5dccb` (`paper-warm`) canvas with `#f3ede2` (`cream`) cards.
- **Accents:** `#e3c38e` (`gold`) on dark surfaces; `#7a521a` (`ochre`) on light surfaces for WCAG AA contrast.

## Typography
- Primary family: `Poppins` across display, headings, UI controls, and body copy.
- Display headings use tight negative tracking (`-0.02em` to `-0.045em`); uppercase labels use wide tracking (`0.18em`–`0.3em`).

## Layout
- Max container width: `1440px` (`HomePage`) / `1280px` (`MenuPage`, `VisitUsPage`) with `48px` desktop horizontal padding and `20px` mobile padding (`mobile:` = `max-width: 767px`).

## Elevation & Depth
- Dark hero photography uses directional linear scrims (`rgba(26,53,48,0.8)` → `0.96`).
- Elevated cards use soft, deep shadows (`0 24px 48px rgba(0,0,0,0.35)` on dark, `0 8px 24px rgba(26,53,48,0.08)` on light).

## Shapes
- Organic asymmetrical "leaf" corners (`rounded-tl-[32px] rounded-br-[32px] rounded-tr-[10px] rounded-bl-[10px]`) on signature photo frames, tasting cards, and the `G` brand badge.
- Full pills (`9999px`) for CTAs, category filters, and search inputs.

## Components
- `GraceHeader` / `Navbar`, `MarqueeStrip`, `CafeShowcase` (tilted tasting card stack), `Reveal`, `SmoothImage`, `GraceFooter`.

## Do's and Don'ts
- **Do:** Keep `Poppins` and the `#1a3530` / `#e3c38e` / `#e5dccb` token palette consistent across all pages.
- **Don't:** Use the leftover `tailwind.config.js` `paper`/`cobalt`/`Archivo` tokens on Grace Cafe customer pages, or hide remote images at `opacity-0` without a visible fallback.
