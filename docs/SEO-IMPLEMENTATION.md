# Secure Traces — SEO / AEO / GEO Implementation Report

_Last updated: build shipped alongside UI consistency pass (Jul 2026)._

This document lists every on-page SEO / AEO / GEO configuration currently
shipped on securetraces.com. It is intended as a handover artifact for the
client and as an internal source of truth.

---

## 1. Foundation

| Item | Value / Location |
| --- | --- |
| Canonical hostname | `https://securetraces.com` (see `src/config/site.ts` → `SITE_URL`) |
| Canonical strategy | Per-leaf-route `<link rel="canonical">` via TanStack `head()`; never on `__root` |
| robots.txt | `public/robots.txt` — allows Googlebot, Bingbot, GPTBot, Google-Extended, PerplexityBot, ClaudeBot, CCBot, Applebot-Extended; disallows `/thank-you`; references sitemap |
| Sitemap | `src/routes/sitemap[.]xml.ts` — dynamic XML sitemap covering home, about, vision, services (index + 7 slugs), industries (4 slugs), products, blog (index + 5 posts), FAQ, contact, sitemap page, terms |
| Human sitemap | `/sitemap` HTML page with `CollectionPage` JSON-LD |
| `noindex` | `/thank-you` (`<meta name="robots" content="noindex">`) |
| LLM index | `public/llms.txt` (short index) + `src/routes/llms-full[.]txt.ts` (full plain-text content of every route) |
| Viewport / charset | Root route sets `charSet=utf-8` and responsive `viewport` |

---

## 2. Per-route metadata

Every content route defines its own `head()` with a unique title,
description, `og:title`, `og:description`, `og:type`, `og:url`,
`twitter:card`, and self-referencing canonical. Route → primary title
mapping:

| Route | Title (approx.) | og:type |
| --- | --- | --- |
| `/` | Secure Traces — Cybersecurity, AI & Healthcare Technology | website |
| `/about` | About Us — Secure Traces | website |
| `/vision` | Our Vision — Secure Traces | website |
| `/services` | Services — Secure Traces | website |
| `/services/$slug` (×7) | `${service.name}` — Secure Traces | service |
| `/industries/$slug` (×4) | `${industry.name}` industry solutions — Secure Traces | website |
| `/products` | Products — Secure Traces | website |
| `/blog` | Insights & Research — Secure Traces | website |
| `/blog/$slug` (×5) | `${post.title}` — Secure Traces | article |
| `/faq` | Frequently Asked Questions — Secure Traces | website |
| `/sitemap` | Sitemap — Secure Traces | website |
| `/contact` | Contact — Secure Traces | website |
| `/thank-you` | Thank you — Secure Traces | website, `noindex` |

Open Graph and Twitter images point at the route's hero image when a
meaningful absolute URL exists; otherwise the tags are omitted so the
hosting platform can supply a preview.

---

## 3. Structured data (JSON-LD)

Rendered inline via `head().scripts` per route:

- **Organization** — root route. Includes `name`, `url`, `logo`, `sameAs`
  (LinkedIn, YouTube), address, contact points, and the three
  certifications (ISO 9001, ISO/IEC 20000-1:2018, NMSDC MBE).
- **WebSite + `potentialAction` SearchAction** — root route.
- **BreadcrumbList** — emitted site-wide by `src/components/Breadcrumbs.tsx`
  on every non-home route.
- **AboutPage** — `/about`, wired to the Organization.
- **CollectionPage** — `/sitemap`.
- **FAQPage** — `/faq` (full catalog) plus embedded FAQPage graphs on the
  home page, each of the 7 service pages, and industry pages.
- **Service** — each `/services/$slug` page.
- **BlogPosting** — each `/blog/$slug` page, with `headline`,
  `description`, `image` (absolute), `datePublished`, `dateModified`,
  `wordCount` (computed from body), `articleSection`, `keywords`,
  `author` as a `Person` (from `authorProfiles`) or the
  "Secure Traces Security Research Team" Organization fallback, and
  `publisher` set to the Secure Traces Organization with logo.
- **Blog + ItemList** — `/blog` index.
- **Person graphs** — five leadership entries on `/about`, each linked to
  the Organization via `worksFor`.

---

## 4. AEO / GEO (Answer- and Generative-engine optimization)

- **Direct-answer paragraphs** (40–60 words) placed directly under the
  `H1` on every service and industry page, engineered to be pulled into
  featured snippets and generative summaries.
