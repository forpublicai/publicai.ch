// Localized not-found page with site chrome and a link to the locale home.
// The build also emits noindex 404.html / 500.html / 503.html stubs for
// static hosting; those stub paths land on this catch-all too and render
// the generic error copy instead of the 404 copy.
import { useLocation } from "react-router";
import type { MetaFunction } from "react-router";
import { chromeStrings } from "~/lib/chrome-strings";
import { localeFromPath } from "~/lib/locale";
import { ErrorPage } from "~/components/layout/error-page";
import type { Locale } from "~/lib/config";

// Meta for the client-rendered 404: locale title (a11y — axe document-title).
export const meta: MetaFunction = ({ location }) => {
  const locale: Locale = localeFromPath(location.pathname);
  const copy = /\/(500|503)\.html$/.test(location.pathname) ? chromeStrings.error : chromeStrings.notFound;
  return [
    { title: `${copy.title[locale]} — Public AI Switzerland` },
    { name: "robots", content: "noindex" },
  ];
};

export default function NotFound() {
  const location = useLocation();
  const locale: Locale = localeFromPath(location.pathname);
  // Static error stubs (500.html, 503.html) render the generic error copy.
  const copy = /\/(500|503)\.html$/.test(location.pathname) ? chromeStrings.error : chromeStrings.notFound;

  return (
    <ErrorPage
      locale={locale}
      kicker={copy.kicker[locale]}
      title={copy.title[locale]}
      body={copy.body[locale]}
      home={copy.home[locale]}
    />
  );
}
