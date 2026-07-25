import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { CTABand } from "../components/CTABand";
import { Reveal } from "../components/Reveal";
import { industries, getIndustry } from "@/data/industries";
import { getService } from "@/data/services";
import { SITE_URL } from "@/config/site";
import { industryDirectAnswers } from "@/data/faqs";

export const Route = createFileRoute("/industries/$slug")({
  head: ({ params }) => {
    const i = getIndustry(params.slug);
    if (!i) return { meta: [{ title: "Industry not found | Secure Traces" }] };
    const url = `${SITE_URL}/industries/${i.slug}`;
    const title = `${i.name} Technology Solutions | Secure Traces`;
    return {
      meta: [
        { title },
        { name: "description", content: i.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: i.intro },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  loader: ({ params }) => {
    const i = getIndustry(params.slug);
    if (!i) throw notFound();
    return { slug: i.slug };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="section-marker">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">Industry not found</h1>
      <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to services
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-semibold text-foreground">Something went wrong</h1>
      <button onClick={reset} className="mt-6 bg-primary px-6 py-3 text-primary-foreground">Retry</button>
    </div>
  ),
  component: IndustryPage,
});

function IndustryPage() {
  const { slug } = Route.useLoaderData();
  const industry = getIndustry(slug)!;
  const Icon = industry.icon;
  const related = industry.relatedServices
    .map((s) => getService(s))
    .filter((x): x is NonNullable<ReturnType<typeof getService>> => Boolean(x));
  const otherIndustries = industries.filter((x) => x.slug !== industry.slug);

  return (
    <div className="overflow-hidden">
      <section className="relative isolate overflow-hidden bg-background pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <Reveal>
            <span
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 text-xs uppercase tracking-widest text-primary"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <Icon className="h-3.5 w-3.5" />
              Industry
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1
              className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {industry.name}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              {industry.intro}
            </p>
          </Reveal>
          {industryDirectAnswers[industry.slug] && (
            <Reveal delay={240}>
              <p className="mt-5 max-w-3xl rounded-2xl border border-hairline bg-surface/60 p-5 text-[15px] leading-relaxed text-foreground">
                {industryDirectAnswers[industry.slug]}
              </p>
            </Reveal>
          )}
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap gap-2">
              {industry.focus.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-hairline bg-surface/60 px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-hairline bg-surface py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="section-marker">Outcomes</p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What we deliver for {industry.short.toLowerCase()} leaders.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {industry.outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 80}>
                <div className="h-full rounded-2xl border border-hairline bg-background p-6">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{o.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-background py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="section-marker">Related services</p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Practices we bring to {industry.short.toLowerCase()}.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((r, i) => {
              const RIcon = r.icon;
              return (
                <Reveal key={r.slug} delay={i * 80}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: r.slug }}
                    className="lift group flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 transition-all hover:border-primary/40"
                  >
                    <RIcon className="h-6 w-6 text-primary" />
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{r.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      Explore practice <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 border-t border-hairline pt-10">
            <p className="section-marker">Other industries</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {otherIndustries.map((o) => (
                <Link
                  key={o.slug}
                  to="/industries/$slug"
                  params={{ slug: o.slug }}
                  className="rounded-full border border-hairline bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {o.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABand heading={`Build your ${industry.short.toLowerCase()} roadmap with Secure Traces.`} />
    </div>
  );
}