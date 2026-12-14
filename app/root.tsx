// Application root layout: renders the document shell, config-driven
// header/footer chrome, and the active route. Global CSS is imported as a
// side-effect module (the Framework-mode pattern; see RR styling docs) so it
// works identically in dev (style injection) and in prerendered builds.
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation } from "react-router";
import { Header } from "~/components/layout/header";
import { Footer } from "~/components/layout/footer";
import { ErrorPage } from "~/components/layout/error-page";
import { chromeStrings } from "~/lib/chrome-strings";
import { localeFromPath } from "~/lib/locale";
import type { LinksFunction } from "react-router";
import "~/styles/global.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
];

export default function Root() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// Generic error boundary: uncaught runtime errors render the localized
// error page (with full chrome) instead of the framework default. Route
// error responses with status 404 keep the 404 copy.
export function ErrorBoundary({ error }: { error: unknown }) {
  const locale = localeFromPath(useLocation().pathname);
  const copy = isRouteErrorResponse(error) && error.status === 404 ? chromeStrings.notFound : chromeStrings.error;
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <title>{`${copy.title[locale]} — Public AI Switzerland`}</title>
        <Links />
      </head>
      <body>
        <Header />
        <main>
          <ErrorPage
            locale={locale}
            kicker={copy.kicker[locale]}
            title={copy.title[locale]}
            body={copy.body[locale]}
            home={copy.home[locale]}
          />
        </main>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}