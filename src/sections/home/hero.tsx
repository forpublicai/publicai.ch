// Hero home section: kicker, H1, lead lines and the two primary
// CTAs — copy verbatim from the mockup hero (DE) with per-locale
// translations co-located. Fully self-contained: removing the file +
// its import + JSX line in HomePage removes the section.
import type { ReactNode } from "react";
import type { Locale } from "~/lib/config";
import { localeHref } from "~/lib/locale";
import HeroVoices from "~/sections/home/hero-voices";

export const KICKER: Record<Locale, string> = {
  de: "Die weltweit erste Genossenschaft für KI",
  en: "The world's first cooperative for AI",
  fr: "La première coopérative d'IA au monde",
  it: "La prima cooperativa al mondo per l'IA",
  rm: "L'emprima cooperativa dal mund per l'IA",
};

export const HEADING: Record<Locale, string> = {
  de: "Die Schweiz redet mit, wenn es um KI geht",
  en: "Switzerland has a say when it comes to AI",
  fr: "La Suisse a son mot à dire sur l'IA",
  it: "La Svizzera dice la sua sull'IA",
  rm: "La Svizra discurra cun davart l'IA",
};

// LEAD_INTRO/LEAD_AIMS are ReactNode (not string) because the intro links
// the Public AI Network inline.
const LEAD_INTRO: Record<Locale, ReactNode> = {
  de: (
    <>
      Das <a href="https://publicai.network/" target="_blank" rel="noopener noreferrer">Public AI Network</a> ist
      eine globale Koalition, die sich für öffentliche KI einsetzt. In der Schweiz wird die Bewegung von Public
      AI Switzerland vertreten, einer wegweisenden KI-Genossenschaft im Besitz ihrer Mitglieder. Das sind wir.
    </>
  ),
  en: (
    <>
      The <a href="https://publicai.network/" target="_blank" rel="noopener noreferrer">Public AI Network</a> is a
      global coalition working to bring about AI for the public. In Switzerland, the movement is represented by
      Public AI Switzerland, a pioneering AI cooperative owned by its members. That's us.
    </>
  ),
  fr: (
    <>
      Le <a href="https://publicai.network/" target="_blank" rel="noopener noreferrer">Public AI Network</a> est une
      coalition mondiale qui œuvre à faire advenir l’IA au service du public. En Suisse, le mouvement est
      représenté par Public AI Switzerland, une coopérative d’IA pionnière appartenant à ses membres. C’est nous.
    </>
  ),
  it: (
    <>
      Il <a href="https://publicai.network/" target="_blank" rel="noopener noreferrer">Public AI Network</a> è una
      coalizione globale che lavora per l’IA pubblica. In Svizzera, il movimento è rappresentato da Public AI
      Switzerland, una cooperativa pioniera di IA posseduta dai propri soci. Siamo noi.
    </>
  ),
  rm: (
    <>
      Il <a href="https://publicai.network/" target="_blank" rel="noopener noreferrer">Public AI Network</a> è ina
      coaliziun mundiala che lavura per realisar IA publica. En Svizra è il moviment representà da Public AI
      Switzerland, ina cooperativa d'IA pioniera che appartegna a ses commembers. Quai è nus.
    </>
  ),
};

