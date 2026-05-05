# Design Brief: SolidLab Landing Page

*Synthesized via `/impeccable shape landing-page`. PRODUCT.md and DESIGN.md are the canonical context; this brief layers task-specific decisions on top.*

## 1. Feature Summary

A single Romanian-language landing page for SolidLab, a 3D printing studio in Suceava. It introduces the studio, shows real photos of past prints, explains lead times and materials, and converts a visitor into a quote request via a simple inline form or a WhatsApp click. The page must speak equally to two audiences (functional-parts buyers and figurine/gift buyers) without splitting the brand, and must visibly read as a real local studio rather than a generic SaaS landing or a hackerspace bench.

## 2. Primary User Action

Send a quote request, either as a three-field inline form (Nume, Telefon/WhatsApp, Descriere) or via the WhatsApp button. Every other element on the page exists to make that action feel obvious and trustworthy.

## 3. Design Direction

- **Color strategy:** Restrained (per DESIGN.md). Warm-paper neutrals carry 90%+ of every viewport; the Signal Accent (anchored at `oklch ≈ 70% 0.18 50`, machine-orange in the Teenage Engineering / Nothing lane) appears on at most 10% of any visible viewport. No per-surface override.
- **Theme scene sentence:** *"A father in Suceava is checking on his phone in morning kitchen light whether the local 3D place can print a replacement bicycle bell before his daughter's school break ends."* The sentence forces a **light** theme. Morning paper, kitchen window light, casual but considered.
- **Anchor references:** Teenage Engineering, Nothing, Hodinkee. Contemporary precise-tech with a wink, mono numerals as ornament, exposed mechanics as the aesthetic.
- **Visual direction probes:** skipped. This harness has no native image generation; not requesting external setup per the shape spec.

## 4. Scope

- **Fidelity:** Production-ready. Real deliverable for Iustin, not an exploration.
- **Breadth:** One landing page, six sections plus footer, plus top bar.
- **Interactivity:** Shipped-quality. Real form submission, real sticky CTA, real gallery filter, real responsive behavior, real accessibility.
- **Time intent:** Polished until ship.
- **Stack:** Astro + Tailwind + MDX. Deploys to Vercel or Netlify free tier.
- **Content updates:** Gallery items live as Markdown files with frontmatter. Gabriel commits and deploys when Iustin sends new prints.

## 5. Layout Strategy

The page is **vertical, evidence-first, mono-indexed**. Six numbered sections (mono indices `01` through `05` plus footer) give the page the rhythm of an engineering document.

- **00. TOP BAR.** Quiet. Wordmark left; mono-uppercase anchor links right (`CUM · GALERIE · MATERIALE · OFERTĂ`); a small WhatsApp icon. After the hero scrolls past, a `Solicită ofertă →` pill fades into the top-right and stays sticky (fade in/out, no slide).
- **01. HERO — Workbench overhead.** Full-width top-down photograph of 5–8 of Iustin's real prints arranged on warm paper: a deliberate mix of functional parts and figurines side by side. Mono index `01 / UN ATELIER. DOUĂ DRUMURI.` overlays or anchors below. Display headline, one line, declarative Romanian. Mono sub-line listing materials and standard lead time. Single primary CTA + WhatsApp inline as a secondary text link.
- **02. CUM FUNCȚIONEAZĂ.** Three steps in a horizontal row at desktop, stacked on mobile. Each step: a mono numeral, a short Romanian title, one sentence of body. Hairline rules between steps. No icons.
- **03. GALERIE — Woven, filter chips.** Mono index `03 / GALERIE`. Filter pill row at the top (`TOATE · piese · figurine`, single-select, default TOATE). Below: an asymmetric grid of print photos with mono captions (`[Material] · [Dimension] · [Use]`). Real prints, real Romanian captions. Aim 12–20 items at launch. Tile sizes vary deliberately to hint at variety.
- **04. MATERIALE & TERMENE — Spec sheet.** Treated as a single specification document on warm paper, set heavily in mono. Materials listed with one-line descriptions; lead times listed as numbered tiers. Hairline rules separating rows. Reads like a printed datasheet.
- **05. OFERTĂ.** Mono index `05 / SOLICITĂ OFERTĂ`. Short editorial framing line. Three-field form on the left at desktop; WhatsApp + email contact card on the right. Stacked on mobile. Submit button uses the Signal Accent.
- **FOOTER.** Iustin's real name; Suceava (street/area if comfortable); WhatsApp number with mono formatting; email; hours if regular. Hairline rule above. Year + small copyright notice.

