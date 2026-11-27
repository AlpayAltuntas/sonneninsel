# Sonneninsel – Website Plan


## 1. Context

**Sonneninsel** is a solarium at **Neuenfelder Straße 91, 21109 Hamburg (Wilhelmsburg)**. Today it has a red awning (photo 1). It is being reworked into **"Sonneninsel – Beauty · Sun · Kiosk"** (concept render, photo 2):

- **Sun:** solarium / tanning
- **Beauty:** beauty treatments
- **Kiosk 61 To Go:** baked goods, filled rolls (belegte Brötchen), coffee to go

The business needs a high-quality, fast website that is easy to find locally. The site presents the full concept, works in 7 languages, and turns visitors into calls and WhatsApp messages.

**Repo today:** only `README.md`, `Sonneninsel_Logo.png/.pdf` (sun line icon) and the two photos. Everything is built new.

**Decisions made:**

| Topic | Decision |
|---|---|
| Scope | Full concept: Sun + Beauty + Kiosk 61 To Go |
| Languages | DE (default), EN, TR, AR (RTL), FR, ES, PT |
| Booking | Call + WhatsApp (no backend) |
| Stack | Astro + Vercel, static |

## 2. Skills (installed in `.claude/skills/`)

| Skill | Used in phase |
|---|---|
| `frontend-design` | Phase 1: visual identity, type, layout before any code |
| `ui-ux-pro-max` | Phase 1: palette and font-pairing check, write `design-system/MASTER.md` + tokens |
| `taste-skill` (design-taste-frontend) | Phase 2: hero and art direction, anti-template check |
| `impeccable` | Phase 3: polish (`typeset`, `layout`, `animate`, `polish`, `audit`) |
| `web-design-guidelines` | Phase 4: WCAG/ARIA/touch-target audit before launch |
| Figma skills | **Not installed**: no Figma MCP is connected. Add later if a Figma file comes in. |

## 3. Design direction: "Golden Hour"

The concept render sets the mood: a warm evening light, black signage, gold neon, cream walls, greenery.

- **Colours (tokens):**
  - `--ink` #0E0D0B (near-black, signage)
  - `--gold` #E8B04A (neon gold)
  - `--gold-soft` #F6D9A0
  - `--cream` #F7F1E6 (wall)
  - `--sand` #E9DFCF
  - `--leaf` #3F5A3A (ivy accent, used sparingly)
  - Pattern: dark sections (Hero, Sun) alternate with cream sections (Beauty, Kiosk). Gold is for accents only and is never used for body text on cream (fails contrast).
- **Typography** (decided in Phase 1, see `design-system/MASTER.md`):
  - Wordmark: *Sacramento* (monoline script, like neon tube), converted to outlines in `public/brand/wordmark.svg`.
  - Headings and body: *Bricolage Grotesque* (variable). Condensed for headlines, normal width for body. It replaced the serif idea because cream + serif is the most generic look.
  - "BEAUTY · SUN · KIOSK" in wide caps appears only in the brand lockup, exactly as on the sign.
  - Arabic: *Vazirmatn*.
- **Signature motif:** the sun-ray icon from `Sonneninsel_Logo.png`, converted to an inline SVG.
  - Hero entrance: the rays draw in one after another (stroke-dashoffset), with a soft gold glow.
  - Section dividers: a thin horizon line with a half sun.
  - Respect `prefers-reduced-motion`.
- **Imagery:**
  - Hero uses the concept render (photo 2) for now. Replace it with real photos after the rework.
  - Photo 1 stays out of the site (old look).
  - Placeholder slots for interior, beauty and kiosk photos are marked as TODO.
- **Tone:** warm, local, premium but not posh. Informal "du" is fine for a local tanning and kiosk business; formal "Sie" is the alternative (see open questions).

## 4. Information architecture

A one-pager with anchors, plus legal subpages. Every language gets its own URL prefix.

```
/            → DE (default, no prefix)
/en/ /tr/ /ar/ /fr/ /es/ /pt/
/impressum  /datenschutz   (DE legally binding; other languages link to DE)
```

Sections on the one-pager:

1. **Header:** wordmark, nav (Sun · Beauty · Kiosk · Kontakt), language switcher, "Anrufen" button
2. **Hero:** dusk sky, the neon sun switches on above the horizon line, H1 + CTAs + live open status
3. **Drei Welten:** 3 cards
4. **Sun / Solarium**
5. **Beauty**
6. **Kiosk 61 To Go**
7. **Öffnungszeiten & Anfahrt:** map, hours, address
8. **Kontakt / Termin:** Call + WhatsApp
9. **Footer:** address, hours, social links, Impressum, Datenschutz

