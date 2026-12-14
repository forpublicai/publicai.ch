// StatutesGate (MDX-callable): displays the cooperative's statutes (sourced
// live from content/legal/statutes.mdx) inside a keyboard-scrollable window
// with an explicit agreement checkbox. Its children (e.g. <RaiseNowEmbed />)
// only mount once the visitor checks the agreement box.
"use client";

import { useId, useState, type ReactNode } from "react";
import { useLocation } from "react-router";
import { chromeStrings } from "~/lib/chrome-strings";
import { localeFromPath, localeHref } from "~/lib/locale";
import { useMdxPageSection } from "~/lib/mdx-page-modules-context";

export function StatutesGate({ children }: { children?: ReactNode }) {
  const locale = localeFromPath(useLocation().pathname);
  const [agreed, setAgreed] = useState(false);
  const checkboxId = useId();
  const hintId = useId();
  const t = chromeStrings.statutesGate;

  const LocaleStatutes = useMdxPageSection("statutes", locale);
  const GermanStatutes = useMdxPageSection("statutes", "de");
  const showGermanOriginal = locale !== "de" && GermanStatutes !== null;

  return (
    <div className="statutes-gate-wrapper">
      <div className="statutes-gate">
        <div className="statutes-gate__header">
          <span className="statutes-gate__title">{t.title[locale]}</span>
          <a
            className="statutes-gate__open"
            href={localeHref("/statutes", locale)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.openFullPage[locale]} ↗
          </a>
        </div>

        <div
          className="statutes-gate__scroll"
          role="region"
          tabIndex={0}
          aria-label={t.scrollRegionLabel[locale]}
        >
          {LocaleStatutes ? <LocaleStatutes /> : null}
          {showGermanOriginal ? (
            <div className="statutes-gate__original" lang="de">
              <p className="statutes-gate__original-heading" lang={locale}>
                {t.bindingGermanHeading[locale]}
              </p>
              <GermanStatutes />
            </div>
          ) : null}
        </div>

        <div className="statutes-gate__consent">
          <div className="statutes-gate__checkbox-row">
            <input
              id={checkboxId}
              type="checkbox"
              className="statutes-gate__input"
              checked={agreed}
              onChange={(event) => setAgreed(event.currentTarget.checked)}
              aria-describedby={!agreed ? hintId : undefined}
            />
            <label htmlFor={checkboxId} className="statutes-gate__label">
              {t.checkboxLabel[locale]}
            </label>
          </div>
          {!agreed ? (
            <p id={hintId} className="statutes-gate__hint">
              {t.hint[locale]}
            </p>
          ) : null}
        </div>
      </div>

      {agreed ? <div className="statutes-gate__payment">{children}</div> : null}
    </div>
  );
}
