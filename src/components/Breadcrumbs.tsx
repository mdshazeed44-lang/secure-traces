import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SITE_URL } from "@/config/site";
import { getService } from "@/data/services";
import { getIndustry } from "@/data/industries";

const staticLabels: Record<string, string> = {
  "": "Home",
  about: "About",
  "about-us": "About",
  vision: "Vision",
  services: "Services",
  products: "Products",
  industries: "Industries",
  blog: "Blog",
  contact: "Contact",
  "contact-us": "Contact",
  "help-support": "Support",
  "terms-conditions": "Terms",
  "thank-you": "Thank you",
  faq: "FAQ",
  sitemap: "Sitemap",
};

function titleize(s: string) {
  return s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function labelFor(parent: string, seg: string): string {
  if (parent === "services") return getService(seg)?.name ?? titleize(seg);
  if (parent === "industries") return getIndustry(seg)?.name ?? titleize(seg);
  return staticLabels[seg] ?? titleize(seg);
}

type Crumb = { label: string; href: string };

function buildCrumbs(pathname: string): Crumb[] {
  const parts = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  let acc = "";
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    acc += `/${seg}`;
    const parent = i > 0 ? parts[i - 1] : "";
    crumbs.push({ label: labelFor(parent, seg), href: acc });
  }
  return crumbs;
}

export function Breadcrumbs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/" || pathname.startsWith("/api/") || pathname.endsWith(".xml")) return null;
  const crumbs = buildCrumbs(pathname);
  if (crumbs.length <= 1) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}${c.href}`,
    })),
  };

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="border-b border-hairline bg-background/60 backdrop-blur-sm"
      >
        <ol
          className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-1.5 px-6 py-3 text-sm text-muted-foreground lg:px-8"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {crumbs.map((c, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 opacity-50" />}
                {isLast ? (
                  <span className="text-foreground" aria-current="page">
                    {c.label}
                  </span>
                ) : (
                  <Link
                    to={c.href}
                    className="uppercase tracking-[0.15em] transition-colors hover:text-foreground"
                  >
                    {c.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}