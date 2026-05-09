# Portfolio Implementation Plan
**Poliksena Christova — 2026**

---

## Project Structure

```
/
├── index.html              ← Home page
├── about.html
├── experience.html
├── works/
│   ├── paysafe.html
│   ├── discovery.html
│   ├── marketplace.html
│   └── b2b-scaling.html
├── css/
│   ├── tokens.css          ← Design tokens (single source of truth)
│   ├── base.css            ← Reset, typography, global rules
│   ├── components.css      ← All reusable components
│   └── layout.css          ← Page-level layout shells
├── js/
│   └── nav.js              ← Navigation dropdown behaviour
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
│       ├── projects/
│       └── logos/
└── docs/
    ├── IMPLEMENTATION_PLAN.md   ← this file
    ├── DESIGN_TOKENS.md
    ├── COMPONENTS.md
    └── PAGES.md
```

---

## Phases

### Phase 1 — Foundation (tokens + base) ✅ In progress
- [ ] `css/tokens.css` — all CSS custom properties from Figma variables
- [ ] `css/base.css` — reset, font loading, body defaults
- [ ] Google Fonts import: Bricolage Grotesque + Inter

### Phase 2 — Shared Components
Build in isolation, reusable across all pages.
Order matches dependency (leaf → composite):

1. [ ] Badge / Role badge
2. [ ] Button (Outlined, Ghost, Icon states)
3. [ ] Navigation (Black + White variants, dropdown)
4. [ ] Footer
5. [ ] Brand logos bar
6. [ ] BGR card (background image card)
7. [ ] Project card
8. [ ] Testimonial card

### Phase 3 — Pages (build in this order)
1. [ ] **Home** — Hero + Projects grid  ← first target
2. [ ] **About** — Bio + Values grid
3. [ ] **Experience** — Timeline layout
4. [ ] **Case study template** — shared shell
5. [ ] Paysafe case study
6. [ ] Discovery case study
7. [ ] Marketplace case study
8. [ ] B2B Scaling case study

### Phase 4 — Admin Panel (image management)
- [ ] Admin UI for swapping project images
- [ ] Netlify deploy hook integration

### Phase 5 — Deploy & QA
- [ ] Auto-deploy via Netlify MCP on each change
- [ ] Cross-browser check
- [ ] Responsive breakpoints

---

## Coding Conventions

- **Plain HTML + CSS + vanilla JS** (no framework)
- **BEM naming** for all component classes
- **CSS custom properties** only — no hardcoded colours or sizes
- **Mobile-first** responsive with max-width containers
- **CSS Grid + Flexbox** for layout
- Component CSS lives in `components.css` with a clear section comment per component
- Each page imports: `tokens.css → base.css → components.css → layout.css`

---

## Figma Source

| Asset | Node ID |
|---|---|
| Components page | `4657:3630` |
| Pages page | `4657:5101` |
| File key | `v1qXozCZAmrIcU9ojr7Vth` |

### Key page node IDs
| Page | Node ID |
|---|---|
| Home | `4036:14233` |
| About | `4036:14110` |
| Experience | `4060:15707` |
| Paysafe case study | `4036:14109` |
| Discovery case study | `4036:14242` |
| Marketplace case study | `4036:14243` |
| B2B Scaling case study | `4146:21803` |
