# CLAUDE.md — Project Memory
## Poliksena Christova Portfolio

This file is read automatically by Claude Code at session start.
It captures every architectural decision, pattern, and hard-won fix from the build sessions.
Read this fully before touching any file.

---

## What This Is

A personal portfolio site for Poliksena Christova — Senior Product Designer.
Plain HTML + CSS + vanilla JS. No framework, no bundler, no npm dependencies.
Deployed on Netlify. Live at: **https://poliksena.netlify.app**

---

## File Structure

```
/
├── _partials/
│   ├── nav.html              ← SINGLE source of truth for nav (uses {{root}} placeholder)
│   ├── footer.html           ← Standard footer (dark surface, full links)
│   └── footer-minimal.html  ← Contacts page footer (light, copyright only)
├── css/
│   ├── tokens.css            ← ALL CSS custom properties — no raw values anywhere else
│   ├── base.css              ← Reset, body, containers, .stack, .section, type utilities
│   └── components.css        ← ATOMS → MOLECULES → ORGANISMS order
├── js/
│   └── nav.js                ← Nav toggle + scroll detection + mobile close-on-load
├── works/
│   ├── paysafe.html
│   ├── discovery.html
│   └── marketplace.html
│   └── b2b-scaling.html
├── assets/
│   ├── icons/                ← nav-logo.svg, quote-open/close.svg
│   └── images/
│       ├── logos/            ← company logos (light + dark variants where available)
│       └── projects/         ← case study thumbnails ([slug]-thumb.png)
├── .claude/
│   └── commands/
│       ├── deploy.md         ← /deploy skill
│       └── new-case-study.md ← /new-case-study skill
├── build.js                  ← Partial injection script (run after editing _partials/)
├── content.json              ← All case study copy in one place
├── admin.html                ← Local-only content editor (open in browser, not deployed logic)
├── DESIGN.md                 ← Full design system reference
├── package.json              ← scripts: build, init, dev
├── index.html
├── about.html
├── experience.html
└── contacts.html
```

---

## The Single Most Important Rule

**Never edit nav or footer HTML directly inside a page file.**

Edit `_partials/nav.html` (or footer), then run:
```
node build.js
```

This updates all 9 pages in one shot. The pages use `<!-- #NAV -->` / `<!-- /NAV -->`
and `<!-- #FOOTER -->` / `<!-- /FOOTER -->` markers. `build.js` replaces content between them.

The `{{root}}` placeholder in partials becomes `""` for root pages and `"../"` for `works/` pages.

---

## Netlify Deploy

Site ID: `ff0a9ecf-c1a7-4dc7-b37f-f4c8d7d72d67`

Deploy flow:
1. Run `node build.js` first (syncs partials)
2. Call the `netlify-deploy-services-updater` MCP tool with the site ID to get a fresh proxy URL
3. Run the `npx -y @netlify/mcp@latest --site-id ... --proxy-path "..."` command it returns
4. Wait for "Deploy is ready!"

The proxy URL expires — always get a fresh one. Don't reuse from a previous session.

Use the `/deploy` slash command skill which handles all of this automatically.

---

## CSS Architecture

### Strict rules
- **All values in `tokens.css`.** No raw hex, px, or ms anywhere in `base.css` or `components.css`.
- `components.css` is ordered: ATOMS → MOLECULES → ORGANISMS. Keep it that way.
- 8pt spacing grid — use `--gap-*` semantic tokens in components, `--s-*` only in tokens.css.

### Colour: primitives vs semantic
Never use `--c-*` primitives directly in components. Always go through semantics:
- `--text-primary` / `--text-on-dark` for text
- `--surface-elevated` / `--surface-darker` / `--surface-warm` / `--surface-yellow` for backgrounds
- `--border-strong` / `--border-on-dark` for borders

### Section surfaces
These classes set background + color for a full section:
```
section--darker  → black bg, bone text (default — dark pages)
section--light   → white bg, off-black text
section--warm    → cream bg, off-black text (neoshare)
section--yellow  → yellow bg, off-black text (domestina)
```

