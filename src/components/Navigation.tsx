import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Sun, Moon } from "lucide-react";
import logoDark from "@/assets/logo-dark-text.png.asset.json";
import logoLight from "@/assets/logo.png.asset.json";
import capabilityPdf from "@/assets/capability-statement.pdf.asset.json";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/vision", label: "Vision" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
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
    ? isLightHero ? logoDark.url : logoLight.url
    : theme === "dark" ? logoLight.url : logoDark.url;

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
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm lg:text-[15px] font-medium transition-colors ${
                  isTransparent
                    ? isLightHero
                      ? currentPath === link.to
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                      : currentPath === link.to
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                    : currentPath === link.to
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {ThemeToggle}
            <a
              href={capabilityPdf.url}
              download="SecureTracesCapabilityStatement.pdf"
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                isTransparent
                  ? isLightHero
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-white text-slate-900 hover:bg-white/90"
                  : "bg-primary text-primary-foreground hover:bg-bright"
              }`}
            >
              Capability Statement
            </a>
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
            <img src={theme === "dark" ? logoLight.url : logoDark.url} alt="Secure Traces" className="h-10 w-auto" />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-2xl font-medium transition-colors ${
                  currentPath === link.to ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={capabilityPdf.url}
              download="SecureTracesCapabilityStatement.pdf"
              className="mt-4 bg-primary px-4 py-3 text-center text-lg font-medium text-primary-foreground"
            >
              Capability Statement
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
