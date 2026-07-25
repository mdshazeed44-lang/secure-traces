import { createFileRoute, Link } from "@tanstack/react-router";
import { posts, getPostAuthor, getPostDates } from "../data/posts";
import { Reveal } from "../components/Reveal";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";

const PAGE_SIZE = 10;
const blogSearchSchema = z.object({
  page: fallback(z.number().int(), 1).default(1),
});

export const Route = createFileRoute("/blog/")({
  validateSearch: zodValidator(blogSearchSchema),
  head: () => ({
    meta: [
      { title: "Blog | Secure Traces" },
      { name: "description", content: "Insights on cybersecurity, AI governance, and enterprise technology from Secure Traces." },
      { property: "og:title", content: "Blog | Secure Traces" },
      { property: "og:description", content: "Insights on cybersecurity, AI governance, and enterprise technology." },
      { property: "og:url", content: "https://securetraces.com/blog" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Blog | Secure Traces" },
      { name: "twitter:description", content: "Insights on cybersecurity, AI governance, and enterprise technology." },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.com/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": "https://securetraces.com/blog#blog",
          url: "https://securetraces.com/blog",
          name: "Secure Traces — The Signal",
          description:
            "Field notes from Secure Traces on cybersecurity, AI governance, SOC operations, and healthcare and pharma technology.",
          inLanguage: "en-US",
          publisher: {
            "@type": "Organization",
            name: "Secure Traces",
            url: "https://securetraces.com",
            logo: {
              "@type": "ImageObject",
              url: "https://securetraces.com/favicon.png",
            },
          },
          blogPost: posts.map((p) => {
            const author = getPostAuthor(p);
            const dates = getPostDates(p);
            const image = p.image?.startsWith("http")
              ? p.image
              : `https://securetraces.com${p.image}`;
            return {
              "@type": "BlogPosting",
              "@id": `https://securetraces.com/blog/${p.slug}#post`,
              headline: p.title,
              description: p.excerpt,
              url: `https://securetraces.com/blog/${p.slug}`,
              datePublished: dates.publishedISO,
              dateModified: dates.modifiedISO,
              image,
              articleSection: p.category.split(" · "),
              author: { "@type": author.type, name: author.name },
            };
          }),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Secure Traces blog posts",
          numberOfItems: posts.length,
          itemListOrder: "https://schema.org/ItemListOrderDescending",
          itemListElement: posts.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `https://securetraces.com/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const { page } = Route.useSearch();
  const featured = posts[0];
  const allRest = posts.slice(1);
  const totalPages = Math.max(1, Math.ceil(allRest.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const rest = allRest.slice(startIdx, startIdx + PAGE_SIZE);
  const showFeatured = currentPage === 1;
  const categories = Array.from(new Set(posts.map((p) => p.category.split(" · ")[0])));

  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-hairline bg-gradient-to-b from-surface via-background to-background pt-32 pb-16 lg:pt-40 lg:pb-24">
        {/* Ambient background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -top-32 left-1/3 -z-10 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[420px] w-[420px] rounded-full bg-bright/10 blur-[140px]" />

        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span
              className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              The Signal — Field Notes
            </span>
            <span aria-hidden className="h-px w-16 bg-hairline" />
            <span
              className="text-[11px] uppercase tracking-[0.24em] text-faint"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {String(posts.length).padStart(2, "0")} Dispatches
            </span>
          </div>

          {/* Headline + description */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-8">
              <h1
                className="text-balance text-[2.5rem] font-semibold leading-[1.02] tracking-tight text-foreground sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Field notes from the{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-br from-primary via-primary to-bright bg-clip-text text-transparent">
                    frontline
                  </span>
                  <svg
                    aria-hidden
                    viewBox="0 0 200 8"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 -bottom-2 h-2 w-full text-primary/40"
                  >
                    <path d="M0 4 Q 50 0 100 4 T 200 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                of enterprise security &amp;{" "}
                <span className="italic font-normal text-foreground/70">agentic AI</span>.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-4">
              <div className="mb-5 h-px w-14 bg-primary/60" />
              <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Long-form dispatches from the Secure Traces team — governance
                frameworks, SOC playbooks, and research on the systems shaping
                the next decade of enterprise technology.
              </p>
            </div>
          </div>

          {/* Topic chips */}
          <div className="mt-14 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
            <span
              className="mr-2 text-xs uppercase tracking-[0.22em] text-faint"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Topics /
            </span>
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-hairline bg-background/50 px-3.5 py-1.5 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED — horizontal editorial card */}
      {showFeatured && featured && (
        <section className="border-b border-hairline bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <p className="section-marker">EDITOR&rsquo;S PICK</p>
              <div
                className="hidden text-sm text-faint lg:block"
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
                      alt={`Featured cover image for: ${featured.title}`}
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
                    {featured.author && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-faint" />
                        <span>{featured.author.name}</span>
                      </>
                    )}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-base font-medium text-primary transition-colors group-hover:text-bright">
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
                className="hidden text-sm text-faint lg:block"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Page {currentPage} / {totalPages} · {String(allRest.length).padStart(2, "0")} total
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
                        alt={`Cover image for the article: ${post.title}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-1 flex-col">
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
                        <p className="mt-3 line-clamp-3 text-base leading-relaxed text-muted-foreground text-justify hyphens-auto">
                          {post.excerpt}
                        </p>
                      </div>
                      <div
                        className="mt-auto flex items-center border-t border-hairline pt-4 text-[11px] text-faint"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Blog pagination"
                className="mt-14 flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {currentPage > 1 ? (
                  <Link
                    to="/blog"
                    search={{ page: currentPage - 1 }}
                    className="rounded-full border border-hairline px-4 py-2 text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    &larr; Prev
                  </Link>
                ) : (
                  <span className="rounded-full border border-hairline px-4 py-2 text-sm uppercase tracking-[0.18em] text-faint opacity-50">
                    &larr; Prev
                  </span>
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    to="/blog"
                    search={{ page: p }}
                    className={
                      p === currentPage
                        ? "rounded-full bg-primary px-4 py-2 text-sm uppercase tracking-[0.18em] text-primary-foreground"
                        : "rounded-full border border-hairline px-4 py-2 text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    }
                  >
                    {String(p).padStart(2, "0")}
                  </Link>
                ))}
                {currentPage < totalPages ? (
                  <Link
                    to="/blog"
                    search={{ page: currentPage + 1 }}
                    className="rounded-full border border-hairline px-4 py-2 text-sm uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    Next &rarr;
                  </Link>
                ) : (
                  <span className="rounded-full border border-hairline px-4 py-2 text-sm uppercase tracking-[0.18em] text-faint opacity-50">
                    Next &rarr;
                  </span>
                )}
              </nav>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
