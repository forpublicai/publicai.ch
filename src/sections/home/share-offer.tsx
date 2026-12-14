// ShareOffer home section: price and benefits, with the CTA linking to the
// payment page (/members, RaiseNow embed) where the share purchase happens.
import type { Locale } from "~/lib/config";
import { localeHref } from "~/lib/locale";

const KICKER: Record<Locale, string> = {
  de: "Mitbesitzen",
  en: "Co-ownership",
  fr: "Copropriété",
  it: "Comproprietà",
  rm: "Cumproprietad",
};

const HEADING: Record<Locale, string> = {
  de: "Mitglied werden",
  en: "Become a member",
  fr: "Devenir membre",
  it: "Diventa socia o socio",
  rm: "Daventa commember",
};

const LEAD_JOINING: Record<Locale, string> = {
  de: "Jedes Mitglied übernimmt zwei Anteilscheine à CHF 50.– (insgesamt CHF 100.–) und wird damit für die Dauer der Mitgliedschaft Miteigentümer:in der Genossenschaft.",
  en: "Each member takes two shares of CHF 50.– each (CHF 100.– in total) and thereby becomes a co-owner of the cooperative for the duration of their membership.",
  fr: "Chaque membre souscrit deux parts de CHF 50.– chacune (CHF 100.– au total) et devient ainsi copropriétaire de la coopérative pour la durée de son adhésion.",
  it: "Ogni socio sottoscrive due quote da CHF 50.– ciascuna (CHF 100.– in totale) e diventa così comproprietario della cooperativa per tutta la durata dell'adesione.",
  rm: "Mintga commember surpiglia duas quotas socialas da CHF 50.– mintgina (ensemen CHF 100.–) e daventa uschia cumproprietari da la cooperativa per la durada da sia commembranza.",
};

const LEAD_YEAR_TWO: Record<Locale, string> = {
  de: "Ab dem zweiten Jahr der Mitgliedschaft zahlen Mitglieder einen jährlichen Beitrag in unseren Research- & Development-Fonds. Die Generalversammlung legt den Betrag fest, mindestens CHF 50.– pro Jahr.",
  en: "From the second year of membership onwards, members pay an annual contribution into our Research & Development Fund. The General Assembly sets the amount, which is at least CHF 50.– per year.",
  fr: "Dès la deuxième année d'adhésion, les membres versent une contribution annuelle à notre Fonds de recherche et développement. L'Assemblée générale fixe le montant, qui est d'au moins CHF 50.– par an.",
  it: "Dal secondo anno di adesione, i soci versano un contributo annuo al nostro Fondo di ricerca e sviluppo. L'Assemblea generale fissa l'importo, che è di almeno CHF 50.– all'anno.",
  rm: "Dal segund onn da commembranza aunc pagajan commembers ina contribuziun annuala en nus fond da perschcherche e svilup (R&D). L'assamblea generala fixa il pajament, ch'è almain CHF 50.– per onn.",
};

const CARD_LABEL_ON_JOIN: Record<Locale, string> = {
  de: "Bei Beitritt",
  en: "On joining",
  fr: "À l'adhésion",
  it: "All'adesione",
  rm: "Bi l'entrada",
};

const PRICE: Record<Locale, string> = {
  de: "CHF 100.–",
  en: "CHF 100.–",
  fr: "CHF 100.–",
  it: "CHF 100.–",
  rm: "CHF 100.–",
};

const PRICE_NOTE: Record<Locale, string> = {
  de: "einmalig · 2 Anteilscheine à CHF 50.– für Privatpersonen",
  en: "one-time · 2 shares of CHF 50.– for individuals",
  fr: "une seule fois · 2 parts de CHF 50.– pour les particuliers",
  it: "una tantum · 2 quote da CHF 50.– per i privati",
  rm: "ina giada · 2 quotas da CHF 50.– per persunas privatas",
};

const CARD_LABEL_YEAR_TWO: Record<Locale, string> = {
  de: "Ab dem zweiten Jahr",
  en: "From year two",
  fr: "Dès la deuxième année",
  it: "Dal secondo anno",
  rm: "Dal segund onn",
};

const PRICE_YEAR_TWO: Record<Locale, string> = {
  de: "+ CHF 50.– / Jahr",
  en: "+ CHF 50.– / year",
  fr: "+ CHF 50.– / an",
  it: "+ CHF 50.– / anno",
  rm: "+ CHF 50.– / onn",
};

