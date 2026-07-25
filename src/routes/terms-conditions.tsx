import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "../config/site";

export const Route = createFileRoute("/terms-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Secure Traces" },
      { name: "description", content: "The terms and conditions governing the use of the Secure Traces website and services." },
      { property: "og:title", content: "Terms & Conditions | Secure Traces" },
      { property: "og:description", content: "The terms and conditions governing the use of the Secure Traces website." },
      { property: "og:url", content: `${SITE_URL}/terms-conditions` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms-conditions` }],
  }),
  component: TermsPage,
});

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Conditions of use",
    body: [
      "By using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to stop using the website accordingly. Secure Traces only grants use and access of this website, its products, and its services to those who have accepted its terms.",
    ],
  },
  {
    heading: "Privacy policy",
    body: [
      "Before you continue using our website, we advise you to read our privacy policy regarding our user data collection. It will help you better understand our practices.",
    ],
  },
  {
    heading: "Age restriction",
    body: [
      "You must be at least 18 (eighteen) years of age before you can use this website. By using this website, you warrant that you are at least 18 years of age and you may legally adhere to this Agreement. Secure Traces assumes no responsibility for liabilities related to age misrepresentation.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "You agree that all materials, products, and services provided on this website are the property of Secure Traces, its affiliates, directors, officers, employees, agents, suppliers, or licensors including all copyrights, trade secrets, trademarks, patents, and other intellectual property. You also agree that you will not reproduce or redistribute Secure Traces's intellectual property in any way, including electronic, digital, or new trademark registrations.",
      "You grant Secure Traces a royalty-free and non-exclusive license to display, use, copy, transmit, and broadcast the content you upload and publish. For issues regarding intellectual property claims, you should contact the company in order to come to an agreement.",
    ],
  },
  {
    heading: "User accounts",
    body: [
      "As a user of this website, you may be asked to register with us and provide private information. You are responsible for ensuring the accuracy of this information, and you are responsible for maintaining the safety and security of your identifying information. You are also responsible for all activities that occur under your account or password.",
      "If you think there are any possible issues regarding the security of your account on the website, inform us immediately so we may address them accordingly.",
      "We reserve all rights to terminate accounts, edit or remove content, and cancel orders at our sole discretion.",
    ],
  },
  {
    heading: "Applicable law",
    body: [
      "By using this website, you agree that the laws of the State of Georgia, without regard to principles of conflict laws, will govern these terms and conditions, or any dispute of any sort that might come between Secure Traces and you, or its business partners and associates.",
    ],
  },
  {
    heading: "Disputes",
    body: [
      "Any dispute related in any way to your use of this website or to products you purchase from us shall be arbitrated by state or federal court in Georgia and you consent to exclusive jurisdiction and venue of such courts.",
    ],
  },
  {
    heading: "Indemnification",
    body: [
      "You agree to indemnify Secure Traces and its affiliates and hold Secure Traces harmless against legal claims and demands that may arise from your use or misuse of our services. We reserve the right to select our own legal counsel.",
    ],
  },
  {
    heading: "Limitation on liability",
    body: [
      "Secure Traces is not liable for any damages that may occur to you as a result of your misuse of our website.",
      "Secure Traces reserves the right to edit, modify, and change this Agreement at any time. We shall let our users know of these changes through electronic mail. This Agreement is an understanding between Secure Traces and the user, and this supersedes and replaces all prior agreements regarding the use of this website.",
    ],
  },
];

function TermsPage() {
  return (
    <div>
      <section className="bg-surface pt-32 pb-14 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <p className="section-marker">LEGAL</p>
          <h1
            className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-6xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="mt-6 max-w-3xl text-base text-muted-foreground lg:text-lg">
            Please read these terms and conditions carefully before using the
            Secure Traces website (
            <a href="https://www.securetraces.com" className="text-primary hover:text-bright">
              https://www.securetraces.com
            </a>
            ) operated by Secure Traces ("us", "we", "our").
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-6 lg:grid-cols-[240px_1fr] lg:gap-16 lg:px-8">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-faint" style={{ fontFamily: "var(--font-mono)" }}>
              On this page
            </p>
            <ul className="mt-4 space-y-2">
              {sections.map((s) => (
                <li key={s.heading}>
                  <a
                    href={`#${slugify(s.heading)}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="min-w-0 space-y-12">
            {sections.map((s) => (
              <div key={s.heading} id={slugify(s.heading)} className="scroll-mt-32">
                <h2
                  className="text-2xl font-semibold text-foreground lg:text-3xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {s.heading}
                </h2>
                <div className="mt-4 h-0.5 w-12 bg-primary" />
                <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            <p className="border-t border-hairline pt-8 text-xs uppercase tracking-wider text-faint" style={{ fontFamily: "var(--font-mono)" }}>
              &copy; {new Date().getFullYear()} Secure Traces Inc. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
