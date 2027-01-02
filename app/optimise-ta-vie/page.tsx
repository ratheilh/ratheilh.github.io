import type { Metadata } from "next";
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
            <svg width="42" height="49" aria-hidden="true" focusable="false" viewBox="179 12 62 73">
              <path stroke="#2b8058" fill="none" strokeWidth="8.486" strokeLinecap="round" d="M207.070 72.292C207.407 63.469 218.856 55.725 233.672 46.700"/>
              <path stroke="#153d31" fill="none" strokeWidth="8.486" strokeLinecap="round" d="M185.452 52.222C193.264 57.678 207.339 59.967 207.339 71.955L207.339 78.353"/>
              <path fill="#153d31" d="M197.843 27.776C196.900 26.967 197.305 25.284 199.056 24.071C202.558 21.512 208.349 18.347 211.515 19.492C214.007 20.435 214.478 23.667 212.054 26.294C210.639 27.843 208.754 29.459 207.339 30.469C212.525 28.988 215.758 34.173 213.468 38.753C210.303 45.218 201.749 51.482 195.284 49.933C190.368 48.788 191.580 41.649 197.641 38.955C198.854 38.416 198.786 39.022 198.180 39.898C196.564 42.390 194.745 46.027 197.911 45.016C203.770 43.265 210.505 35.251 208.282 34.039C206.464 32.827 204.309 34.645 202.288 35.251C200.403 36.059 198.921 33.702 200.537 31.614C203.231 28.382 207.743 25.014 209.158 23.061C205.386 23.869 201.682 26.361 199.864 27.641C199.190 28.180 198.382 28.247 197.843 27.776"/>
              <path fill="#153d31" d="M214.747 23.869C212.794 21.849 216.229 18.549 220.607 17.471C224.580 16.461 229.025 18.684 227.207 24.004C225.927 27.641 220.539 31.345 219.260 36.935C218.788 38.955 216.431 38.551 216.498 36.396C216.431 31.412 219.798 27.910 222.088 24.610C224.647 20.839 221.886 19.424 217.845 23.061C216.701 24.341 215.690 24.812 214.747 23.869"/>
              <path fill="#2b8058" d="M220.405 44.006C220.405 45.866 218.897 47.373 217.037 47.373C215.178 47.373 213.670 45.866 213.670 44.006C213.670 42.146 215.178 40.639 217.037 40.639C218.897 40.639 220.405 42.146 220.405 44.006"/>
            </svg>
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
              Accéder au questionnaire de candidature
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" fill="none">
                <path d="M12 3v17m-7-7 7 7 7-7" />
              </svg>
            </a>
          </div>
          <div className={styles.art}>
            <img
              src="/optimise-ta-vie/lagune-960.webp"
              srcSet="/optimise-ta-vie/lagune-600.webp 600w, /optimise-ta-vie/lagune-960.webp 960w, /optimise-ta-vie/lagune-1440.webp 1440w"
              sizes="(max-width: 780px) 100vw, (max-width: 1000px) 50vw, (max-width: 1320px) 60vw, 792px"
              width={1536}
              height={1024}
              alt="Une jeune fille sur un sentier au bord de la lagune regarde le soleil couchant."
              fetchPriority="high"
              loading="eager"
            />
          </div>
        </div>

        <section className={styles.journey} aria-labelledby="titre-parcours">
          <h2 id="titre-parcours">De la découverte à l’autonomie</h2>
          <p>Compte environ douze semaines pour t’approprier la méthode 3?, puis continue à la faire vivre à ton rythme.</p>
          <ol className={styles.stages}>
            <li>
              <span>Premier mois</span>
              <h3>Découverte</h3>
              <p>Lis la brochure pour comprendre la philosophie de la méthode. Dans « Ma personnalité », réponds aux 50 affirmations et enregistre ton profil. Avec « Ma première matrice », compare ce que tu vis à ce que tu souhaites.</p>
              <p>Choisis un seul geste à essayer pendant sept jours. Dès le septième jour, fais ton premier bilan et choisis la suite, même si certains jours sont restés vides.</p>
            </li>
            <li>
              <span>Deuxième mois</span>
              <h3>Approfondissement</h3>
              <p>Dans l’édition pilote, le livre t’est offert dès la fin de Découverte. Tu peux commencer à le lire sans attendre le deuxième mois.</p>
              <p>Choisis un domaine de ta vie. Avec ta matrice 3?, repère un écart qui compte pour toi. Essaie un geste, observe ce qui change et décide de la suite.</p>
            </li>
            <li>
              <span>Troisième mois et au-delà</span>
              <h3>Autonomie</h3>
              <p>Applique les trois questions à une autre situation. Comment faire une place à tes proches tout en préservant ton temps de repos ? Repère ce qui fonctionne déjà et choisis ce que tu veux ajuster.</p>
              <p>Reviens à tes défis et à « Mon bilan » aussi souvent que tu en as besoin.</p>
            </li>
          </ol>
        </section>

        <section id="questionnaire" className={styles.questionnaire} aria-labelledby="titre-questionnaire">
          <h2 id="titre-questionnaire">Questionnaire de découverte et de candidature</h2>
          <p>
            Pour renouer avec un proche, un premier geste pourrait être de lui proposer un appel dimanche.
            Et toi, à quoi aimerais‑tu faire une place cette semaine ?
          </p>
          <p>
            <strong>Pour demander à participer</strong>, laisse ton adresse e-mail dans la rubrique « Faisons connaissance » du formulaire ci‑dessous.
            À ton entrée dans l’édition pilote, tu recevras la brochure et une invitation à créer ton compte par e-mail.
          </p>
          <a href={formUrl} target="_blank" rel="noopener noreferrer">
            Ouvrir le questionnaire dans Google Forms <span aria-hidden="true">↗</span>
          </a>
          <iframe
            loading="lazy"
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