---

## The Nav — Critical Details

The nav is `position: sticky; top: 0`. It sits IN the document flow above the sections.
Because of this, a transparent background shows the `body` background (not the section below it).

**Solution:** Nav has a solid background by default, toggled by JS based on first section surface.

### Nav CSS states (toggled by JS in nav.js)

| State | When | Background | Text |
|---|---|---|---|
| (default) | Dark first section | `--surface-darker` (black) | white |
| `.nav--on-light` | Light first section | `--surface-elevated` (white) | `--text-primary` |
| `.nav--scrolled` | `scrollY > 40px` | `rgba(20,20,20,0.92)` + blur | white |

### Nav JS logic (nav.js)
- Light surfaces detected: `section--light`, `section--warm`, `section--yellow`
- Initial state applied with `transition: none`, re-enabled on `requestAnimationFrame`
  → This prevents a colour flash on page load
- Mobile: nav panel is closed immediately on load (prevents it being open before user taps hamburger)
- Resize to desktop: nav panel closes if it was open on mobile

### Logo on dark vs light
```css
.case-hero__logo img            { filter: brightness(0) invert(1); } /* white — dark bg */
.case-hero--light .case-hero__logo img { filter: brightness(0); }    /* black — light bg */
```
`filter: none` was intentionally REMOVED from light hero logos — it made white PNG logos invisible
on cream/yellow backgrounds. `brightness(0)` renders any logo as black on light surfaces.

---

## Case Study Page Structure

### Hero variants
```html
<!-- Dark hero (paysafe, b2b-scaling) -->
<section class="section section--darker section--flush">
  <a class="case-back" href="../index.html">← Back to work</a>
  <div class="case-hero"> ... </div>
  <div class="case-hero__media"> ... </div>
</section>

<!-- Light hero (discovery = --warm, marketplace = --yellow) -->
<section class="section section--warm section--flush">
  <a class="case-back" href="../index.html">← Back to work</a>
  <div class="case-hero case-hero--light"> ... </div>
  <div class="case-hero__media"> ... </div>
</section>
```

`case-back` uses `color: inherit` — it adapts to any surface automatically.
ALL four case study pages must have the `case-back` link. Don't omit it.

### Content blocks
All inside `.case-content > .case-content__inner`:

| Class | Layout | Rule |
|---|---|---|
| `.case-block--prose` | Single column | Challenge / context intros only |
| `.case-block--split` | `aside-max \| 1fr` | Strategy, process, 5+ metrics |
| `.case-block--impact` | `aside-max \| 1fr \| 1fr` | **Exactly 4 metrics only** |

Using `--impact` with ≠ 4 metrics breaks the grid. Use `--split` for any other count.

