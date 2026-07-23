import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, CheckCircle2, Sparkles, Layers, Compass, Gauge, ShieldCheck } from "lucide-react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import { services, getService, type ServiceDetail } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const s = getService(params.slug);
    if (!s) {
      return { meta: [{ title: "Service not found | Secure Traces" }] };
    }
    const url = `https://securetraces.lovable.app/services/${s.slug}`;
    const image = s.img?.startsWith("http") ? s.img : `https://securetraces.lovable.app${s.img}`;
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
              url: "https://securetraces.lovable.app",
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

  return (
    <div className="overflow-hidden">
      {/* HERO — editorial split */}
      <section className="relative isolate overflow-hidden bg-background pt-28 pb-16 lg:pt-32 lg:pb-24">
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
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <Link to="/" className="transition-colors hover:text-foreground">Home</Link>
              <span className="opacity-40">/</span>
              <Link to="/services" className="transition-colors hover:text-foreground">Services</Link>
              <span className="opacity-40">/</span>
              <span className="text-foreground">{service.name}</span>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left column */}
            <div className="lg:col-span-7 flex flex-col">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 text-xs uppercase tracking-widest text-primary backdrop-blur-sm"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {service.short}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h1
                  className="mt-8 text-[2.25rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {service.name}
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {service.intro}
                </p>
              </Reveal>

              <Reveal delay={300}>
                <div className="mt-7 flex flex-wrap gap-2">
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
                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Link
                    to="/contact"
                    className="shimmer-on-hover inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-all hover:bg-primary hover:shadow-lg hover:shadow-primary/25"
                  >
                    Talk to an expert
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href="#capabilities" className="link-underline text-sm font-medium text-foreground">
                    Explore capabilities
                  </a>
                </div>
              </Reveal>

              {/* At a glance */}
              <Reveal delay={460}>
                <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-hairline pt-6">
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
                        className="mt-2 text-2xl font-semibold text-foreground"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Right column — image with editorial frame */}
            <Reveal delay={200} className="lg:col-span-5">
              <div className="relative">
                {/* Decorative outline */}
                <div aria-hidden className="absolute -inset-4 rounded-3xl border border-hairline/60" />
                <div aria-hidden className="absolute -top-3 -left-3 h-6 w-6 border-t-2 border-l-2 border-primary" />
                <div aria-hidden className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-accent" />

                <div className="img-zoom relative overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-primary/10 ring-1 ring-foreground/5">
                  <img
                    src={service.img}
                    alt={service.name}
                    className="aspect-[4/5] w-full object-cover"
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
                        <div className="mt-1 text-sm font-medium leading-snug text-foreground">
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
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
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
                <p className="mt-2 text-sm leading-relaxed text-foreground">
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
                  <article className="group relative overflow-hidden rounded-3xl border border-hairline bg-background transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/5">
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
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground lg:text-base">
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
                          <p className="mt-3 text-sm leading-relaxed text-foreground">{cap.impact}</p>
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
                                className="flex items-start gap-2.5 rounded-lg border border-transparent bg-background/50 p-3 text-sm leading-relaxed text-foreground transition-colors hover:border-hairline"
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
                      <img src={r.img} alt={r.name} className="h-full w-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-foreground/0" />
                      <div className="absolute left-5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full bg-background/95 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                        <RIcon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div
                        className="text-xs uppercase tracking-widest text-primary"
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
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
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

      <CTABand heading={`Ready to advance your ${service.short.toLowerCase()} strategy?`} />
    </div>
  );
}