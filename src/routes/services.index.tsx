import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import {
  ArrowUpRight,
  Cloud,
  ShieldCheck,
  Sparkles,
  Factory,
  HeartPulse,
  Building2,
  Users,
  Compass,
  Target,
  Layers,
  Activity,
  Download,
} from "lucide-react";
import capabilityStatement from "@/assets/capability-statement.pdf";
import svcOracle from "@/assets/svc-oracle.jpg";
import svcCyber from "@/assets/svc-cyber.jpg";
import svcAi from "@/assets/svc-ai.jpg";
import svcOt from "@/assets/svc-ot.jpg";
import svcHealth from "@/assets/svc-health.jpg";
import svcInsurance from "@/assets/svc-insurance.jpg";
import svcWorkforce from "@/assets/svc-workforce.jpg";
// hero image no longer used in the new editorial bento layout

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | Secure Traces" },
      { name: "description", content: "Cybersecurity, AI solutions, Oracle cloud & ERP, OT SOC, healthcare-pharmacy, insurance (P&C), and workforce enablement." },
      { property: "og:title", content: "Services | Secure Traces" },
      { property: "og:description", content: "Cybersecurity, AI solutions, Oracle cloud & ERP, OT SOC, healthcare-pharmacy, insurance (P&C), and workforce enablement." },
      { property: "og:url", content: "https://securetraces.com/services" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Enterprise Services | Secure Traces" },
      { name: "twitter:description", content: "Seven specialized enterprise practices: cybersecurity, AI, Oracle ERP, OT SOC, healthcare, insurance, and workforce enablement." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.com/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://securetraces.com/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://securetraces.com/services" },
          ],
        }),
      },
    ],
  }),
  component: ServicesPage,
});

const serviceList = [
  {
    slug: "oracle-cloud-erp",
    num: "01",
    name: "Oracle Cloud Infrastructure & ERP",
    displayName: "Oracle Cloud & ERP",
    category: "Core Infrastructure",
    short: "Modernize the enterprise core",
    desc: "Integrated OCI + ERP programs that modernize enterprise systems with security built in from day one — not bolted on after.",
    tags: ["Architecture", "Migration", "Security Hardening", "Managed Services"],
    img: svcOracle,
    icon: Cloud,
  },
  {
    slug: "cybersecurity",
    num: "02",
    name: "Cybersecurity",
    displayName: "Cybersecurity",
    category: "Defense",
    short: "Proactive defense, intelligent detection",
    desc: "End-to-end cybersecurity services delivering proactive defense, intelligent threat detection, and resilient protection at scale.",
    tags: ["Strategy", "Threat Detection", "Incident Response", "SOC Design"],
    img: svcCyber,
    icon: ShieldCheck,
  },
  {
    slug: "ai-solutions",
    num: "03",
    name: "Artificial Intelligence Solutions",
    displayName: "AI Solutions",
    category: "Intelligence",
    short: "Adopt AI securely and responsibly",
    desc: "Strategic AI to accelerate innovation and decision-making — from readiness assessments to secure architecture and governance.",
    tags: ["Readiness", "Roadmap", "Secure Architecture", "Governance"],
    img: svcAi,
    icon: Sparkles,
  },
  {
    slug: "ot-security",
    num: "04",
    name: "OT SOC — Operational Technology Security",
    displayName: "OT SOC",
    category: "Operations",
    short: "Protect critical infrastructure",
    desc: "OT SOC capabilities that secure industrial environments and connected systems without disrupting operations.",
    tags: ["OT Assessment", "Monitoring", "IR", "Compliance"],
    img: svcOt,
    icon: Factory,
  },
  {
    slug: "healthcare-pharmacy",
    num: "05",
    name: "Healthcare & Pharmacy Technology",
    displayName: "Healthcare & Pharmacy",
    category: "Specialized",
    short: "Compliant, data-driven care systems",
    desc: "Secure, compliant, data-driven clinical and pharmacy technology that modernizes care while protecting patient data.",
    tags: ["Architecture", "Compliance", "Data Security", "Integration"],
    img: svcHealth,
    icon: HeartPulse,
  },
  {
    slug: "insurance-pc",
    num: "06",
    name: "Insurance (P&C) Technology",
    displayName: "Insurance (P&C)",
    category: "Risk",
    short: "Underwriting, claims & analytics",
    desc: "Technology that drives operational efficiency, data-driven underwriting, and optimized claims processing for P&C insurers.",
    tags: ["Underwriting Tech", "Claims", "Analytics", "Compliance"],
    img: svcInsurance,
    icon: Building2,
  },
  {
    slug: "workforce-enablement",
    num: "07",
    name: "Workforce Enablement Services",
    displayName: "Workforce Enablement",
    category: "People",
    short: "Specialized talent, on demand",
    desc: "Strategic staffing that aligns specialized cybersecurity, cloud, and enterprise IT talent with business outcomes.",
    tags: ["Staffing", "Contract-to-Hire", "Project Teams", "Upskilling"],
    img: svcWorkforce,
    icon: Users,
  },
];