**Rhythm.** Variable section padding. Hero generous; Cum funcționează tight; Galerie generous; Materiale dense; Ofertă generous; Footer compact. Same padding everywhere is monotony per DESIGN.md.

## 6. Key States

- **Default (loaded, idle).** As described above.
- **Gallery filter selected (piese / figurine).** Active pill gains a Signal Accent border + warm-paper background, never filled. Gallery items fade-out, fade-in on filter change (no layout animation, just opacity).
- **Empty filter result.** Defensive: a quiet mono line `Nu există încă lucrări în această categorie.` plus the filter resets on click.
- **Form: focused field.** Field gains Signal Accent focus ring (2px, offset 2px). Mono helper text below if useful.
- **Form: validation error.** Field's hairline border shifts to a desaturated warning red; mono error message in Romanian appears below the field. No popup, no modal.
- **Form: submitting.** Button text shifts to mono `SE TRIMITE...`. Button disabled.
- **Form: submitted (success).** Form replaces in place with a Romanian thank-you message + the WhatsApp number as a one-tap link. No modal, no redirect.
- **Form: submission failed.** Button returns; mono error message above the form: `Nu s-a trimis. Scrie-ne pe WhatsApp: [number].` WhatsApp is always the fallback.
- **Reduced motion.** All transitions collapse to instant. Sticky CTA still appears on scroll past hero, but without the fade transition.
- **No JS / progressive enhancement.** Page renders fully without JS: sticky CTA degrades to a normal in-flow link; gallery shows all items (filter is JS-only); form submits via standard HTML POST.
- **Mobile (≤640px).** Top bar: logo + WhatsApp icon only, no inline text links; if anchor nav is needed, a quiet drawer. Hero workbench photo crops to 4:5 aspect for taller phone screens. Cum funcționează stacks vertically. Gallery becomes a 2-column grid. Form stacks single column.

## 7. Interaction Model

- **Hover (desktop).** Gallery items lift (1–2px translateY + the Lift shadow defined in DESIGN.md). Top-bar links underline on hover with the Hairline color extending across. Buttons darken Signal Accent slightly on hover.
- **Scroll past hero.** Sticky `Solicită ofertă →` pill fades in top-right. On reverse-scroll back into hero, it fades out. Fade only.
- **Filter chip click.** Active chip gains Signal Accent border + warm-paper background (subtle, never filled). Inactive chips stay quiet. Gallery re-flows with fade-out, fade-in (around 350ms, ease-out-quart per DESIGN.md motion rule).
- **Form submit.** Client-side validation: Nume non-empty; Phone matches a permissive RO mobile regex; Descriere non-empty. POST to email service. On success, in-place replacement of form contents. No redirect, no modal.
- **WhatsApp button click.** Opens `https://wa.me/40787427001` with a Romanian prefilled message: `Bună ziua, am o cerere de printare 3D...`.
- **Keyboard navigation.** Top bar links → hero CTA → cum steps → gallery items (focus ring on each tile) → filter chips → materiale rows → form fields → submit. Visible focus ring throughout. Esc closes any mobile drawer.

## 8. Content Requirements

All Romanian, with diacritics intact (ă â î ș ț). Final copy approved by Iustin before ship; the suggestions below are starting points.

**Top bar links:** `CUM · GALERIE · MATERIALE · OFERTĂ`

**Hero:**

- Mono index: `01 / UN ATELIER. DOUĂ DRUMURI.`
- Display headline (suggested): `Imprimăm piese reale, în Suceava.`
- Mono sub-line: `PLA · PETG · ABS · TPU · RĂȘINĂ · 48H STANDARD`
- Primary CTA: `Solicită ofertă →`
- Secondary inline: `sau scrie-ne pe WhatsApp.`

**Cum funcționează:**

- Mono index: `02 / CUM FUNCȚIONEAZĂ`
- Step 1: `Trimiți modelul sau ideea.` — *"Un fișier .stl, .step, .obj, sau pur și simplu o descriere și o poză. Răspundem pe WhatsApp sau email."*
- Step 2: `Primești oferta în 24 ore.` — *"Cu preț, material recomandat, și termen real."*
- Step 3: `Ridici piesa în Suceava.` — *"Sau o trimitem prin curier oriunde în țară."*

**Galerie:**

