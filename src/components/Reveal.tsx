import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "fade" | "scale";
  delay?: number;
  stagger?: boolean;
  as?: "div" | "section" | "ul" | "ol";
  style?: CSSProperties;
};

export function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  stagger = false,
  as: Tag = "div",
  style,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const base =
    variant === "fade" ? "reveal-fade" : variant === "scale" ? "reveal-scale" : "reveal";
  const cls = `${base} ${stagger ? "stagger" : ""} ${visible ? "in-view" : ""} ${className}`.trim();

  return (
    <Tag
      ref={ref as never}
      className={cls}
      style={{ animationDelay: delay ? `${delay}ms` : undefined, ...style }}
    >
      {children}
    </Tag>
  );
}