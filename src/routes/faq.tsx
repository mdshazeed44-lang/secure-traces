import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";
import { CTABand } from "../components/CTABand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqPageGroups } from "@/data/faqs";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/faq`;
const TITLE = "Frequently Asked Questions | Secure Traces";
const DESCRIPTION =
  "Answers to the most common questions about Secure Traces — cybersecurity, agentic AI, Oracle Cloud, OT security, healthcare, insurance, and how we engage with clients.";

export const Route = createFileRoute("/faq")({
  head: () => {
    const all = faqPageGroups.flatMap((g) => g.items);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      name: TITLE,
      url: URL,
      mainEntity: all.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    };
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: URL },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: TITLE },
        { name: "twitter:description", content: DESCRIPTION },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(jsonLd) },
      ],
    };
  },
  component: FAQPage,
});

function FAQPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-hairline bg-surface/40 pt-24 pb-14 lg:pt-28 lg:pb-16">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
          <Reveal>
            <p className="section-marker">FAQ</p>
          </Reveal>
          <Reveal delay={100}>
            <h1
              className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Frequently asked questions
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              Straight answers about our services, industries, engagement
              models, and how Secure Traces builds and operates secure,
              AI-driven enterprise systems.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8 space-y-16 lg:space-y-20">
          {faqPageGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 60}>
              <div>
                <h2
                  className="text-2xl font-semibold tracking-tight text-foreground lg:text-3xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {group.title}
                </h2>
                <div className="mt-3 h-px w-12 bg-primary/60" />
                <Accordion type="single" collapsible className="mt-6 w-full">
                  {group.items.map((it, i) => (
                    <AccordionItem
                      key={i}
                      value={`${gi}-${i}`}
                      className="border-b border-hairline"
                    >
                      <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline lg:text-lg">
                        {it.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground lg:text-[15px]">
                        {it.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand heading="Still have questions? Talk to a Secure Traces expert." />
    </div>
  );
}