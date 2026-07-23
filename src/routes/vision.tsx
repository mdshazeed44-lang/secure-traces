import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Lightbulb, Globe2, Compass, Layers, BrainCircuit, Check, Award } from "lucide-react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import visionHeroAsset from "../assets/vision-premium.jpg.asset.json";
import visionMissionAsset from "../assets/vision-mission-new.jpg.asset.json";
const visionMission = visionMissionAsset.url;
const visionHero = visionHeroAsset.url;

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "Vision | Secure Traces" },
      { name: "description", content: "To become the world's most trusted cybersecurity and technology services partner." },
      { property: "og:title", content: "Vision | Secure Traces" },
      { property: "og:description", content: "To become the world's most trusted cybersecurity and technology services partner." },
      { property: "og:url", content: "https://securetraces.lovable.app/vision" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vision | Secure Traces" },
      { name: "twitter:description", content: "Our vision to become the world's most trusted cybersecurity and technology partner." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.lovable.app/vision" }],
  }),
  component: VisionPage,
});

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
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
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function VisionPage() {
  return (
    <div>
      {/* Hero — light editorial split */}
      <section className="relative isolate overflow-hidden bg-background">
        {/* Soft ambient glows */}
        <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-[480px] w-[480px] rounded-full bg-[#ff4b2b]/8 blur-[140px]" />
        {/* Subtle dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          }}
        />

        <div className="relative mx-auto max-w-[1480px] px-6 pt-32 pb-24 lg:px-8 lg:pt-40 lg:pb-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
                  Our Vision
                </span>
              </div>
              <h1
                className="mt-7 text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                The world&apos;s most{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-primary via-[#2b8dd8] to-[#ff4b2b] bg-clip-text text-transparent">
                    trusted
                  </span>
                  <span className="absolute -bottom-1 left-0 h-[8px] w-full rounded-full bg-primary/25 blur-md" />
                </span>{" "}
                partner in cybersecurity <span className="text-foreground/50">&</span> technology.
              </h1>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.7] text-muted-foreground lg:text-lg">
                Envisioning a safer, smarter future for global healthcare and pharma — driven by
                AI, secured by design, and guided by domain experts.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_12px_40px_-10px_rgba(46,163,255,0.35)] transition-all hover:bg-bright hover:-translate-y-0.5"
                >
                  Partner with us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.03] px-7 py-3.5 text-sm font-semibold text-foreground/90 backdrop-blur-sm transition-colors hover:border-foreground/25 hover:bg-foreground/[0.06]"
                >
                  Explore services
                </Link>
              </div>

              {/* Hero mini stats */}
              <div className="mt-14 grid max-w-lg grid-cols-3 gap-8 border-t border-foreground/10 pt-8">
                {[
                  { v: "50+", l: "Solutions" },
                  { v: "100+", l: "Experts" },
                  { v: "3+", l: "Centers" },
                ].map((s) => (
                  <div key={s.l}>
                    <div
                      className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-2xl font-semibold tracking-tight text-transparent lg:text-3xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {s.v}
                    </div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="scale" delay={150} className="lg:col-span-5">
              <div className="relative">
                {/* Soft outer glow */}
                <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/15 via-transparent to-[#ff4b2b]/10 opacity-60 blur-2xl" />
                {/* Corner accents */}
                <div className="pointer-events-none absolute -left-2 -top-2 h-8 w-8 rounded-tl-[1.25rem] border-l-2 border-t-2 border-primary/50" />
                <div className="pointer-events-none absolute -bottom-2 -right-2 h-8 w-8 rounded-br-[1.25rem] border-b-2 border-r-2 border-[#ff4b2b]/50" />

                {/* Decorative floating badges */}
                <div className="animate-float absolute -left-6 top-10 z-10 hidden rounded-2xl border border-foreground/10 bg-background/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] backdrop-blur-md sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/25">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">Zero Trust</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Architecture
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="animate-float absolute -right-6 bottom-12 z-10 hidden rounded-2xl border border-foreground/10 bg-background/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] backdrop-blur-md sm:block"
                  style={{ animationDelay: "1.5s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff4b2b]/10 text-[#ff4b2b] ring-1 ring-[#ff4b2b]/25">
                      <BrainCircuit className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">AI-Ready</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        Governance
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-foreground/[0.02] shadow-[0_50px_120px_-40px_rgba(46,163,255,0.22)]">
                  <img
                    src={visionHero}
                    alt="Secure Traces vision — luminous constellation of connected nodes"
                    width={1600}
                    height={1104}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-foreground/5" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </section>

      {/* Stats */}
      <section className="border-y border-hairline bg-surface">
        <div className="mx-auto grid max-w-[1480px] divide-y divide-hairline sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: 50, suffix: "+", label: "Delivered Solutions" },
            { value: 100, suffix: "+", label: "Engineering Excellence Team" },
            { value: 50, suffix: "+", label: "Industry Certifications" },
            { value: 3, suffix: "+", label: "Global Delivery Centers" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-10 text-center">
              <div
                className="text-4xl font-bold text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission — editorial split with sticky image */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-primary/[0.06] blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[#ff4b2b]/[0.05] blur-[140px]" />

        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-14">
            {/* Left: sticky image column */}
            <Reveal variant="scale" className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="relative">
                  {/* Ambient glow */}
                  <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-[#ff4b2b]/15 blur-2xl" />
                  {/* Corner brackets */}
                  <div className="pointer-events-none absolute -left-3 -top-3 h-10 w-10 rounded-tl-[1.5rem] border-l-2 border-t-2 border-primary/70" />
                  <div className="pointer-events-none absolute -bottom-3 -right-3 h-10 w-10 rounded-br-[1.5rem] border-b-2 border-r-2 border-[#ff4b2b]/70" />

                  <div className="relative overflow-hidden rounded-[1.5rem] border border-hairline shadow-[0_40px_100px_-40px_rgba(0,0,0,0.35)]">
                    <img
                      src={visionMission}
                      alt="Secure Traces analysts collaborating in a security operations center"
                      width={1408}
                      height={1200}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050b1e]/40 via-transparent to-transparent" />
                  </div>

                  {/* Floating stat card */}
                  <div className="absolute -bottom-8 left-6 hidden rounded-2xl border border-hairline bg-background/95 px-5 py-4 shadow-xl backdrop-blur-md sm:block">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <div
                          className="text-lg font-semibold text-foreground"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          24/7 Vigilance
                        </div>
                        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                          Global SOC coverage
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: mission narrative */}
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-primary" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">
                  Our Mission
                </p>
              </div>
              <h2
                className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[3.5rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Empowering businesses to{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-primary to-[#ff4b2b] bg-clip-text text-transparent">
                    thrive safely
                  </span>
                  <span className="absolute -bottom-1 left-0 h-[8px] w-full rounded-full bg-primary/20 blur-md" />
                </span>
                .
              </h2>

              <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-muted-foreground">
                We deliver secure, scalable technology that helps organizations reduce
                risk, strengthen operations, and grow with confidence — combining
                cybersecurity, enterprise IT, cloud, and Oracle expertise to protect
                critical systems while adapting to changing threats.
              </p>

              {/* Pillar cards */}
              <div className="mt-12 grid gap-4 sm:grid-cols-1">
                {[
                  {
                    icon: Shield,
                    title: "Proactive Protection",
                    desc: "We identify risks early and build defenses that reduce exposure before threats become disruptions.",
                  },
                  {
                    icon: Lightbulb,
                    title: "Innovative Solutions",
                    desc: "Practical, forward-looking technology designed to solve real operational and security challenges.",
                  },
                  {
                    icon: Globe2,
                    title: "Global Standards",
                    desc: "We align our services with proven industry practices and high security standards for resilient, compliant growth.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-2xl border border-hairline bg-elevated/50 p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-elevated hover:shadow-[0_20px_50px_-30px_rgba(46,163,255,0.35)]"
                  >
                    {/* Left accent bar */}
                    <span className="pointer-events-none absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-primary to-[#ff4b2b] opacity-0 transition-opacity group-hover:opacity-100" />

                    <div className="flex items-start gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3
                          className="text-lg font-semibold text-foreground lg:text-xl"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Discovery to Strategy */}
      <section className="border-t border-hairline bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">INNOVATE — DISCOVERY TO STRATEGY</p>
            <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2
                className="max-w-2xl text-3xl font-semibold leading-[1.15] text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                From understanding to action.
              </h2>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                Three connected practices that take organizations from current state
                analysis to a modern, secure, AI-ready operating model.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
            {[
              {
                icon: Compass,
                title: "Strategic Discovery",
                blurb:
                  "Comprehensive business and cybersecurity analysis paired with strategic technology road-mapping aligned to core business objectives.",
                items: [
                  "Business & security process analysis",
                  "Digital & cybersecurity maturity assessment",
                  "Strategic technology & cyber defense roadmapping",
                  "ROI/risk optimization",
                  "Scalable workforce growth",
                ],
              },
              {
                icon: Layers,
                title: "Portfolio Analysis",
                blurb:
                  "In-depth evaluation of the existing technology stack with tools rationalization, modernization, and integrated risk mitigation.",
                items: [
                  "Legacy system analysis",
                  "Architecture gap assessment",
                  "Security & vulnerability review",
                  "Tools rationalization & optimization",
                  "Modernization roadmap",
                ],
              },
              {
                icon: BrainCircuit,
                title: "AI Enablement & Adoption",
                blurb:
                  "Help organizations implement secure, scalable AI aligned with business goals — from readiness through responsible rollout.",
                items: [
                  "AI readiness assessment",
                  "Use-case identification & prioritization",
                  "Secure AI architecture & governance",
                  "Data & model lifecycle strategy",
                  "Responsible AI & adoption roadmap",
                ],
              },
            ].map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 100}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-background p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_-25px_rgba(46,163,255,0.35)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-6 text-xl font-semibold text-foreground lg:text-2xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.blurb}
                  </p>
                  <div className="my-6 h-px w-full bg-hairline" />
                  <ul className="space-y-3">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">
                Our Foundation
              </p>
              <h2
                className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Our Core Values
              </h2>
              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {[
              {
                icon: Shield,
                title: "Integrity",
                desc: "We believe in honest and transparent communication with our clients and partners — accountable, always focused on your best interest.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                desc: "We assume that there is always a better way and strive to find it through technology — smarter, faster, more effective outcomes.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "We are committed to delivering the highest quality security services in the industry. Good enough is never enough.",
              },
            ].map((val, i) => (
              <Reveal key={val.title} delay={i * 80}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-hairline bg-background p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-elevated hover:shadow-[0_20px_40px_-10px_rgba(46,163,255,0.15)] lg:p-10">
                  <div className="relative z-10">
                    <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary">
                      <val.icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="text-xl font-semibold text-foreground lg:text-2xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {val.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                      {val.desc}
                    </p>
                  </div>

                  <div className="relative mt-auto h-[2px] w-full overflow-hidden bg-hairline pt-0">
                    <div className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-700 ease-out group-hover:translate-x-0" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
