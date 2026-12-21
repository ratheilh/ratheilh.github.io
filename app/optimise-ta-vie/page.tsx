import type { Metadata } from "next";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, routes } from "../seo";
import { AcademicPage } from "../site-components";
import styles from "./page.module.css";

const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeHsDGk1041Srv3AB6H7goNoa_kO-2HTNfTdizrAjy4p6Lihw/viewform";
const illustration = "/optimise-ta-vie/lagune.webp";
const preview = absoluteUrl(illustration);
const page = createPageMetadata({
  title: "Optimise ta vie",
  description: "Qui ? Quoi ? Pourquoi ? Un moment pour comparer tes priorités à ton quotidien et choisir un premier geste à essayer pendant sept jours.",
  path: routes.optimiseTaVie,
  locale: "fr",
});

export const metadata: Metadata = {
  ...page,
  openGraph: { ...page.openGraph, images: [{ url: preview, width: 1536, height: 1024, alt: "Une femme au bord de la lagune, face au soleil couchant." }] },
  twitter: { ...page.twitter, card: "summary_large_image", images: [preview] },
};

export default function OptimiseTaVie() {
  return (
    <AcademicPage>
      <article className={styles.page}>
        <header className={styles.intro}>
          <div className={styles.copy}>
            <p className={styles.kicker}>Qui ? Quoi ? Pourquoi ?</p>
            <h1>Optimise ta vie</h1>
            <p className={styles.lead}>Une vie peut être bien remplie, mais laisser peu de place à ce qui compte.</p>
            <p>On peut penser à un proche tous les jours et laisser passer des semaines sans lui parler.</p>
            <p className={styles.method}>
              Pour comprendre ce décalage, je te propose un <strong>triple questionnement</strong>.
            </p>
            <ul className={styles.questions}>
              <li><strong>Qui</strong> suis-je et qui voudrais-je devenir ?</li>
              <li><strong>À quoi</strong> ai-je consacré ma semaine ?</li>
              <li><strong>Pourquoi</strong> ai-je fait ces choix ?</li>
            </ul>
            <a className={styles.action} href="#questionnaire">
              Commencer le questionnaire <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Image src={illustration} alt="Une femme sur un sentier au bord de la lagune regarde le soleil couchant." width={1536} height={1024} preload className={styles.picture} />
        </header>

        <section id="questionnaire" className={styles.questionnaire} aria-labelledby="titre-questionnaire">
          <div className={styles.heading}>
            <h2 id="titre-questionnaire">Le questionnaire</h2>
            <a href={formUrl} target="_blank" rel="noopener noreferrer">
              Ouvrir dans Google Forms <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p id="partage" className={styles.note}>
            Tu peux passer les questions de ton choix. Google Forms enregistre les réponses que tu envoies.
            Vinasetan Ratheil Houndji pourra les lire.
          </p>
          <iframe
            className={styles.form}
            title="Optimise ta vie – De l’introspection au premier pas"
            aria-describedby="partage"
            src={`${formUrl}?embedded=true&hl=fr`}
            referrerPolicy="no-referrer"
          />
          <details className={styles.after}>
            <summary>Après le questionnaire, découvre la brochure</summary>
            <p>La brochure présente la méthode et les liens entre la personne que tu es, ce que tu fais et ce qui motive tes choix.</p>
            <a className={styles.action} href="/optimise-ta-vie/brochure.pdf" download="Optimise_ta_vie.pdf">
              Télécharger la brochure <span>(PDF, 4,5 Mo)</span>
            </a>
          </details>
        </section>
      </article>
    </AcademicPage>
  );
}
