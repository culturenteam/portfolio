# Design System — Poliksena Christova Portfolio

Single source of truth for every visual decision in this codebase.
If it's not documented here, it doesn't belong in the CSS.

---

## Architecture

```
css/
  tokens.css      ← all CSS custom properties — edit here only
  base.css        ← reset, body, layout containers, type utilities
  components.css  ← ATOMS → MOLECULES → ORGANISMS

_partials/
  nav.html        ← single nav source of truth ({{root}} placeholder)
  footer.html     ← standard footer (dark surface with links)
  footer-minimal.html ← contacts page footer (light, copyright only)

build.js          ← injects partials into every HTML file
                     run: node build.js
```

**Rule:** Never edit nav or footer HTML directly inside a page file.
Edit the partial, then run `node build.js`.

---

## Colour System

### Primitives (raw palette — `tokens.css` only)

| Token | Value | Notes |
|---|---|---|
| `--c-black` | `#000000` | — |
| `--c-off-black` | `#141414` | Default text, dark surfaces |
| `--c-bone` | `#f5f5f0` | Text on dark |
| `--c-white` | `#ffffff` | Light surfaces |
| `--c-warm` | `#fff5e6` | Warm tint — neoshare hero |
| `--c-yellow` | `#fad91f` | Yellow accent — Domestina hero |
| `--c-brand` | `#910590` | Brand purple |
| `--c-accent-red` | `#dd0042` | Hover/action |

> **Never use primitives directly in components.** Use semantic tokens.

### Semantic Tokens (use in components)

| Token | Maps to | Use |
|---|---|---|
| `--text-primary` | `--c-off-black` | Body text on light surfaces |
| `--text-secondary` | `--c-gray-700` | Supporting / caption text |
| `--text-on-dark` | `--c-bone` | All text on dark surfaces |
| `--text-on-dark-muted` | `rgba(255,255,255,0.7)` | Subtitles on dark |
| `--surface-elevated` | `--c-white` | Cards, light content areas |
| `--surface-darker` | `--c-black` | Nav, hero (dark variant), footer |
| `--surface-warm` | `--c-warm` | neoshare hero bg |
| `--surface-yellow` | `--c-yellow` | Domestina hero bg |
| `--action-hover` | `--c-accent-red` | Link / button hover state |
| `--border-strong` | `--c-off-black` | Dividers on light surfaces |
| `--border-on-dark` | `rgba(255,255,255,0.2)` | Dividers on dark surfaces |

### Section Surface Classes

These classes set `background-color` and `color` for a full-bleed section.
The nav JS reads the **first section's class** on page load to decide nav text colour.

| Class | Surface | Nav state triggered |
|---|---|---|
| `section--darker` | Black (`--surface-darker`) | Default (white nav text) |
| `section--light` | White (`--surface-elevated`) | `nav--on-light` |
| `section--warm` | Warm cream (`--surface-warm`) | `nav--on-light` |
| `section--yellow` | Yellow (`--surface-yellow`) | `nav--on-light` |

---

## Typography

Two families, always loaded from Google Fonts:

| Role | Family | Weights |
|---|---|---|
| Display / headings | Bricolage Grotesque | 600, 800 |
| Body / UI | Inter | 400, 500 |

### Type Scale

| Token | Clamp | Role |
|---|---|---|
| `--type-display-*` | 64px → 128px | Hero titles |
| `--type-h1-*` | 48px → 80px | Page / case study titles |
| `--type-h2-*` | 32px → 40px | Section titles, metric names |
| `--type-h3-*` | 20px → 24px | Sub-headings |
| `--type-body-lg-*` | 18px → 24px | Lede / intro paragraphs |
| `--type-body-*` | 16px (fixed) | All body copy |
| `--type-label-*` | 14px (fixed) | Nav links, badges, captions |

---

## Spacing — 8pt Grid

Every gap, padding, and margin is a multiple of 8px.
Use semantic gap tokens in components; use raw `--s-*` only in tokens.css.

