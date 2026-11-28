# ÉLVAR — Content & Launch Notes

The first phase ships with complete UI and placeholder editorial content. Replace
the following before launch:

- **Contact details** — phone, email, Instagram, and address in
  `lib/elvar/content.ts` (`brandDetails`, `footer.address`) are placeholders.
- **Testimonials** — the three guest notes in `copy.testimonials` are invented
  placeholders and are marked as such in code. Replace them with verified reviews
  or remove the section.
- **Chef attribution** — the Philosophy quote is attributed to the ÉLVAR
  kitchen team. Replace it with the confirmed chef name and role when available.
- **Hours and dress code** — confirm the real service hours and house policy.
- **Menu, prices, and Persian copy** — the 20 menu items and prices are a
  representative content model, not confirmed pricing. Prices are stored as whole
  Toman in `lib/elvar/menu.ts`.
- **Photography** — every image is a licensed Unsplash placeholder. See
  `public/elvar/CREDITS.md` for sources and replace with commissioned photography.
- **Ordering** — the bag persists to `localStorage`; checkout is intentionally
  deferred. Supabase and Telegram are not implemented or configured.
- **Reservations** — the “Reserve a table” action opens an email draft. Connect it
  to the real reservation channel when available.

## Local preview

```bash
cd my-app
npm run dev
```

Open `http://localhost:3000/elvar`.

## Verifying

```bash
npx eslint app/elvar components/elvar lib/elvar --max-warnings=0
npx tsc --noEmit
npm run build
```

The route is statically prerendered at build time.
