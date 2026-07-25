import { createFileRoute, Link } from "@tanstack/react-router";
import { CTABand } from "../components/CTABand";
import { TableOfContents } from "../components/TableOfContents";
import {
  getPost,
  posts,
  getPostAuthor,
  getPostDates,
  getPostWordCount,
  postKeywords,
  relatedLinks,
} from "../data/posts";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getPost(params.slug);
    const url = `https://securetraces.com/blog/${params.slug}`;
    if (!post) {
      return {
        meta: [
          { title: "Post not found | Secure Traces" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const rawTitle = post.title;
    const title = rawTitle.length > 55 ? `${rawTitle.slice(0, 52)}…` : `${rawTitle} | Secure Traces`;
    const desc = post.excerpt.length > 158 ? `${post.excerpt.slice(0, 155)}…` : post.excerpt;
    const image = post.image?.startsWith("http")
      ? post.image
      : `https://securetraces.com${post.image}`;
    const author = getPostAuthor(post);
    const { publishedISO, modifiedISO } = getPostDates(post);
    const wordCount = getPostWordCount(post);
    const keywords = postKeywords[post.slug] ?? [];
    const articleSection = post.category.split(" · ");
    const authorLd: Record<string, unknown> = {
      "@type": author.type,
      name: author.name,
      description: author.description,
    };
    if (author.type === "Person" && author.jobTitle) authorLd.jobTitle = author.jobTitle;
    if (author.url) authorLd.url = author.url;
    if (author.type === "Person") {
      authorLd.worksFor = {
        "@type": "Organization",
        name: "Secure Traces",
        url: "https://securetraces.com",
      };
    }
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: rawTitle },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "article:published_time", content: publishedISO },
        { property: "article:modified_time", content: modifiedISO },
        { property: "article:author", content: author.name },
        { property: "article:section", content: articleSection[0] ?? post.category },
        ...keywords.map((k) => ({ property: "article:tag", content: k })),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: rawTitle },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: rawTitle,
            description: post.excerpt,
            image,
            datePublished: publishedISO,
            dateModified: modifiedISO,
            wordCount,
            articleSection,
            keywords: keywords.join(", "),
            inLanguage: "en-US",
            author: authorLd,
            publisher: {
              "@type": "Organization",
              name: "Secure Traces",
              url: "https://securetraces.com",
              logo: {
                "@type": "ImageObject",
                url: "https://securetraces.com/favicon.png",
                width: 512,
                height: 512,
              },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-foreground">Post not found</h1>
          <Link to="/blog" className="mt-4 inline-block text-primary hover:text-bright">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  const recent = posts.filter((p) => p.slug !== post.slug).slice(0, 5);
  const author = getPostAuthor(post);
  const { publishedISO, modifiedISO, modifiedLabel } = getPostDates(post);
  const related = relatedLinks[post.slug];
  const relatedPostObjs = related
    ? related.posts.map((s) => posts.find((p) => p.slug === s)).filter((p): p is (typeof posts)[number] => Boolean(p))
    : [];

  const tocItems = post.content
    .filter((b): b is { type: "h2"; text: string } => b.type === "h2")
    .map((b) => ({ id: slugifyHeading(b.text), text: b.text }));

  return (
    <div>
      <article>
        <header className="bg-surface pt-32 pb-12 lg:pt-40 lg:pb-16">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <Link to="/blog" className="text-sm font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:text-bright" style={{ fontFamily: "var(--font-mono)" }}>
              &larr; All posts
            </Link>
            <p className="mt-6 section-marker">{post.category}</p>
            <h1
              className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {post.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-faint" style={{ fontFamily: "var(--font-mono)" }}>
              <span>By <span className="text-foreground">{author.name}</span></span>
              {author.type === "Person" && author.jobTitle && (
                <>
                  <span className="h-1 w-1 rounded-full bg-faint" />
                  <span>{author.jobTitle}</span>
                </>
              )}
              <span className="h-1 w-1 rounded-full bg-faint" />
              <span>
                Published <time dateTime={publishedISO}>{post.date}</time>
              </span>
              <span className="h-1 w-1 rounded-full bg-faint" />
              <span>
                Updated <time dateTime={modifiedISO}>{modifiedLabel}</time>
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-12 lg:grid-cols-[260px_minmax(0,1fr)_280px] lg:gap-14 lg:px-8 lg:py-16">
          <aside className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2">
            <TableOfContents items={tocItems} />
          </aside>
          <div className="order-1 min-w-0 lg:order-2">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-elevated ring-1 ring-hairline">
              <img
                src={post.image}
                alt={`Featured cover image for the article: ${post.title}`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-12 max-w-[72ch]">
          {post.content.map((block, i) => {
            if (block.type === "h2") {
              const id = slugifyHeading(block.text);
              return (
                <h2
                  key={i}
                  id={id}
                  className="mt-14 mb-4 scroll-mt-28 text-2xl font-semibold leading-[1.2] tracking-tight text-foreground lg:text-[1.75rem]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h3") {
              return (
                <h3
                  key={i}
                  className="mt-10 mb-3 text-lg font-semibold leading-snug tracking-tight text-foreground lg:text-xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={i} className="mt-6 mb-6 space-y-3 text-[1.0625rem] leading-[1.75] text-muted-foreground">
                  {block.items.map((it, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mt-[0.7em] inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      <span className="text-justify [hyphens:auto]">{it}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "callout") {
              return (
                <aside key={i} className="my-12 rounded-r-xl border-l-[3px] border-primary bg-surface/70 p-6 lg:p-7">
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                    {block.title}
                  </p>
                  <p className="mt-3 text-[1.0625rem] leading-[1.75] text-foreground text-justify [hyphens:auto]">{block.text}</p>
                </aside>
              );
            }
            return (
              <p key={i} className="mt-5 text-[1.0625rem] leading-[1.8] text-muted-foreground text-justify [hyphens:auto] [text-wrap:pretty]">
                {block.text}
              </p>
            );
          })}

          <div className="mt-16 border-t border-hairline pt-10">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-faint" style={{ fontFamily: "var(--font-mono)" }}>
              About the author
            </p>
            <p className="mt-3 text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              {author.name}
            </p>
            <p className="text-base text-primary">{author.jobTitle}</p>
            {author.credentials && (
              <p className="mt-1 text-sm text-faint" style={{ fontFamily: "var(--font-mono)" }}>
                {author.credentials}
              </p>
            )}
            <p className="mt-4 max-w-[72ch] text-[15px] leading-relaxed text-muted-foreground text-justify [hyphens:auto]">
              {author.description}
            </p>
          </div>

          {related && (
            <div className="mt-16 border-t border-hairline pt-10">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-faint" style={{ fontFamily: "var(--font-mono)" }}>
                Related insights
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {relatedPostObjs.map((rp) => (
                  <Link
                    key={rp.slug}
                    to="/blog/$slug"
                    params={{ slug: rp.slug }}
                    className="group flex flex-col rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-primary/40"
                  >
                    <span className="text-[10px] uppercase tracking-[0.18em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                      {rp.category.split(" · ")[0]}
                    </span>
                    <span className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                      {rp.title}
                    </span>
                    <span className="mt-3 text-[11px] text-faint" style={{ fontFamily: "var(--font-mono)" }}>
                      {rp.date}
                    </span>
                  </Link>
                ))}
                <Link
                  to="/services/$slug"
                  params={{ slug: related.service.slug }}
                  className="group flex flex-col rounded-xl border border-primary/40 bg-primary/5 p-5 transition-colors hover:border-primary"
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                    Related service
                  </span>
                  <span className="mt-2 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                    {related.service.name}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                    Explore service →
                  </span>
                </Link>
              </div>
            </div>
          )}
            </div>
          </div>

          <aside className="order-3 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-primary/40 p-6">
              <h3
                className="text-xl font-semibold text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Recent Posts
              </h3>
              <div className="mt-2 h-0.5 w-12 bg-primary" />
              <ul className="mt-6 space-y-5">
                {recent.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="group flex gap-3"
                    >
                      <div className="h-16 w-20 flex-shrink-0 overflow-hidden bg-elevated">
                        <img
                          src={p.image}
                          alt={`Cover image for related Secure Traces article: ${p.title}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                          {p.title}
                        </h4>
                        <p className="mt-1 text-sm text-faint" style={{ fontFamily: "var(--font-mono)" }}>
                          {p.date}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      <CTABand heading="Stay ahead of threats. Let's talk security." />
    </div>
  );
}
