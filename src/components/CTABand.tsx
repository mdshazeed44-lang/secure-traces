import { Link } from "@tanstack/react-router";

interface CTABandProps {
  heading?: string;
}

export function CTABand({ heading = "Discover solutions that keep your business secure." }: CTABandProps) {
  return (
    <section className="border-t border-hairline bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2
          className="text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {heading}
        </h2>
        <div className="mt-8">
          <Link
            to="/contact"
            className="inline-block bg-primary px-8 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-bright"
          >
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