- Mono index: `03 / GALERIE`
- Filter pills: `TOATE · piese · figurine`
- Per-item caption format: `[Material] · [Dimension/scale] · [Use/category]`
- Examples: `PLA · 120 × 80 × 12 mm · piesă mecanică` / `PETG · 80mm înălțime · figurină decor`
- Empty filter copy: `Nu există încă lucrări în această categorie.`

**Materiale & termene:**

- Mono index: `04 / MATERIALE & TERMENE`
- Materials list (one line each, mono code + Romanian description):
  - `PLA — economic, finisaj curat, pentru piese decorative și prototipuri ușoare.`
  - `PETG — rezistent la șoc și UV, bun pentru piese funcționale.`
  - `ABS — rezistent la căldură, ideal pentru piese mecanice.`
  - `TPU — flexibil, pentru garnituri și componente moi.`
  - `RĂȘINĂ — detaliu fin, pentru figurine miniaturale și piese mici de precizie.`
- Lead times:
  - `48H — piese standard, materiale comune.`
  - `5–10 ZILE — proiecte complexe, finisaje speciale, volume mai mari.`
- Closing line: `Pentru orice lucrare, primești termen confirmat înainte de a începe.`

**Ofertă:**

- Mono index: `05 / SOLICITĂ OFERTĂ`
- Editorial line: `Trimite-ne ce ai în minte. Răspundem în 24 ore.`
- Form labels & placeholders:
  - `Nume` — `cum te cheamă?`
  - `Telefon / WhatsApp` — `+40 7XX XXX XXX`
  - `Descrierea proiectului` — `ce vrei să imprimăm?`
- Submit button: `Trimite cererea →`
- Success message: `Mulțumim. Te contactăm în 24 ore. Pentru un răspuns mai rapid, scrie-ne direct pe WhatsApp: 0787 427 001.`
- Error fallback: `Nu s-a trimis. Scrie-ne pe WhatsApp: 0787 427 001.`
- Validation errors:
  - Nume: `Spune-ne cum te cheamă.`
  - Telefon: `Avem nevoie de un număr ca să îți răspundem.`
  - Descriere: `Descrie pe scurt ce ai vrea.`

**Footer:**

- `SolidLab — atelier de printare 3D, Suceava.`
- `Condus de [Iustin nume complet].`
- WhatsApp (mono number), email, address (or city + județ).
- `© 2026 SolidLab. Toate drepturile rezervate.`

**Alt text (gallery).** Each gallery item needs Romanian alt text: `[Object] imprimat 3D din [material], scara [scale], pentru [use].` Example: `Bracket mecanic imprimat 3D din PETG, 120 × 80 × 12 mm, pentru utilaj industrial.`

## 9. Recommended References

- **DESIGN.md §3 Typography** for the Display + Mono pairing decision and the Mono Numerals Rule.
- **DESIGN.md §6 Do's and Don'ts** as a checklist before merging each component.
- **PRODUCT.md §Design Principles** — every pull request should briefly cite which principle the change serves (especially "show the print, not the printer" and "two lanes, one studio").
- If during build a directional question pops up that this brief doesn't answer, run `/impeccable critique` on the in-progress page rather than guessing.

## 10. Open Questions

Resolved at confirmation:

- **Form backend** → **Formspree** (form-as-service, no backend to maintain).
- **WhatsApp number** → **0787 427 001**. Display as `0787 427 001`; link as `wa.me/40787427001`; `tel:+40787427001`.
- **Domain** → **solidlab.ro**.

Still open, resolve during implementation:

1. **Exact font selection.** DESIGN.md candidates: Söhne / Inter / GT America for display; JetBrains Mono / Berkeley Mono / Plex Mono for mono. Recommended pairing: Inter + JetBrains Mono (free, broad weights, full Romanian diacritic support). Reconsider if Iustin has license budget for Söhne or Berkeley.
2. **Exact Signal Accent value.** Anchored at `oklch ≈ 70% 0.18 50`. Calibrate against Iustin's actual print photography during implementation; the accent should sit adjacent to the prints, not fight them.
3. **Iustin's contact email.** WhatsApp is locked; email for the footer and form fallback still needs to be confirmed.
4. **Local SEO.** Schema.org `LocalBusiness` markup, Google Business Profile, Open Graph image. Plan as a separate task during craft.
5. **Photography prep.** Iustin sends raw photos; we likely need a light retouching pass (white balance toward warm paper, consistent crop ratios) before they go live. Budget time during craft.
6. **Iustin's "despre" line.** The footer needs a one-line bio. Either Iustin drafts it or we suggest one for him to approve.
