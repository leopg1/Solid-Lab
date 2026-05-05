<!-- SEED — re-run $impeccable document once there's code to capture the actual tokens, components, and exact color values. -->
---
name: SolidLab
description: 3D printing studio in Suceava. A precise local workshop with an open workbench.
---

# Design System: SolidLab

## 1. Overview

**Creative North Star: "The Open Workbench"**

SolidLab's surface is a workbench you're allowed to walk up to. The work is laid out: real prints, real scale, real dimensions, real pricing where pricing is honest. Nothing is decorative for its own sake; nothing is hidden to protect a margin. The visual language borrows from the Teenage Engineering / Nothing / Hodinkee lane: contemporary precise-tech with a wink, mono numerals as ornament, exposed mechanics treated as the aesthetic. The wink matters, because half of what SolidLab prints is figurines and gifts, and a stiff industrial brand would cut that customer off at the door.

The system is calibrated to two strategic principles from PRODUCT.md: *engineering is the aesthetic* and *two lanes, one studio*. A printed mechanical bracket and a printed dragon mini live under the same typographic grid, the same warm paper background, the same monospaced dimension callouts. The precision is the constant; what gets printed varies. The whole spec rejects three categories that PRODUCT.md names: generic SaaS templates, hackerspace clutter, and corporate stock-industrial. If a screen could be mistaken for a Stripe-clone landing, a Hackaday article, or a Romanian B2B brochure built from Bigstock, it has failed.

**Key Characteristics:**

- Restrained palette: warm tinted neutrals carry the surface; one precise accent does the pointing.
- Display + mono pairing: a precise grotesk for headlines, a technical monospace for numbers, dimensions, and metadata.
- Engineering vocabulary as decoration: dimension lines, callouts, ISO views, tolerance values, monospaced indices.
- Responsive motion: hover and scroll reveal feedback, never choreography. Honors `prefers-reduced-motion`.
- Flat by default; elevation appears as response, not as decoration.
- Romanian-first copy with proper diacritics. Never substitute ASCII.

## 2. Colors: The Paper-and-Ink Palette

The palette is **Restrained**: warm tinted neutrals carry 90%+ of every screen, and a single signal accent does ≤10%. Treat the system as engineering documentation rendered in warm paper and machine ink, with one clear annotation color.

### Primary
- **Signal Accent** (`[exact value to be calibrated at implementation; anchor: a precise machine-orange in the Teenage Engineering / Nothing lane, oklch ≈ 70% 0.18 50]`): The one color that points. Used on the primary CTA, key links, and at most one other emphasis per screen. Never used as a background fill across large surfaces.

### Neutral
- **Warm Paper** (`[exact value at implementation; anchor: warm cream tinted toward the accent hue, oklch ≈ 96% 0.005 60]`): The dominant surface. Replaces white. Acts as the ground that printed parts sit on, the way a workbench has a paper top.
- **Workbench Cream** (`[anchor: a half-step darker than Warm Paper, oklch ≈ 92% 0.005 60]`): Section breaks, subtle alternating bands, input field interiors. Never used as a card-stripe accent.
- **Ink** (`[anchor: deep warm charcoal, oklch ≈ 22% 0.01 60]`): Primary text. Tinted toward the accent hue so it never reads as cool greyscale. Never `#000`.
- **Soft Ink** (`[anchor: oklch ≈ 45% 0.01 60]`): Secondary text, captions, mono callouts.
- **Hairline** (`[anchor: oklch ≈ 85% 0.005 60]`): The 1px rules that hold the grid together. Visible enough to draw, quiet enough to disappear at a glance.

### Named Rules

**The One Voice Rule.** The Signal Accent appears on at most 10% of any visible viewport. Its rarity is the point. If a screen needs more emphasis, find it through scale, weight, or whitespace, not by spending more accent.

**The Paper Rule.** Backgrounds are warm-tinted, never `#fff`, never cool grey. The brand sits on paper, not on a screen.

**The No-Stripe Rule.** Side-stripe colored borders on cards, alerts, list items, or callouts are forbidden. Use full borders, hairline rules, leading numbers, or nothing.

## 3. Typography

**Display Font:** `[precise grotesk to be chosen at implementation; candidates: Klim Söhne, Klim Founders Grotesk, Inter, Suisse Int'l, GT America. Must include Romanian diacritics: ă â î ș ț.]`

**Mono Font:** `[technical monospace to be chosen at implementation; candidates: JetBrains Mono, Berkeley Mono, IBM Plex Mono, Klim Söhne Mono. Must include Romanian diacritics in the sans companion if the mono is used for prose.]`

**Character:** A confident grotesk for the words, a technical mono for the numbers. The pairing reads as engineering documentation made readable: tight, calibrated, with mono ornament that earns its place by carrying real values, never by decoration.

### Hierarchy

