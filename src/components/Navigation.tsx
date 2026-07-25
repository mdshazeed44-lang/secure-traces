import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import logoDark from "@/assets/logo-dark-text.png";
import logoLight from "@/assets/logo.png";
import { useTheme } from "./ThemeProvider";
import { services } from "@/data/services";

type NavChild = { to: string; label: string; hash?: string };
type NavLink = { to: string; label: string; children?: NavChild[] };

const serviceChildren: NavChild[] = services.map((s) => ({
  to: `/services/${s.slug}`,
  label: s.name,
}));

const productChildren: NavChild[] = [
  { to: "/products", hash: "ai-code-review", label: "AI-Driven Code Review" },
  { to: "/products", hash: "attack-surface", label: "Continuous Attack Surface Management" },
  { to: "/products", hash: "soc-automation", label: "Agentic AI SOC Automation" },
];

const insightsChildren: NavChild[] = [
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About Us" },
  { to: "/vision", label: "Vision" },
];

const navLinks: NavLink[] = [
  { to: "/services", label: "Services", children: serviceChildren },
  { to: "/products", label: "Products", children: productChildren },
  { to: "/blog", label: "Insights", children: insightsChildren },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isHome = currentPath === "/";
  // Header is transparent over the home hero in both themes
  const isTransparent = !scrolled && isHome;
  const isLightHero = isTransparent && theme === "light";
  const bgClass = scrolled || !isHome
    ? "bg-surface/95 backdrop-blur-md border-b border-hairline"
    : isTransparent
      ? "bg-transparent"
      : "bg-surface/80 backdrop-blur-md border-b border-hairline";

  // Over transparent hero: dark theme needs the light-text logo, light theme needs the dark-text logo
  const logoSrc = isTransparent
    ? isLightHero ? logoDark : logoLight
    : theme === "dark" ? logoLight : logoDark;

  const ThemeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
        isTransparent
          ? isLightHero
            ? "border-foreground/20 text-foreground hover:bg-foreground/5"
            : "border-white/30 text-white hover:bg-white/10"
          : "border-hairline text-foreground hover:bg-muted"
      }`}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass}`}
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between px-6 py-4 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2"
            aria-label="Secure Traces home"
          >
            <img src={logoSrc} alt="Secure Traces" className="h-14 w-auto" />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex lg:gap-8">
            {navLinks.map((link) => {
              const active =
                currentPath === link.to ||
                (link.children && currentPath.startsWith(link.to + "/"));
              const linkColor = isTransparent
                ? isLightHero
                  ? active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                  : active
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                : active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-primary";

              if (!link.children) {
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-[17px] lg:text-[19px] font-medium transition-colors ${linkColor}`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div key={link.to} className="group relative">
                  <Link
                    to={link.to}
                    className={`inline-flex items-center gap-1 text-[17px] lg:text-[19px] font-medium transition-colors ${linkColor}`}
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-xl border border-hairline bg-surface/95 shadow-xl backdrop-blur-md">
                      <ul className="py-2">
                        {link.children.map((child) => {
                          const href = child.hash ? `${child.to}#${child.hash}` : child.to;
                          return (
                            <li key={href}>
                              <a
                                href={href}
                                className="block px-4 py-2.5 text-base text-foreground/85 hover:bg-muted hover:text-primary transition-colors"
                              >
                                {child.label}
                              </a>
                            </li>
                          );
                        })}
                        <li className="mt-1 border-t border-hairline">
                          <Link
                            to={link.to}
                            className="block px-4 py-2.5 text-base font-medium text-primary hover:bg-muted transition-colors"
                          >
                            View all {link.label.toLowerCase()} →
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {ThemeToggle}
            <Link
              to="/contact"
              className={`px-5 py-2 text-base font-medium transition-colors ${
                isTransparent
                  ? isLightHero
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-white text-slate-900 hover:bg-white/90"
                  : "bg-primary text-primary-foreground hover:bg-bright"
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            {ThemeToggle}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className={`h-6 w-6 ${isTransparent && !isLightHero ? "text-white" : "text-foreground"}`} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-background flex flex-col">
          <div className="flex items-center justify-between px-6 py-4">
            <img src={theme === "dark" ? logoLight : logoDark} alt="Secure Traces" className="h-10 w-auto" />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-4 px-6 py-8 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = currentPath === link.to;
              if (!link.children) {
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-2xl font-medium transition-colors ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }
              const expanded = mobileExpanded === link.to;
              return (
                <div key={link.to} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.to}
                      className={`text-2xl font-medium transition-colors ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : link.to)}
                      aria-label={`Toggle ${link.label} submenu`}
                      className="p-2 text-foreground"
                    >
                      <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  {expanded && (
                    <ul className="mt-2 flex flex-col gap-2 border-l border-hairline pl-4">
                      {link.children.map((child) => {
                        const href = child.hash ? `${child.to}#${child.hash}` : child.to;
                        return (
                          <li key={href}>
                            <a
                              href={href}
                              className="block py-1 text-base text-muted-foreground hover:text-primary"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
            <Link
              to="/contact"
              className="mt-4 bg-primary px-4 py-3 text-center text-lg font-medium text-primary-foreground"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
