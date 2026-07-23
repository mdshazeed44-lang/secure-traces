import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "../data/posts";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog | Secure Traces" },
      { name: "description", content: "Insights on cybersecurity, AI governance, and enterprise technology from Secure Traces." },
      { property: "og:title", content: "Blog | Secure Traces" },
      { property: "og:description", content: "Insights on cybersecurity, AI governance, and enterprise technology." },
      { property: "og:url", content: "https://securetraces.lovable.app/blog" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Blog | Secure Traces" },
      { name: "twitter:description", content: "Insights on cybersecurity, AI governance, and enterprise technology." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.lovable.app/blog" }],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const featured = posts[0];
  const rest = posts.slice(1);
  const categories = Array.from(new Set(posts.map((p) => p.category.split(" · ")[0])));

  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-hairline bg-background pt-32 pb-14 lg:pt-40 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 -z-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" />

        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="section-marker">THE SIGNAL — FIELD NOTES</span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <h1
                className="text-[2.25rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[4.25rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Notes from the{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-br from-primary via-primary to-bright bg-clip-text text-transparent">
                    frontline
                  </span>
                  <span className="absolute inset-x-0 -bottom-1 h-[5px] bg-primary/20" />
                </span>{" "}
                of enterprise security &amp;{" "}
                <span className="italic font-normal text-foreground/60">agentic AI</span>.
              </h1>
            </div>
            <div className="flex flex-col justify-end lg:col-span-4">
              <p className="text-base leading-relaxed text-muted-foreground text-justify hyphens-auto">
                Long-form dispatches from the Secure Traces team — governance
                frameworks, SOC playbooks, and research on the systems shaping
                the next decade of enterprise technology.
              </p>
            </div>
          </div>

          {/* Meta bar */}
          <div
            className="mt-12 grid grid-cols-2 gap-6 border-t border-hairline pt-6 sm:grid-cols-4"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {[
              { k: "Articles", v: String(posts.length).padStart(2, "0") },
              { k: "Topics", v: String(categories.length).padStart(2, "0") },
              { k: "Cadence", v: "Monthly" },
              { k: "Issue", v: "01 / 2026" },
            ].map((s) => (
              <div key={s.k}>
                <div className="text-xl font-semibold text-foreground">{s.v}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-faint">{s.k}</div>
              </div>
            ))}
          </div>

          {/* Topic filter */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span
              className="mr-2 text-xs uppercase tracking-[0.18em] text-faint"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Topics /
            </span>
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-hairline px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED — horizontal editorial card */}
      {featured && (
        <section className="border-b border-hairline bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <p className="section-marker">EDITOR&rsquo;S PICK</p>
              <div
                className="hidden text-xs text-faint lg:block"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Featured this issue
              </div>
            </div>

            <Reveal className="mt-8">
              <Link
                to="/blog/$slug"
                params={{ slug: featured.slug }}
                className="group grid gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-elevated ring-1 ring-foreground/5">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute left-5 top-5">
                      <span
                        className="inline-flex items-center gap-2 rounded-full bg-background/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        Featured
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center lg:col-span-5">
                  <div
                    className="flex flex-wrap items-center gap-3 text-[11px] text-faint"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span className="uppercase tracking-[0.18em] text-primary">
                      {featured.category}
                    </span>
                  </div>
                  <h2
                    className="mt-4 text-2xl font-semibold leading-[1.15] tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl lg:text-[2.25rem]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {featured.title}
                  </h2>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground text-justify hyphens-auto">
                    {featured.excerpt}
                  </p>

                  <div
                    className="mt-6 flex items-center gap-4 border-t border-hairline pt-5 text-[11px] text-faint"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span>{featured.date}</span>
                    <span className="h-1 w-1 rounded-full bg-faint" />
                    <span>{featured.readTime}</span>
                    {featured.author && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-faint" />
                        <span>{featured.author.name}</span>
                      </>
                    )}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors group-hover:text-bright">
                    Read the full brief
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* ARCHIVE — uniform card grid */}
      {rest.length > 0 && (
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <p className="section-marker">THE ARCHIVE</p>
              <div
                className="hidden text-xs text-faint lg:block"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {String(rest.length).padStart(2, "0")} more reads
              </div>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {rest.map((post, i) => (
                <Reveal key={post.slug} delay={i * 70}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-background transition-all hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-elevated">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div
                        className="text-[10px] uppercase tracking-[0.18em] text-primary"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {post.category.split(" · ")[0]}
                      </div>
                      <h3
                        className="mt-3 line-clamp-3 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {post.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground text-justify hyphens-auto">
                        {post.excerpt}
                      </p>
                      <div
                        className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-[11px] text-faint"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
