## Scope

Four workstreams: (1) unify border radius on cards/containers, (2) simplify the top navigation, (3) enforce a minimum 16px body font on desktop, (4) deliver a written SEO implementation report.

---

## 1. Border radius standardization

Pick one card radius token and apply it everywhere.

- Set the global `--radius` in `src/styles.css` to `0.75rem` (12px) so `rounded-lg` = card standard, `rounded-xl` = feature cards, `rounded-2xl` = hero/media, `rounded-full` = pills/avatars only.
- Sweep components/routes and replace ad-hoc values (`rounded-3xl`, `rounded-sm`, `rounded-[Npx]`, sharp `rounded-none` cards) with the scale above. Priority files: `services.index.tsx`, `services.$slug.tsx`, `products.tsx`, `about.tsx`, `vision.tsx`, `blog.index.tsx`, `blog.$slug.tsx`, `index.tsx`, `FAQSection.tsx`, `ComparisonTable.tsx`, `PartnerLogos.tsx`, `Footer.tsx`, `CTABand.tsx`.
- Leave shadcn primitives (`src/components/ui/*`) alone — they already consume `--radius`.

Rule going forward: no arbitrary `rounded-[…]` in feature code; only the four tokens above.

---

## 2. Navigation cleanup

Reduce header to 3 primary items and fold the rest into contextual copy.

**New top nav (desktop + mobile):**
- Services (dropdown → 7 service pages, "View all services")
- Products (dropdown → 3 product anchors, "View all products")
- Insights (dropdown → Blog, FAQ)

**Removed from header:** About Us, Contact.

**Header right side:** replace the "Capability Statement" download button with a primary "Contact" button linking to `/contact`. The Capability Statement PDF moves into the footer + About page CTA row.

**Where the removed links live now:**
- About Us → linked inline from home hero copy ("Meet the team behind Secure Traces"), footer Company column, and breadcrumbs.
- Vision → already off-nav; keep footer link + inline mention on About.
- Capability Statement → footer "Resources" + About page.

**Typography:** bump desktop nav link size to `text-[19px] lg:text-[20px]` and dropdown items to `text-base` (was `text-sm`). Mobile stays at `text-2xl` as today.

File touched: `src/components/Navigation.tsx` only (plus Footer for Capability Statement + About/Vision links if not already present).

---

## 3. Typography minimum on desktop (≥16px)

Rule: no `text-xs` or `text-sm` for content read on desktop. Allowed exceptions: form helper text, badges/pills, table meta, legal fine print, and mobile-only overrides.

- Sweep and replace `text-sm` → `text-base` (and `text-xs` → `text-sm`) on body copy, card descriptions, list items, footer links, dropdown items, breadcrumbs, byline meta, related-insights cards, comparison table cells, FAQ answers.
- Where a smaller size is needed only on mobile, use responsive form `text-sm md:text-base` so desktop still lands ≥16px.
- Priority files (highest visual impact): `Footer.tsx`, `Navigation.tsx` dropdowns, `Breadcrumbs.tsx`, `FAQSection.tsx`, `ComparisonTable.tsx`, `blog.$slug.tsx` byline + related, `blog.index.tsx` cards, `services.$slug.tsx` capability panels, `products.tsx` card copy, `about.tsx` bio blocks, `sitemap.tsx` link groups.
- Keep tabular numerals/labels (`section-marker` utility, ISO badges) as-is — those are intentional micro-typography, not body copy.

---

## 4. SEO implementation report (deliverable, no code)

Produce a single Markdown document `docs/SEO-IMPLEMENTATION.md` (also pasted into chat) covering everything shipped, structured as:

1. **Foundation** — `SITE_URL`, canonical strategy per route, robots.txt (AI bot allowances), sitemap.xml, `/llms.txt`, `/llms-full.txt`, `noindex` on `/thank-you`.
2. **Per-route metadata** — table of every route with title, description, og:title/description/type/url, twitter:card, canonical.
3. **Structured data (JSON-LD)** — Organization (root), WebSite + SearchAction, BreadcrumbList (site-wide), AboutPage, CollectionPage (sitemap), FAQPage, Service, BlogPosting (with wordCount, author Person, publisher, articleSection, keywords), Blog + ItemList, Person graphs for leadership.
4. **AEO/GEO** — direct-answer paragraphs under H1s, FAQ blocks on home + all 7 services + industries + dedicated `/faq`, comparison tables, plain-language content, `llms-full.txt` full-text export.
5. **Internal linking** — home → services/products slugs, footer solutions/industries, service sibling links + related blog, breadcrumbs, sitemap page, related-insights on posts.
6. **Content depth** — service pages expanded to 1,200–1,800 words with deliverables / phases / ICP / tooling.
7. **Accessibility & crawlability** — descriptive alt text, semantic H1–H6, responsive viewport, no client-only rendering gates on primary content.
8. **What's not yet done / recommended next** — real leadership names+headshots, case studies, published dates on service pages, image sitemap, hreflang if multi-region, external backlink program.

---

## Out of scope

- No content/copy rewrites beyond swapping nav labels and moving Capability Statement.
- No animation or hero-layout changes.
- No new pages beyond the SEO report doc.
- shadcn UI primitive files remain untouched.

## Technical notes

- Radius change flows through `@theme inline` radius tokens already defined in `src/styles.css`; only `--radius` itself needs adjusting plus a find/replace on `rounded-3xl|rounded-sm|rounded-none|rounded-\[` in feature files.
- Nav removal: delete `About Us` and `Contact` entries from `navLinks` array in `Navigation.tsx`; swap the `<a href={capabilityPdf.url} download>` button for `<Link to="/contact">Contact</Link>` styled with `bg-primary`.
- Typography sweep uses ripgrep to enumerate `text-sm`/`text-xs` occurrences, then targeted edits per file — not a blanket regex replace, since some are intentional (badges, marker utilities).