A sticky mobile bar shows "Anrufen" and "WhatsApp".

## 5. Texts (German, default)

> Fields in [brackets] are open data (see section 9). Other languages are translated from this source. Professional review is recommended for TR/AR.

### Hero
- **Eyebrow:** BEAUTY · SUN · KIOSK
- **H1:** Dein Stück Sonne in Wilhelmsburg.
- **Sub:** Bräunen, entspannen, genießen – und auf dem Weg nach draußen einen frischen Kaffee mitnehmen. Sonneninsel, Neuenfelder Straße 91.
- **CTA 1:** Jetzt anrufen
- **CTA 2:** Per WhatsApp schreiben
- **Microcopy:** Heute geöffnet bis [XX:XX] Uhr (dynamic from opening hours)

### Drei Welten
- **Sun:** Moderne Sonnenbänke, saubere Kabinen, persönliche Beratung zu deinem Hauttyp.
- **Beauty:** Pflege und Treatments, die dir gut tun – in ruhiger, warmer Atmosphäre.
- **Kiosk 61 To Go:** Frische Backwaren, belegte Brötchen und Kaffee to go – ab früh morgens.

### Sun – Solarium
- **H2:** Sonne, wann immer du willst.
- **Text:** Ob Urlaubsbräune im November oder ein kurzer Wärme-Moment nach Feierabend: In unseren gepflegten Kabinen bräunst du entspannt und sicher. Wir beraten dich gern, welche Bank und welche Dauer zu deinem Hauttyp passen.
- **Points:**
  - Hochwertige Sonnenbänke [Modelle/Anzahl]
  - Hygienisch gereinigt nach jeder Nutzung
  - Persönliche Hauttyp-Beratung
  - Ohne Termin – oder kurz vorher anrufen
- **Prices:** [Preis pro Minute / Abos / 10er-Karte]
- **Legal note:** Nutzung ab 18 Jahren (UV-Schutzverordnung).

### Beauty
- **H2:** Zeit für dich.
- **Text:** Neben der Sonne kümmern wir uns um alles, was dich strahlen lässt. Lehn dich zurück – wir machen den Rest.
- **Services:** [Liste, z. B. Kosmetik, Wimpern, Brauen, Nägel, Sprühbräune – Kunde bestätigt]
- **CTA:** Termin per WhatsApp anfragen

### Kiosk 61 To Go
- **H2:** Frisch auf die Hand.
- **Text:** Morgens das erste Brötchen, mittags was Belegtes, zwischendurch ein guter Kaffee: Unser Kiosk 61 To Go ist für alle da, die schnell etwas Gutes brauchen.
- **Items:**
  - Backwaren
  - Belegte Brötchen
  - Kaffee to go
  - Kalte Getränke
  - [Snacks/Zeitschriften?]
- **Hint:** Kiosk-Öffnungszeiten können von Solarium-Zeiten abweichen.

### Öffnungszeiten & Anfahrt
- **H2:** So findest du uns.
- **Address:** Sonneninsel · Neuenfelder Straße 91 · 21109 Hamburg
- **Text:** Direkt an der Neuenfelder Straße in Wilhelmsburg – [Bus/S-Bahn-Hinweis, Parkplätze].
- **Hours:** [Mo–Fr / Sa / So, separately for Solarium and Kiosk]
- **Map:** OpenStreetMap or a static map image, so no Google consent is needed. A "Route planen" link opens Google/Apple Maps.

### Kontakt
- **H2:** Ruf an oder schreib uns.
- **Text:** Kurze Frage, Terminwunsch oder Bestellung für morgen früh? Wir sind für dich da.
- **Buttons:**
  - [Telefonnummer] (`tel:`)
  - WhatsApp (`https://wa.me/[nummer]` with prefilled text: "Hallo Sonneninsel, ich hätte gern einen Termin für …")
  - [Instagram]

### Footer
- **Line:** © 2026 Sonneninsel · Beauty · Sun · Kiosk
- **Links:** Impressum · Datenschutz

### SEO
- **Title:** Sonneninsel Hamburg-Wilhelmsburg | Solarium, Beauty & Kiosk 61 To Go
- **Meta description:** Solarium, Beauty-Treatments und Kiosk mit frischen Backwaren & Kaffee to go – Neuenfelder Straße 91, 21109 Hamburg. Jetzt anrufen oder per WhatsApp schreiben.

