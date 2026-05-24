Scope: surgical fixes only. No redesign, no motion/visual system changes.

### 1. Hero overlay (contrast)
In `src/components/Landing.tsx`, inside the hero `<section id="top">`, add a sibling layer after the `GRV01` wrapper and before the content block:
- `<div className="pointer-events-none absolute inset-0 bg-black/15 md:bg-black/20" />`
- Sits above animated background, below content (content already uses `z-10`).

### 2. Headline — force 3 desktop lines
Goal lines (ES):
1. Nos integramos a tu equipo
2. para evolucionar
3. tu ecosistema digital.

Approach:
- In `src/lib/i18n.tsx`, split `hero.title.a` into `hero.title.a` + `hero.title.b`, and rename current gradient `hero.title.b` to `hero.title.c` (still gradient). Apply same split for EN and PT with editorial equivalents:
  - ES: a="Nos integramos a tu equipo", b="para evolucionar", c="tu ecosistema digital."
  - EN: a="We embed into your team", b="to evolve", c="your digital ecosystem."
  - PT: a="Integramos seu time", b="para evoluir", c="seu ecossistema digital."
- In Landing hero `<h1>`, render:
  ```
  {a}<br className="hidden md:block" /> {b}<br className="hidden md:block" /> <span className="text-gradient">{c}</span>
  ```
  Mobile keeps natural wrapping (spaces collapse `<br>` hidden); desktop forces 3 lines.

### 3. Description — white text + 2 balanced desktop lines
- Change paragraph class from `text-muted-foreground` to `text-white/90` (keep within design token usage; `text-white` is acceptable per request for max contrast).
- Widen `max-w-xl` → `max-w-3xl` and remove `text-balance` so the manual break controls layout; add `<br className="hidden md:block" />` after "se incorpora a tu compañía" portion.
- Since the break point is language-specific, store the description as two keys `hero.sub.a` and `hero.sub.b` per locale:
  - ES: a="Somos un equipo senior de producto y tecnología que se incorpora a tu compañía", b="en modelo white-label para escalar, optimizar y evolucionar lo que ya construiste."
  - EN / PT: equivalent two-part splits keeping balance.
- Render: `{a}<br className="hidden md:block" /> {b}`.

### 4. Process carousel — respect container grid
Issue: `ProcessCarousel` is rendered outside the `max-w-7xl` wrapper and cards use `w-[78vw]` which causes edge bleed.
Fixes in `src/components/Landing.tsx`:
- Move `<ProcessCarousel />` inside the existing `<div className="mx-auto max-w-7xl px-6">` block of section `#process`.

Fixes in `src/components/ProcessCarousel.tsx`:
- Remove the outer full-width assumption; keep `relative overflow-hidden` and edge mask, but make card widths grid-friendly: `w-[280px] md:w-[320px] lg:w-[340px]` (uniform sizing, no viewport-width units).
- Keep gap-6, marquee animation, pause-on-hover. Cards remain equal sized.

### 5. Snapshots copy updates
In the snapshots array in `Landing.tsx`:
- First card: `name: "Marketplaces"`, `tag: "Marketplace · Payments · Loyalty · Logistics · Gamification"`. Metrics unchanged.
- Second card (Helix Logistics): restructure content while preserving card shell/styling.
  - Add a small `subtitle` "Operational Systems" rendered under the name in muted mono style consistent with existing typography hierarchy.
  - Add a one-line description "Designed for scale, continuity and complex internal operations." rendered above the control panel.
  - Replace 3 metric tiles with:
    - "Millions" / "Of synchronized records"
    - "Enterprise-grade" / "Architecture"
    - "High performance" / "Cross-platform integrations"
  - Keep sparkline + live badge + container styles intact.
- To avoid breaking the first card, allow optional `subtitle` and `description` fields on the card object; render them conditionally so Marketplaces card is visually unchanged aside from name/tag.

### Out of scope
- No changes to GRV01 animation, color tokens, motion timings, nav, footer, contact form, or other sections.
- No new components; only edits to `Landing.tsx`, `ProcessCarousel.tsx`, and `i18n.tsx`.
