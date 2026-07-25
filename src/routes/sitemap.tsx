import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";
import { SITE_URL } from "@/config/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import capabilityPdf from "@/assets/capability-statement.pdf";

const URL = `${SITE_URL}/sitemap`;
const DESCRIPTION =
  "Complete index of every page on the Secure Traces website, covering services, products, industries, insights, and company information.";

type Entry = { label: string; href: string; external?: boolean };
type Group = { title: string; items: Entry[] };

function buildGroups(): Group[] {
  return [
    {
      title: "Company",
      items: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Vision", href: "/vision" },
        { label: "Contact", href: "/contact" },
        { label: "Help & Support", href: "/help-support" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Services",
      items: [
        { label: "Services Overview", href: "/services" },
        ...services.map((s) => ({
          label: s.name,
          href: `/services/${s.slug}`,
        })),
      ],
    },
    {
      title: "Industries",
      items: industries.map((i) => ({
        label: i.name,
        href: `/industries/${i.slug}`,
      })),
    },
    {
      title: "Products",
      items: [{ label: "Products Overview", href: "/products" }],
    },
    {
      title: "Insights",
      items: [
        { label: "Blog Overview", href: "/blog" },
        ...posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Capability Statement (PDF)", href: capabilityPdf, external: true },
        { label: "llms.txt", href: "/llms.txt", external: true },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Terms & Conditions", href: "/terms-conditions" },
        { label: "Privacy Policy", href: "/terms-conditions" },
      ],
    },
  ];
}

export const Route = createFileRoute("/sitemap")({
  head: () => {
    const groups = buildGroups();
    const allItems = groups.flatMap((g) => g.items);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Sitemap | Secure Traces",
      description: DESCRIPTION,
      url: URL,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: allItems.map((item, idx) => ({
          "@type": "SiteNavigationElement",
          position: idx + 1,
          name: item.label,
          url: item.external
            ? item.href.startsWith("http")
              ? item.href
              : `${SITE_URL}${item.href}`
            : `${SITE_URL}${item.href}`,
        })),
      },
    };
    return {
      meta: [
        { title: "Sitemap | Secure Traces" },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: "Sitemap | Secure Traces" },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: URL },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Sitemap | Secure Traces" },
        { name: "twitter:description", content: DESCRIPTION },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(jsonLd),
        },
      ],
    };
  },
  component: SitemapPage,
});

function SitemapPage() {
  const groups = buildGroups();
  return (
    <div className="bg-background">
      <section className="border-b border-hairline bg-surface/40 pt-24 pb-14 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">Index</p>
          </Reveal>
          <Reveal delay={100}>
            <h1
              className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Sitemap
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              A full index of every page on the Secure Traces website.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 60}>
                <div>
                  <h2
                    className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {group.title}
                  </h2>
                  <div className="mt-3 h-px w-10 bg-primary/60" />
                  <ul className="mt-6 space-y-3">
                    {group.items.map((item) => (
                      <li key={`${group.title}-${item.label}`}>
                        {item.external ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-base leading-relaxed text-foreground transition-colors hover:text-primary"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            to={item.href}
                            className="text-base leading-relaxed text-foreground transition-colors hover:text-primary"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}