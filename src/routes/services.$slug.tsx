import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Layers,
  Compass,
  Gauge,
  ShieldCheck,
  Wrench,
  Users,
  BookOpen,
  Download,
} from "lucide-react";
import capabilityStatement from "@/assets/capability-statement.pdf";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import { services, getService, type ServiceDetail } from "@/data/services";
import { getServiceExtras } from "@/data/serviceExtras";
import { FAQSection } from "../components/FAQSection";
import { ComparisonTable } from "../components/ComparisonTable";
import {
  serviceFAQs,
  serviceTables,
  serviceDirectAnswers,
} from "@/data/faqs";

const relatedBlogBySlug: Record<string, { slug: string; title: string; excerpt: string }> = {
  cybersecurity: {
    slug: "pitfalls-of-diy-soc-operations",
    title: "The Pitfalls of DIY SOC Operations",
    excerpt: "Why in-house SOCs stall — and what modern managed detection and response gets right.",
  },
  "ai-solutions": {
    slug: "what-is-an-mcp-gateway",
    title: "What Is an MCP Gateway — and Why Getting It Right Defines the AI Era",
    excerpt: "AI agents are only as powerful as the tools they can reach. Here's how to govern agentic connectivity at scale.",
  },
  "healthcare-pharmacy": {
    slug: "why-healthcare-is-the-biggest-target-for-cyber-attacks",
    title: "Why Healthcare Is the Biggest Target for Cyber Attacks",
    excerpt: "From valuable patient data to vulnerable medical devices, here's what makes the sector so attractive to attackers.",
  },
  "ot-security": {
    slug: "pitfalls-of-diy-soc-operations",
    title: "The Pitfalls of DIY SOC Operations",
    excerpt: "Building a SOC that spans IT and OT — without the common missteps.",
  },
  "oracle-cloud-erp": {
    slug: "enhancing-cybersecurity-with-chatgpt",
    title: "Enhancing Cybersecurity with ChatGPT",
    excerpt: "How LLM-assisted security workflows accelerate cloud and ERP modernization safely.",
  },
  "insurance-pc": {
    slug: "ai-governance-cybersecurity-2-0",
    title: "AI Governance = Cybersecurity 2.0",
    excerpt: "Governance patterns for AI in regulated environments like insurance.",
  },
  "workforce-enablement": {
    slug: "pitfalls-of-diy-soc-operations",
    title: "The Pitfalls of DIY SOC Operations",
    excerpt: "Talent, structure, and tooling for high-performing security operations teams.",
  },
};

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const s = getService(params.slug);
    if (!s) {
      return { meta: [{ title: "Service not found | Secure Traces" }] };
    }
    const url = `https://securetraces.com/services/${s.slug}`;
    const image = s.img?.startsWith("http") ? s.img : `https://securetraces.com${s.img}`;
    return {
      meta: [
        { title: s.meta.title },
        { name: "description", content: s.meta.description },
        { property: "og:title", content: s.meta.title },
        { property: "og:description", content: s.meta.description },
        { property: "og:image", content: image },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            description: s.meta.description,
            url,
            provider: {
              "@type": "Organization",
              name: "Secure Traces",
              url: "https://securetraces.com",
            },
          }),
        },
      ],
    };
  },
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="section-marker">404</p>
      <h1
        className="mt-4 text-4xl font-semibold tracking-tight text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Service not found
      </h1>
      <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to services
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-semibold text-foreground">Something went wrong</h1>
      <button onClick={reset} className="mt-6 bg-primary px-6 py-3 text-primary-foreground">
        Retry
      </button>
    </div>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug) as ServiceDetail;
  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relatedBlog =
    relatedBlogBySlug[service.slug] ?? relatedBlogBySlug["cybersecurity"];
  const directAnswer = serviceDirectAnswers[service.slug];
  const table = serviceTables[service.slug];
  const faqs = serviceFAQs[service.slug];
  const extras = getServiceExtras(service.slug);

  return (
    <div className="overflow-hidden">
      {/* HERO — editorial split */}
      <section className="relative isolate flex flex-col overflow-hidden bg-background pt-24 pb-10 lg:min-h-[100svh] lg:justify-center lg:pt-28 lg:pb-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[120px] animate-float" />
          <div
            className="absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px] animate-float"
            style={{ animationDelay: "1.4s" }}
          />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(var(--foreground) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "radial-gradient(ellipse at center, black 45%, transparent 80%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          {/* Breadcrumb */}
          <Reveal>
            <nav
              className="flex items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.15em] text-muted-foreground sm:text-sm sm:tracking-[0.2em]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <Link to="/" className="shrink-0 transition-colors hover:text-foreground">Home</Link>
              <span className="shrink-0 opacity-40">/</span>
              <Link to="/services" className="shrink-0 transition-colors hover:text-foreground">Services</Link>
              <span className="hidden shrink-0 opacity-40 sm:inline">/</span>
              <span className="hidden min-w-0 flex-1 truncate text-foreground sm:inline-block">
                {service.name}
              </span>
            </nav>
          </Reveal>

          <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="lg:col-span-7 flex flex-col">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 text-sm uppercase tracking-widest text-primary backdrop-blur-sm"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {service.short}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h1
                  className="mt-5 break-words text-[1.65rem] font-semibold leading-[1.2] tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-[2.75rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {service.name}
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-base">
                  {service.intro}
                </p>
              </Reveal>

              {directAnswer && (
                <Reveal delay={260}>
                  <p className="mt-3 max-w-2xl rounded-2xl border border-hairline bg-surface/60 p-4 text-[13.5px] leading-relaxed text-foreground">
                    {directAnswer}
                  </p>
                </Reveal>
              )}

              <Reveal delay={300}>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-hairline bg-surface/60 px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={380}>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Link
                    to="/contact"
                    className="shimmer-on-hover inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-base font-medium text-background transition-all hover:bg-primary hover:shadow-lg hover:shadow-primary/25"
                  >
                    Talk to an expert
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href="#capabilities" className="link-underline text-base font-medium text-foreground">
                    Explore capabilities
                  </a>
                  <a
                    href={capabilityStatement}
                    download="SecureTracesCapabilityStatement.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-5 py-3 text-base font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Download className="h-4 w-4" />
                    Capability Statement
                  </a>
                </div>
              </Reveal>

              {/* At a glance */}
              <Reveal delay={460}>
                <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-hairline pt-5">
                  {[
                  { k: "Capabilities", v: String(service.capabilities.length) },
                    { k: "Delivery", v: "Global" },
                    { k: "Engagement", v: "Managed" },
                  ].map((item) => (
                    <div key={item.k}>
                      <dt
                        className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {item.k}
                      </dt>
                      <dd
                        className="mt-1.5 text-xl font-semibold text-foreground"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Right column — image */}
            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative mx-1 lg:mx-0">
                <div className="img-zoom relative overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-primary/10">
                  <img
                    src={service.img}
                    alt={`${service.name} — ${service.tagline}`}
                    className="aspect-[4/5] max-h-[70svh] w-full object-cover lg:aspect-auto lg:h-[62svh]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

                  {/* Top-right meta chip */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-[10px] uppercase tracking-widest text-foreground backdrop-blur-sm"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    {service.short}
                  </div>

                  {/* Bottom card */}
                  <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-background/95 p-4 backdrop-blur-md ring-1 ring-hairline">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div
                          className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          Secure Traces · Practice
                        </div>
                        <div className="mt-1 text-base font-medium leading-snug text-foreground">
                          {service.tagline}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* APPROACH STRIP */}
      <section className="border-y border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 divide-y divide-hairline px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {[
            { icon: Compass, label: "Discover", text: "Deep-dive assessment and current-state architecture review." },
            { icon: Gauge, label: "Engineer", text: "Design, harden, and deploy with senior practitioners." },
            { icon: ShieldCheck, label: "Operate", text: "24×7 managed operations with measurable SLAs." },
          ].map((step, i) => {
            const SIcon = step.icon;
            return (
              <Reveal key={step.label} delay={i * 80}>
                <div className="flex items-start gap-4 px-2 py-8 md:px-8">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <SIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className="mt-1 text-lg font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {step.label}
                    </div>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* OPTIONAL CONTEXT */}
      {service.context && (
        <section className="border-t border-hairline bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-4">
                <p className="section-marker">Our perspective</p>
                <h2
                  className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Built for the realities of the environment.
                </h2>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-8">
                <p className="text-base leading-relaxed text-foreground lg:text-lg">{service.context}</p>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* CAPABILITIES */}
      <section id="capabilities" className="border-t border-hairline bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <p className="section-marker">What we deliver</p>
              <h2
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-[3rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Capabilities engineered for
                <span className="italic text-primary"> measurable impact</span>.
              </h2>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-4">
              <div className="rounded-2xl border border-hairline bg-surface/60 p-5 backdrop-blur-sm">
                <div
                  className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Practice scope
                </div>
                <p className="mt-2 text-base leading-relaxed text-foreground">
                  Integrated capabilities — designed, delivered, and operated
                  by senior practitioners.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 space-y-10 lg:space-y-14">
            {service.capabilities.map((cap, i) => {
              const flipped = i % 2 === 1;
              return (
                <Reveal key={cap.title} delay={i * 60}>
                  <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-background transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/5">
                    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
                      {/* Header column */}
                      <div className={`lg:col-span-5 ${flipped ? "lg:order-2" : ""}`}>
                        <div className="flex items-start gap-5">
                          <div className="pt-2">
                            <div
                              className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
                              style={{ fontFamily: "var(--font-mono)" }}
                            >
                              Capability
                            </div>
                            <div className="mt-1 h-px w-10 bg-primary" />
                          </div>
                        </div>
                        <h3
                          className="mt-6 text-2xl font-semibold leading-snug text-foreground lg:text-[1.75rem]"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {cap.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-base">
                          {cap.summary}
                        </p>

                        {/* Impact card */}
                        <div className="mt-6 rounded-2xl border border-hairline bg-surface/60 p-5">
                          <div
                            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-accent"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            Operational impact
                          </div>
                          <p className="mt-3 text-base leading-relaxed text-foreground">{cap.impact}</p>
                        </div>
                      </div>

                      {/* Capabilities list */}
                      <div className={`lg:col-span-7 ${flipped ? "lg:order-1" : ""}`}>
                        <div className="h-full rounded-2xl border border-hairline bg-surface/40 p-6 lg:p-8">
                          <div
                            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-foreground"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            <Layers className="h-3.5 w-3.5 text-primary" />
                            Key capabilities
                          </div>
                          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                            {cap.capabilities.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 rounded-lg border border-transparent bg-background/50 p-3 text-base leading-relaxed text-foreground transition-colors hover:border-hairline"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 border-t border-hairline pt-10">
            <p className="section-marker">Related reading</p>
            <Link
              to="/blog/$slug"
              params={{ slug: relatedBlog.slug }}
              className="lift group mt-5 flex flex-col gap-2 rounded-2xl border border-hairline bg-background p-6 transition-all hover:border-primary/40 md:flex-row md:items-center md:justify-between md:gap-8"
            >
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.25em] text-primary"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  From the blog
                </div>
                <h3
                  className="mt-2 text-xl font-semibold leading-snug text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {relatedBlog.title}
                </h3>
                <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                  {relatedBlog.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap text-base font-semibold text-primary">
                Read article <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">Related practices</p>
            <h2
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Explore related services.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {related.map((r, i) => {
              const RIcon = r.icon;
              return (
                <Reveal key={r.slug} delay={i * 80}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: r.slug }}
                    className="lift group relative flex h-full flex-col overflow-hidden border border-hairline bg-background"
                  >
                    <div className="img-zoom relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={r.img}
                        alt={`${r.name} — ${r.short.toLowerCase()} service by Secure Traces`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-foreground/0" />
                      <div className="absolute left-5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full bg-background/95 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                        <RIcon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div
                        className="text-sm uppercase tracking-widest text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {r.short}
                      </div>
                      <h3
                        className="mt-3 text-xl font-semibold leading-snug text-foreground"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {r.name}
                      </h3>
                      <div className="mt-6 flex-1" />
                      <div className="inline-flex items-center gap-2 text-base font-medium text-foreground">
                        <span className="link-underline">Read more</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                    <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {table && <ComparisonTable table={table} />}

      {extras && (
        <>
          {/* WHAT'S INCLUDED */}
          <section className="border-t border-hairline bg-background py-20 lg:py-28">
            <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                  <p className="section-marker">What's included</p>
                  <h2
                    className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Specific deliverables you can hold us to.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:text-base">
                    Every engagement scope is written as a concrete list of
                    artefacts and services — not aspirations. Below is the
                    baseline set included in a standard {service.short.toLowerCase()} engagement.
                  </p>
                </Reveal>
                <Reveal delay={120} className="lg:col-span-8">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {extras.whatsIncluded.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-hairline bg-surface/40 p-4 text-base leading-relaxed text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </section>

          {/* HOW WE DELIVER */}
          <section className="border-t border-hairline bg-surface py-20 lg:py-28">
            <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
              <Reveal>
                <p className="section-marker">How we deliver</p>
                <h2
                  className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  A phased engagement built for outcomes and audit trails.
                </h2>
              </Reveal>
              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {extras.howWeDeliver.map((phase, i) => (
                  <Reveal key={phase.name} delay={i * 80}>
                    <div className="flex h-full flex-col rounded-2xl border border-hairline bg-background p-6 lg:p-7">
                      <div
                        className="text-[10px] uppercase tracking-[0.25em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Phase · {phase.duration}
                      </div>
                      <h3
                        className="mt-3 text-xl font-semibold text-foreground"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {phase.name}
                      </h3>
                      <ul className="mt-5 space-y-2.5 text-base leading-relaxed text-muted-foreground">
                        {phase.activities.map((a) => (
                          <li key={a} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* WHO THIS IS FOR + TOOLING */}
          <section className="border-t border-hairline bg-background py-20 lg:py-28">
            <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal>
                  <p className="section-marker">
                    <Users className="mr-2 inline h-3 w-3" />
                    Who this is for
                  </p>
                  <h2
                    className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Built for a specific buyer and situation.
                  </h2>
                  <dl className="mt-8 space-y-6">
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.25em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Company size
                      </dt>
                      <dd className="mt-2 text-base leading-relaxed text-foreground">
                        {extras.whoThisIsFor.size}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.25em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Industries
                      </dt>
                      <dd className="mt-2 text-base leading-relaxed text-foreground">
                        {extras.whoThisIsFor.industries}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.25em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Situation
                      </dt>
                      <dd className="mt-2 text-base leading-relaxed text-muted-foreground">
                        {extras.whoThisIsFor.situation}
                      </dd>
                    </div>
                  </dl>
                </Reveal>

                <Reveal delay={120}>
                  <p className="section-marker">
                    <Wrench className="mr-2 inline h-3 w-3" />
                    Tooling & partners
                  </p>
                  <h2
                    className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Named platforms we engineer with.
                  </h2>
                  <ul className="mt-8 divide-y divide-hairline rounded-2xl border border-hairline bg-surface/40">
                    {extras.tooling.map((t) => (
                      <li key={t.name} className="flex items-start justify-between gap-6 p-4">
                        <span className="text-base font-medium text-foreground">{t.name}</span>
                        <span className="text-right text-sm leading-relaxed text-muted-foreground">
                          {t.purpose}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 rounded-2xl border border-hairline bg-surface/40 p-5">
                    <div
                      className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-primary"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      <BookOpen className="h-3 w-3" />
                      Standards & frameworks
                    </div>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {extras.standards.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-hairline bg-background px-3 py-1 text-[11px] text-foreground"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </>
      )}

      {faqs && (
        <FAQSection
          items={faqs}
          heading={`${service.short} FAQs`}
          intro={`Common questions about Secure Traces ${service.short.toLowerCase()} services.`}
        />
      )}

      <CTABand heading={`Ready to advance your ${service.short.toLowerCase()} strategy?`} />
    </div>
  );
}