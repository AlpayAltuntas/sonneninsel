# Sonneninsel – Design System (MASTER)

> Global source of truth. Tokens are in `src/styles/tokens.css`. Brand assets are in `public/brand/`.
> Visual reference: `design-system/preview.html` (run `npx serve .` from the project root, then open `/design-system/preview.html`).

## 1. Brief in one line

A neighbourhood solarium, beauty studio and to-go kiosk in Hamburg-Wilhelmsburg. It should feel like the house at **golden hour**: warm light from the windows, a neon-gold sign on black, ivy on cream plaster, and a lavender dusk sky.

- **Audience:** local residents of every age and many languages, mostly on a phone, often in passing.
- **Primary job:** answer "Is it open and how do I reach them?", then make people want to come in.

## 2. Concept: "Neon at dusk"

Every visual decision comes from the façade concept render:

| Façade element | Becomes on the web |
|---|---|
| Black sign with gold neon | Dark sections and the neon glow on wordmark and sun |
| Sun icon in neon tube | **The one bold moment:** the sun "switches on" in the hero |
| Gold vertical dividers on the sign | Thin gold line dividing the three worlds (Sun, Beauty, Kiosk) |
| Kiosk menu board with pictures | Kiosk section designed as a lit menu board |
| Cream plaster wall, ivy | Light surface `--putz`; ivy green as the "open" status |
| Lavender-apricot evening sky | `--abendhimmel` gradient, **only** in the hero sky and the contact section |

## 3. Colour

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--schild` | #1A1512 | Dark surfaces, text on light | 15.3:1 on putz |
| `--neon-hell` | #FFC95C | Only for the sun against the dusk sky (brighter neon) | decoration |
| `--schild-2` | #2A231D | Raised dark surfaces (menu board, footer) | — |
| `--neon` | #F2B544 | Accent, CTA background, glow, text **on dark only** | 9.9:1 on schild |
| `--bernstein` | #C7861A | Decoration on light (lines, icons ≥ 24px) | 2.6:1, not for text |
| `--bernstein-ink` | #8A5A0B | Links and accent text on light | 5.0:1 on putz |
| `--putz` | #F5EBDC | Light surface | — |
| `--sand` | #EADCC6 | Alternate light surface, borders | — |
| `--efeu` / `--efeu-hell` | #2F6A2C / #7CC277 | "Jetzt geöffnet" status on light / dark | 5.5:1 / 8.5:1 |
| `--abend-1…3` | #8E8AD0 → #D9A7B4 → #E9A982 | Dusk gradient | schild on it ≥ 5.7:1 |

**Rules**

- Gold is light, not paint. Use it for lines, glow, the CTA and small accents. Never fill a large area with gold.
- Gold text appears only on dark surfaces. On light, use `--bernstein-ink`.
- Green means only "open". Do not use it for anything else.
- Pure black (#000) and pure white (#fff) are never used.

## 4. Typography

| Role | Face | Setting |
|---|---|---|
| Wordmark | **Sacramento** (monoline script, like bent neon tube), converted to outlines: `public/brand/wordmark.svg` | Used only as the logo. Gold with glow on dark; schild on light. |
| Everything else | **Bricolage Grotesque** (variable: opsz 12–96, wdth 75–100, wght 200–800) | Headlines: wght 700, wdth 82, opsz 96, tracking −0.02em, lh 0.95–1.08. Body: wght 400, wdth 100, lh 1.55, max 62ch. |
| Arabic (`:lang(ar)`) | **Vazirmatn** (variable) | Same scale. No negative tracking. Line height +0.1. |

**Why Bricolage instead of the serif in plan.md:**
- "Cream + elegant serif" is the most common generated look.
- Bricolage has the warmth of hand-painted shop lettering, and its condensed headlines sit next to the script the way the wide sans "BEAUTY · SUN · KIOSK" sits under the neon on the real sign.
- It covers Latin Extended (TR, FR, ES, PT, DE). Vazirmatn covers Arabic.

**Scale:** fluid major third, `--step--1` … `--step-5` (H1 = step-5, H2 = step-4, H3 = step-2, body = step-0).

**Typographic rules**

- Sentence case everywhere. **No** tracked-out caps eyebrows above headings.
- **Exception:** "BEAUTY · SUN · KIOSK" appears **only** inside the brand lockup under the wordmark, exactly as on the sign. It is never repeated as a meta line.
- Do not highlight a single word in a headline.
- Use numerals with `font-variant-numeric: tabular-nums` in prices and opening hours.

## 5. Layout

- 12-column grid, max width 82rem, gutter `--gutter`. Text is **left-aligned** (right-aligned in AR). Only the brand lockup is centred.
- Sections alternate between dark and light, in this rhythm:

```
HERO          dark sky (gradient) → schild at the horizon      ← the bold moment
DREI WELTEN   schild: façade strip, 3 zones split by gold lines (no cards)
SUN           schild-2: photo left, text right, price list
BEAUTY        putz: text left, photo right, service list
KIOSK         schild: the menu board (items + prices, lit)
ÖFFNUNGSZEITEN putz/sand: table + map + live status
KONTAKT       dusk gradient: large phone number as type, WhatsApp
FOOTER        schild-2
```

### Hero wireframe

The horizon line runs the full width. The sun sits on it and switches on.

```
┌───────────────────────────────────────────────┐
│  [sun]Sonneninsel      Sun Beauty Kiosk  DE▾ ☎ │  header, transparent over the sky
│                                               │
│                 \  |  /                       │  sky: --abendhimmel
│              ─   .---.   ─                    │
│ ─────────────────/     \────────────────────  │  horizon (gold line, glow)
│  Dein Stück Sonne                             │  schild, left-aligned
│  in Wilhelmsburg.                    [photo   │
│  Bräunen, entspannen …                facade] │
│  (Jetzt anrufen) (WhatsApp)                   │
│  ● Heute geöffnet bis 20:00                   │
└───────────────────────────────────────────────┘
```

### Drei Welten: façade strip, not cards

```
│   Sun            │   Beauty          │   Kiosk 61 To Go   │
│   photo          │   photo           │   photo            │
│   one sentence   │   one sentence    │   one sentence     │
     ↑ gold 2px dividers like on the sign; no boxes, no shadows
