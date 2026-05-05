# Product

## Register

brand

## Users

SolidLab serves the local Suceava market and the broader Romanian audience that arrives via search or referral. Visitors fall into two overlapping groups, and the site must speak to both without picking a side:

1. **Hobbyists and gift-buyers.** Want custom figurines (tabletop minis, characters, busts), keepsakes, decor, personalized gifts. Often non-technical. Care about: how it will look, how big it will be, when they'll get it, how much it costs. They show up with an idea, not a file.
2. **Students, makers, and small-business clients.** Need functional parts, prototypes, replacement components, jigs, brackets. Often arrive with a CAD file or a sketch. Care about: material, tolerance, strength, lead time, price per part for small batches.

The shared context: someone in Romania (mostly Suceava and the surrounding region) lands on the site from a Google search like "printare 3D Suceava" or a Facebook recommendation. They have something specific in mind. They need to feel within sixty seconds that (a) the work is real and good, (b) a real person will answer them, and (c) it's worth sending a message.

## Product Purpose

SolidLab is a 3D printing studio operating in Suceava, offering custom-order printing across two lanes: functional parts (prototypes, mechanical components, replacement pieces) and creative work (figurines, gifts, decor). The website exists to convert a stranger with an idea into a customer with a quote request, and to give them confidence in the work before they ask.

Success is two simple metrics:

- A first-time visitor either submits a quote request, or saves the site / messages on WhatsApp within their first session.
- A returning client recognizes the site as the same place that made their last part, because the brand stays consistent across orders.

The site is a marketing surface, not a shop. There is no checkout. The conversion is a message that starts a conversation.

## Brand Personality

Three words: **precise, local, crafted**.

- **Precise.** SolidLab speaks in dimensions, materials, and tolerances when those matter, and in plain Romanian when they don't. Numbers are real, lead times are real, photos are scale-accurate. The voice reads as engineering-trained, not marketing-trained.
- **Local.** This is one studio in Suceava, run by real people, not a faceless service. The site never pretends to be a multinational. It uses concrete language about location, turnaround, and how to reach a human. Pricing is shown when honest pricing is possible.
- **Crafted.** The same care that goes into a printed part goes into the site. Tight typography, aligned grids, considered pacing. Slow on purpose where slowness signals quality. The brand never apologizes for being small; it leans into being good.

Romanian copy is direct, dimensional, and short. No "soluții inovative". No "transformăm viziunea ta în realitate". If a sentence could appear on a generic agency site, rewrite it.

## Anti-references

The site must visibly NOT belong to any of these families:

1. **Generic SaaS / Stripe-clone template.** Purple-or-blue gradient blob behind a hero, identical icon-card grids ("Speed", "Quality", "Support"), big-number-small-label hero metrics, glassmorphism floating cards. The whole "modern SaaS landing" template is forbidden.
2. **Maker / hackerspace clutter.** Pinboards of project photos, neon Arduino accents, Comic-Sans-adjacent display fonts, busy backgrounds, exclamation marks, "DIY!" energy. SolidLab is a working studio, not a hobbyist's bench.
3. **Corporate stock-industrial.** Stock photography of gloved hands holding gears, blue-and-grey palette, all-caps "INNOVATIVE SOLUTIONS" headlines, anonymous "team" photos pulled from Unsplash. The fake-corporate aesthetic implies the company isn't real; the site must visibly refuse it.

Specific patterns banned at the design-system level: hero-with-gradient-blob, identical icon-card grids, big-number-small-label metric strips, side-stripe colored borders on cards, gradient text, decorative glassmorphism, modal-as-first-thought.

## Design Principles

Five principles that should guide every screen and component decision. They're strategic, not visual; they don't say "use color X" or "set radius to Y".

1. **Show the print, not the printer.** The proof of the work is the finished part in someone's hand, at real scale, in real light, with the original surface texture visible. Photographs of machines are decoration, not evidence. Lead with results, not equipment.
2. **Engineering is the aesthetic.** Dimensions, callouts, tolerances, ISO views, material specs, monospaced numbers, technical-drawing line work: these are the brand's vocabulary. Used deliberately as graphic elements, they read as confidence. Used decoratively, they read as costume. Pick the side with intent.
3. **Speak Romanian like an engineer, not a marketer.** Concrete nouns, real numbers, plain verbs. "PLA, PETG, sau ABS." "48 ore pentru piese standard." Not "calitate premium garantată" or "experiență de neuitat". Every sentence should survive being read by a customer who happens to know what they're talking about.
4. **One person made this. One person will answer you.** The site never hides the human. A real name, a real phone or WhatsApp, a real address (or city, at minimum). Trust comes from being reachable, not from looking big. A single craftsman aesthetic, not a corporate one.
5. **Two lanes, one studio.** The functional-parts customer and the figurine customer must both feel the site is theirs. The system holds both worlds without splitting personality: the same typography, the same pacing, the same precision applies whether the subject is a CNC-replacement bracket or a tabletop dragon. The work is varied; the discipline is not.

## Accessibility & Inclusion

- Target **WCAG 2.1 AA** for color contrast, focus visibility, and keyboard navigation. This is a public-facing consumer site in a market that includes older buyers; AA is the floor, not the ceiling.
- **Romanian diacritics are mandatory** in copy: ă, â, î, ș, ț. Never substitute ASCII fallbacks. Use a font with proper Romanian language support (most modern Latin-Extended fonts cover it; verify before committing).
- **Honor `prefers-reduced-motion`.** Industrial-precise design tempts long, deliberate motion sequences; they must collapse to instant transitions for users who've opted out.
- **Mobile-first, real-thumb-tested.** A meaningful share of local visitors will land via phone, often outdoors or in a hurry. Tap targets, form fields, and the quote CTA must be reachable one-handed without zoom.
- **Image-heavy gallery needs descriptive alt text** in Romanian: what the printed object is, what material, roughly what scale, what use. Alt text is part of the brand voice, not an SEO afterthought.
- **No keyboard traps in the quote form.** Custom file uploads (for STL / STEP files) must remain operable via keyboard alone, with clear focus states and accessible error messages.
