# SolidLab

Site de prezentare pentru atelierul de printare 3D din Suceava.

## Stack

- **Astro 5** + **Tailwind v4** + **MDX** (content collections pentru galerie)
- **Geist** + **Geist Mono** (variable fonts, locale via `@fontsource-variable`)
- **Formspree** pentru formularul de ofertă

## Comenzi

```bash
npm install         # instalează dependențele
npm run dev         # pornește serverul de dezvoltare la http://localhost:4321
npm run build       # build de producție în ./dist
npm run preview     # preview-ul build-ului
```

## Configurare

Toate valorile de mediu sunt în `.env` (gitignored). Vezi `.env.example` pentru referință.

| Variabilă | Ce e | Acțiune |
|---|---|---|
| `PUBLIC_FORMSPREE_ENDPOINT` | URL-ul Formspree (`https://formspree.io/f/<form-id>`) | Înlocuiește `REPLACE_ME` cu form-id-ul real după ce creezi formularul pe formspree.io. |
| `PUBLIC_WHATSAPP_NUMBER` | Numărul pentru `wa.me/` (fără `+`, fără spații) | `40787427001` (Iustin). |
| `PUBLIC_WHATSAPP_DISPLAY` | Numărul afișat utilizatorilor | `0787 427 001`. |
| `PUBLIC_CONTACT_EMAIL` | Email-ul afișat în footer și ofertă | Confirmă cu Iustin (placeholder: `contact@solidlab.ro`). |

## Cum adaugi o lucrare în galerie

Fiecare lucrare e un fișier `.mdx` în `src/content/gallery/`:

```yaml
---
title: "Cuplaj de schimb"
lane: piese          # piese | figurine
material: "ABS"
dimensions: "Ø42 × 35 mm"
use: "piesă de schimb, motor"
cover: "/gallery/cuplaj.jpg"   # optional — fără el, randează placeholder-ul
altRo: "Cuplaj mecanic imprimat 3D din ABS, diametru 42 mm și 35 mm înălțime, ca piesă de schimb pentru motor."
order: 3                       # ordinea în galerie
span: "1"                      # 1 sau 2 (lățime în grid; 2 = wide)
---
```

Pune fotografiile în `public/gallery/` și adaugă referința în câmpul `cover`.
Dacă lipsește, se afișează placeholder-ul SVG (silueta abstractă cu spec-ul în mono).

## Brand context

- [PRODUCT.md](./PRODUCT.md) — context strategic (audiență, ton, principii)
- [DESIGN.md](./DESIGN.md) — sistem vizual (palette, tipografie, reguli)
- [BRIEF-landing.md](./BRIEF-landing.md) — brief-ul pentru landing page

Înainte de orice modificare vizuală, verifică Do's și Don'ts din `DESIGN.md §6`.
