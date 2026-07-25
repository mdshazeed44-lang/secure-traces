import { useEffect, useState } from "react";

type TocItem = { id: string; text: string };

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: [0, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
    setActiveId(id);
  };

  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="relative">
      <div className="flex items-center gap-3">
        <span className="h-px w-6 bg-primary" />
        <p
          className="text-[10px] font-medium uppercase tracking-[0.24em] text-primary"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          On this page
        </p>
      </div>

      <ol className="relative mt-6 space-y-1 border-l border-hairline">
        {items.map((item, idx) => {
          const active = activeId === item.id;
          return (
            <li key={item.id} className="relative">
              {active && (
                <span
                  aria-hidden
                  className="absolute -left-px top-0 h-full w-[2px] bg-primary"
                />
              )}
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`group flex gap-3 py-2 pl-5 pr-2 text-[14px] leading-snug transition-all ${
                  active
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={`shrink-0 text-[11px] tabular-nums transition-colors ${
                    active ? "text-primary" : "text-faint"
                  }`}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-balance">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}