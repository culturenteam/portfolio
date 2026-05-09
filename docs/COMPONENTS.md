# Component Inventory
Source: Figma components page `4657:3630`

Each component must be built using only CSS custom properties from `tokens.css`.
No hardcoded values in component styles.

---

## Component List

### 1. Badge / Role badge
**Figma node:** inside Project cards (e.g. `4025:109845`)
**Usage:** project cards, case study headers
**States:** default only
**CSS class:** `.badge`
**Notes:** Small pill label, likely `--type-labels` size at smaller scale, `--bgr-surface` background

---

### 2. Button
**Figma node:** `4021:108924` (frame containing all states)
**Usage:** navigation, CTAs
**States:**
| State | Node ID | Description |
|---|---|---|
| Outlined | `4021:108923` | border + text, no fill |
| Ghost | `4021:108928` | text only, no border |
| BE (Behance) | `4021:108951` | social icon button |
| BE hover | `4021:109169` | |
| In (LinkedIn) | `4021:108955` | social icon button |
| In hover | `4021:109167` | |
| Hover | `4021:108926` | outlined hover state |
| Home logo | `4021:109039` | logo icon button |
| Home logo hover | `4021:109048` | |
| Mail to | `4060:16058` | email icon button |
| Mail to hover | `4060:16060` | |

**CSS class:** `.btn`, `.btn--outlined`, `.btn--ghost`, `.btn--icon`

---

### 3. Navigation
**Figma node:** `4063:16676` (frame with both variants)
**Usage:** top of every page
**Variants:**
- Black (`4001:66847`) — dark bg, light text
- White (`4063:16677`) — light bg, dark text
**Dimensions:** 1252×80px content, full 1920px width
**Contains:** Home logo button, Works dropdown, About, Experience, Contact buttons
**CSS class:** `.nav`, `.nav--black`, `.nav--white`

---

### 4. Navigation Works Dropdown
**Figma node:** `4021:108855`
**Usage:** inside Navigation, reveals on Works click
**Items:** 4 dropdown elements (Default + Hover states per item)
**Dimensions:** 490×347px
**CSS class:** `.dropdown`, `.dropdown__item`, `.dropdown__item--hover`

---

### 5. Drop Down Element
**Figma node:** `4056:14374`
**Usage:** inside Navigation Works Dropdown
**States:** Default (`4021:108846`), Hover (`4056:14375`)
**Dimensions:** 490×93px
**CSS class:** `.dropdown__item`

---

### 6. Footer
**Figma node:** `4001:77374`
**Usage:** bottom of every page
**Dimensions:** 2231×67px
**CSS class:** `.footer`

---

### 7. Brand Logos Bar
**Figma node:** `4001:66919`
**Usage:** Home hero section
**Dimensions:** 1280×82px
**CSS class:** `.brands`

---

### 8. BGR Card (Background card)
**Figma node:** `4067:14500`
**Usage:** Project card background decoration
**Variants:**
- Rectangle 76477 (`4067:14499`)
- Rectangle 76478 (`4067:14498`)
**Dimensions:** 600×193px each
**CSS class:** `.bgr-card`, `.bgr-card--v1`, `.bgr-card--v2`

---

### 9. Project Card
**Figma node:** `4001:101173`
**Usage:** Home page projects section (2×2 grid)
**Dimensions:** 1244×595px (component), ~600×493px (instances)
**Contains:** thumbnail image, badges, project title, company logo, BGR card
**CSS class:** `.project-card`
**Layout notes:**
- Row 1: cards at x=168, x=792 (staggered — second card starts lower at y=517)
- Row 2: same stagger pattern

---

### 10. Testimonial
**Figma node:** `4169:23043` (frame with all variants)
**Usage:** (visible in components page, to be used on About or Home)
**Variants:**
| Variant | Node ID | Height |
|---|---|---|
| Kyle | `4169:23042` | 246px |
| Diana | `4169:23041` | 246px |
| Vladi | `4169:23040` | 286px |
| Doroteya | `4169:23039` | 206px |

**CSS class:** `.testimonial`

---

### 11. Values & Strengths Section
**Figma node:** `4063:16499`
**Usage:** About page
**Dimensions:** 1280×723px
**CSS class:** `.values-section`

---

### 12. Thumbnail
**Figma node:** `4081:16442`
**Usage:** Page-level hero thumbnail
**Dimensions:** 1920×776px
**CSS class:** `.thumbnail`

---

## Build Order (dependency graph)

```
Badge
  ↓
Button
  ↓
Drop Down Element → Navigation Works Dropdown → Navigation
                                                      ↓
BGR Card → Project Card                            Footer
              ↓
Brand Logos Bar
Testimonial
Values & Strengths
Thumbnail
```