## 6. Technical setup

```
sonneninsel/
├─ plan.md
├─ design-system/MASTER.md        (from ui-ux-pro-max, Phase 1)
├─ astro.config.mjs               (i18n: defaultLocale de, prefixDefaultLocale false)
├─ src/
│  ├─ i18n/{de,en,tr,ar,fr,es,pt}.json   ← all texts, one key per string
│  ├─ i18n/utils.ts               (t(), getLangFromUrl, dir = rtl for ar)
│  ├─ data/business.ts            (address, phone, WhatsApp, hours, prices: single source)
│  ├─ styles/tokens.css           (colours, type, spacing from MASTER.md)
│  ├─ components/ Header, LangSwitcher, Hero, SunRays.astro, WorldCards,
│  │              SunSection, BeautySection, KioskSection, HoursMap, Contact,
│  │              MobileCTA, Footer
│  ├─ layouts/Base.astro          (lang/dir attr, hreflang, OG, JSON-LD)
│  └─ pages/[...lang]/index.astro, impressum.astro, datenschutz.astro
└─ public/ logo.svg, og-image.jpg, images/ (AVIF/WebP via astro:assets)
```

- **i18n:**
  - Astro's built-in i18n routing, with `hreflang` alternates and `<html lang dir>`.
  - Arabic uses `dir="rtl"`, and the layout uses CSS logical properties (`margin-inline`, `padding-inline`) throughout.
  - The switcher shows each language in its own name: Deutsch, English, Türkçe, العربية, Français, Español, Português.
- **Local SEO:**
  - JSON-LD `LocalBusiness` (`TanningSalon` + `BeautySalon` + `CafeOrCoffeeShop` via `@graph`) with address, geo, `openingHoursSpecification` and phone.
  - Sitemap via `@astrojs/sitemap`.
- **No cookies, no tracking.** Fonts are self-hosted (`@fontsource`). No Google Maps embed and no Google Fonts CDN, which is a GDPR advantage. If analytics is needed later: Vercel Analytics, which is cookieless.
- **Performance targets:**
  - Lighthouse ≥ 95 in all categories
  - LCP < 2 s on 4G
  - JavaScript only for the language switcher, the "heute geöffnet" status and the ray animation (vanilla JS in Astro islands)
- **Deploy:** GitHub repo → Vercel (preview deploys per branch). Connect the domain later.

## 7. Phases

1. **Design system:**
   - `frontend-design` + `ui-ux-pro-max` produce `design-system/MASTER.md` and `tokens.css`.
   - Vectorise the logo to SVG (from `Sonneninsel_Logo.pdf`) and build the script wordmark.
2. **Build:**
   - Set up Astro.
   - Build the DE one-pager section by section with `taste-skill` (art direction, hero).
3. **i18n:**
   - Copy into `i18n/*.json`.
   - Write EN/FR/ES/PT/TR/AR translations.
   - Test RTL.
4. **Polish:** `impeccable` (typeset, layout, animate, polish) for responsive behaviour at 360/768/1280/1920.
5. **Audit:** `web-design-guidelines` + Lighthouse, then fix findings.
6. **Launch:**
   - Impressum/Datenschutz with the real data.
   - Vercel deploy and domain.

## 8. Verification

- Run `npm run dev` and click through every language in Chrome (claude-in-chrome): `/`, `/en/`, `/ar/` (RTL mirrored correctly?), `/tr/`, and the rest.
- Check `tel:` and `wa.me` links on mobile (the sticky bar).
- Run `npm run build` with no errors, then Lighthouse (mobile) ≥ 95.
- Test JSON-LD in the Google Rich Results Test, and check `hreflang` in the generated HTML.
- Check keyboard navigation, visible focus states, reduced motion, and contrast (gold on black OK, gold on cream only for decoration).
- Run the `web-design-guidelines` audit with no critical findings.

## 9. Open data from the client (placeholders until then)

- Phone number + WhatsApp number
- Opening hours (Solarium / Beauty / Kiosk separately?)
- Price list (Solarium, Beauty)
- Exact Beauty services
- Instagram / Facebook / Google Business profile
- Impressum data (owner, legal form, tax ID)
- Domain (e.g. sonneninsel-hamburg.de?)
- Real photos after the rework (interior, cabins, kiosk counter)
- Form of address: "du" (proposed) or "Sie"?
