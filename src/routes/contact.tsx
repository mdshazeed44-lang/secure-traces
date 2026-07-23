import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Linkedin, Youtube, Phone, Mail, MapPin, ArrowRight, ShieldCheck, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Secure Traces" },
      { name: "description", content: "Request a secure consultation. Call 678-459-5255 or email info@securetraces.com." },
      { property: "og:title", content: "Contact | Secure Traces" },
      { property: "og:description", content: "Request a secure consultation. Call 678-459-5255 or email info@securetraces.com." },
      { property: "og:url", content: "https://securetraces.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://securetraces.lovable.app/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Secure Traces",
          url: "https://securetraces.lovable.app/contact",
          telephone: "+1-678-459-5255",
          email: "info@securetraces.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "270 Prospect Pl",
            addressLocality: "Alpharetta",
            addressRegion: "GA",
            postalCode: "30005",
            addressCountry: "US",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "18:00",
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

const industries = [
  "Healthcare/Hospitals",
  "PBM/Pharmacy Benefits",
  "P&C Insurance",
  "FinTech/Banking",
  "Life Sciences/Pharma",
  "Critical Infrastructure/OT",
  "Technology/SaaS",
  "Other",
];

const contactCards = [
  {
    icon: Phone,
    label: "Call Us",
    value: "678-459-5255",
    href: "tel:678-459-5255",
    sub: "Mon – Fri, 9am – 6pm EST",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@securetraces.com",
    href: "mailto:info@securetraces.com",
    sub: "We reply within one business day",
  },
  {
    icon: MapPin,
    label: "Visit Office",
    value: "270 Prospect Pl, Alpharetta",
    href: "https://maps.google.com/?q=270+Prospect+Pl+Alpharetta+GA+30005",
    sub: "Alpharetta, GA 30005, USA",
  },
];

const trustPoints = [
  { icon: ShieldCheck, label: "Secure, confidential intake" },
  { icon: Clock, label: "Reply within 1 business day" },
  { icon: CheckCircle2, label: "Expert-led discovery call" },
];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    phone: "",
    company: "",
    role: "",
    industry: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-background">

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-hairline bg-surface pt-32 pb-20 lg:pt-44 lg:pb-28">
        {/* Decorative glows + grid */}
        <div className="pointer-events-none absolute -top-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="text-base font-semibold tracking-[0.2em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                  CONTACT US
                </span>
              </div>

              <h1
                className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-6xl xl:text-7xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get a free quote{" "}
                <span className="bg-gradient-to-r from-primary to-bright bg-clip-text text-transparent">today.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Your safety is our priority — request a secure consultation with our
                cybersecurity and enterprise IT experts.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#form"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-primary/50"
                >
                  Send a message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="tel:678-459-5255"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  678-459-5255
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {trustPoints.map((p) => (
                  <div key={p.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <p.icon className="h-4 w-4 text-primary" />
                    {p.label}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="space-y-4">
                {contactCards.map((c, i) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-hairline bg-background p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold uppercase tracking-[0.18em] text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                        {c.label}
                      </p>
                      <p className="mt-1 truncate text-base font-semibold text-foreground">{c.value}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{c.sub}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section id="form" className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Form */}
            <Reveal className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-hairline bg-surface p-6 shadow-xl lg:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative">
                  <p className="section-marker">SEND US A MESSAGE</p>
                  <h2
                    className="mt-3 text-2xl font-semibold text-foreground lg:text-3xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Tell us about your security needs.
                  </h2>

                  {submitted ? (
                    <div className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <p className="mt-4 text-lg font-semibold text-foreground">Thank you for reaching out!</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        A Secure Traces specialist will be in touch within one business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="First Name" required name="firstName" value={formData.firstName} onChange={handleChange} />
                        <Field label="Last Name" required name="lastName" value={formData.lastName} onChange={handleChange} />
                      </div>
                      <Field label="Work Email" required type="email" name="workEmail" value={formData.workEmail} onChange={handleChange} />
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
                        <Field label="Company" name="company" value={formData.company} onChange={handleChange} />
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Your Role" name="role" value={formData.role} onChange={handleChange} />
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Industry
                          </label>
                          <select
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className="mt-2 w-full rounded-lg border border-hairline bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                          >
                            <option value="">Select industry</option>
                            {industries.map((ind) => (
                              <option key={ind} value={ind}>
                                {ind}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          Message <span className="text-primary">*</span>
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us what you're trying to protect or solve..."
                          className="mt-2 w-full rounded-lg border border-hairline bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-primary/50"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      <p className="text-center text-xs text-muted-foreground">
                        By submitting, you agree to be contacted by our team about your inquiry.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Sidebar: Office card + Map + Social */}
            <Reveal delay={120} className="lg:col-span-5">
              <div className="space-y-6">
                <div className="rounded-3xl border border-hairline bg-surface p-8">
                  <p className="section-marker">OUR OFFICE</p>
                  <h3
                    className="mt-3 text-xl font-semibold text-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Alpharetta, Georgia
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    270 Prospect Pl, Alpharetta, GA 30005, USA
                  </p>
                  <a
                    href="https://maps.google.com/?q=270+Prospect+Pl+Alpharetta+GA+30005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Get directions <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="overflow-hidden rounded-3xl border border-hairline shadow-xl">
                  <iframe
                    title="Secure Traces office location"
                    src="https://www.google.com/maps?q=270+Prospect+Pl+Alpharetta+GA+30005&output=embed"
                    width="100%"
                    height="320"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full"
                  />
                </div>

                <div className="rounded-3xl border border-hairline bg-surface p-8">
                  <p className="section-marker">FOLLOW US</p>
                  <div className="mt-4 flex gap-3">
                    <a
                      href="https://linkedin.com/company/secure-traces"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-background text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="https://youtube.com/@securetraces"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-background text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                    >
                      <Youtube className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  required,
  type = "text",
  name,
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-lg border border-hairline bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