### External link card (Paysafe only, currently)
```html
<div class="case-block case-block--link-card">
  <a href="[url]" class="case-link-card" target="_blank" rel="noopener">
    <div class="case-link-card__text">
      <span class="case-link-card__eyebrow">Figma presentation</span>
      <span class="case-link-card__title">Color tokens case study</span>
    </div>
    <svg class="case-link-card__arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" stroke-width="1.5"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </a>
</div>
```
The `case-block--link-card` wrapper removes border-top from itself AND the next sibling `.case-block`
(no double separator lines — the card's own 2px border does the framing).

---

## Known Bugs Fixed — Don't Reintroduce

### 1. `text-wrap: balance` on `.cta-link`
**Removed.** `text-wrap: balance` caused "Learn more about my values & strengths" to wrap to
3 lines by splitting into equal-length rows. Without it, the browser wraps naturally → 2 lines.

### 2. `&nbsp;` around ampersand in CTA text
**Fixed.** `my values&nbsp;&amp;&nbsp;strengths` made "values & strengths" an unbreakable chunk.
On narrow viewports, "my" was forced onto an orphan line → 3 rows.
**Always write:** `my values &amp; strengths` (regular spaces around the entity).

### 3. `mix-blend-mode: difference` on nav links
**Doesn't work.** `position: sticky; z-index: 100` creates a stacking context that contains
the blend — links blend against the nav background, not the page. The solid background + JS
surface detection approach is the correct solution.

### 4. Nav transparent on page load
**Fixed.** Transparent sticky nav shows body background (white), not the section below.
Nav now has `background: var(--surface-darker)` by default, switched to `--surface-elevated`
via `.nav--on-light` on light-first-section pages.

### 5. Mobile nav open on page load
**Fixed.** JS initialises all `.nav__toggle` elements by calling `close()` immediately.

### 6. neoshare logo invisible on warm bg
**Fixed.** `filter: none` on `.case-hero--light` left white PNG invisible on cream.
Now `filter: brightness(0)` — renders as black on all light surfaces.

---

## Logos — Available Files

| Company | Dark bg file | Light bg file |
|---|---|---|
| Paysafe | `paysafe.svg` | `paysafe-dark.svg` |
| Domestina | `domestina.svg` | `domestina-dark.svg` |
| neoshare | `neoshare.png` (white) | same file, use `filter: brightness(0)` |

Always check which surface the logo appears on before choosing the file.

---

## CTA Link Pattern (bottom of all case studies)

```html
<a id="cta-title" href="../about.html" class="cta-link">
  Learn more about my values &amp; strengths
</a>
```

- Use regular spaces around `&amp;` — NOT `&nbsp;`
- `text-wrap: balance` must NOT be on `.cta-link`
- Font size: `clamp(24px, 8vw, 128px)` — scales proportionally, wraps to 2 lines max

---

## Adding a New Case Study

1. Duplicate `works/paysafe.html` → `works/[slug].html`
2. Update title, OG tags, hero surface class, logo, content blocks
3. Add thumbnail at `assets/images/projects/[slug]-thumb.png`
4. Add nav entry to `_partials/nav.html`
5. Add project card to `index.html`
6. Run `node build.js`
7. Run `/deploy`

Or use the `/new-case-study` skill which prompts for all info and does steps 1–6.

---

## Content Editing Without Claude

`admin.html` — open locally in browser (not deployed as a CMS).
Load `content.json`, edit fields, export updated JSON, run `node build.js`.

`content.json` holds all case study copy. It does NOT auto-apply to HTML — `build.js` handles
partials only. If implementing apply-content.js, it would need to parse content.json and update
each page's text nodes. Not yet built — copy changes still require manual HTML edits or a Claude session.

---

## Fonts

Google Fonts, loaded in `tokens.css`:
- **Bricolage Grotesque** 600, 800 — display, headings, all `.case-block__title`, `.metric__title`
- **Inter** 400, 500 — body copy, nav links, badges

---

## Breakpoints

| px | What changes |
|---|---|
| 1100 | Split/impact aside narrows to 280px |
| 1024 | Impact grid → 2 cols; some layout shifts |
| 720 | Nav collapses to hamburger; all grids → 1 col |
| 480 | Menu dropdown → full width |

---

## External Links

Always include the external link SVG icon on any `target="_blank"` button:
```html
<svg class="btn__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9"
        stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

---

## Key People / Content

- **Owner:** Poliksena Christova (goes by "Poli")
- **Email:** poliksena.s@gmail.com
- **Phone:** +359 883 36 2528
- **LinkedIn:** https://www.linkedin.com/in/poliksena-christova/
- **Behance:** https://www.behance.net/polyxena
- **CV:** https://drive.google.com/file/d/1P525Btr8vrFqQZHJARyFHGom_I9WY881/view?usp=sharing

---

## Tone of Voice (for copy edits)

First person, direct, strategic — "I architected", "I led", "I pivoted".
Metrics-first in section titles: "80% Faster", "30% Reduction", not "Significant improvement".
Avoid passive voice. Design decisions are stated as outcomes, not opinions.

---

## Local Preview & Recovery (Windows)

### Preview server
- The local preview server runs from `D:\Vibe Coding\claude\` (the parent project root).
- It does **not** serve from `.claude/worktrees/<branch>/`. Edits in a worktree won't appear at `http://localhost:3000` until they're copied into the parent (or merged from the worktree branch).
- Always view the site at `http://localhost:3000/`. Opening `file:///…/index.html` in the embedded preview works for the HTML but **cannot load relative CSS** (browser sandbox blocks `file://` → `file://` requests).

### Line endings
- Local checkout has CRLF (Windows). Netlify deploys serve LF. When diffing local vs deployed CSS use `tr -d '\r' < local | diff - deployed` — otherwise every line shows as different.

### Recovery from a broken local CSS
The deployed site is a usable backup. To restore a file from prod:
```bash
curl -s -o /tmp/components.css https://poliksena.netlify.app/css/components.css
diff <(tr -d '\r' < css/components.css) /tmp/components.css   # inspect first
cp /tmp/components.css css/components.css                     # then replace
```
Always inspect the diff before copying — Netlify post-processing rewrites HTML attribute quotes and pretty-URLs (`/works/paysafe` vs `/works/paysafe.html`), but CSS comes back byte-identical to source.

---

## Mobile Responsive Contract

Established in the responsive pass. **Do not regress these.**

### Breakpoint table (extended)

| px   | What changes                                                                |
|------|------------------------------------------------------------------------------|
| 1100 | Split / impact aside narrows to 280 px                                       |
| 1024 | Impact grid → 2 cols                                                         |
| 720  | **Nav collapses behind `.nav__toggle`**; all grids → 1 col; footer column    |
| 480  | `.menu` dropdown spans `calc(100vw - var(--s-4))`                            |

### Nav mobile contract

Markup (every page, via `_partials/nav.html` — never edit per-page):
```html
<nav class="nav" aria-label="Primary">
  <a class="nav__logo" …></a>

  <button class="nav__toggle" type="button"
          aria-controls="primary-menu" aria-expanded="false" aria-label="Toggle menu">
    <span class="nav__toggle-bar" aria-hidden="true"></span>
    <span class="nav__toggle-bar" aria-hidden="true"></span>
    <span class="nav__toggle-bar" aria-hidden="true"></span>
  </button>

  <div id="primary-menu" class="nav__links">…</div>
</nav>
```

CSS rules:
- `.nav__toggle` is `display: none` on desktop, `display: inline-flex` below 720 px.
- Below 720 px the `.nav__links` panel becomes `position: fixed; inset: var(--s-10) 0 0 0; max-height: calc(100dvh - var(--s-10))`.
- The Work submenu (`.menu`) goes from absolute floating → static inline so it nests correctly inside the mobile panel. `.nav__group` becomes `display: contents` on mobile to flatten hierarchy.
- The hamburger animates to an X via `transform` on the three `.nav__toggle-bar` spans when `aria-expanded="true"`.

### JS — nested-trigger contract (`js/nav.js`)

The script supports **nested triggers** — toggling the Work submenu from inside the open mobile menu does NOT close the mobile menu. Logic:
- `isAncestorOf(outer, inner)` — true if `outer`'s menu element contains `inner`.
- When a trigger toggles, it closes other open triggers **except those whose menu contains it** (its ancestors).
- Outside-click only closes triggers whose menu and trigger both don't contain the click target.
- On `Escape`, only the deepest-open trigger closes (so opening the nested submenu and pressing Esc closes the submenu, not the parent menu).
- On page load, every `.nav__toggle` is force-closed (the panel has no `hidden` attribute on first paint, so it would render open before JS hydrates).
- A `matchMedia('(min-width: 721px)')` listener closes the mobile toggle if the user resizes from mobile to desktop.

### Responsive token / clamp inventory

These clamp floors were specifically lowered for mobile readability — don't bump them back up without checking 320-375 px first:

| Selector / token            | Before                | After                    |
|-----------------------------|-----------------------|--------------------------|
| `.section-head__title`      | `clamp(64, 12vw, 180)`| `clamp(48, 12vw, 180)`   |
| `.cta-link`                 | `clamp(48, 8vw, 128)` | `clamp(40, 8vw, 128)`    |
| `.contact-list__item`       | `clamp(48, 9vw, 128)` | `clamp(36, 9vw, 128)`    |
| `.brand-row` gap            | `var(--s-8)`          | `clamp(s-3, 5vw, s-8)`   |
| `.testimonial` padding      | `s-8 / s-5`           | `clamp(s-4, 8vw, s-8) / clamp(s-2, 4vw, s-5)` |
| `.testimonial__mark` width  | `var(--s-15)`         | `clamp(s-8, 16vw, s-15)` |
| `.hero` padding-block       | `s-10 / s-8`          | `clamp(s-5, 8vw, s-10) / clamp(s-4, 6vw, s-8)` |
| `.case-hero` padding-top    | `var(--s-8)`          | `clamp(s-4, 6vw, s-8)`   |
| `.project-card__body`       | `s-3 / s-4 / s-4`     | `clamp(s-2, 3vw, s-3) / clamp(s-3, 4vw, s-4) / clamp(s-3, 4vw, s-4)` |
| `.contact-list__item`       | `word-break`          | added `overflow-wrap: anywhere` |
| `.page` height              | `min-height: 100vh`   | `min-height: 100dvh`     |

`100dvh` is intentional — accounts for iOS/Android URL bar collapse. Don't revert.

### Footer wrap on mobile (< 720 px)
- `.footer__inner` becomes `flex-direction: column; align-items: flex-start`.
- `.footer__copy` loses its desktop `margin-inline-end: auto`.
- The Download CV button stretches to full width with `height: var(--s-6)`.

### Touch target floor
All clickable atoms (`.btn`, `.nav__link`, `.case-back`, `.menu-item`) are at least 40 px tall (`var(--s-5)`). On mobile the nav links and CV button bump to 48 px (`var(--s-6)`).

---

## Don't-Reintroduce Additions (this session)

7. **`text-wrap: balance` on `.cta-link`** — already in §"Known Bugs Fixed". Adding clamp-driven sizing does NOT need balance; the natural wrap stays at 2 lines.
8. **Renaming a component class without syncing all pages** — class renames are atomic across `_partials/`, all pages, `components.css`, `COMPONENTS.md`, and `PAGES.md`. The dropdown (`.dropdown` → `.menu`) and case-study (`.cs-*` → `.case-*`) renames in this session each touched 8+ files; doing fewer breaks pages silently.
9. **Editing `<nav>…</nav>` directly in a page** — always edit `_partials/nav.html`, run `node build.js`. The `<!-- #NAV -->` markers in pages will be overwritten on next build, silently discarding any direct edits.

---

## Mobile QA Checklist

Before declaring a mobile change "done":
- [ ] Test at 320 / 375 / 414 / 768 px viewports.
- [ ] Tap the hamburger; menu drops below the sticky nav, fills the viewport, scrolls if needed.
- [ ] Inside the mobile menu, tap **Work**: the submenu opens inline, the parent panel stays open.
- [ ] Tap outside the panel (e.g. on hero text below) — both menus close.
- [ ] Press `Esc` while submenu is open — only the submenu closes (parent stays open). Press `Esc` again — parent closes.
- [ ] Resize from mobile to desktop while the panel is open — panel closes, links display inline.
- [ ] Hero / case-hero / section-head titles never overflow the viewport at 320 px.
- [ ] Testimonial quote marks don't overlap text body at 320 px.
- [ ] Contact-list items break the email cleanly (no horizontal scroll).
- [ ] Footer stacks vertically; CV button is full-width.
- [ ] No tap target is smaller than 40 × 40 px.
