# /new-case-study

Scaffold a new case study page and wire it into the nav, project grid, and build system.

## Arguments

Usage: `/new-case-study [slug] [title]`

Example: `/new-case-study fintech-app "Redesigning a Fintech Onboarding Flow"`

If no arguments are provided, ask the user for: slug (URL-safe), title, company name, company logo filename, hero background (darker / light / warm / yellow), badge tags, and a one-sentence subtitle.

## Steps

### 1. Gather information (if not provided as arguments)
Ask the user for:
- **slug** — URL-safe filename, e.g. `fintech-app`
- **title** — full case study title
- **subtitle** — one sentence describing the outcome
- **company** — company name shown in the hero
- **logo** — filename of logo SVG/PNG in `assets/images/logos/`
- **hero surface** — `darker` / `light` / `warm` / `yellow`
- **badges** — comma-separated tags (e.g. `Strategy, Design system, Research`)
- **nav title** — short title for the Work dropdown (≤ 50 chars)

### 2. Create the page file

Copy `works/paysafe.html` to `works/[slug].html`.

Update in the new file:
- `<title>` — set to `[title] — Poliksena Christova`
- OG meta tags — title, description (use subtitle), image (`/assets/images/projects/[slug]-thumb.png`), url
- Hero section class — `section--[hero surface]`
- `case-hero--light` modifier on `.case-hero` if surface is light/warm/yellow, remove it if darker
- Hero logo `src` and `alt`
- Hero `<h1>` text
- Hero subtitle text
- Badge list
- Hero media image `src` and `alt`
- Challenge section title and lede
- Strategy section blocks (title, body, metrics)
- Impact section metrics
- Testimonial quote, name, role

### 3. Add to nav partial

In `_partials/nav.html`, add inside `#works-menu`:
```html
<a href="{{root}}works/[slug].html" class="menu-item" role="menuitem">
  <span class="menu-item__logo"><img src="{{root}}assets/images/logos/[logo]" alt="[company]" /></span>
  <span class="menu-item__title">[nav title]</span>
</a>
```

### 4. Add to project grid

In `index.html`, add a `.project-card` entry in `.project-grid` pointing to `works/[slug].html`.

### 5. Run build

```
node build.js
```

This propagates the updated nav to all 9 pages automatically.

### 6. Confirm

Report: new file created, nav updated, project grid updated, build run.
Remind the user to: add the thumbnail image at `assets/images/projects/[slug]-thumb.png` and run `/deploy` when ready.
