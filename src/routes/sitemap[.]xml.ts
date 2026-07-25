import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/config/site";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const BASE_URL = SITE_URL;
        const LASTMOD = "2026-07-23";
        const serviceSlugs = [
          "oracle-cloud-erp",
          "cybersecurity",
          "ai-solutions",
          "ot-security",
          "healthcare-pharmacy",
          "insurance-pc",
          "workforce-enablement",
        ];
        const postSlugs = [
          "what-is-an-mcp-gateway",
          "why-healthcare-is-the-biggest-target-for-cyber-attacks",
          "ai-governance-cybersecurity-2-0",
          "pitfalls-of-diy-soc-operations",
          "enhancing-cybersecurity-with-chatgpt",
        ];
        const industrySlugs = [
          "healthcare",
          "insurance",
          "financial-services",
          "manufacturing",
        ];

        const entries: SitemapEntry[] = [
          { path: "/", lastmod: LASTMOD, changefreq: "weekly", priority: "1.0" },
          { path: "/about", lastmod: LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/services", lastmod: LASTMOD, changefreq: "weekly", priority: "0.8" },
          ...serviceSlugs.map((s) => ({
            path: `/services/${s}`,
            lastmod: LASTMOD,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/products", lastmod: LASTMOD, changefreq: "weekly", priority: "0.8" },
          ...industrySlugs.map((s) => ({
            path: `/industries/${s}`,
            lastmod: LASTMOD,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/vision", lastmod: LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/blog", lastmod: LASTMOD, changefreq: "weekly", priority: "0.7" },
          ...postSlugs.map((s) => ({
            path: `/blog/${s}`,
            lastmod: LASTMOD,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          { path: "/contact", lastmod: LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/help-support", lastmod: LASTMOD, changefreq: "yearly", priority: "0.4" },
          { path: "/terms-conditions", lastmod: LASTMOD, changefreq: "yearly", priority: "0.3" },
          { path: "/sitemap", lastmod: LASTMOD, changefreq: "monthly", priority: "0.3" },
          { path: "/faq", lastmod: LASTMOD, changefreq: "monthly", priority: "0.7" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