- **FAQ blocks** rendered on the home page, all 7 service pages, all
  industry pages, and a dedicated `/faq` route with 20+ questions grouped
  by category. Each block uses semantic `<h3>` questions and paragraph
  answers, plus the matching `FAQPage` JSON-LD.
- **Comparison tables** on service pages (`src/components/ComparisonTable.tsx`)
  so LLMs can extract structured "Secure Traces vs. alternative" claims.
- **Full-text LLM export** — `/llms-full.txt` returns Markdown H1 sections
  (title + URL + body) for every public page. Advertised via `llms.txt`.
- **AI crawler allow-list** in `robots.txt` (GPTBot, ClaudeBot,
  PerplexityBot, Google-Extended, Applebot-Extended, CCBot).
- **Plain, verifiable language** across service pages (deliverables,
  phases, ICP, named tooling/frameworks) — no vague marketing copy.

---

## 5. Internal linking

- Home page CTAs deep-link to specific `/services/$slug` and
  `/products#anchor` pages instead of only `/services` and `/products`.
- Footer Solutions and Industries columns link directly to slugs
  (Cybersecurity, AI Governance, Healthcare, Insurance, Financial
  Services, Manufacturing).
- Every service page carries 3 sibling service links + 1 topical blog
  link ("Related insights").
- Every blog post carries a "Related insights" block: 2 sibling posts
  and 1 relevant service page.
- Breadcrumbs render on every non-home route (visible + JSON-LD).
- `/sitemap` groups all links by Company, Services, Industries,
  Products, Insights, Resources, Legal.

---

## 6. Content depth

All 7 service pages expanded to 1,200–1,800 words with the following
sections (data in `src/data/serviceExtras.ts`):

- Direct-answer intro paragraph
- What's included (specific deliverables)
- How we deliver (engagement phases)
- Who this is for (ICP: company size, industry, situation)
- Tooling, frameworks, and standards by name (e.g. NIST CSF 2.0, ISO
  27001, HITRUST, MITRE ATT&CK, CrowdStrike, SentinelOne, Wazuh,
  Exabeam, Oracle Fusion)
- FAQ block
- Related insights + sibling services

---

## 7. Accessibility & crawlability

- Semantic H1–H6 hierarchy audited across all routes (one H1 per page).
- Descriptive `alt` text on every image (site-wide sweep replaced generic
  "Alt Text" / filenames with content descriptions).
- Responsive viewport meta; no horizontal overflow at 375 / 768 / 1280.
- Primary content is server-rendered — no client-only rendering gates on
  headlines, body copy, or navigation.
- Favicon and app icons wired in root head.

---

## 8. Recommended next steps (not yet shipped)

1. Replace leadership placeholders on `/about` with real names,
   headshots, and short bios; then enable Person JSON-LD for each.
2. Add a case-studies section (customer name, industry, outcome, metric)
   with `CaseStudy` / `Article` schema.
3. Add `datePublished` / `dateModified` visibly on service pages, not
   just blog posts.
4. Publish an image sitemap and, if the site expands regionally, add
   `hreflang` alternates.
5. Launch an external backlink program (guest posts, partner directories,
   industry associations) — technical SEO is now solid; authority is the
   next lever.
6. Add Search Console + Bing Webmaster verification and submit the
   sitemap from both.

---

## Files of record

- `src/config/site.ts` — `SITE_URL`, org logo, `siteUrl()` helper
- `src/routes/__root.tsx` — Organization + WebSite JSON-LD, default meta
- `src/routes/*.tsx` — per-route `head()` with title, description,
  canonical, JSON-LD
- `src/components/Breadcrumbs.tsx` — visible breadcrumbs + BreadcrumbList
- `src/components/FAQSection.tsx` — FAQPage-rendered blocks
- `src/components/ComparisonTable.tsx` — comparison markup
- `src/data/faqs.ts` — Q&A + direct-answer copy + comparison rows
- `src/data/serviceExtras.ts` — deliverables / phases / ICP / tooling
- `src/data/posts.ts` — blog posts + `authorProfiles`
- `src/routes/sitemap[.]xml.ts` — XML sitemap
- `src/routes/sitemap.tsx` — HTML sitemap
- `src/routes/llms-full[.]txt.ts` — GEO full-text export
- `public/robots.txt`, `public/llms.txt` — crawler policy + LLM index