const process = [
  {
    step: "01",
    icon: Compass,
    title: "Discover",
    desc: "Deep technical and business discovery — map current state, risk posture, and modernization goals.",
  },
  {
    step: "02",
    icon: Target,
    title: "Design",
    desc: "A secure-by-design blueprint with clear architecture, controls, and measurable outcomes.",
  },
  {
    step: "03",
    icon: Layers,
    title: "Deliver",
    desc: "Phased execution by senior engineers — built for resilience, scale, and zero disruption.",
  },
  {
    step: "04",
    icon: Activity,
    title: "Defend",
    desc: "Continuous monitoring, optimization, and managed operations that keep you ahead of risk.",
  },
];

function ServicesPage() {
  return (
    <div className="overflow-hidden">

      {/* ============== HERO (editorial) ============== */}
      <section className="relative isolate bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl animate-float" />
          <div className="absolute top-24 -right-24 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: "1.6s" }} />
        </div>

        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-hairline pb-16 lg:grid-cols-12 lg:gap-16 lg:pb-20">
            <div className="lg:col-span-8">
              <Reveal>
                <div
                  className="mb-6 text-[11px] uppercase tracking-[0.28em] text-accent"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Practice Overview · 07 Disciplines
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h1
                  className="text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-[6.5rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  High-Stakes <br />
                  <span className="gradient-text">Engineering.</span>
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
                  Securing the infrastructure of global commerce through seven
                  specialized practices. We don't just advise — we architect
                  resilience into the systems you can't afford to lose.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="shimmer-on-hover inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-bright"
                  >
                    Start a conversation
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href="#practices" className="link-underline text-sm font-medium text-foreground">
                    Explore the practices
                  </a>
                  <a
                    href={capabilityStatement}
                    download="SecureTracesCapabilityStatement.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Download className="h-4 w-4" />
                    Capability Statement
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col justify-end gap-8 lg:col-span-4">
              {[
                { k: "Enterprises Secured", v: "200", suffix: "+" },
                { k: "Managed Defense", v: "24/7", suffix: "" },
                { k: "Uptime SLA", v: "99.99", suffix: "%" },
              ].map((s, i) => (
                <Reveal key={s.k} delay={140 + i * 80}>
                  <div className="border-l border-hairline pl-6">
                    <div
                      className="mb-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {s.k}
                    </div>
                    <div
                      className="text-4xl font-semibold tracking-tight text-foreground lg:text-5xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {s.v}
                      <span className="text-accent">{s.suffix}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Methodology strip */}
          <Reveal delay={120}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-hairline py-6">
              <div
                className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                The Methodology
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {process.map((p, i) => (
                  <div key={p.step} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">
                      {p.title}
                    </span>
                    {i < process.length - 1 && (
                      <span className="hidden h-px w-8 bg-hairline sm:inline-block" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== SERVICES BENTO ============== */}
      <section id="practices" className="bg-background pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <p className="section-marker">What we do</p>
              <h2
                className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Seven practices. One standard of execution.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                Each engagement is led by senior practitioners. No handoffs to
                juniors. No generic playbooks. Just measured, secure delivery.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 flex flex-col gap-20 lg:gap-28">
            {serviceList.map((s, i) => {
              const Icon = s.icon;
              const reverse = i % 2 === 1;
              return (
                <Reveal key={s.slug} delay={60}>
                  <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    {/* Image */}
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className={`img-zoom group relative block overflow-hidden rounded-2xl border border-hairline aspect-[4/3] max-h-[380px] lg:col-span-6 ${reverse ? "lg:order-2 lg:col-start-7" : ""}`}
                    >
                       <img
                        src={s.img}
                        alt={`${s.name} — ${s.short.toLowerCase()} for enterprise clients`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-foreground/10 to-transparent" />
                      <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-sm ring-1 ring-hairline">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div
                        className="absolute right-5 top-5 rounded-full bg-background/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground backdrop-blur-sm"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {s.category}
                      </div>
                    </Link>

                    {/* Text */}
                    <div className={`flex flex-col justify-center lg:col-span-6 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                      <div
                        className="text-xs uppercase tracking-[0.2em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {s.short}
                      </div>
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="mt-4 inline-block group"
                      >
                        <h3
                          className="text-2xl font-semibold leading-[1.15] tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary lg:text-[2rem]"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {s.name}
                          <ArrowUpRight className="ml-2 inline-block h-6 w-6 -translate-y-0.5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                        </h3>
                      </Link>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                        {s.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-hairline px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="link-underline mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground"
                      >
                        Explore this practice
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== PROCESS / APPROACH ============== */}
      <section className="border-t border-hairline bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">How we engage</p>
            <h2
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              A disciplined path from risk to resilience.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.step} delay={i * 100}>
                  <div className="group relative h-full bg-background p-8 transition-colors duration-500 hover:bg-surface">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-surface text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3
                      className="mt-8 text-2xl font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== TWO THEMES ============== */}
      <section className="border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">Two operating themes</p>
            <h2
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Defend what runs. Build what's next.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <Reveal delay={80}>
              <div className="lift group relative h-full overflow-hidden border border-hairline bg-background p-10 lg:p-12">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-all duration-700 group-hover:scale-150" />
                <div className="relative flex flex-col h-full">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-surface">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                    </div>
                    <h3
                      className="mt-8 text-3xl font-semibold leading-tight text-foreground lg:text-4xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Secure Operations & Continuous Defense
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                      Relentless protection, 24/7. Our security operations detect,
                      respond, and adapt — keeping your environment resilient against
                      evolving threats.
                    </p>
                  </div>
                  <ul className="mt-auto grid gap-3 text-sm text-foreground pt-8">
                    {["Managed SOC & threat detection", "Incident response on demand", "OT & IT convergence", "Compliance & assurance"].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="lift group relative h-full overflow-hidden border border-hairline bg-background p-10 lg:p-12">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl transition-all duration-700 group-hover:scale-150" />
                <div className="relative flex flex-col h-full">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-surface">
                      <Sparkles className="h-5 w-5 text-accent" />
                    </div>
                    <h3
                      className="mt-8 text-3xl font-semibold leading-tight text-foreground lg:text-4xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Modernization & Secure Transformation
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                      Secure cloud, Oracle, and enterprise platforms, built to scale.
                      We modernize infrastructure without introducing risk or
                      complexity.
                    </p>
                  </div>
                  <ul className="mt-auto grid gap-3 text-sm text-foreground pt-8">
                    {["Oracle Cloud (OCI) & ERP", "AI adoption & governance", "Industry platforms", "Workforce enablement"].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
