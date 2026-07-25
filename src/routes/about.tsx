import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Cpu, Scale, Quote, Target, Award, Users, Sparkles, Compass } from "lucide-react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import aboutHero from "../assets/about-hero-v2.jpg";
import securityCenter from "../assets/security-center.jpg";
import natraj from "../assets/team/natraj.jpg";
import jonathan from "../assets/team/jonathan.jpg";
import thirumalai from "../assets/team/thirumalai.jpg";
import prabakaran from "../assets/team/prabakaran.jpg";
import natarajan from "../assets/team/natarajan.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Secure Traces" },
      { name: "description", content: "An innovative cybersecurity team delivering secure, scalable enterprise technology. Meet our leadership." },
      { property: "og:title", content: "About Us | Secure Traces" },
      { property: "og:description", content: "An innovative cybersecurity team delivering secure, scalable enterprise technology." },
      { property: "og:url", content: "https://securetraces.com/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Us | Secure Traces" },
      { name: "twitter:description", content: "An innovative cybersecurity team delivering secure, scalable enterprise technology." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.com/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: "https://securetraces.com/about",
          mainEntity: { "@type": "Organization", name: "Secure Traces", url: "https://securetraces.com" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": team.map((m) => ({
            "@type": "Person",
            name: m.name,
            jobTitle: m.role,
            worksFor: {
              "@type": "Organization",
              name: "Secure Traces",
              url: "https://securetraces.com",
            },
            url: "https://securetraces.com/about",
          })),
        }),
      },
    ],
  }),
  component: AboutPage,
});

const team = [
  {
    name: "Natraj Subramaniam",
    role: "Founder & CEO",
    img: natraj,
    bio: "Three decades leading enterprise cybersecurity, cloud, and IT modernization. Former security and architecture leader at Verint and GE. Sets the direction for SOC, AI governance, and cyber-risk strategy at Secure Traces.",
  },
  {
    name: "Jonathan Oomrigar",
    role: "Chief Operating Officer",
    img: jonathan,
    bio: "Operations leader responsible for delivery, client success, and the day-to-day operating rhythm of Secure Traces. Focused on scaling managed services without compromising response quality or engagement outcomes.",
  },
  {
    name: "Thirumalai Srinivasan",
    role: "Partner — Insurance Evangelist",
    img: thirumalai,
    bio: "Insurance industry veteran advising P&C and life carriers on modernization, claims automation, and regulatory compliance. Leads the Secure Traces insurance practice and partner strategy across North America.",
  },
  {
    name: "Prabakaran Chandran",
    role: "Chief Technology Officer",
    img: prabakaran,
    bio: "Sets the technical vision across cloud, cybersecurity, and AI engineering. Owns platform architecture, engineering standards, and applied research that turn emerging technology into production-ready client outcomes.",
  },
  {
    name: "Natarajan Ramanathan",
    role: "Director, Technology Strategy & Innovation",
    img: natarajan,
    bio: "Leads technology strategy and innovation across Secure Traces' service lines, translating emerging cloud, AI, and security capabilities into repeatable, measurable client outcomes.",
  },
];

const testimonials = [
  {
    quote:
      "Secure Traces showcased strong pharma expertise through a secure, well-designed architecture aligned with our regulatory needs. Their technical approach gave us confidence in both compliance and long-term resilience.",
    author: "CIO",
    company: "Leading Pharmaceuticals Claims Processing Company",
  },
  {
    quote:
      "Secure Traces engaged immediately and brought exceptional expertise to our breach assessment, helping us quickly understand risks and stabilize our environment. Their speed, precision, and clear guidance made a critical difference during a high-pressure situation.",
    author: "CIO",
    company: "Hi-tech Industry, Middle East",
  },
  {
    quote:
      "Secure Traces delivered high-quality penetration testing and vulnerability assessments with impressive speed and precision. Their actionable insights enabled us to strengthen our security posture quickly without disrupting business operations.",
    author: "CIO",
    company: "Mondee Travel",
  },
];

const stats = [
  { v: "8+", l: "Years of expertise" },
  { v: "200+", l: "Enterprises secured" },
  { v: "24/7", l: "Threat monitoring" },
  { v: "99.9%", l: "Uptime delivered" },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Expert-Led Security Solutions",
    desc: "Our highly skilled analysts employ advanced methods to identify, hinder, and address the ever-changing cyber threats.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Proactive Threat Management",
    desc: "AI-driven threat management continuously identifies vulnerabilities and emerging risks in real time, enabling organizations to strengthen defenses proactively and prevent threats before they disrupt operations or compromise data integrity.",
  },
  {
    icon: Scale,
    title: "AI Governance and Risk Management",
    desc: "We implement structured AI governance frameworks for secure, responsible, compliant AI adoption — risk assessment, policy development, model oversight, and continuous monitoring aligned with regulatory and cybersecurity standards.",
  },
];