| Semantic | Raw | px | Use |
|---|---|---|---|
| `--gap-xs` | `--s-1` | 8 | Tight groups (badges, icon+label) |
| `--gap-sm` | `--s-2` | 16 | Paragraph rhythm, form fields |
| `--gap-md` | `--s-3` | 24 | Within a card or block |
| `--gap-lg` | `--s-5` | 40 | Between sub-sections |
| `--gap-xl` | `--s-8` | 64 | Block-level breathing room |
| `--gap-2xl` | `--s-12` | 96 | Section separators |

`--s-h` (4px) is a half-step for nudges only — badges, icon offsets. Do not use for layout.

---

## Layout

| Token | Value | Notes |
|---|---|---|
| `--page-max` | 1920px | Absolute outer cap on content width |
| `--content-max` | 1280px | Case study content column |
| `--reading-max` | 720px | Prose (lede, subtitles, long paragraphs) |
| `--aside-max` | 504px | Left column in split layouts |
| `--space-page-x` | clamp(16px, 5vw, 80px) | Horizontal page padding |

---

## Components

### Nav organism

**Never edit nav HTML in page files — edit `_partials/nav.html` and run `node build.js`.**

The nav has three CSS states, toggled by JS:

| State | When | Background | Text |
|---|---|---|---|
| (default) | Page load, dark first section | `--surface-darker` | white |
| `.nav--on-light` | Page load, light first section | `--surface-elevated` | `--text-primary` |
| `.nav--scrolled` | `scrollY > 40px` | `rgba(20,20,20,0.92)` + blur | white |

Transition is disabled on initial paint (no flash), re-enabled on next frame.

---

### Section modifier classes

Used on `<section>` to set full-bleed surface:

```html
<section class="section section--darker section--flush">
```

`section--flush` removes padding-block from the section shell; padding is handled
internally by the hero/content component inside it.

---

### Case study layout

Three block variants, all inside `.case-content > .case-content__inner`:

| Class | Layout | When to use |
|---|---|---|
| `.case-block--prose` | Single column, `flex column` | Challenge / context intros — title + lede only |
| `.case-block--split` | Two columns: `aside-max \| 1fr` | Strategy, process, impact with 5+ items |
| `.case-block--impact` | Three columns: `aside-max \| 1fr \| 1fr` (2×2 metrics) | Impact with **exactly 4** metrics |

**Rule:** Use `--impact` only when you have exactly 4 metrics. Any other count → use `--split`.

Responsive collapse:
- `≤ 1024px` — impact becomes `1fr 1fr` (title spans full width)
- `≤ 720px` — all variants collapse to single column

---

### Metric molecule

```html
<div class="metric">
  <h3 class="metric__title">Metric headline</h3>
  <p class="metric__body">Supporting explanation sentence.</p>
</div>
```

The title uses `--type-h2-*` (32–40px). Keep titles short and quantitative where possible.

---

### Button variants

| Class | Use |
|---|---|
| `btn` | Base styles only — always combine with a variant |
| `btn--filled` | Primary CTA (branded bg) |
| `btn--outlined` | Secondary / nav / external links |
| `btn--ghost` | Tertiary, subtle actions |

External links always get the SVG icon:
```html
<svg class="btn__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9"
        stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

---

## Breakpoints

| px | Name | What changes |
|---|---|---|
| 1100 | Wide-tablet | Split/impact aside narrows to 280px |
| 1024 | Tablet | Impact grid → 2 cols; page-intro → 3 cols |
| 720 | Mobile | Nav collapses; all grids → 1 col; hero portrait stacks |
| 480 | Small mobile | Menu dropdown → full width |

---

## Adding a New Case Study

1. Duplicate `works/paysafe.html` as `works/[slug].html`
2. Update page content (title, hero, blocks, testimonial)
3. Add a `<a>` entry to `_partials/nav.html`
4. Add a `.project-card` entry to `index.html`
5. Run `node build.js` — nav updates in all 8 pages automatically
6. Deploy: `npm run build && netlify deploy`

(Or use the `/new-case-study` Claude skill to do steps 1–5 in one command.)

---

## Motion

| Token | Value | Use |
|---|---|---|
| `--motion-fast` | 150ms ease | Hover states, opacity |
| `--motion-base` | 250ms ease | Nav background, colour transitions |
| `--motion-slow` | 400ms ease | Page-level transitions |

All three collapse to `0ms` automatically for `prefers-reduced-motion` users.
