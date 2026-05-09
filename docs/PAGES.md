# Pages Inventory
Source: Figma pages section `4657:5101`

---

## Page List

### 1. Home
**Node ID:** `4036:14233`
**Dimensions:** 1920×3191px
**Route:** `index.html`

#### Sections (top → bottom)
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Navigation | `4021:109173` | 80px | Nav component (White variant) |
| Hero section | `4001:66858` | 841px | Headline text, large title, Brand logos bar |
| Projects | `4021:109216` | 1480px | Section header (title + subtitle), 2×2 staggered project card grid |

#### Project cards on Home (node IDs)
| Card | Node ID | Position | Project |
|---|---|---|---|
| Top-left | `4021:109217` | x=168, y=0 | Scaling Paysafe's Global Brand Identity |
| Top-right | `4021:109236` | x=792, y=0 | Optimizing Discovery to Reduce Waste |
| Bottom-left | `4021:109330` | x=168, y=517 | Global Scaling of a Service Marketplace |
| Bottom-right | `4025:109644` | x=792, y=517 | B2B Scaling |

**Note:** Bottom row is offset ~517px down from top row — staggered grid effect.

---

### 2. About
**Node ID:** `4036:14110`
**Dimensions:** 1920×2806px
**Route:** `about.html`

#### Sections
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Navigation | — | 80px | Nav component |
| Hero section | `4018:55711` | 1936px | Bio text, Values grid |
| Values grid | multiple | ~800px | ~10 individual Value frames in a grid |

#### Values (node IDs)
`4018:59893`, `4018:59890`, `4060:16160`, `4060:16138`, `4060:16153`, `4018:59896`, `4018:59899`, `4060:16141`, `4081:14627`

---

### 3. About (v2 — simplified)
**Node ID:** `4159:22806`
**Dimensions:** 1920×1235px
**Route:** (may replace or supplement main About page)

#### Sections
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Content | `4159:22808` | 1112px | Accordion-style list `4159:22942`, bottom bar `4159:22935` |

---

### 4. Experience
**Node ID:** `4060:15707`
**Dimensions:** 1920×4607px
**Route:** `experience.html`

#### Sections
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Experience Section | `4552:3784` | 2431px | Title, company logo rows + duration rows, separator lines |
| Process button | `4146:21508` | 2029px | Buttons, image carousel (hidden), inspiration marquee |

#### Experience Entries (logo + duration pairs)
| Entry | Logo node | Duration node |
|---|---|---|
| Entry 1 | `4552:3788` | `4552:3785` |
| Entry 2 | `4552:3791` | `4552:3797` |
| Entry 3 | `4552:3800` | `4552:3803` |
| Entry 4 | `4552:3806` | `4552:3819` |
| Entry 5 | `4552:3822` | `4552:3829` |

---

### 5. Scaling Paysafe's Global Brand Identity (Case Study)
**Node ID:** `4036:14109`
**Dimensions:** 1920×3660px
**Route:** `works/paysafe.html`

#### Sections
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Hero section | `4004:44100` | 1235px | Logo, hero text, badges |
| Content frame | `4081:14754` | 1555px | Challenge, Process (with metrics), Impact |

---

### 6. Optimizing Discovery to Reduce Waste (Case Study)
**Node ID:** `4036:14242`
**Dimensions:** 1920×3417px
**Route:** `works/discovery.html`

#### Sections
| Section | Node ID | Height | Contents |
|---|---|---|---|
| Top | `4011:46058` | 1090px | Logo, headline, badges, hero image |
| Content | `4087:21007` | 1480px | Challenge, process metrics, impact metrics |

---

### 7. Global Scaling of a Service Marketplace (Case Study)
**Node ID:** `4036:14243`
**Dimensions:** 1920×2919px
**Route:** `works/marketplace.html`

---

### 8. B2B Scaling (Case Study)
**Node ID:** `4146:21803`
**Dimensions:** 1920×3096px
**Route:** `works/b2b-scaling.html`

---

## Shared Page Shell

Every page follows this structure:

```html
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="/css/tokens.css">
    <link rel="stylesheet" href="/css/base.css">
    <link rel="stylesheet" href="/css/components.css">
    <link rel="stylesheet" href="/css/layout.css">
  </head>
  <body>
    <nav class="nav nav--[black|white]">...</nav>
    <main>
      <!-- page sections -->
    </main>
    <footer class="footer">...</footer>
    <script src="/js/nav.js"></script>
  </body>
</html>
```

---

## Case Study Template

All 4 case study pages share the same layout shell:
1. Nav
2. Hero (full-width, dark bg) — company logo + title + badges
3. Challenge section
4. Process / approach section with metrics
5. Impact section with metric grid
6. Footer

A single `works/template.html` (or reusable CSS class `.case-study`) will power all four.
