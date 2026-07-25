import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import { partnerLogos } from "../components/PartnerLogos";
import { ArrowRight, Quote, ChevronLeft, ChevronRight, Search, Route as RouteIcon, Rocket, Activity, Sparkles, HeartPulse, ShieldCheck, ShieldAlert, Cpu, Radar, Zap } from "lucide-react";
import { useTheme } from "../components/ThemeProvider";
import whoWeAreImg from "../assets/who-we-are.jpg";
import solutionsImg from "../assets/solutions.jpg";
import blog1 from "../assets/blog-1.jpg";
import blog2 from "../assets/blog-2.jpg";
import blog3 from "../assets/blog-3.jpg";
import certIso9001 from "../assets/cert-iso9001.jpg";
import certIso20000 from "../assets/cert-iso20000.jpg";
import certNmsdc from "../assets/cert-nmsdc.jpg";
import certQro from "../assets/cert-qro.jpg";
import svcOracle from "../assets/svc-oracle.jpg";
import svcCyber from "../assets/svc-cyber.jpg";
import svcAi from "../assets/svc-ai.jpg";
import svcOt from "../assets/svc-ot.jpg";
import svcHealth from "../assets/svc-health.jpg";
import svcInsurance from "../assets/svc-insurance.jpg";
import svcWorkforce from "../assets/svc-workforce.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Secure Traces | AI-Driven Enterprise Acceleration" },
      { name: "description", content: "AI-first technology partner delivering agentic AI, healthcare modernization, and cybersecurity — helping enterprises accelerate with confidence." },
      { property: "og:title", content: "Secure Traces | AI-Driven Enterprise Acceleration" },
      { property: "og:description", content: "AI-first technology partner. Agentic AI, Healthcare, and Cybersecurity built for the modern enterprise." },
      { property: "og:url", content: "https://securetraces.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Secure Traces | AI-Driven Enterprise Acceleration" },
      { name: "twitter:description", content: "Agentic AI, healthcare modernization, and cybersecurity for the modern enterprise." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Secure Traces",
          url: "https://securetraces.com/",
          publisher: { "@type": "Organization", name: "Secure Traces" },
        }),
      },
    ],
  }),
  component: HomePage,
});


