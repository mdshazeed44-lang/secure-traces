import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import {
  ArrowUpRight,
  ShieldCheck,
  Radar,
  Cpu,
  Sparkles,
  Zap,
  Activity,
  Boxes,
} from "lucide-react";
import codeReviewImg from "../assets/products/code-review.jpg";
import attackSurfaceImg from "../assets/products/attack-surface.jpg";
import socAutomationImg from "../assets/products/soc-automation.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | Secure Traces" },
      { name: "description", content: "AI-driven code review, continuous attack surface management, and agentic AI SOC automation for the modern enterprise." },
      { property: "og:title", content: "Products | Secure Traces" },
      { property: "og:description", content: "AI-driven code review, continuous attack surface management, and agentic AI SOC automation for the modern enterprise." },
      { property: "og:url", content: "https://securetraces.com/products" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Products | Secure Traces" },
      { name: "twitter:description", content: "AI-driven code review, attack surface management, and agentic AI SOC automation." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.com/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://securetraces.com/" },
            { "@type": "ListItem", position: 2, name: "Products", item: "https://securetraces.com/products" },
          ],
        }),
      },
    ],
  }),
  component: ProductsPage,
});

function AnimatedStat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="border-l border-hairline pl-6">
      <div
        className="text-5xl font-semibold tracking-tight text-foreground lg:text-6xl"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p
        className="mt-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </p>
    </div>
  );
}

const productList = [
  {
    slug: "ai-code-review",
    category: "Application Security",
    short: "AI-driven code review",
    name: "AI-Driven Code Review",
    tagline: "Modular logic. Deep dependency chains. Risk you can rank.",
    desc: "Our AI-driven solution analyzes complex modular logic and deep dependency chains to identify hidden risk pathways across systems and applications. Using advanced intelligence, it prioritizes exposed threats based on real-world exploitability and business impact. This enables teams to focus remediation efforts on the highest-risk vulnerabilities first. The result is faster decision-making, reduced attack surface, and stronger proactive defense.",
    image: codeReviewImg,
    icon: Cpu,
    features: ["Modular logic analysis", "Deep dependency chain scanning", "Exploitability prioritization", "Business impact scoring"],
  },
  {
    slug: "attack-surface",
    category: "Exposure Management",
    short: "Continuous attack surface",
    name: "Continuous Attack Surface Management",
    tagline: "Always-on visibility across an evolving perimeter.",
    desc: "Our Continuous Surface Analytics solution provides ongoing visibility into your evolving digital attack surface, identifying exposed assets, misconfigurations, and emerging risks in real time. Using intelligent monitoring and analytics, it continuously evaluates exposure levels and prioritizes actionable insights. This enables proactive risk reduction, faster response to changes, and stronger overall security posture.",
    image: attackSurfaceImg,
    icon: Radar,
    features: ["Real-time asset discovery", "Misconfiguration detection", "Emerging risk alerts", "Intelligent analytics dashboard"],
  },
  {
    slug: "soc-automation",
    category: "SOC Automation",
    short: "Agentic AI SOC",
    name: "Agentic AI SOC Automation",
    tagline: "Autonomous triage across your existing SIEM ecosystem.",
    desc: "Our expert-led Agentic AI SOC Automation product led services integrate intelligent automation into your existing SIEM ecosystem, including LogRhythm, Exabeam, Splunk, Rapid7, IBM QRadar, and Securonix Unified Defense SIEM. We design and implement AI-driven workflows that autonomously triage alerts, correlate threats, and prioritize high-risk incidents based on real-world impact. Our approach enables SOC teams to achieve 40–60% operational efficiency gains while reducing security operations costs by 20–35% through optimized automation and intelligent response engineering.\n\nContact us to schedule a live demo and see how we modernize SOC performance with measurable results.",
    image: socAutomationImg,
    icon: Sparkles,
    features: ["LogRhythm, Splunk, QRadar, Exabeam, Rapid7, Securonix integration", "Autonomous alert triage", "Threat correlation & prioritization", "AI-driven response workflows"],
  },
];

const integrations = [
  "LogRhythm",
  "Exabeam",
  "Splunk",
  "Rapid7",
  "IBM QRadar",
  "Securonix",
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Secure by design",
    desc: "Hardened workflows, least-privilege access, and audit trails baked into every product surface.",
  },
  {
    icon: Zap,
    title: "Deployed in weeks",
    desc: "Reference architectures and senior engineers get you from pilot to production without the drift.",
  },
  {
    icon: Activity,
    title: "Measurable outcomes",
    desc: "Efficiency, coverage, and MTTR moved on real dashboards — not slideware promises.",
  },
];

