# ÉLVAR

**A Taste Beyond Ordinary.**

A bilingual (EN / FA) fine-dining restaurant homepage built with Next.js 16,
React 19, Tailwind CSS v4, shadcn/ui, Motion for React and Embla Carousel.

- **Live:** https://elvar-eta.vercel.app/elvar
- **Repository:** https://github.com/Aminsonic3/elvar
- **Vercel project:** `elvar` under `amin-ada7`

The ÉLVAR experience lives at `/elvar`. The app root still redirects to the
existing `/portfolio` route, so the page is intentionally not at `/`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/elvar`.

## What is included

- Cinematic hero with a fog-word reveal and a Canvas 2D interface field
- Signature Dishes carousel with a working local bag
- Editorial philosophy section
- Brand Experience collage with a fixed, luminous ÉLVAR wordmark
- Six-category menu accordion with add-to-bag actions
- Chef's Selection full-bleed crossfade carousel
- Immersive restaurant room section with selective parallax
- Testimonials and a full footer
- EN / FA language toggle with RTL mirroring, Vazirmatn and Persian digits
- Persistent bag via `localStorage` (checkout deferred to the next phase)
- Reduced-motion fallbacks throughout

## Project docs

- `docs/elvar-references.md` — ThreeUI / Framer / shadcn references and how they were adapted
- `docs/elvar-content-notes.md` — placeholders to replace before launch
- `public/elvar/CREDITS.md` — Unsplash placeholder image sources

## Verification

```bash
npx eslint app/elvar components/elvar lib/elvar --max-warnings=0
npx tsc --noEmit
npm run build
```

## Deployment

Pushes to `main` on GitHub are connected to the `elvar` Vercel project. The
project can also be deployed manually:

```bash
npx vercel deploy --prod --scope amin-ada7
```

Checkout, Supabase and Telegram notifications are not implemented yet. Contact
details, testimonials and photography are placeholders — see the content notes.