const LEAD_AIMS: Record<Locale, ReactNode> = {
  de: (
    <>
      Wir wollen sicherstellen, dass der Aufbau öffentlicher Kapazitäten Teil des Gesprächs über KI-Design, -Politik
      und -Finanzierung ist. Wir wollen die Koordination zwischen Forschenden, politischen Entscheidungsträger:innen
      und technischen Teams beim Aufbau öffentlicher KI unterstützen. Und wir hoffen, eine breitere Bewegung für
      öffentliche und souveräne KI in der Schweiz zu organisieren.
    </>
  ),
  en: (
    <>
      We aim to ensure that public capacity-building is part of the conversation about AI design, policy, and
      funding. We aim to support coordination between researchers, policymakers, and technical teams in building
      public AI. And we hope to organize a broader movement for public and sovereign AI in Switzerland.
    </>
  ),
  fr: (
    <>
      Nous voulons faire en sorte que le renforcement des capacités publiques fasse partie de la conversation sur la
      conception, la politique et le financement de l’IA ; soutenir la coordination entre les chercheur·euses, les
      décideur·euses politiques et les équipes techniques dans la construction de l’IA publique ; et organiser un
      mouvement plus large en faveur d’une IA publique et souveraine en Suisse.
    </>
  ),
  it: (
    <>
      Vogliamo garantire che il rafforzamento delle capacità pubbliche faccia parte della conversazione su design,
      politica e finanziamento dell’IA. Vogliamo sostenere il coordinamento tra chi fa ricerca, chi prende le
      decisioni politiche e i team tecnici nella costruzione dell’IA pubblica. E speriamo di organizzare un
      movimento più ampio per un’IA pubblica e sovrana in Svizzera.
    </>
  ),
  rm: (
    <>
      Nus vulain garantir ch'il svilup da capacitads publicas saja part da la discuors davart design, politica e
      finanziaziun da l'IA. Nus vulain sustegnair la coordinaziun tranter perscrutaders, politichers e teams tecnics
      en la custrucziun da IA publica. E nus spetgain d'organisar in moviment pli vast per IA publica e sovrana en
      Svizra.
    </>
  ),
};

const LEAD_CLOSING: Record<Locale, string> = {
  de: "Die Zukunft der KI sollte nicht einfach mit uns geschehen. Sie sollte von uns gestaltet werden.",
  en: "The future of AI should not simply happen to us. It should be shaped by us.",
  fr: "L’avenir de l’IA ne devrait pas simplement nous arriver. Il devrait être façonné par nous.",
  it: "Il futuro dell’IA non dovrebbe semplicemente capitarci. Dovrebbe essere plasmato da noi.",
  rm: "Il futur da l'IA na duai betg simplamain nus capitar. El duai vegnir furmà da nus.",
};

const CTA_DIALOG: Record<Locale, string> = {
  de: "Am KI-Dialog teilnehmen",
  en: "Join the AI dialogue",
  fr: "Participer au dialogue sur l'IA",
  it: "Partecipa al dialogo sull'IA",
  rm: "Participar al dialog davart l'IA",
};

const CTA_MEMBER: Record<Locale, string> = {
  de: "Mitglied werden",
  en: "Become a member",
  fr: "Devenir membre",
  it: "Diventa socio",
  rm: "Daventar commember",
};

const VOICES_LABEL: Record<Locale, string> = {
  de: "Stimmen aus dem KI-Dialog",
  en: "Voices from the AI dialogue",
  fr: "Voix du dialogue sur l'IA",
  it: "Voci dal dialogo sull'IA",
  rm: "Vuschs dal dialog davart l'IA",
};

const VOICES: { lang: Locale; text: string }[] = [
  { lang: "de", text: "Ich hoffe, dass eine Schweizer KI Fragen zum Schweizer Kontext präzise beantworten kann." },
  { lang: "en", text: "I hope that… Switzerland becomes a global leader in responsible, transparent, and ethical AI." },
  { lang: "rm", text: "Ina IA svizra duai dumagnar nossa plurilinguitad a moda nativa e senza sbagls." },
  { lang: "it", text: "Spero che… i valori storici federali di privacy e di condivisione federata siano alla base di questo progetto." },
];

export default function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="home-hero">
      <div className="home-hero__text">
        <p className="block-heading">{KICKER[locale]}</p>
        <h1 className="page-heading">{HEADING[locale]}</h1>
        <p className="home-hero__lead">{LEAD_INTRO[locale]}</p>
        <p className="home-hero__lead">{LEAD_AIMS[locale]}</p>
        <p className="home-hero__lead">
          <strong>{LEAD_CLOSING[locale]}</strong>
        </p>
        <div className="home-hero__actions hidden">
          <a className="pill pill--primary" href={localeHref("/members", locale)}>
            {CTA_MEMBER[locale]} →
          </a>
          <a className="pill pill--outline" href="https://dialogue.publicai.ch" target="_blank" rel="noopener noreferrer">
            {CTA_DIALOG[locale]} →
          </a>
        </div>
      </div>
      <HeroVoices label={VOICES_LABEL[locale]} voices={VOICES} />
    </section>
  );
}
