// RaiseNowEmbed (MDX-callable): the RaiseNow solution embed (share-purchase
// form) supplied by finance. Renders the container div full content width
// and loads the official @raisenow/solution-embed module from the jsDelivr
// CDN exactly once per page load, then renders the solution into the div.
// The form's initial language comes from the solution URL's `lng` parameter;
// it follows the site locale via RNW_LANG_BY_LOCALE. The mwssr solution
// currently ships de/en only, so non-German locales fall back to English —
// extend the map when more languages are enabled in RaiseNow Hub.
"use client";

import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { localeFromPath } from "~/lib/locale";
import type { Locale } from "~/lib/config";

const CONTAINER_ID = "rnw-solution-embed-mwssr";
const SCRIPT_ID = "rnw-solution-embed-script";
const CDN_URL = "https://cdn.jsdelivr.net/npm/@raisenow/solution-embed@1/dist/index.js";

// Site locale → RaiseNow `lng` parameter (form languages available on the
// mwssr solution today: de, en).
const RNW_LANG_BY_LOCALE: Record<Locale, string> = {
  de: "de",
  en: "en",
  fr: "en",
  it: "en",
  rm: "en",
};

type SolutionEmbedModule = {
  SolutionEmbed: {
    render: (selector: string, options: { url: string; info: boolean }) => void;
  };
};

declare global {
  interface Window {
    SolutionEmbed?: SolutionEmbedModule["SolutionEmbed"];
  }
}

export function RaiseNowEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const locale = localeFromPath(useLocation().pathname);
  const solutionUrl = `https://pay.raisenow.io/mwssr?lng=${RNW_LANG_BY_LOCALE[locale]}`;

  useEffect(() => {
    const render = (): void => {
      if (containerRef.current) containerRef.current.innerHTML = "";
      window.SolutionEmbed?.render(`#${CONTAINER_ID}`, { url: solutionUrl, info: false });
    };
    if (window.SolutionEmbed) {
      render();
      return;
    }
    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.type = "module";
      script.id = SCRIPT_ID;
      script.textContent = [
        `import { SolutionEmbed } from ${JSON.stringify(CDN_URL)};`,
        `window.SolutionEmbed = SolutionEmbed;`,
        `window.dispatchEvent(new Event("rnw-solution-embed-ready"));`,
      ].join("\n");
      document.body.appendChild(script);
    }
    const onReady = (): void => render();
    window.addEventListener("rnw-solution-embed-ready", onReady, { once: true });
    return () => window.removeEventListener("rnw-solution-embed-ready", onReady);
  }, [solutionUrl]);

  return <div id={CONTAINER_ID} ref={containerRef} className="raisenow-embed" />;
}
