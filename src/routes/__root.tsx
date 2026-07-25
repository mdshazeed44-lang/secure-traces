import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ThemeProvider } from "../components/ThemeProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SITE_URL, SITE_NAME, ORG_LOGO } from "../config/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Secure Traces | Cybersecurity-First Enterprise Technology" },
      { name: "description", content: "Security-first technology that protects, modernizes, and scales enterprise environments. Cybersecurity, AI, cloud, Oracle, and OT solutions." },
      { name: "author", content: "Secure Traces" },
      { property: "og:title", content: "Secure Traces | Cybersecurity-First Enterprise Technology" },
      { property: "og:description", content: "Security-first technology that protects, modernizes, and scales enterprise environments. Cybersecurity, AI, cloud, Oracle, and OT solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Secure Traces | Cybersecurity-First Enterprise Technology" },
      { name: "twitter:description", content: "Security-first technology that protects, modernizes, and scales enterprise environments. Cybersecurity, AI, cloud, Oracle, and OT solutions." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/dfc5320b-8f35-4ce2-aeee-f96ed4dc73e4/id-preview-a8dfaa09--e9e2ca89-1a46-4de3-9a07-393505b110be.lovable.app-1782713609288.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/dfc5320b-8f35-4ce2-aeee-f96ed4dc73e4/id-preview-a8dfaa09--e9e2ca89-1a46-4de3-9a07-393505b110be.lovable.app-1782713609288.png" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          legalName: "Secure Traces Inc.",
          url: SITE_URL,
          logo: ORG_LOGO,
          foundingDate: "2017",
          email: "info@securetraces.com",
          telephone: "+1-678-459-5255",
          description:
            "Security-first technology that protects, modernizes, and scales enterprise environments. Cybersecurity, AI, cloud, Oracle, and OT solutions.",
          areaServed: ["US", "AE", "IN"],
          knowsAbout: [
            "Cybersecurity",
            "Security Operations Center",
            "Agentic AI",
            "Oracle Cloud Infrastructure",
            "Oracle ERP",
            "OT Security",
            "ICS/SCADA Security",
            "HIPAA Compliance",
            "GxP Compliance",
            "Property and Casualty Insurance Technology",
          ],
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              name: "ISO 9001",
              credentialCategory: "certification",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "ISO/IEC 20000-1:2018",
              credentialCategory: "certification",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "NMSDC Certification",
              credentialCategory: "certification",
            },
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: "270 Prospect Pl",
            addressLocality: "Alpharetta",
            addressRegion: "GA",
            postalCode: "30005",
            addressCountry: "US",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+1-678-459-5255",
            email: "info@securetraces.com",
            contactType: "customer service",
          },
          sameAs: [
            "https://linkedin.com/company/secure-traces",
            "https://youtube.com/@securetraces",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Navigation />
        <Breadcrumbs />
        <main>
          <Outlet />
        </main>
        <Footer />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