```

On mobile this becomes a vertical stack, with a horizontal gold line between the zones.

## 6. Shape, light and depth

- **Radii:**
  - Buttons and chips are pills (`--r-pill`), like the round caps of the sun strokes.
  - Photos use `--r-m` (14px).
  - Everything else is square.
- **No grey drop shadows.** Depth on dark comes from **glow** (`--glow-s`, `--glow-m`, `--glow-filter`). On light, use a 1px `--line` border at most.
- **Icons:** Lucide, 1.75px stroke, round caps, so they match the sun.

## 7. Components (spec)

- **Rule: the button is the sign.**
  - On dark grounds it is lit (neon).
  - On light and dusk grounds it is the black sign (schild background, putz text).
  - One button pair across the whole site.
- **Primary button:**
  - On dark grounds: `--neon` background, `--schild` text (9.9:1).
  - On light grounds: `--schild` background, `--putz` text.
  - Shape: pill, minimum height 48px, padding 0 1.5rem, wght 600.
  - Hover: steps up 1px, plus `--glow-m` on dark. Active: down 1px.
- **Secondary button:**
  - On dark: transparent background, 1.5px `--neon` border, putz text.
  - On light: schild border and schild text.
- **Status chip:** a 8px `--efeu` dot with the label "Jetzt geöffnet · bis 20:00".
  - When closed: the dot is muted and the label reads "Geschlossen · öffnet Mo 07:00".
  - The status is computed client-side from `business.ts`.
- **Menu board** (Kiosk):
  - `--schild-2` surface with a 1px `--line-on-dark` border.
  - Items are rows: name left, price right with tabular numbers, and dot leaders made with a CSS border.
- **Language switcher:** a native `<details>` popover. Each language is listed in its own name, and the current one is marked with `aria-current`.
- **Mobile CTA bar:** fixed to the bottom, padded for `safe-area-inset-bottom`, two equal buttons (Anrufen / WhatsApp). It hides while the hero CTAs are visible.

## 8. Motion

- **One orchestrated moment: "Sonnenaufgang"** (hero load, about 1.4s):
  1. The horizon line draws outward from the centre (300ms).
  2. The sun arc draws (400ms).
  3. The rays switch on from the centre outward in pairs, 60ms apart, each with a short neon flicker (opacity 0 → 1 → .4 → 1).
  4. The glow fades in.
- Everything else is **reactive only**: button glow on hover, the language menu opening, the focus ring. No scroll-triggered fade-ins on sections.
- `prefers-reduced-motion`: everything is shown in its final state immediately.

## 9. Imagery

- **Now:** the concept render `WhatsApp Image … PM(1).jpeg` is the hero and façade image.
- **Later:** real photos of the cabin, the beauty treatment chair and the kiosk counter.
- Warm, evening-lit photos. No stock smiles.
- `aspect-ratio` is always set, to avoid layout shift. Formats are AVIF/WebP via `astro:assets`.
- The current red-awning photo is not used.

## 10. Accessibility floor

- Text contrast ≥ 4.5:1. All pairs above are measured.
- Touch targets ≥ 44px.
- Visible focus: a 2px outline at 3px offset, `--neon` on dark and `--schild` on light.
- `lang`/`dir` set per page, with logical CSS properties so Arabic mirrors.
  - The sun and the wordmark are **not** mirrored.
  - Arrows and the order of hero columns are mirrored.
- Every icon-only control has an `aria-label`. Decorative SVG uses `aria-hidden="true"`.

## 11. Anti-patterns for this project

- Pink and lavender "spa" palettes, Playfair + Inter. The ui-ux-pro-max default result was rejected because it contradicts the brand.
- Rows of identical cards with grey shadows.
- An eyebrow label above every section heading.
- A `→` appended to button text.
- Emoji as icons.
- Gold text on light surfaces.
- Several different animations on one page.

## 12. Phase 2 build notes

- **Hero photo on small screens:** below 900px the façade photo leaves the hero, so the hero fits one screen. It appears instead in "So findest du uns", where it helps people recognise the house. It is never shown twice on one device.
- **One section per screen:** on desktop (≥900px wide, ≥640px tall) every section has a `100svh` minimum height and centred content.
- **Contact:** the outlined sun in schild on the dusk gradient echoes the hero's sunrise.
- **Photo placeholders:** `PhotoSlot.astro` draws brand frames with a faint sun. Each one's `data-todo` names the photo the client must supply.
- **Stand-in photos:** the kiosk photos are stand-ins from Wikimedia Commons, credited in the footer. Replace them, and remove the credit line, once the client's own photos exist.
