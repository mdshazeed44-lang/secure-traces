## Swap hero gold accents to brand colors

Replace all warm gold/amber accents in the home hero with the site's existing brand palette (primary blue `--primary` / `--bright`). Keep layout, animations, cards, orbit, and starfield exactly as they are — color swap only.

### Changes in `src/routes/index.tsx` (hero section only)

1. **"Possible." gradient headline** — swap gold gradient (`#c9a84c` → `#e8c07a`) to a primary→bright blue gradient using `var(--primary)` and `var(--bright)`.
2. **Card eyebrow labels** ("FLAGSHIP", "PROVABLE SECURITY", "REGULATED VELOCITY") — change mono-gold text and pulsing dot to `text-primary` / `bg-primary`.
3. **Card corner accents** — L-shape gold hairlines to `border-primary/40`.
4. **Card badge pills** ("GxP", agent counter) — gold bg/text to `bg-primary/10 text-primary`.
5. **Orbit visuals** — highlighted gold ring, ambient gold glow, orbit dots, and shield-badge medallion accents all shift to primary blue tones (`primary/20`, `primary/40`, `bright/30`).
6. **Starfield golden streaks** — in light mode particle color goes from warm gold `#c9a84c` back to the primary blue token (matches dark-mode streak color). Animation unchanged.
7. **Hero background radial glows** — swap warm amber blobs to `primary/8` and `bright/6` soft washes.

### Out of scope
- No layout, spacing, typography, animation, or content changes.
- No changes to other sections (Journey, Pillars, CTA, etc.) or other routes.
- No changes to Navigation, Footer, or global theme tokens in `styles.css`.
