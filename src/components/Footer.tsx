import { Link } from "@tanstack/react-router";
import { Linkedin, Youtube, Twitter } from "lucide-react";
import logoLight from "@/assets/logo.png";
import capabilityPdf from "@/assets/capability-statement.pdf";

type FooterLink = {
  label: string;
  to: string;
  params?: Record<string, string>;
};
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/vision", label: "Vision" },
      { to: "/blog", label: "Blog" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { to: "/services", label: "Services" },
      { to: "/products", label: "Products" },
      { to: "/services/$slug", params: { slug: "cybersecurity" }, label: "Cybersecurity" },
      { to: "/services/$slug", params: { slug: "ai-solutions" }, label: "AI Governance" },
    ],
  },
  {
    title: "Industries",
    links: [
      { to: "/industries/$slug", params: { slug: "healthcare" }, label: "Healthcare" },
      { to: "/industries/$slug", params: { slug: "insurance" }, label: "Insurance" },
      { to: "/industries/$slug", params: { slug: "financial-services" }, label: "Financial Services" },
      { to: "/industries/$slug", params: { slug: "manufacturing" }, label: "Manufacturing" },
    ],
  },
];

const socials = [
  { href: "https://linkedin.com/company/secure-traces", icon: Linkedin, label: "LinkedIn" },
  { href: "https://youtube.com/@securetraces", icon: Youtube, label: "YouTube" },
  { href: "#", icon: Twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-[#050b1e] text-white">
      <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-8 lg:px-10">
        {/* Top: brand + link columns */}
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <img
              src={logoLight}
              alt="Secure Traces"
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Security-first technology that protects, modernizes, and scales
              enterprise environments.
            </p>
            <div className="mt-8 space-y-1.5 text-base text-white/60">
              <p className="text-white/80">270 Prospect Pl, Alpharetta, GA 30005</p>
              <a
                href="mailto:info@securetraces.com"
                className="block transition-colors hover:text-white"
              >
                info@securetraces.com
              </a>
              <a href="tel:6784595255" className="block transition-colors hover:text-white">
                678-459-5255
              </a>
            </div>
            <a
              href={capabilityPdf}
              download="SecureTracesCapabilityStatement.pdf"
              className="mt-6 inline-block rounded-lg border border-white/20 px-4 py-2 text-base font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white"
            >
              Capability Statement (PDF)
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
                  {col.title}
                </h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l, i) => (
                    <li key={`${l.label}-${i}`}>
                      <Link
                        to={l.to as string}
                        params={l.params as never}
                        className="text-base text-white/75 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row">
          <div className="flex flex-col gap-1 md:items-start">
            <p>© {new Date().getFullYear()} Secure Traces Inc. All rights reserved.</p>
            <p className="text-xs text-white/40">
              ISO 9001 certified · ISO/IEC 20000-1:2018 certified · NMSDC certified Minority Business Enterprise
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-white/55 transition-colors hover:text-white"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link to="/terms-conditions" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link to="/faq" className="transition-colors hover:text-white">
              FAQ
            </Link>
            <Link to="/sitemap" className="transition-colors hover:text-white">
              Sitemap
            </Link>
            <Link to="/help-support" className="transition-colors hover:text-white">
              Support
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
