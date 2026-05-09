# Design Tokens
Source: Figma variables — file `v1qXozCZAmrIcU9ojr7Vth`

All tokens are implemented as CSS custom properties in `css/tokens.css`.

---

## Colours

### Text
| Token | CSS var | Value |
|---|---|---|
| Text/Primary | `--text-primary` | `#141414` |
| Text/Secondary | `--text-secondary` | `#414641` |
| Text/Primary inverted | `--text-primary-inv` | `#f5f5f0` |
| Text/Secondary inverted | `--text-secondary-inv` | `#cdd2c8` |
| Text/Active | `--text-active` | `#7c047d` |
| Text/Paragraph 1 | `--text-paragraph` | `#000000` |

### Backgrounds
| Token | CSS var | Value |
|---|---|---|
| Bgr/Base/Default | `--bgr-base` | `#f7f7f6` |
| Bgr/Surface/Default | `--bgr-surface` | `rgba(20,20,20,0.05)` |
| Bgr/Surface/Elevated | `--bgr-elevated` | `#ffffff` |

### Brand
| Token | CSS var | Value |
|---|---|---|
| Content/Brand primary | `--brand-primary` | `#910590` |
| Content/Brand primary intense | `--brand-intense` | `#6e0070` |
| Content/Brand accent moderate | `--brand-accent` | `#ffd188` |

### Actions
| Token | CSS var | Value |
|---|---|---|
| Action/Active | `--action-active` | `#910590` |
| Action/Active inverted | `--action-active-inv` | `#f492f7` |
| Action/Inactive | `--action-inactive` | `#2c2e2c` |
| Action/Inactive subtle | `--action-inactive-subtle` | `#5f645a` |
| Action/Selected | `--action-selected` | `#2c2e2c` |

### Content & Status
| Token | CSS var | Value |
|---|---|---|
| Content/White | `--content-white` | `#f5f5f0` |
| Content/Separator | `--separator` | `#cdd2c8` |
| Content/Positive | `--positive` | `#157a38` |
| Content/Positive subtle | `--positive-subtle` | `#e5f5e0` |
| Content/Negative | `--negative` | `#c81927` |
| Content/Element intense | `--element-intense` | `rgba(20,20,20,0.38)` |
| Label/Secondary/On base | `--label-secondary` | `rgba(0,0,0,0.64)` |

### Base Palette
| Token | CSS var | Value |
|---|---|---|
| Black/1000 | `--black` | `#000000` |
| White | `--white` | `#ffffff` |
| OffBlack | `--off-black` | `#141414` |
| Gray intense | `--gray-intense` | `#2c2c2c` |
| Gray subtle | `--gray-subtle` | `#f5f5f7` |
| Red | `--red` | `#dd0042` |

---

## Typography

Fonts loaded from Google Fonts:
- **Bricolage Grotesque** — weights 600, 800
- **Inter** — weight 400

| Token | CSS var | Family | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|---|
| title 2 | `--type-title-2` | Bricolage Grotesque | 128px | 800 | 0.88 | -1px |
| title 3 | `--type-title-3` | Bricolage Grotesque | 64px | 800 | 1.1 | 0 |
| title 4 | `--type-title-4` | Bricolage Grotesque | 40px | 600 | 1 | 0 |
| title 5 | `--type-title-5` | Bricolage Grotesque | 24px | 600 | 1.2 | 0 |
| body | `--type-body` | Inter | 16px | 400 | 24px | 0 |
| labels | `--type-labels` | Bricolage Grotesque | 16px | 600 | 1.5 | 5px |

---

## Spacing & Layout

Derived from component dimensions in Figma. To be extended as needed.

| Name | CSS var | Value |
|---|---|---|
| Page max-width | `--max-width` | `1920px` |
| Content width | `--content-width` | `1560px` |
| Gutter | `--gutter` | `180px` |
| Section gap | `--section-gap` | `80px` |
| Card gap | `--card-gap` | `24px` |

---

## Border Radius

To be confirmed from `get_design_context` calls during component build.
Placeholder values:

| Name | CSS var | Value |
|---|---|---|
| Small | `--radius-sm` | `4px` |
| Medium | `--radius-md` | `8px` |
| Large | `--radius-lg` | `16px` |
| Badge | `--radius-badge` | `100px` |
