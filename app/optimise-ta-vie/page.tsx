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
    <AcademicPage showHeader={false}>
      <article className={styles.page}>
        <div className={styles.memberAccess}>
          <a className={styles.action} href="/optimise-ta-vie/espace/">
            Accéder à mon espace <span aria-hidden="true">→</span>
          </a>
        </div>
        <header className={styles.intro}>
          <div className={styles.copy} style={{ containerType: "inline-size" }}>
            <p className={styles.kicker}>Qui ? Quoi ? Pourquoi ?</p>
            <h1 style={{ fontSize: "clamp(1.25rem, 9.5cqi, 55px)" }}>
              Optimise ta{" "}
              <span style={{ whiteSpace: "nowrap" }}>
                vie
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 104 80"
                  width="1.04em"
                  height=".8em"
                  style={{ marginInlineStart: ".24em", verticalAlign: "-.12em" }}
                  fill="none"
                  strokeWidth="18"
                  strokeLinecap="round"
                >
                  <path d="M43 67C43 42 65 22 94 10" stroke="#2B8058" />
                  <path d="M10 25C29 30 43 45 43 65V70" stroke="#153D31" />
                </svg>
              </span>
            </h1>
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
              Découvrir la démarche <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Image src={illustration} alt="Une femme sur un sentier au bord de la lagune regarde le soleil couchant." width={1536} height={1024} preload className={styles.picture} />
        </header>

        <section id="questionnaire" className={styles.questionnaire} aria-labelledby="titre-questionnaire">
          <div className={styles.heading}>
            <h2 id="titre-questionnaire">Questionnaire de découverte et de candidature</h2>
            <a href={formUrl} target="_blank" rel="noopener noreferrer">
              Ouvrir dans Google Forms <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className={styles.invitation} style={{ textAlign: "justify" }}>
            Pense à un moment où ce qui compte pour toi a manqué de place. Par exemple, « Mardi, j’ai continué à travailler pendant le repas. »
            Quel geste pourrais-tu essayer la prochaine fois ? À quoi verras-tu qu’il t’aide ?
          </p>
          <p className={styles.invitation} style={{ textAlign: "justify" }}>
            <strong>Pour demander à participer</strong>, laisse ton adresse e-mail dans la rubrique « Faisons connaissance » du formulaire ci-dessous.
            Si ta candidature est retenue, tu recevras la brochure et une invitation à créer ton compte.
          </p>
          <p className={styles.invitation} style={{ textAlign: "justify" }}>
            Dans ton espace personnel, je te conseille de commencer par les 30 affirmations de « Ma personnalité ».
            Tu peux aussi commencer par « Mon premier défi » et essayer un geste pendant sept jours.
            Pour ouvrir « Ma vie » et construire ta matrice 3?, valide tes 30 réponses, termine ton premier défi et enregistre son point d’étape.
            Tu peux faire ce bilan même si tu n’as pas réalisé tous les gestes prévus.
          </p>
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
