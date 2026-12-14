// ErrorPage: localized error body shared by the 404 catch-all route
// (app/routes/not-found.tsx) and the root ErrorBoundary (uncaught runtime
// errors) and the static error stubs (404.html / 500.html / 503.html, which
// the client router lands on the catch-all).
import { localeHome } from "~/lib/locale";
import type { Locale } from "~/lib/config";

export function ErrorPage({
  locale,
  kicker,
  title,
  body,
  home,
}: {
  locale: Locale;
  kicker: string;
  title: string;
  body: string;
  home: string;
}) {
  return (
    <div className="page-column page-section">
      <p className="block-heading">{kicker}</p>
      <h1 className="page-heading">{title}</h1>
      <p className="mt-4 text-muted-foreground">{body}</p>
      <div className="mt-6">
        <a href={localeHome(locale)} className="pill pill--primary">
          {home}
        </a>
      </div>
    </div>
  );
}
