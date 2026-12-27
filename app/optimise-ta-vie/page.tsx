import type { Metadata } from "next";
import Image from "next/image";
import { absoluteUrl, createPageMetadata, routes } from "../seo";
import { AcademicPage } from "../site-components";
import styles from "./page.module.css";

const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeHsDGk1041Srv3AB6H7goNoa_kO-2HTNfTdizrAjy4p6Lihw/viewform";
const illustration = "/optimise-ta-vie/lagune-3q.webp";
const preview = absoluteUrl(illustration);
const page = createPageMetadata({
  title: "Optimise ta vie",
  description: "Qui ? Quoi ? Pourquoi ? Un moment pour comparer tes priorités à ton quotidien et choisir un premier geste à essayer pendant sept jours.",
  path: routes.optimiseTaVie,
  locale: "fr",
});

export const metadata: Metadata = {
  ...page,
  openGraph: { ...page.openGraph, images: [{ url: preview, width: 1536, height: 1024, alt: "Une jeune fille au bord de la lagune, face au soleil couchant." }] },
  twitter: { ...page.twitter, card: "summary_large_image", images: [preview] },
};

export default function OptimiseTaVie() {
  return (
    <AcademicPage showHeader={false}>
      <article className={styles.page}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <Image src="/optimise-ta-vie/symbole-3q.svg" width={42} height={49} alt="" unoptimized />
            La méthode 3?
          </div>
          <a href="/optimise-ta-vie/espace/">
            Mon espace
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" fill="none">
                <path d="M3 12h17m-7-7 7 7-7 7" />
              </svg>
          </a>
        </header>

        <div className={styles.intro}>
          <div className={styles.copy}>
            <h1>Optimise ta vie</h1>
            <p className={styles.lead}>
              Trois questions, deux alignements,<br />
              une vie qui te ressemble
            </p>
            <p>Tu peux penser chaque jour à un proche et laisser passer des semaines sans lui parler.</p>
            <p>
              Pour y voir plus clair, je te propose de comparer la vie que tu mènes à celle que tu aimerais vivre.
              Commence par trois questions.
            </p>
            <ul className={styles.questions}>
              <li><strong>Qui</strong> suis-je et qui voudrais-je devenir ?</li>
              <li><strong>À quoi</strong> ai-je consacré ma semaine ?</li>
              <li><strong>Pourquoi</strong> ai-je fait ces choix ?</li>
            </ul>
            <a className={styles.action} href="#questionnaire">
              Accéder au questionnaire
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" fill="none">
                <path d="M12 3v17m-7-7 7 7 7-7" />
              </svg>
            </a>
          </div>
          <div className={styles.art}>
            <Image src={illustration} alt="Une jeune fille sur un sentier au bord de la lagune regarde le soleil couchant." width={1536} height={1024} preload />
          </div>
        </div>

        <section id="questionnaire" className={styles.questionnaire} aria-labelledby="titre-questionnaire">
          <h2 id="titre-questionnaire">Questionnaire de découverte et de candidature</h2>
          <p>
            Pour renouer avec un proche, un premier geste pourrait être de lui proposer un appel dimanche.
            Et toi, à quoi aimerais‑tu faire une place cette semaine ?
          </p>
          <p>
            <strong>Pour demander à participer</strong>, laisse ton adresse e-mail dans la rubrique « Faisons connaissance » du formulaire ci‑dessous.
            Si ta candidature est retenue, tu recevras la brochure et une invitation à créer ton compte.
          </p>
          <a href={formUrl} target="_blank" rel="noopener noreferrer">
            Ouvrir le questionnaire dans Google Forms <span aria-hidden="true">↗</span>
          </a>
          <details className={styles.steps}>
            <summary>Comment se déroule le parcours après l’inscription ?</summary>
            <p>
              Dans ton espace personnel, je te conseille de commencer par les 50 affirmations de « Ma personnalité ».
              Tu peux aussi commencer par « Mon premier défi » et essayer un geste pendant sept jours.
              Pour ouvrir « Ma vie » et construire ta matrice 3?, valide tes réponses, termine ton premier défi et enregistre son point d’étape.
              Tu peux faire ce bilan même si tu n’as pas réalisé tous les gestes prévus.
            </p>
          </details>
          <iframe
            className={styles.form}
            title="Optimise ta vie – De l’introspection au premier pas"
            src={`${formUrl}?embedded=true&hl=fr`}
            referrerPolicy="no-referrer"
          />
        </section>
      </article>
    </AcademicPage>
  );
}
