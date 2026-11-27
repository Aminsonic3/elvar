# ÉLVAR — Reference Review & Implementation Status

Reviewed before implementation. These are visual references only; no proprietary
Framer or ThreeUI source was copied into the project. Paid/Framer-only code was
recreated with React, CSS and Motion, as required by the ÉLVAR integration rules.

## ThreeUI

| Reference | Behaviour reviewed | ÉLVAR implementation | Status |
| --- | --- | --- | --- |
| Constellation Field — Interface Lines | Faint drifting particle network / hairline field on a dark stage | `AmbientField` (Canvas 2D, ~38 nodes, pausable, offscreen-aware, reduced-motion still frame) behind the hero | Adapted |
| Predictive Arc — Amber Halftone | Amber-to-white point field | CSS halftone dot field in the footer plus soft radial gold washes; no WebGL | Adapted (static/lightweight) |
| Brushed Gold Button | Brushed-metal gold surface with responsive light | `.elvar-btn--gold`: layered metal gradient, inset highlights, single raking sheen sweep | Adapted |
| Raking Light Pill | Pill button with passing light band | `.elvar-btn--ghost` glass/outline secondary with restrained hover light | Adapted |
| Article Headings — Particle Wordmark | Wordmark materialises through seeded dots/squares | Fixed gold ÉLVAR wordmark with blurred glow and `AmbientField` particle halo (Canvas 2D) | Adapted |
| Glass AI Button | Translucent glass control with orb and particle burst | Glass material used for the language switch and header controls; no orb or burst | Partially adapted |
| Vanta Rift · Gameplay Tabs | Keyboard-navigable tabbed content | Pattern not used — the homepage has no tabbed content | Reviewed, not used |
| Forma AI · FAQ | Accordion FAQ | Accordion interaction applied to the menu categories instead of a duplicate FAQ | Adapted |
| NOIR landing page | Luxury fragrance page: cinematic object, sculpted type, editorial story | Editorial scale, dark canvas, oversized Italiana typography and restrained gold | Inspiration only |
| Hero / Landing pages catalogue | Performance and fallback expectations | No WebGL added; all effects have CSS/static fallbacks and a reduced-motion path | Reviewed |

## Framer Marketplace

| Component | Behaviour reviewed | ÉLVAR implementation | Status |
| --- | --- | --- | --- |
| Cinematic Reveal | Word/character reveal with distance, blur, stagger, mask | Hero headline word-by-word fog reveal; shared `Reveal` for section headers | Recreated |
| Fog Text | Character-level blur/opacity reveal | Hero fog reveal + section-head blur entrance; no dual-layer fog overlay | Recreated (restrained) |
| Text Effects | 40 effects, reduced-motion aware | Only the fog reveal is used; no scramble, glitch, or looping effects | Partially used |
| Image Collage Slider | Endless collage, pause on hover, mobile slider, reduced motion | Two-row CSS marquee collage with fixed centred wordmark, pause control, hover pause, static reduced-motion fallback | Recreated |
| CineFlow Carousel | Full-screen image reveal, flowing card strip, autoplay, keyboard | Chef's Selection: crossfaded full-bleed image, thumbnail strip, autoplay pause, controls, offscreen pause | Recreated |

## shadcn/ui

- **Navigation Menu** — desktop header navigation (`components/ui/navigation-menu.tsx`), styled for ÉLVAR.
- **Card** — signature dish cards (`components/ui/card.tsx`).
- **Sheet** — bag drawer and mobile navigation. Added an optional `overlayClassName` and switched the default close button to a logical inset; both changes are backward compatible.
- **Accordion** — menu categories (`components/ui/accordion.tsx`).
- **Sidebar** — deferred; there is no admin surface in this phase.

## Licensing / compatibility notes

- Framer components are commercial marketplace items. Their code was not
  downloaded or copied; only publicly documented behaviour was reproduced.
- ThreeUI components are presented as authored source. Only described visual
  behaviour was reproduced; no Three.js/WebGL runtime was added.
- No new npm packages were installed. The build uses the existing Next.js 16,
  React 19, framer-motion, embla-carousel, Base UI/shadcn and lucide stack.

## Deferred for later phases

Menu, About, Contact, Cart and Checkout pages; admin dashboard; Supabase; Telegram
notifications; Sidebar. Checkout is intentionally not faked in the bag drawer.