const PRICE_NOTE_YEAR_TWO: Record<Locale, string> = {
  de: "jährlicher R&D-Fonds-Beitrag, Betrag von der Generalversammlung festgelegt (mindestens CHF 50.–)",
  en: "annual R&D Fund contribution, amount set by the General Assembly (minimum CHF 50.–)",
  fr: "contribution annuelle au Fonds R&D, montant fixé par l'Assemblée générale (minimum CHF 50.–)",
  it: "contributo annuo al Fondo R&D, importo fissato dall'Assemblea generale (minimo CHF 50.–)",
  rm: "contribuziun annuala al fond R&D, pajament fixà da l'assamblea generala (almain CHF 50.–)",
};

const CTA: Record<Locale, string> = {
  de: "Mitglied werden",
  en: "Become a member",
  fr: "Devenir membre",
  it: "Diventa socia o socio",
  rm: "Daventa commember",
};

const BENEFITS_FULL: Record<Locale, { strong?: string; strongAfter?: string; body: string }[]> = {
  de: [
    { strong: "Mitbestimmung", body: ", eine Person, eine Stimme" },
    { body: "Überschüsse werden ", strong: "reinvestiert", strongAfter: ", nicht ausgeschüttet" },
    { body: "Mitgliedschaftszertifikat" },
  ],
  en: [
    { strong: "Co-determination", body: ", one person, one vote" },
    { body: "Surpluses are ", strong: "reinvested", strongAfter: ", not paid out" },
    { body: "Membership certificate" },
  ],
  fr: [
    { strong: "Codécision", body: ", une personne, une voix" },
    { body: "Les excédents sont ", strong: "réinvestis", strongAfter: ", non distribués" },
    { body: "Certificat de membre" },
  ],
  it: [
    { strong: "Codecisione", body: ", una persona, un voto" },
    { body: "Le eccedenze vengono ", strong: "reinvestite", strongAfter: ", non distribuite" },
    { body: "Certificato di socio" },
  ],
  rm: [
    { strong: "Cumdecisiun", body: ", ina persuna, ina vusch" },
    { body: "Ils surplis vegnan ", strong: "reinvestids", strongAfter: ", betg distribuids" },
    { body: "Certificat da commember" },
  ],
};

export default function ShareOffer({ locale }: { locale: Locale }) {
  return (
    <section className="home-section">
      <div className="home-offer">
        <div className="home-offer__copy">
          <p className="block-heading">{KICKER[locale]}</p>
          <h2 className="home-section-heading">{HEADING[locale]}</h2>
          <p className="home-offer__lead">{LEAD_JOINING[locale]}</p>
          <p className="home-offer__lead">{LEAD_YEAR_TWO[locale]}</p>
          <ul className="home-offer__benefits">
            {BENEFITS_FULL[locale].map((benefit) => (
              <li key={benefit.body}>
                <span aria-hidden="true">✓</span>
                <span>
                  {benefit.body && benefit.strong && benefit.body.endsWith(" ") ? (
                    <>
                      {benefit.body}
                      <strong>{benefit.strong}</strong>
                      {benefit.strongAfter}
                    </>
                  ) : benefit.strong && benefit.body.startsWith(",") ? (
                    <>
                      <strong>{benefit.strong}</strong>
                      {benefit.body}
                    </>
                  ) : (
                    benefit.body
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="home-offer__card card">
          <p className="home-offer__card-label">{CARD_LABEL_ON_JOIN[locale]}</p>
          <div className="home-offer__price">{PRICE[locale]}</div>
          <p className="home-offer__price-note home-offer__price-note--muted">{PRICE_NOTE[locale]}</p>
          <hr className="home-offer__divider" />
          <p className="home-offer__card-label">{CARD_LABEL_YEAR_TWO[locale]}</p>
          <div className="home-offer__price home-offer__price--secondary">{PRICE_YEAR_TWO[locale]}</div>
          <p className="home-offer__price-note home-offer__price-note--muted">{PRICE_NOTE_YEAR_TWO[locale]}</p>
          <a className="pill pill--primary" href={localeHref("/members", locale)}>
            {CTA[locale]} →
          </a>
        </div>
      </div>
    </section>
  );
}
