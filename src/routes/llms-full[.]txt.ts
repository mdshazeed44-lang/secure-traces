import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/config/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";
import { serviceExtras } from "@/data/serviceExtras";
import {
  serviceDirectAnswers,
  industryDirectAnswers,
  serviceFAQs,
  homepageFAQs,
  faqPageGroups,
  serviceTables,
} from "@/data/faqs";

function h1(title: string, url: string) {
  return `# ${title}\n${SITE_URL}${url}\n`;
}

function section(title: string, body: string) {
  return `\n## ${title}\n\n${body}\n`;
}

function bullet(items: string[]) {
  return items.map((i) => `- ${i}`).join("\n");
}

function homePage(): string {
  const out: string[] = [];
  out.push(h1("Secure Traces — AI-Driven Enterprise Acceleration", "/"));
  out.push(
    section(
      "Overview",
      "Secure Traces is an AI-first enterprise technology partner delivering cybersecurity, agentic AI, Oracle Cloud and ERP, OT security, and industry-specific modernization for healthcare, insurance, financial services, and manufacturing. The firm combines senior consulting with production engineering and 24×7 managed operations under one roof.",
    ),
  );
  out.push(
    section(
      "Certifications",
      bullet([
        "ISO 9001 certified for quality management",
        "ISO/IEC 20000-1:2018 certified for IT service management",
        "NMSDC-certified Minority Business Enterprise (MBE)",
        "Client engagements aligned to NIST CSF, ISO/IEC 27001, HIPAA, and IEC 62443",
      ]),
    ),
  );
  out.push(
    section(
      "Frequently asked questions",
      homepageFAQs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n"),
    ),
  );
  return out.join("");
}

function aboutPage(): string {
  return (
    h1("About Secure Traces", "/about") +
    section(
      "Who we are",
      "Secure Traces is a security-first enterprise technology partner combining AI-driven automation with research-backed cybersecurity and deep expertise in Oracle Cloud, SOC operations, and OT/ICS environments. The company serves regulated and mission-critical industries with senior consulting, production engineering, and 24×7 managed operations.",
    ) +
    section(
      "Accreditations",
      bullet([
        "ISO 9001 — Quality Management Systems",
        "ISO/IEC 20000-1:2018 — IT Service Management",
        "NMSDC — Minority Business Enterprise",
        "QRO listed supplier",
      ]),
    )
  );
}

function visionPage(): string {
  return (
    h1("Vision", "/vision") +
    section(
      "Mission",
      "Envisioning a safer, smarter future for global healthcare and pharma — driven by AI, secured by design, and guided by domain experts. The Secure Traces vision is to build the quiet governance layer beneath the next generation of enterprise AI: agents, models, and automations that satisfy security, privacy, and audit obligations without slowing innovation.",
    )
  );
}

function servicesOverviewPage(): string {
  const rows = services
    .map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}) — ${s.tagline}`)
    .join("\n");
  return (
    h1("Services — Secure Traces", "/services") +
    section(
      "All service pillars",
      "Secure Traces delivers seven integrated service pillars — Oracle Cloud & ERP, Cybersecurity, AI Solutions, OT Security, Healthcare & Pharmacy Technology, Insurance (P&C) Technology, and Workforce Enablement — designed to be engineered together across the enterprise.\n\n" +
        rows,
    )
  );
}

function servicePage(slug: string): string {
  const s = services.find((x) => x.slug === slug);
  if (!s) return "";
  const ex = serviceExtras[slug];
  const answer = serviceDirectAnswers[slug];
  const faqs = serviceFAQs[slug];
  const table = serviceTables[slug];

  const parts: string[] = [];
  parts.push(h1(s.name, `/services/${s.slug}`));
  parts.push(section("Overview", s.intro));
  if (answer) parts.push(section("Direct answer", answer));
  if (s.context) parts.push(section("Perspective", s.context));

  parts.push(
    section(
      "Capabilities",
      s.capabilities
        .map(
          (c) =>
            `### ${c.title}\n${c.summary}\n\n${bullet(c.capabilities)}\n\nOperational impact: ${c.impact}`,
        )
        .join("\n\n"),
    ),
  );

  if (ex) {
    parts.push(section("What's included", bullet(ex.whatsIncluded)));
    parts.push(
      section(
        "How we deliver",
        ex.howWeDeliver
          .map(
            (p) =>
              `### ${p.name} (${p.duration})\n${bullet(p.activities)}`,
          )
          .join("\n\n"),
      ),
    );
    parts.push(
      section(
        "Who this is for",
        `- Company size: ${ex.whoThisIsFor.size}\n- Industries: ${ex.whoThisIsFor.industries}\n- Situation: ${ex.whoThisIsFor.situation}`,
      ),
    );
    parts.push(
      section(
        "Tooling and partners",
        ex.tooling.map((t) => `- ${t.name} — ${t.purpose}`).join("\n"),
      ),
    );
    parts.push(section("Standards and frameworks", bullet(ex.standards)));
  }

  if (table) {
    const header = `| ${table.columns.join(" | ")} |`;
    const sep = `| ${table.columns.map(() => "---").join(" | ")} |`;
    const body = table.rows.map((r) => `| ${r.join(" | ")} |`).join("\n");
    parts.push(section(`Comparison — ${table.caption}`, `${header}\n${sep}\n${body}`));
  }

  if (faqs) {
    parts.push(
      section(
        "FAQ",
        faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n"),
      ),
    );
  }

  return parts.join("");
}

