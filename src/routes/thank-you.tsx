import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_URL } from "../config/site";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Secure Traces" },
      { name: "description", content: "Thank you for reaching out to Secure Traces. Our team will be in touch shortly." },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/thank-you` }],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-surface px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <p className="section-marker mt-8">CONFIRMATION</p>
        <h1
          className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-foreground lg:text-5xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Thank you for reaching out
        </h1>
        <p className="mt-5 text-base text-muted-foreground lg:text-lg">
          We&apos;ve received your message and a member of our team will get
          back to you within one business day.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg"
          >
            Back to home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}