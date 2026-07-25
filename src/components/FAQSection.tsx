import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";
import type { FAQ } from "@/data/faqs";

type Props = {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items: FAQ[];
  /** When true, render the FAQPage JSON-LD script alongside. */
  jsonLd?: boolean;
};

export function FAQSection({
  eyebrow = "FAQ",
  heading = "Frequently asked questions",
  intro,
  items,
  jsonLd = true,
}: Props) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

  return (
    <section className="border-t border-hairline bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <Reveal>
          <p className="section-marker">{eyebrow}</p>
          <h2
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {heading}
          </h2>
          {intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          )}
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="mt-10 w-full">
            {items.map((it, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-hairline"
              >
                <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline lg:text-lg">
                  {it.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground lg:text-[15px]">
                  {it.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      )}
    </section>
  );
}