function ProductsPage() {
  return (
    <div className="overflow-hidden">
      {/* ============== HERO ============== */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-center bg-background pt-24 pb-8 lg:pt-28 lg:pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl animate-float" />
          <div className="absolute top-24 -right-24 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: "1.6s" }} />
        </div>

        <div className="mx-auto w-full max-w-[1480px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-8 lg:grid-cols-12 lg:gap-12 lg:pb-10">
            <div className="lg:col-span-8">
              <Reveal>
                <div
                  className="mb-4 text-[11px] uppercase tracking-[0.28em] text-accent"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Products · Agentic Security Suite
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h1
                  className="text-4xl font-bold leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-[4.5rem] xl:text-[5rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Enterprise-grade{" "}
                  <span className="gradient-text">intelligence</span>, shipped as products.
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                  Three focused products that reduce attack surface, harden code,
                  and put an agentic layer over the SIEM you already run — with
                  measurable operational impact.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact"
                    className="shimmer-on-hover inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-bright lg:text-base"
                  >
                    Schedule a live demo
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href="#suite" className="link-underline text-sm font-medium text-foreground lg:text-base">
                    Explore the suite
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col justify-end gap-5 lg:col-span-4 lg:gap-6">
              {[
                { k: "Efficiency Gain", v: "40–60", suffix: "%" },
                { k: "Cost Reduction", v: "20–35", suffix: "%" },
                { k: "SIEMs Integrated", v: "6", suffix: "+" },
              ].map((s, i) => (
                <Reveal key={s.k} delay={140 + i * 80}>
                  <div className="border-l border-hairline pl-5">
                    <div
                      className="mb-1.5 text-[11px] uppercase tracking-[0.24em] text-muted-foreground"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {s.k}
                    </div>
                    <div
                      className="text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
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

          {/* Integrations strip */}
          <Reveal delay={120}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
              <div
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <Boxes className="h-3.5 w-3.5" />
                SIEM Ecosystem
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {integrations.map((name, i) => (
                  <div key={name} className="flex items-center gap-6">
                    <span className="text-base font-medium text-foreground">{name}</span>
                    {i < integrations.length - 1 && (
                      <span className="hidden h-1 w-1 rounded-full bg-hairline sm:inline-block" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== PRODUCTS (zigzag) ============== */}
      <section id="suite" className="bg-background pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <p className="section-marker">What we ship</p>
              <h2
                className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Three products. One security fabric.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                Each product is built to slot into the enterprise stack you
                already operate — no rip-and-replace, no vendor lock-in.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 flex flex-col gap-20 lg:gap-28">
            {productList.map((p, i) => {
              const Icon = p.icon;
              const reverse = i % 2 === 1;
              return (
                 <Reveal key={p.slug} delay={60}>
                   <div id={p.slug} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    {/* Image */}
                    <div
                      className={`img-zoom group relative overflow-hidden rounded-2xl border border-hairline aspect-[4/3] max-h-[420px] lg:col-span-6 ${reverse ? "lg:order-2 lg:col-start-7" : ""}`}
                    >
                      <img
                        src={p.image}
                        alt={`${p.name} — ${p.category} product by Secure Traces`}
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
                        {p.category}
                      </div>
                    </div>

                    {/* Text */}
                    <div className={`flex flex-col justify-center lg:col-span-6 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                      <div
                        className="text-sm uppercase tracking-[0.2em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {p.short}
                      </div>
                      <h3
                        className="mt-4 text-2xl font-semibold leading-[1.15] tracking-tight text-foreground lg:text-[2rem]"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {p.name}
                      </h3>
                      <p className="mt-3 text-base italic text-foreground/70">
                        {p.tagline}
                      </p>
                      {p.desc.split("\n\n").map((para, idx) => (
                        <p key={idx} className="mt-4 text-base leading-relaxed text-muted-foreground">
                          {para}
                        </p>
                      ))}
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {p.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-3 rounded-xl border border-hairline bg-surface/50 px-4 py-3 text-base text-foreground"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/contact"
                        className="link-underline mt-7 inline-flex items-center gap-2 text-base font-medium text-foreground"
                      >
                        Book a walkthrough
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

      {/* ============== PILLARS ============== */}
      <section className="border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">Why teams pick us</p>
            <h2
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Product-grade engineering. Practitioner-grade delivery.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-3">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 100}>
                  <div className="group relative h-full bg-background p-8 transition-colors duration-500 hover:bg-surface">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-surface text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="mt-8 text-2xl font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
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

      {/* ============== SOC RESULTS STATS ============== */}
      <section className="border-t border-hairline bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-end">
            <Reveal className="lg:col-span-6">
              <p className="section-marker">Results with Agentic AI SOC</p>
              <h2
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-[3rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                The kind of numbers that survive a board review.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                Deployed inside enterprise SOCs, our agentic workflows compound
                analyst leverage — measured in efficiency gained and dollars
                returned.
              </p>
              <Link
                to="/contact"
                className="shimmer-on-hover mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-base font-medium text-primary-foreground transition-colors hover:bg-bright"
              >
                Schedule a live demo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-1 gap-10 lg:col-span-6 lg:grid-cols-2">
              <Reveal delay={100}>
                <AnimatedStat end={40} suffix="–60%" label="Operational Efficiency Gain" />
              </Reveal>
              <Reveal delay={200}>
                <AnimatedStat end={20} suffix="–35%" label="Cost Reduction" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTABand heading="Ready to transform your security operations?" />
    </div>
  );
}
