# Local Quality Cleaners — Concept Preview

A premium one-page concept site for **Local Quality Cleaners** (Middletown, CT · Hartford County).
Their current site still shows leftover "Edit Template" placeholder text; this demo shows the polished, finished
version, with a working "Build Your Clean" estimator that feeds a validated quote form.

> Concept preview created by Brem Chevy (Zynra Studio). Demo only — no real enquiries are collected.

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion 11 · lucide-react. Client-side only, no backend.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

`vite.config.js` uses `base: './'`, so `dist/` can be hosted from any static host or sub-path (GitHub Pages, Netlify, Vercel).

## Sections

1. Concept banner + sticky nav with scroll-spy
2. Hero with a self-checking visit checklist loop
3. Services (House, Office, Deep, Move-In/Move-Out)
4. Build Your Clean: service base price, base-clean toggle, add-ons, bathroom stepper, frequency discounts, animated live total, "Send this to my quote"
5. Areas we serve: town pills linked to a stylized dot-grid map
6. Why us
7. Sample client quotes carousel (auto-advance, pauses on hover/focus)
8. FAQ accordion
9. Quote form with validation and animated success state (nothing is sent)
10. Footer with concept credit

## Pricing used by the estimator

| Item | Price |
| --- | --- |
| House / Office / Deep / Move base | $130 / $160 / $210 / $230 |
| Kitchen deep scrub | +$35 |
| Bathroom sanitization | +$25 per room |
| Oven interior | +$30 |
| Windows interior | +$40 |
| Laundry & folding | +$20 |
| Pet hair treatment | +$25 |
| Weekly / Bi-weekly / Monthly | −15% / −10% / −5% |

Edit prices, towns, FAQs and sample quotes in `src/data.js`.

## Content notes

- No phone numbers, addresses, ratings or named reviews are invented. Testimonials are labeled as sample quotes.
- The insured/bonded FAQ is phrased as a question for the business to confirm.
- Motion respects `prefers-reduced-motion` (Framer `MotionConfig reducedMotion="user"`, static checklist, no carousel auto-advance).