function Starfield({ theme }: { theme: "light" | "dark" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0, h = 0, cx = 0, cy = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type Star = { x: number; y: number; z: number; pz: number };
    const stars: Star[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const spawn = (s: Star) => {
      s.x = rand(-1, 1);
      s.y = rand(-1, 1);
      s.z = rand(0.2, 1);
      s.pz = s.z;
    };
    for (let i = 0; i < 520; i++) {
      const s = { x: 0, y: 0, z: 0, pz: 0 };
      spawn(s);
      stars.push(s);
    }
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
    };
    resize();
    window.addEventListener("resize", resize);
    const speed = 0.006;
    const draw = () => {
      ctx.fillStyle =
        theme === "dark"
          ? "rgba(10, 11, 14, 0.35)"
          : "rgba(248, 249, 251, 0.35)";
      ctx.fillRect(0, 0, w, h);
      const focal = Math.max(w, h) * 0.9;
      for (const s of stars) {
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 0.02) { spawn(s); continue; }
        const sx = (s.x / s.z) * focal + cx;
        const sy = (s.y / s.z) * focal + cy;
        const px = (s.x / s.pz) * focal + cx;
        const py = (s.y / s.pz) * focal + cy;
        if (sx < 0 || sx > w || sy < 0 || sy > h) { spawn(s); continue; }
        const t = 1 - s.z;
        ctx.strokeStyle =
          theme === "dark"
            ? `rgba(200, 220, 255, ${Math.min(1, t * 1.1)})`
            : `rgba(37, 99, 235, ${Math.min(1, t * 1.1)})`;
        ctx.lineWidth = Math.max(0.4, t * 1.6);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);
  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}


const services = [
  { tag: "AI / ML", slug: "ai-solutions", name: "Artificial Intelligence (AI) Solutions & Services", desc: "Accelerate innovation and scalable decision-making with custom AI models, agentic automation, and secure ML pipelines built for the enterprise.", image: svcAi },
  { tag: "HEALTHCARE / PHARMA", slug: "healthcare-pharmacy", name: "AI-Driven Healthcare & Pharmacy Solutions", desc: "AI-powered, compliant clinical and pharmacy technology — engineered for HIPAA, GxP, and modern healthcare workflows.", image: svcHealth },
  { tag: "CYBERSECURITY", slug: "cybersecurity", name: "Cybersecurity", desc: "Proactive defense, intelligent threat detection, and resilient protection — keeping your organization secure across every layer of the modern enterprise.", image: svcCyber },
  { tag: "CLOUD / ERP", slug: "oracle-cloud-erp", name: "Oracle Cloud Infrastructure, Oracle ERP & Cloud ERP", desc: "Modernize enterprise systems and operations with secure Oracle Cloud, OCI, and Cloud ERP deployments built for performance and resilience.", image: svcOracle },
  { tag: "OT / INDUSTRIAL", slug: "ot-security", name: "OT SOC — Operational Technology Security", desc: "Secure industrial environments and minimize operational risk with dedicated OT SOC monitoring across SCADA, ICS, and field systems.", image: svcOt },
  { tag: "INSURANCE (P&C)", slug: "insurance-pc", name: "Technology Solutions for Insurance (P&C)", desc: "Drive efficiency with data-driven underwriting, optimized claims processing, and modernized core insurance platforms.", image: svcInsurance },
  { tag: "WORKFORCE", slug: "workforce-enablement", name: "Workforce Enablement Services", desc: "Align specialized AI, cybersecurity, and technology talent with your business needs through flexible engagement models.", image: svcWorkforce },
];

const products = [
  { name: "Agentic AI", slug: "ai-solutions", desc: "Autonomous agents, LLM pipelines, and intelligent automation that turn enterprise data into decisions and decisions into action.", stat: "12+", statLabel: "agents shipped" },
  { name: "Healthcare & Pharma Modernization", slug: "healthcare-pharmacy", desc: "AI-driven clinical, pharmacy, and payer platforms engineered for HIPAA, GxP, and regulated velocity.", stat: "50+", statLabel: "healthcare engagements" },
  { name: "Cyber Defense & Resilience", slug: "cybersecurity", desc: "24/7 SOC operations, threat research, and defense engineering that keep your enterprise secure and provably resilient.", badge: "24/7 SOC · MITRE-mapped", stat: "10K", statLabel: "sensors monitored" },
];

const blogPosts = [
  {
    img: blog1,
    date: "Apr 12, 2026",
    title: "What Is an MCP Gateway — and Why Getting It Right Defines the AI Era",
    excerpt: "AI agents are only as powerful as the tools they can reach. Here's how to govern agentic connectivity at scale.",
    slug: "what-is-an-mcp-gateway",
  },
  {
    img: blog2,
    date: "Feb 23, 2026",
    title: "Why Healthcare is the Biggest Target for Cyber Attacks",
    excerpt: "From valuable patient data to vulnerable medical devices, here's what makes the sector so attractive to cybercriminals.",
    slug: "why-healthcare-is-the-biggest-target-for-cyber-attacks",
  },
  {
    img: blog3,
    date: "Mar 18, 2026",
    title: "AI Governance = Cybersecurity 2.0: Why Security Teams Must Lead the AI Era",
    excerpt: "AI is no longer an emerging technology — it is now central to enterprise risk and resilience.",
    slug: "ai-governance-cybersecurity-2-0",
  },
];

const homeTestimonials = [
  {
    quote:
      "Secure Traces delivered high-quality penetration testing and vulnerability assessments with impressive speed and precision. Their actionable insights enabled us to strengthen our security posture quickly without disrupting business operations.",
    author: "CIO, Mondee Travel",
    role: "Client",
  },
  {
    quote:
      "Secure Traces engaged immediately and brought exceptional expertise to our breach assessment, helping us quickly understand risks and stabilize our environment. Their speed and clear guidance made a critical difference.",
    author: "CIO, Hi-tech Industry",
    role: "Middle East",
  },
  {
    quote:
      "Secure Traces showcased strong pharma expertise through a secure, well-designed architecture aligned with our regulatory needs. Their technical approach gave us confidence in both compliance and long-term resilience.",
    author: "CIO, Pharma Claims Processing",
    role: "Client",
  },
];

function TestimonialsBlock() {
  const [active, setActive] = useState(0);
  const t = homeTestimonials[active];
  const next = () => setActive((i) => (i + 1) % homeTestimonials.length);
  const prev = () => setActive((i) => (i - 1 + homeTestimonials.length) % homeTestimonials.length);
  return (
    <section className="relative overflow-hidden border-t border-hairline bg-surface py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
        <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-marker">TRUSTED CLIENTS</p>
            <h2
              className="mt-4 text-4xl font-bold leading-[1.1] text-foreground lg:text-6xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Outcomes That <br />
              <span className="text-primary">Move Business Forward</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:pt-6">
            From AI-driven automation to regulated healthcare platforms and cyber
            resilience, we help enterprises modernize with speed and confidence.
          </p>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="img-zoom relative overflow-hidden rounded-2xl border border-hairline shadow-xl">
              <img
                src={whoWeAreImg}
                alt="Trusted clients working with Secure Traces"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-background/95 px-4 py-2.5 shadow-lg backdrop-blur">
                <span className="text-xs font-semibold text-foreground">Trusted Clients</span>
                <div className="flex -space-x-2">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className="h-6 w-6 rounded-full border-2 border-background bg-gradient-to-br from-primary to-bright"
                      style={{ opacity: 0.5 + i * 0.15 }}
                    />
                  ))}
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-bright text-primary-foreground shadow-lg">
                  <Quote className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-base font-semibold text-foreground">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <blockquote
                key={active}
                className="mt-8 text-xl leading-[1.6] text-foreground lg:text-2xl"
                style={{ animation: "reveal-fade 0.5s ease-out both" }}
              >
                {t.quote}
              </blockquote>
            </div>
            <div className="mt-10 flex items-center justify-between border-t border-hairline pt-6">
              <div className="flex gap-2">
                {homeTestimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Testimonial ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-primary" : "w-4 bg-foreground/15 hover:bg-foreground/30"}`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-background text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-background text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const { theme } = useTheme();
  return (
    <div>

      {/* Hero — Starfield Warp */}
      <section className="relative isolate flex items-center overflow-hidden bg-[#F8F9FB] pt-28 pb-16 dark:bg-[#0a0b0e] lg:h-[100svh] lg:min-h-[640px] lg:py-0">
        <Starfield theme={theme} />

        {/* Vignette + accent glows for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              theme === "dark"
                ? "radial-gradient(120% 90% at 20% 40%, rgba(10,11,14,0.55) 0%, transparent 55%), radial-gradient(130% 100% at 50% 30%, transparent 42%, rgba(10,11,14,0.75) 100%), linear-gradient(180deg, rgba(10,11,14,0.55) 0%, transparent 24%, transparent 62%, rgba(10,11,14,0.9) 100%)"
                : "radial-gradient(120% 90% at 20% 40%, rgba(248,249,251,0.55) 0%, transparent 55%), radial-gradient(130% 100% at 50% 30%, transparent 42%, rgba(248,249,251,0.75) 100%), linear-gradient(180deg, rgba(248,249,251,0.55) 0%, transparent 24%, transparent 62%, rgba(248,249,251,0.95) 100%)",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[140px] dark:bg-primary/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-bright/10 blur-[160px] dark:bg-bright/10" />

        <div className="relative z-10 mx-auto w-full max-w-[1480px] px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: copy */}
            <div className="lg:col-span-7">
              {/* Kicker */}
              <p className="text-base font-normal text-[#4b5563] md:text-lg dark:text-[#9aa4b2]">
                Your AI-first technology partner —
              </p>

              {/* Headline */}
              <h1
                className="mt-2 font-semibold leading-[0.98] tracking-tight text-[#111827] text-[2.5rem] sm:text-[3.25rem] lg:text-[4rem] xl:text-[5rem] dark:text-white"
                style={{ fontFamily: "var(--font-heading, var(--font-display))" }}
              >
                The{" "}
                <span
                  className="italic font-normal text-[#4b5563] dark:text-[#c8d6e8]"
                  style={{ fontFamily: "var(--font-serif, Georgia, 'Times New Roman', serif)" }}
                >
                  Art
                </span>{" "}
                of the
                <br />
                <span className="bg-gradient-to-br from-primary via-bright to-primary bg-clip-text text-transparent">
                  Possible
                </span>
                <span className="text-[#111827] dark:text-white">.</span>
              </h1>

              {/* Subhead */}
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#4b5563] md:text-lg dark:text-[#9aa4b2]">
                Where <strong className="font-semibold text-[#111827] dark:text-white">agentic AI</strong> meets{" "}
                <strong className="font-semibold text-[#111827] dark:text-white">healthcare &amp; pharma modernization</strong> and{" "}
                <strong className="font-semibold text-[#111827] dark:text-white">cyber defense</strong> — engineered together to accelerate outcomes with security you can prove.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#111827] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(17,24,39,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_50px_-10px_rgba(17,24,39,0.5)] dark:bg-white dark:text-black dark:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35)] dark:hover:shadow-[0_16px_50px_-10px_rgba(255,255,255,0.5)]"
                >
                  Explore the platform
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#111827]/15 bg-white/60 px-6 py-3 text-sm font-medium text-[#111827] backdrop-blur transition hover:-translate-y-0.5 hover:border-[#111827]/40 hover:bg-white/80 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:border-white/40 dark:hover:bg-white/[0.06]"
                >
                  Contact us
                </Link>
              </div>

              {/* Trust pills */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#6b7280] dark:text-[#7f8a99]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#9ca3af] dark:bg-[#9fb2c8]" />
                  ISO 9001 & 20000 Certified
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#9ca3af] dark:bg-[#9fb2c8]" />
                  HIPAA · GxP Aligned
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#9ca3af] dark:bg-[#9fb2c8]" />
                  24/7 SOC Operations
                </span>
              </div>
            </div>

            {/* Right: concentric rings with floating discipline cards */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative mx-auto h-[520px] w-full max-w-[560px]">
                {/* Ambient gold glow */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(closest-side, rgba(37,99,235,0.28), rgba(37,99,235,0.08) 55%, transparent 75%)",
                  }}
                />

                {/* Concentric rings + orbits */}
                <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  {[420, 340, 260, 180].map((size, i) => (
                    <span
                      key={size}
                      className="absolute rounded-full border dark:border-white/10"
                      style={{
                        width: size,
                        height: size,
                        borderColor:
                          i === 0
                            ? "rgba(37,99,235,0.22)"
                            : i === 1
                            ? "rgba(37,99,235,0.40)"
                            : undefined,
                        borderWidth: i === 0 ? 2 : 1,
                        boxShadow:
                          i === 0
                            ? "0 0 44px -10px rgba(37,99,235,0.22)"
                            : i === 1
                            ? "0 0 34px -8px rgba(37,99,235,0.40) inset"
                            : undefined,
                      }}
                    />
                  ))}

                  {/* Rotating orbit with gold dot */}
                  <div
                    className="absolute animate-[spin_18s_linear_infinite]"
                    style={{ width: 340, height: 340 }}
                  >
                    <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_3px_rgba(37,99,235,0.8)]" />
                  </div>
                  <div
                    className="absolute animate-[spin_28s_linear_infinite_reverse]"
                    style={{ width: 260, height: 260 }}
                  >
                    <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-bright shadow-[0_0_12px_2px_rgba(96,165,250,0.7)]" />
                  </div>

                  {/* Center medallion */}
                  <div className="relative flex h-[150px] w-[150px] flex-col items-center justify-center rounded-full border border-primary/25 bg-white/70 shadow-[0_20px_60px_-25px_rgba(37,99,235,0.5)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          "radial-gradient(closest-side, rgba(37,99,235,0.18), transparent 70%)",
                      }}
                    />
                    <span className="mb-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>
                    </span>
                    <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-primary">Secure Traces</p>
                    <p className="mt-1 text-[11px] text-[#4b5563] dark:text-[#9aa4b2]">Agentic · Secure</p>
                  </div>
                </div>

                {/* Floating discipline cards — placed around the orbit at marked spots */}
                <div className="absolute inset-0">
                  {/* Cyber Defense — middle-left of orbit */}
                  <div className="group absolute top-[43%] -left-5 flex w-[175px] -translate-y-1/2 flex-col rounded-2xl border border-[#111827]/10 bg-white/95 p-3 shadow-[0_22px_50px_-22px_rgba(17,24,39,0.28)] ring-1 ring-[#111827]/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06] dark:ring-white/10">
                    <span aria-hidden className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-primary/60" />
                    <div className="flex items-center justify-between">
                      <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-primary">Provable Security</p>
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>
                      </span>
                    </div>
                    <h3 className="mt-2 text-[11px] font-semibold leading-tight text-[#111827] dark:text-white">
                      Cyber Defense &amp; Resilience
                    </h3>
                    <div className="mt-1.5 h-px w-8 bg-gradient-to-r from-primary/70 to-transparent" />
                    <p className="mt-2 text-[9px] leading-snug text-[#4b5563] dark:text-[#9aa4b2]">
                      24/7 SOC operations with a posture you can prove.
                    </p>
                    <div className="mt-auto border-t border-[#111827]/10 pt-2 text-[7px] font-mono uppercase tracking-[0.14em] text-[#6b7280] dark:border-white/10 dark:text-[#7f8a99]">
                      24/7 SOC · MITRE
                    </div>
                  </div>

                  {/* Agentic AI — upper-right of orbit (flagship, dark) */}
                  <div className="group absolute top-5 right-6 flex w-[185px] -translate-y-0 flex-col rounded-2xl bg-gradient-to-br from-[#151821] to-[#0b0d12] p-3 shadow-[0_25px_60px_-25px_rgba(37,99,235,0.4),0_18px_40px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1">
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.06] to-transparent" />
                    <span aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl opacity-60" style={{background: "linear-gradient(135deg, rgba(37,99,235,0.4), transparent 40%)", WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)", WebkitMaskComposite: "xor", padding: 1}} />
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[8px] font-medium uppercase tracking-[0.18em] text-bright">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                        </span>
                        Flagship
                      </span>
                      <span className="text-[7px] font-mono uppercase tracking-[0.14em] text-white/50">12+ agents</span>
                    </div>
                    <h3 className="mt-2 text-[12px] font-semibold text-white">Agentic AI</h3>
                    <div className="mt-1.5 h-px w-10 bg-gradient-to-r from-primary via-primary/60 to-transparent" />
                    <p className="mt-2 text-[9px] leading-snug text-[#b8c1cf]">
                      Autonomous agents that move enterprise work from insight to action.
                    </p>
                  </div>

                  {/* Healthcare — bottom-right of orbit */}
                  <div className="group absolute bottom-8 right-16 flex w-[175px] flex-col rounded-2xl border border-[#111827]/10 bg-white/95 p-3 shadow-[0_22px_50px_-22px_rgba(17,24,39,0.28)] ring-1 ring-[#111827]/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06] dark:ring-white/10">
                    <span aria-hidden className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-primary/60" />
                    <div className="flex items-center justify-between">
                      <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-primary">Regulated Velocity</p>
                      <span className="inline-flex h-4 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 px-1.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-primary dark:text-bright">GxP</span>
                    </div>
                    <h3 className="mt-2 text-[11px] font-semibold leading-tight text-[#111827] dark:text-white">
                      Healthcare &amp; Pharma
                    </h3>
                    <div className="mt-1.5 h-px w-8 bg-gradient-to-r from-primary/70 to-transparent" />
                    <p className="mt-2 text-[9px] leading-snug text-[#4b5563] dark:text-[#9aa4b2]">
                      GxP-aligned platforms built for regulated velocity.
                    </p>
                    <div className="mt-auto border-t border-[#111827]/10 pt-2 text-[7px] font-mono uppercase tracking-[0.14em] text-[#6b7280] dark:border-white/10 dark:text-[#7f8a99]">
                      HIPAA · HITRUST
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#9ca3af] dark:text-[#5a6472]">Scroll</span>
        </div>
      </section>

      {/* Partner logo strip - infinite marquee */}
      <section className="relative overflow-hidden border-t border-hairline bg-surface/60 backdrop-blur-sm">
        <div className="mx-auto max-w-[1480px] px-6 pt-8 pb-3 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by industry leaders worldwide
          </p>
        </div>
        <div className="relative overflow-hidden py-8 sm:py-10">
          <div className="group relative w-full overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-x-14 lg:gap-x-20 group-hover:[animation-play-state:paused]">
              {Array.from({ length: 2 }).flatMap((_, dup) =>
                [
                  { name: "Oracle", slug: "oracle" },
                  { name: "Microsoft", slug: "microsoft" },
                  { name: "AWS", slug: "amazonaws" },
                  { name: "CrowdStrike", slug: null },
                  { name: "Palo Alto Networks", slug: "paloaltonetworks" },
                  { name: "Fortinet", slug: "fortinet" },
                  { name: "Cisco", slug: "cisco" },
                  { name: "IBM", slug: "ibm" },
                ].map((logo) => (
                  <div
                    key={`${dup}-${logo.name}`}
                    aria-hidden={dup === 1 ? true : undefined}
                    className="flex h-14 shrink-0 items-center justify-center opacity-60 transition-all duration-300 hover:opacity-100 hover:scale-105 sm:h-16"
                    title={logo.name}
                  >
                    {logo.slug ? (
                      <img
                        src={`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${logo.slug}.svg`}
                        alt={logo.name}
                        className="h-full w-auto dark:invert"
                      />
                    ) : (
                      <div className="flex items-center gap-3">
                        <svg viewBox="0 0 32 32" className="h-8 w-8 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true">
                          <path d="M16 2L4 8l12 6 12-6L16 2zM4 22l12 6 12-6M4 14l12 6 12-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className="whitespace-nowrap text-base font-extrabold uppercase tracking-[0.08em] text-foreground sm:text-lg">
                          CrowdStrike
                        </span>
                      </div>
                    )}
                  </div>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are — Premium Editorial */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          {/* Upper: label + heading + paragraphs + image — balanced 2-column */}
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: text content */}
            <Reveal className="order-2 lg:order-1">
              <div className="mb-6 inline-flex items-center gap-3">
                <span className="h-px w-10 bg-primary" />
                <span className="section-marker">WHO WE ARE</span>
              </div>
              <h2
                className="text-3xl font-semibold leading-tight text-foreground lg:text-4xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                An AI-first partner for healthcare and cyber-resilient enterprises
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Secure Traces is an AI-first technology partner. We build
                  agentic AI, intelligent automation, and data platforms that
                  accelerate enterprise outcomes — with deep specialization in
                  Healthcare and Cybersecurity as our anchor domains.
                </p>
                <p>
                  From AI-driven clinical workflows to autonomous SOC operations,
                  we combine research-grade AI with hands-on delivery to help
                  organizations move faster and operate safer.
                </p>
              </div>
            </Reveal>

            {/* Right: image for upper section */}
            <Reveal variant="scale" delay={100} className="relative order-1 lg:order-2">
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-24 w-24 animate-float rounded-full bg-primary/[0.06]"
              />
              <div className="img-zoom lift relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={whoWeAreImg}
                  alt="Secure Traces team collaborating on enterprise security solutions"
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"
                />
              </div>
            </Reveal>
          </div>

          {/* Spacer between upper and lower */}
          <div className="my-20 lg:my-28" />

          {/* Lower: "Why organizations choose" heading + numbered reasons */}
          <Reveal>
            <h3
              className="text-2xl font-semibold leading-tight text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Why organizations choose{" "}
              <span className="gradient-text">Secure Traces</span>
            </h3>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {[
                { text: "AI-first engineering — agentic automation, LLM pipelines, and applied ML built for production", Icon: Sparkles },
                { text: "Deep domain focus on Healthcare and Cybersecurity, with real-world outcomes", Icon: HeartPulse },
                { text: "Enterprise-grade delivery without enterprise-level complexity or cost", Icon: ShieldCheck },
              ].map((item, i) => (
                <div key={i} className="group lift rounded-xl border border-hairline bg-surface p-6 transition-all hover:border-primary/30 hover:bg-elevated lg:p-8">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <item.Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-base font-medium leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission + Process */}
      <section className="border-t border-hairline bg-background py-20 lg:py-28">
        {/* Our Mission */}
        <Reveal className="mx-auto max-w-[1320px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-primary border-l-2 border-primary pl-4">
                Our Mission
              </span>
              <h2
                className="mt-6 text-4xl lg:text-5xl font-bold text-foreground leading-[1.15] tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                AI-driven technology that enables{" "}
                <span className="text-primary">confident acceleration</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg leading-relaxed text-muted-foreground lg:pt-14">
                Our mission is to help enterprises harness AI to modernize
                operations, unlock new capabilities, and accelerate growth —
                anchored by deep expertise in Healthcare and Cybersecurity.
                We combine applied AI with research-driven delivery so
                organizations of every size can move faster with confidence.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Our Process — vertical rail */}
        <div className="mx-auto max-w-[1320px] px-6 lg:px-8 mt-24 lg:mt-32">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="section-marker">Our Process</span>
                <h2
                  className="mt-4 text-3xl lg:text-[2.75rem] font-semibold text-foreground tracking-tight leading-[1.08]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  From assessment to{" "}
                  <span className="text-primary italic font-normal">continuous optimization</span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-base text-muted-foreground leading-relaxed">
                A proven four-step delivery model that turns strategy into measurable outcomes — engineered to compound value at every phase.
              </p>
            </div>
          </Reveal>

          <Reveal stagger className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* horizontal thread */}
            <div aria-hidden className="pointer-events-none absolute left-8 right-8 top-[54px] hidden lg:block">
              <div className="h-px w-full bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_6px,transparent_6px_14px)] opacity-40" />
            </div>

            {[
              { title: "Assessment & Discovery", desc: "Understand your environment, risks, and goals.", Icon: Search },
              { title: "Strategy & Planning", desc: "Build a tailored roadmap aligned to your business.", Icon: RouteIcon },
              { title: "Implementation & Monitoring", desc: "Deploy, integrate, and maintain with precision.", Icon: Rocket },
              { title: "Response & Optimization", desc: "Continuously improve and respond to change.", Icon: Activity },
            ].map((item) => (
              <div key={item.title} className="group relative flex h-full flex-col rounded-2xl border border-hairline bg-background p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_24px_60px_-30px_rgba(46,163,255,0.5)]">
                {/* icon dot with rail node */}
                <div className="relative">
                  <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-hairline bg-surface text-primary transition-all duration-500 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_10px_30px_-10px_rgba(46,163,255,0.6)]">
                    <item.Icon className="h-6 w-6" />
                  </span>
                </div>
                <h3
                  className="mt-6 text-lg font-semibold text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Stats Band — editorial dark */}
      <section className="relative overflow-hidden border-y border-hairline bg-[#0a1020] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#ff4b2b]/15 blur-[160px]" />

        <div className="relative mx-auto max-w-[1480px] px-6 py-20 lg:px-8 lg:py-28">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <span className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-primary backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
                  Our Journey
                </span>
                <h2
                  className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-white lg:text-6xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Where AI, Healthcare, and Cyber{" "}
                  <span className="bg-gradient-to-r from-primary via-bright to-white bg-clip-text text-transparent">
                    meet enterprise scale
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white/60 lg:text-right">
                Numbers that reflect a decade of engineering discipline across our three focus areas.
              </p>
            </div>
          </Reveal>

          <Reveal stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              { value: 8, suffix: "+", label: "Years Experience", hint: "Serving global enterprises", Icon: Sparkles },
              { value: 12, suffix: "+", label: "AI Agents Shipped", hint: "From automation to insight", Icon: Cpu },
              { value: 50, suffix: "+", label: "Healthcare Engagements", hint: "HIPAA · GxP aligned", Icon: HeartPulse },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden bg-[#0a1020] p-10 transition-colors duration-500 hover:bg-[#0e1730]"
              >
                <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-all duration-500 group-hover:bg-primary/25" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-white/40">
                    {stat.label}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-primary transition-all duration-500 group-hover:border-primary/40 group-hover:text-bright">
                    <stat.Icon className="h-4 w-4" />
                  </span>
                </div>
                <div
                  className="relative mt-8 text-6xl font-bold leading-none tracking-tight lg:text-7xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                    {stat.value}{stat.suffix}
                  </span>
                </div>
                <p className="relative mt-4 text-sm text-white/60">
                  {stat.hint}
                </p>
                <span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary to-bright transition-all duration-700 group-hover:w-full" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Operating Themes — trio pillars */}
      <section className="relative overflow-hidden border-t border-hairline bg-background py-24 lg:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, var(--color-foreground) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }} />

        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="section-marker">How We Deliver</span>
                <h2
                  className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-5xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  AI, Healthcare, and Cyber —{" "}
                  <span className="text-primary italic font-normal">engineered together.</span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-base leading-relaxed text-muted-foreground">
                Three focus areas, one AI-first delivery model — built to accelerate the modern enterprise from strategy to production.
              </p>
            </div>
          </Reveal>

          <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "AI & Agentic Automation",
                desc: "Applied AI, LLM pipelines, and agentic workflows that accelerate enterprise decisions.",
                bullets: ["Agentic workflows", "LLM pipelines", "Model governance"],
                Icon: Cpu,
                accent: "var(--color-primary)",
              },
              {
                title: "Healthcare Modernization",
                desc: "AI-driven clinical, pharmacy, and payer platforms — compliant, scalable, and outcome-focused.",
                bullets: ["HIPAA & GxP ready", "Clinical & pharmacy", "Payer platforms"],
                Icon: HeartPulse,
                accent: "#ff4b2b",
              },
              {
                title: "Cyber Resilience",
                desc: "Autonomous SOC, threat research, and defense engineering to keep the enterprise secure.",
                bullets: ["Autonomous SOC", "Threat research", "Defense engineering"],
                Icon: ShieldCheck,
                accent: "#27d17f",
              },
            ].map((pillar) => (
              <article
                key={pillar.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.25)]"
              >
                {/* accent glow */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: pillar.accent }}
                />
                {/* top accent bar */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: pillar.accent }}
                />

                <div className="relative flex items-center justify-between">
                  <span
                    className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-hairline bg-background transition-all duration-500 group-hover:border-transparent group-hover:shadow-lg"
                    style={{ color: pillar.accent }}
                  >
                    <pillar.Icon className="h-6 w-6" />
                  </span>
                </div>

                <h3
                  className="relative mt-7 text-xl font-semibold text-foreground lg:text-2xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {pillar.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.desc}
                </p>

                <ul className="relative mt-6 space-y-2.5 border-t border-hairline pt-5">
                  {pillar.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-foreground/80">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: pillar.accent }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">SERVICES</p>
            <h2
              className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-foreground lg:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              AI-first practices, purpose-built for the enterprise
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Led by AI and anchored by Healthcare and Cybersecurity — every practice is built for operational precision.
            </p>
          </Reveal>

          {/* Service split cards — sticky stack slider */}
          <div className="mt-14 flex flex-col gap-6 [perspective:1200px]">
            {services.map((service, i) => (
              <article
                key={service.name}
                className="group sticky grid overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_10px_40px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 hover:border-primary/30 hover:shadow-2xl md:grid-cols-2"
                style={{
                  top: "6rem",
                  zIndex: i + 1,
                }}
              >
                {/* Left: copy */}
                <div className="flex flex-col justify-between gap-8 p-8 lg:p-12">
                  <div>
                    <span className="inline-block rounded-full border border-hairline px-3 py-1 text-base font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {service.tag}
                    </span>
                    <h3
                      className="mt-6 text-2xl font-semibold leading-tight text-foreground transition-colors group-hover:text-primary lg:text-[28px]"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.name}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {service.desc}
                    </p>
                  </div>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="inline-flex w-fit items-center gap-3 rounded-full bg-foreground px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-background transition-all duration-300 hover:bg-primary hover:gap-4"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* Right: image */}
                <div className="relative min-h-[260px] overflow-hidden md:min-h-full">
                  <img
                    src={service.image}
                    alt={`${service.name} — enterprise service by Secure Traces`}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute right-5 top-5 rounded-full border border-white/40 bg-white/85 px-3 py-1 text-sm font-bold uppercase tracking-[0.18em] text-slate-900 backdrop-blur">
                    {service.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products teaser — premium editorial */}
      <section className="relative overflow-hidden border-t border-hairline bg-surface py-24 lg:py-32">
        {/* decorative backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          {/* Header band */}
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="section-marker">PLATFORM PILLARS</p>
                <h2
                  className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground lg:text-6xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Three focus areas.{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10 text-primary">One AI-first partner.</span>
                    <span aria-hidden="true" className="absolute -bottom-1 left-0 h-3 w-full bg-primary/15" />
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                  Agentic AI, Healthcare & Pharma, and Cyber Defense — engineered
                  together so enterprises can modernize faster, operate smarter,
                  and stay resilient by design.
                </p>
                <Link
                  to="/products"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group"
                >
                  <span>Explore the platform</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Showcase grid */}
          <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Feature image card */}
            <Reveal variant="scale" className="lg:col-span-5">
              <div className="group relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-hairline bg-elevated shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)]">
                <img
                  src={solutionsImg}
                  alt="Agentic AI, Healthcare, and Cyber Defense platform"
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
                <div className="absolute inset-0 flex flex-col justify-between p-7 lg:p-8">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-primary" />
                    <span
                      className="text-xs font-medium uppercase tracking-[0.2em] text-white/90"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      AI-First Delivery
                    </span>
                  </div>
                  <div className="space-y-4 !text-white">
                    <h3
                      className="text-2xl font-semibold leading-tight lg:text-3xl"
                      style={{ fontFamily: "var(--font-heading)", color: "#ffffff", textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
                    >
                      Agentic AI, Healthcare, and Cyber — engineered together.
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {["Agentic AI", "Healthcare", "Cyber Defense", "Cloud/ERP"].map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Product list */}
            <div className="lg:col-span-7 grid gap-5 stagger">
              {products.map((product, i) => (
                <Reveal key={product.name} delay={i * 100}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: product.slug }}
                    className="group relative block overflow-hidden rounded-2xl border border-hairline bg-background p-7 lg:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_-25px_rgba(46,163,255,0.4)]"
                  >
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
                      {/* Stat */}
                      <div className="shrink-0 sm:w-32">
                        <div
                          className="text-3xl font-bold text-primary lg:text-4xl"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {product.stat}
                        </div>
                        <div className="mt-1 text-base uppercase tracking-wider text-muted-foreground">
                          {product.statLabel}
                        </div>
                      </div>

                      {/* Divider */}
                      <div aria-hidden="true" className="hidden sm:block h-auto w-px self-stretch bg-hairline" />

                      {/* Content */}
                      <div className="flex-1">
                        <h3
                          className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary lg:text-xl"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {product.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {product.desc}
                        </p>
                        {product.badge && (
                          <div className="mt-6 flex items-center gap-2 self-start rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
                            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                            <span
                              className="text-base font-medium"
                              style={{ color: "var(--color-primary)", fontFamily: "var(--font-mono)" }}
                            >
                              {product.badge}
                            </span>
                          </div>
                        )}
                        <div className="mt-10 flex items-center gap-3 self-start text-sm font-semibold text-primary">
                          <span>Learn more</span>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-background">
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials — Discover Solutions */}
      <TestimonialsBlock />

      {/* Blog teaser */}
      <section className="border-t border-hairline py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="section-marker">INSIGHTS</p>
              <h2
                className="mt-4 text-3xl font-semibold text-foreground lg:text-4xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Your AI, Healthcare, and Cyber hub
              </h2>
            </div>
            <Link
              to="/blog"
              className="link-underline hidden shrink-0 items-center gap-1 text-sm font-medium text-primary sm:flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal stagger className="mt-12 grid gap-8 md:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group block lift"
              >
                <div className="img-zoom overflow-hidden border border-hairline">
                  <img
                    src={post.img}
                    alt={`Featured image for the Secure Traces article: ${post.title}`}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <p
                  className="mt-4 text-xs uppercase tracking-widest text-muted-foreground"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {post.date}
                </p>
                <h3
                  className="mt-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Partners — Cybersecurity & Technology Alliances */}
      <section className="border-t border-hairline py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2
                className="text-3xl font-bold leading-[1.1] text-foreground lg:text-4xl xl:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Technology and Industry Alliances{" "}
                <span className="text-primary">Powering Modern Enterprise</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Our ecosystem of partners spans AI, cloud, healthcare, and security —
                giving enterprises the combined expertise to innovate, scale, and
                stay resilient across every layer.
              </p>
            </Reveal>

            <Reveal stagger className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
                {partnerLogos.map((logo) => (
                  <div
                    key={logo.name}
                    className="group flex h-28 items-center justify-center border border-hairline bg-surface px-4 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-foreground hover:shadow-[0_10px_30px_-12px_rgba(46,163,255,0.25)] sm:h-32"
                    title={logo.name}
                  >
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      {logo.node}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="border-t border-hairline py-20 lg:py-24">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">EXPERTISE MEETS ACCREDITATION</p>
            <h2
              className="mt-4 max-w-2xl text-3xl font-semibold text-foreground lg:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Certified, audited, and trusted by global standards
            </h2>
          </Reveal>
          <Reveal stagger className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { name: "ISO 9001", img: certIso9001 },
              { name: "ISO/IEC 20000", img: certIso20000 },
              { name: "NMSDC Certified", img: certNmsdc },
              { name: "ISO/IEC 20000-1:2018", img: certQro },
            ].map((cert) => (
              <div
                key={cert.name}
                className="group lift flex aspect-[4/5] cursor-default flex-col items-center justify-between gap-4 border border-hairline bg-surface p-6 text-center hover:border-primary/40"
              >
                <div className="flex flex-1 items-center justify-center w-full overflow-hidden rounded dark:bg-white dark:p-3">
                  <img
                    src={cert.img}
                    alt={`${cert.name} certification held by Secure Traces`}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {cert.name}
                  </p>
                  <p
                    className="mt-1 text-sm uppercase tracking-widest text-muted-foreground"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Certified
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <HomeFAQ />

      <CTABand heading="Build your AI, Healthcare, and Cyber roadmap with us." />
    </div>
  );
}

import { FAQSection as _FAQSectionHome } from "../components/FAQSection";
import { homepageFAQs as _homepageFAQs } from "@/data/faqs";

function HomeFAQ() {
  return (
    <_FAQSectionHome
      items={_homepageFAQs}
      heading="Frequently asked questions"
      intro="Quick answers about Secure Traces, our industries, certifications, and how engagements start."
    />
  );
}
