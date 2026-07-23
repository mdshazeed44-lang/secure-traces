import { createFileRoute, Link } from "@tanstack/react-router";
import { CTABand } from "../components/CTABand";
import { getPost, posts } from "../data/posts";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getPost(params.slug);
    const url = `https://securetraces.lovable.app/blog/${params.slug}`;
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
      : `https://securetraces.lovable.app${post.image}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: rawTitle },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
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
            "@type": "Article",
            headline: rawTitle,
            description: post.excerpt,
            image,
            datePublished: post.date,
            author: post.author
              ? { "@type": "Person", name: post.author.name }
              : { "@type": "Organization", name: "Secure Traces" },
            publisher: {
              "@type": "Organization",
              name: "Secure Traces",
              logo: {
                "@type": "ImageObject",
                url: "https://securetraces.lovable.app/favicon.ico",
              },
            },
            mainEntityOfPage: url,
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

  return (
    <div>
      <article>
        <header className="bg-surface pt-32 pb-12 lg:pt-40 lg:pb-16">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <Link to="/blog" className="text-xs font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:text-bright" style={{ fontFamily: "var(--font-mono)" }}>
              &larr; All posts
            </Link>
            <p className="mt-6 section-marker">{post.category}</p>
            <h1
              className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-foreground lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {post.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-faint" style={{ fontFamily: "var(--font-mono)" }}>
              <span>{post.date}</span>
              <span className="h-1 w-1 rounded-full bg-faint" />
              <span>{post.readTime}</span>
              {post.author && (
                <>
                  <span className="h-1 w-1 rounded-full bg-faint" />
                  <span>{post.author.name}</span>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:px-8 lg:py-16">
          <div className="min-w-0">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-elevated ring-1 ring-hairline">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
            </div>
            <div className="mt-12 max-w-[72ch]">
          {post.content.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2
                  key={i}
                  className="mt-14 mb-4 text-2xl font-semibold leading-[1.2] tracking-tight text-foreground lg:text-[1.75rem]"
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

          {post.author && (
            <div className="mt-16 border-t border-hairline pt-10">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-faint" style={{ fontFamily: "var(--font-mono)" }}>
                Author
              </p>
              <p className="mt-3 text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                {post.author.name}
              </p>
              <p className="text-sm text-muted-foreground">{post.author.role}</p>
            </div>
          )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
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
                        <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                          {p.title}
                        </h4>
                        <p className="mt-1 text-xs text-faint" style={{ fontFamily: "var(--font-mono)" }}>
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