function industryPage(slug: string): string {
  const i = industries.find((x) => x.slug === slug);
  if (!i) return "";
  const answer = industryDirectAnswers[slug];
  const parts: string[] = [];
  parts.push(h1(`${i.name} — Industry Solutions`, `/industries/${i.slug}`));
  parts.push(section("Overview", i.intro));
  if (answer) parts.push(section("Direct answer", answer));
  parts.push(section("Focus areas", bullet(i.focus)));
  parts.push(
    section(
      "Outcomes",
      i.outcomes.map((o) => `- ${o.label}: ${o.text}`).join("\n"),
    ),
  );
  parts.push(
    section(
      "Related services",
      i.relatedServices
        .map((sl) => {
          const s = services.find((x) => x.slug === sl);
          return s ? `- [${s.name}](${SITE_URL}/services/${s.slug})` : "";
        })
        .filter(Boolean)
        .join("\n"),
    ),
  );
  return parts.join("");
}

function productsPage(): string {
  return (
    h1("Products", "/products") +
    section(
      "Overview",
      "Secure Traces products slot into the enterprise stack you already operate — no rip-and-replace, no vendor lock-in. The portfolio covers governed agentic AI (MCP gateway and agent runtime), a healthcare interoperability platform, and an OT visibility and detection platform designed for connected operations.",
    )
  );
}

function blogIndexPage(): string {
  const rows = posts
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) — ${p.excerpt}`)
    .join("\n");
  return (
    h1("Insights — Secure Traces Blog", "/blog") +
    section("All posts", rows)
  );
}

function blogPostPage(slug: string): string {
  const p = posts.find((x) => x.slug === slug);
  if (!p) return "";
  const body = p.content
    .map((b) => {
      if (b.type === "h2") return `\n## ${b.text}\n`;
      if (b.type === "h3") return `\n### ${b.text}\n`;
      if (b.type === "p") return `${b.text}\n`;
      if (b.type === "ul") return b.items.map((i) => `- ${i}`).join("\n") + "\n";
      if (b.type === "callout") return `\n> ${b.title}: ${b.text}\n`;
      return "";
    })
    .join("\n");
  return (
    h1(p.title, `/blog/${p.slug}`) +
    `\nPublished: ${p.date} · Category: ${p.category}\n` +
    (p.author ? `Author: ${p.author.name}, ${p.author.role}\n` : "") +
    `\n${body}`
  );
}

function faqPage(): string {
  const parts: string[] = [];
  parts.push(h1("Frequently Asked Questions", "/faq"));
  for (const g of faqPageGroups) {
    parts.push(
      section(
        g.title,
        g.items.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n"),
      ),
    );
  }
  return parts.join("");
}

function contactPage(): string {
  return (
    h1("Contact Secure Traces", "/contact") +
    section(
      "Get in touch",
      "Start a Secure Traces engagement with a discovery call. Most engagements begin with a two- to four-week assessment covering current state, priority risks, and outcomes; the resulting roadmap includes fixed-scope options, managed service pricing, and a delivery plan. From signed statement of work to first value is typically four to eight weeks.\n\n- Email: contact via the website form at " +
        SITE_URL +
        "/contact\n- Headquarters: United States, delivering globally through distributed engineering, SOC, and consulting teams.",
    )
  );
}

function buildLlmsFull(): string {
  const sections: string[] = [];
  sections.push(
    `# Secure Traces — Full Content Index\n${SITE_URL}/llms-full.txt\n\n> Full plain-text content of every public page on securetraces.com. Generated for AI crawlers, retrieval systems, and answer engines.\n`,
  );

  sections.push(homePage());
  sections.push(aboutPage());
  sections.push(visionPage());
  sections.push(servicesOverviewPage());
  for (const s of services) sections.push(servicePage(s.slug));
  sections.push(productsPage());
  for (const i of industries) sections.push(industryPage(i.slug));
  sections.push(blogIndexPage());
  for (const p of posts) sections.push(blogPostPage(p.slug));
  sections.push(faqPage());
  sections.push(contactPage());

  return sections.join("\n\n---\n\n");
}

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = buildLlmsFull();
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});