- **Display** (semi-bold, `clamp(2.25rem, 6vw, 4.5rem)`, line-height 1.0–1.05, tight tracking): Hero headlines and section openers. One per page, occasionally two.
- **Headline** (semi-bold, `clamp(1.5rem, 3vw, 2.25rem)`, line-height 1.1): Major section titles.
- **Title** (medium, `1.125rem`–`1.25rem`, line-height 1.3): Card titles, gallery item names, form section labels.
- **Body** (regular, `1rem`, line-height 1.55): Paragraph text. **Cap measure at 65–75ch.** Romanian text runs slightly longer than English on average; respect the cap.
- **Mono Label** (medium mono, `0.75rem`–`0.875rem`, letter-spacing `0.04em`, often uppercase): Section indices (`01 / SERVICII`), dimensions (`120 × 80 × 12 mm`), material codes (`PLA · PETG · ABS`), lead times (`48H`), price points (`75 RON`). The mono carries the engineering voice.
- **Caption** (regular, `0.8125rem`, line-height 1.4): Image captions, alt-text-style metadata under prints (object name, material, scale, finish).

### Named Rules

**The Mono Numerals Rule.** Every dimension, price, lead time, count, percentage, and code renders in the technical monospace. Numbers never appear in the display or body family. This is the single most identifiable choice in the system.

**The Diacritic Rule.** Romanian diacritics (ă, â, î, ș, ț) are mandatory in every font choice. Verify the font file before committing. ASCII substitutes are forbidden across the entire site.

**The Section Index Rule.** Every major section opens with a mono index in the form `01 / NUMELE SECȚIUNII`. The index is decoration that earns its place by aiding navigation.

## 4. Elevation

The system is **flat by default**. Surfaces sit on warm paper at the same depth; depth is conveyed by tonal layering (Workbench Cream against Warm Paper) and hairline rules, not by ambient shadows. Elevation appears only as response to state: a hovered card lifts, a focused input gains a subtle ring, a pressed button settles. Decorative shadows are forbidden across the system.

### Shadow Vocabulary (response-only)

- **Lift** (`[exact value at implementation; anchor: a single subtle shadow tinted toward the ink color, ~0 6px 16px oklch(22% 0.01 60 / 0.06)]`): Hover state on gallery items and primary buttons. Pairs with a 1–2px translateY.
- **Focus Ring** (`[anchor: 2px outline in Signal Accent at 50% opacity, offset 2px]`): Keyboard-visible focus on every interactive element. Never replaced by a faint shadow alone.

### Named Rules

**The Flat-By-Default Rule.** Cards, sections, and containers sit at the same depth at rest. If a surface has a shadow at rest, it is wrong. Shadows live in `:hover` and `:focus-visible` only.

**The No-Glass Rule.** Backdrop-filter blurs and translucent glass surfaces are forbidden across the system. The brand is paper and ink, not frosted glass.

## 5. Components

*Components are deliberately omitted in this seed pass. Re-run `$impeccable document` once there are real component files to scan, and the next pass will document buttons, inputs, the gallery item, the quote-form pattern, and the navigation with exact tokens and a sidecar that the live panel can render.*

Until then, every new component must inherit the rules above: warm paper background, ink text, hairline borders, mono numerals, Signal Accent ≤10% per viewport, flat at rest, lift on hover, focus ring always.

## 6. Do's and Don'ts

### Do:
- **Do** lead every page with real photographs of finished prints. Real hands, real scale, real surface texture.
- **Do** render every dimension, price, material code, lead time, and count in the technical monospace.
- **Do** open every major section with a mono index in the form `01 / NUMELE SECȚIUNII`.
- **Do** sit the entire site on warm tinted paper. Tint every neutral toward the Signal Accent hue, even if only at chroma 0.005–0.01.
- **Do** keep Romanian diacritics intact in copy, alt text, form labels, and metadata. Always.
- **Do** honor `prefers-reduced-motion` by collapsing all transitions to instant. Industrial precision applies to motion too.
- **Do** keep the body line measure between 65 and 75ch. Romanian sentences are denser than English; the cap protects readability.
- **Do** show prices and lead times where honest pricing is possible. Hidden pricing reads as not-local-not-honest.

### Don't:
- **Don't** use a hero with a purple-or-blue gradient blob behind it. The whole "modern SaaS landing" template is forbidden, exactly as PRODUCT.md states.
- **Don't** build identical icon-card grids ("Speed", "Quality", "Support"). PRODUCT.md names this anti-reference; the visual system enforces it.
- **Don't** use big-number-small-label hero metric strips. The SaaS-cliché hero metric template is banned.
- **Don't** build pinboards of project photos with neon Arduino accents, Comic-Sans-adjacent display fonts, or "DIY!" exclamation copy. SolidLab is a working studio, not a hobbyist's bench.
- **Don't** use stock photography of gloved hands holding gears, blue-and-grey corporate palettes, all-caps "INNOVATIVE SOLUTIONS" headlines, or anonymous Unsplash team photos. The fake-corporate aesthetic implies the company isn't real.
- **Don't** use `border-left` or `border-right` greater than 1px as a colored stripe accent on cards, list items, callouts, or alerts. Ever.
- **Don't** use `background-clip: text` on a gradient. Gradient text is decorative and meaningless.
- **Don't** use `backdrop-filter: blur` decoratively. Glass surfaces are banned across the system.
- **Don't** write generic agency copy. No "soluții inovative", no "transformăm viziunea ta în realitate". If a sentence could appear on any agency site, rewrite it.
- **Don't** use `#000` or `#fff`. Tint every neutral toward the Signal Accent hue.
- **Don't** open a modal as the first answer to any UX problem. Exhaust inline and progressive alternatives first.
- **Don't** add ambient shadows at rest on cards, sections, or containers. Flat by default. Shadows are responses, not decoration.
