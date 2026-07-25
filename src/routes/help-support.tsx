import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Mail, LifeBuoy, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SITE_URL } from "../config/site";

export const Route = createFileRoute("/help-support")({
  head: () => ({
    meta: [
      { title: "Help & Support | Secure Traces" },
      { name: "description", content: "Get responsive, security-first support from Secure Traces. Call 678-459-5255 or email info@securetraces.com." },
      { property: "og:title", content: "Help & Support | Secure Traces" },
      { property: "og:description", content: "Get responsive, security-first support from Secure Traces." },
      { property: "og:url", content: `${SITE_URL}/help-support` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/help-support` }],
  }),
  component: HelpSupportPage,
});

function HelpSupportPage() {
  return (
    <div>
      <section className="bg-surface pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <p className="section-marker">SUPPORT</p>
          <h1
            className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-6xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Help &amp; Support
          </h1>
          <p className="mt-6 max-w-3xl text-base text-muted-foreground lg:text-lg">
            Support at Secure Traces goes beyond answering questions. We help
            organizations navigate cybersecurity challenges, technology issues,
            and operational concerns with practical guidance tailored to their
            environment.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1480px] gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:text-lg">
              <p>
                Whether you need assistance with secure cloud solutions, Oracle
                platforms, enterprise IT services, or cybersecurity-related
                concerns, our team is here to help you move forward with clarity
                and confidence. We focus on solutions that are secure, scalable,
                and aligned with real business needs.
              </p>
              <p>
                If you are reaching out about a service request, technical
                issue, or general inquiry, please include as much detail as
                possible so our team can respond efficiently. Clear information
                about the issue, impacted systems, and urgency helps us provide
                faster and more effective support.
              </p>
              <p>
                For direct assistance, contact Secure Traces by phone or email.
                We are committed to delivering responsive, security-first
                support that helps protect your operations and keep your
                business moving.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="space-y-4">
              <a
                href="tel:6784595255"
                className="group flex items-start gap-4 border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-faint" style={{ fontFamily: "var(--font-mono)" }}>Phone</p>
                  <p className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">678-459-5255</p>
                  <p className="mt-1 text-sm text-muted-foreground">Mon – Fri, 9am – 6pm EST</p>
                </div>
              </a>
              <a
                href="mailto:info@securetraces.com"
                className="group flex items-start gap-4 border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-faint" style={{ fontFamily: "var(--font-mono)" }}>Email</p>
                  <p className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">info@securetraces.com</p>
                  <p className="mt-1 text-sm text-muted-foreground">Response within one business day</p>
                </div>
              </a>
              <Link
                to="/contact"
                className="group flex items-start gap-4 border border-primary/40 bg-primary/5 p-6 transition-all hover:-translate-y-0.5 hover:border-primary"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <LifeBuoy className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-primary" style={{ fontFamily: "var(--font-mono)" }}>Open a Request</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">Submit a support inquiry</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Go to contact form <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-hairline bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <p className="section-marker">WHAT TO INCLUDE</p>
          <h2
            className="mt-4 max-w-3xl text-2xl font-semibold leading-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Help us help you faster
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Impacted systems", body: "The environments, applications, or data affected — including any relevant identifiers." },
              { icon: Clock, title: "Urgency & timing", body: "When the issue started, whether it is ongoing, and how it is affecting operations." },
              { icon: LifeBuoy, title: "Context & details", body: "Steps taken so far, error messages, and any recent changes that may be related." },
            ].map((item) => (
              <div key={item.title} className="border border-hairline bg-background p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