function AboutPage() {
  return (
    <div className="overflow-hidden">

      {/* 1. Hero — single viewport, split layout */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background pt-20 lg:pt-24">
        {/* Ambient dotted background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(var(--foreground) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "radial-gradient(ellipse at center, black 50%, transparent 90%)",
          }}
        />

        <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-6 lg:px-12">
          {/* Split: 7/5 editorial layout */}
          <div className="grid flex-1 items-center gap-12 py-6 lg:grid-cols-12 lg:gap-24 lg:py-8">
            {/* LEFT — content */}
            <div className="flex flex-col gap-8 lg:col-span-7 lg:gap-10">
              <Reveal>
                <div className="inline-flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="rounded border border-hairline px-2 py-0.5 text-foreground/80">About</span>
                  <span className="h-px w-8 bg-hairline" />
                  <span style={{ fontFamily: "var(--font-mono)" }} className="text-primary">
                    Secure Traces / Est. 2017
                  </span>
                  <span className="hidden h-px w-8 bg-hairline sm:block" />
                  <span className="hidden sm:inline">Dallas · Global</span>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1
                  className="text-[2.25rem] font-bold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[3rem] lg:text-[3.75rem] xl:text-[4.25rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  We engineer the{" "}
                  <span className="italic font-medium text-foreground/45">quiet layer</span>{" "}
                  behind{" "}
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-primary via-bright to-accent bg-clip-text text-transparent">
                      brave
                    </span>
                    <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-primary/25" />
                  </span>{" "}
                  companies.
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                  Eight years engineering cybersecurity-first cloud, Oracle, and enterprise
                  IT for organizations that can't afford to get it wrong.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-base font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
                  >
                    Work with our team
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-background px-7 py-3.5 text-base font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    Explore Services
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    ISO 9001 · 20000 certified
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    NMSDC · QRO accredited
                  </span>
                </div>
              </Reveal>
            </div>

            {/* RIGHT — image + floating credentials */}
            <div className="relative lg:col-span-5">
              <Reveal delay={140}>
                <div className="relative">
                  <div className="group relative overflow-hidden rounded-2xl shadow-2xl">
                    <img
                      src={aboutHero}
                      alt="Secure Traces team collaborating"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-base font-medium leading-relaxed opacity-90">
                        Deep expertise. <span className="text-primary">Real-world defense.</span>
                      </p>
                      <div className="mt-3 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-primary">
                        <span>Our People</span>
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </div>

                  {/* Floating badge — ISO */}
                  <div className="absolute -top-6 right-2 hidden animate-[float_6s_ease-in-out_infinite] items-center gap-4 rounded-xl border border-background bg-background/95 p-4 shadow-xl backdrop-blur md:flex lg:-right-10">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold leading-none text-foreground">ISO 9001 · 20000</div>
                      <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">Certified Processes</div>
                    </div>
                  </div>

                  {/* Floating badge — NMSDC */}
                  <div
                    className="absolute -bottom-6 left-2 hidden animate-[float_7s_ease-in-out_infinite_reverse] items-center gap-4 rounded-xl border border-background bg-background/95 p-4 shadow-xl backdrop-blur md:flex lg:-left-10"
                    style={{ animationDelay: "1.5s" }}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground shadow-lg shadow-accent/25">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold leading-none text-foreground">NMSDC · QRO</div>
                      <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">Accredited Partner</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Compact marquee — bottom of hero */}
          <div className="relative -mx-6 mt-auto overflow-hidden border-t border-hairline bg-foreground/[0.02] py-3 lg:-mx-8">
            <div className="flex animate-[marquee_35s_linear_infinite] whitespace-nowrap">
              {[...Array(2)].map((_, k) => (
                <div key={k} className="flex shrink-0 items-center gap-8 pr-8">
                  {["Cybersecurity", "AI Governance", "Cloud Modernization", "Oracle Fusion", "Threat Hunting", "SOC 24×7", "Zero Trust", "Vulnerability Mgmt"].map((t) => (
                    <span key={t + k} className="inline-flex items-center gap-3 text-base font-semibold tracking-tight text-foreground/70 lg:text-base" style={{ fontFamily: "var(--font-heading)" }}>
                      {t}
                      <span className="h-1 w-1 rounded-full bg-primary" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1b. Stat strip */}
      <section className="border-b border-hairline bg-background">
        <div className="mx-auto grid max-w-[1480px] grid-cols-2 gap-px overflow-hidden bg-hairline lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 80}>
              <div className="group relative h-full overflow-hidden bg-background px-6 py-10 lg:px-10 lg:py-12">
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-primary/5 to-transparent transition-transform duration-500 group-hover:scale-y-100" />
                <div className="relative">
                  <div className="text-5xl font-semibold text-foreground lg:text-6xl" style={{ fontFamily: "var(--font-heading)" }}>{s.v}</div>
                  <div className="mt-3 text-base text-muted-foreground">{s.l}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2. Our Story — intro paragraphs in editorial layout */}
      <section className="relative overflow-hidden border-t border-hairline bg-background py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <p className="section-marker">OUR STORY</p>
              <h2
                className="mt-4 text-3xl font-semibold leading-[1.1] text-foreground lg:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Built by defenders.<br />
                <span className="text-primary">Trusted by enterprises.</span>
              </h2>
            </Reveal>
            <div className="grid gap-8 lg:col-span-8 lg:grid-cols-2 lg:items-stretch">
              <Reveal delay={120} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-8 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-150" />
                  <span className="text-base font-semibold tracking-[0.18em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>CHAPTER 01</span>
                  <p className="relative mt-4 text-base leading-relaxed text-foreground">
                    Secure Traces delivers cybersecurity at the core of everything we
                    build — but we don't stop there. We provide secure cloud, Oracle,
                    and enterprise IT solutions that help organizations protect
                    critical systems, modernize operations, and respond decisively to
                    real-world threats.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={220} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-8 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 transition-transform duration-500 group-hover:scale-150" />
                  <span className="text-base font-semibold tracking-[0.18em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>CHAPTER 02</span>
                  <p className="relative mt-4 text-base leading-relaxed text-muted-foreground">
                    Driven by actionable threat intelligence and hands-on delivery
                    experience, our solutions are practical, scalable, and designed
                    to work in the environments businesses actually run — not just
                    the ones that look good on a slide.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission */}
      <section className="relative overflow-hidden border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <Sparkles className="absolute right-[8%] top-16 h-16 w-16 text-primary/10" />
          <Sparkles className="absolute left-[6%] bottom-16 h-10 w-10 text-accent/10" />
        </div>
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2">
                <Target className="h-5 w-5 text-primary" />
                <span className="text-base font-semibold tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>OUR MISSION</span>
              </div>
              <h2
                className="mt-4 text-3xl font-semibold leading-[1.05] text-foreground lg:text-6xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Secure, scalable technology that enables{" "}
                <span className="text-primary">confident growth.</span>
              </h2>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7 lg:pt-6">
              <div className="border-l-2 border-primary/30 pl-8">
                <p className="text-xl leading-relaxed text-muted-foreground">
                  Our mission is to deliver secure, scalable technology that protects
                  organizations, modernizes operations, and enables confident growth.
                  Through research-driven cybersecurity and enterprise IT solutions —
                  including cloud and Oracle platforms — we help organizations of all
                  sizes reduce risk without unnecessary complexity or cost.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Cybersecurity", "Cloud", "Oracle", "Enterprise IT", "AI Governance"].map((t) => (
                    <span key={t} className="rounded-full border border-hairline bg-background px-5 py-2 text-base font-medium text-foreground">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Who We Are */}
      <section className="border-t border-hairline bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2">
              <Compass className="h-5 w-5 text-primary" />
              <span className="text-base font-semibold tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>WHO WE ARE</span>
            </div>
            <h2
              className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.1] text-foreground lg:text-6xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Your path to a safe and smart{" "}
              <span className="text-primary">digital future.</span>
            </h2>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              We are an innovative cybersecurity team committed to protecting
              organizations with strategies and adaptive solutions. Secure Traces has
              been capitalizing on applied research and expertise to enhance digital
              resilience and protect critical operations.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Innovative Approach", desc: "Combining research, technology and creativity in order to anticipate and protect against cyber challenges as they emerge." },
              { title: "Trusted Advisors", desc: "Providing advice that enables organizations to make informed decisions on security that they can trust." },
              { title: "Continuous Evolution", desc: "Developing solutions regularly to meet the emerging threats and changing business needs." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-hairline bg-surface p-8 transition-all hover:-translate-y-2 hover:border-primary/50 hover:shadow-2xl">
                  <div className="absolute right-0 top-0 h-32 w-32 -translate-y-12 translate-x-12 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                  <h3
                    className="relative text-xl font-semibold text-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="relative mt-3 text-base leading-relaxed text-muted-foreground">{item.desc}</p>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-bright transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Capability Pillars */}
      <section className="border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 blur-2xl" />
                <img
                  src={securityCenter}
                  alt="Security operations center"
                  className="relative w-full rounded-2xl object-cover shadow-2xl"
                />
              </div>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2">
                <Award className="h-5 w-5 text-primary" />
                <span className="text-base font-semibold tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>CAPABILITY PILLARS</span>
              </div>
              <h2
                className="mt-4 text-3xl font-semibold leading-tight text-foreground lg:text-4xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                The three pillars holding up everything we ship.
              </h2>
            </Reveal>
            <div className="space-y-6 lg:col-span-7">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 120}>
                  <div className="group relative overflow-hidden rounded-2xl border border-hairline bg-background p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                    <div className="flex items-start gap-5">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <pillar.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3
                            className="text-xl font-semibold text-foreground"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                        <p className="mt-3 leading-relaxed text-muted-foreground">{pillar.desc}</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-bright transition-all duration-500 group-hover:w-full" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Secure Traces — moved after pillars, redesigned as numbered horizontal flow */}
      <section className="relative overflow-hidden border-t border-hairline bg-background py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">WHY SECURE TRACES</p>
            <h2
              className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Why organizations choose Secure Traces
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              "Real-world attack research backed by proven defensive execution",
              "Expert-led SOC, threat hunting, and risk management",
              "Secure, scalable technology without enterprise-level complexity or cost",
            ].map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <li className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-hairline bg-surface p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <p className="relative text-base leading-relaxed text-foreground">{item}</p>
                  <div className="relative mt-auto h-px w-12 bg-primary/40 transition-all duration-500 group-hover:w-full" />
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Team */}
      <section className="relative overflow-hidden border-t border-hairline bg-surface py-24 lg:py-32">
        <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute left-0 bottom-1/4 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-base font-semibold tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>MEET OUR TEAM</span>
              </div>
              <h2
                className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-foreground lg:text-6xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Experts powering{" "}
                <span className="text-primary">secure technology.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-md text-muted-foreground">
                The security and technology professionals who architect, implement,
                and operate the systems behind every client engagement.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 90}>
                <div className="group relative overflow-hidden rounded-2xl border border-hairline bg-background transition-all hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl">
                  <div className="relative aspect-[4/5] overflow-hidden bg-elevated">
                    <img
                      src={member.img}
                      alt={`Portrait of ${member.name}, ${member.role} at Secure Traces`}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        Leadership
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3
                      className="text-lg font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {member.name}
                    </h3>
                    <p className="mt-1 text-base text-primary">{member.role}</p>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="border-t border-hairline bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">TRUSTED CLIENTS</p>
            <h2
              className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Discover solutions that keep your business secure.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Advanced cybersecurity, AI, and technology solutions designed to protect
              your organization while enabling innovation, digital transformation, and
              sustainable growth.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 120}>
                <figure className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-8 shadow-sm transition-all hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl">
                  <Quote className="relative h-7 w-7 text-primary" />
                  <blockquote className="relative mt-5 flex-1 text-base leading-relaxed text-foreground">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="relative mt-6 border-t border-hairline pt-5">
                    <p className="text-base font-semibold text-foreground">{t.author}</p>
                    <p className="text-sm text-muted-foreground">{t.company}</p>
                  </figcaption>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-bright transition-all duration-500 group-hover:w-full" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AboutCerts />

      <CTABand />
    </div>
  );
}

import { FAQSection as _AboutFAQ } from "../components/FAQSection";
import { faqPageGroups as _faqPageGroups } from "@/data/faqs";

function AboutCerts() {
  const aboutItems = _faqPageGroups[0].items;
  return (
    <>
      <section className="border-t border-hairline bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="section-marker">Certifications & accreditations</p>
          <h2
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground lg:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Independently accredited and audited.
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "ISO 9001 certified — quality management",
              "ISO/IEC 20000-1:2018 certified — IT service management",
              "NMSDC certified Minority Business Enterprise (MBE)",
              "NIST CSF & NIST 800-53 aligned engagements",
              "HIPAA & HITRUST-aligned healthcare delivery",
              "IEC 62443 aligned OT security programs",
            ].map((c) => (
              <li
                key={c}
                className="rounded-2xl border border-hairline bg-surface/60 p-5 text-base leading-relaxed text-foreground"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <_AboutFAQ
        items={aboutItems}
        heading="About Secure Traces — FAQs"
        intro="What clients most often ask before engaging."
      />
    </>
  );
}