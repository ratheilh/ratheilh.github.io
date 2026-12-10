import type { ReactNode } from "react";
import { AcademicPage, ExternalLink, PageIntro } from "./site-components";
import { type Language, type Localized, localize } from "./i18n";

type Course = { title: Localized; program: Localized };
type CourseGroup = { title: Localized; courses: Course[] };
type TeachingResource = { name: Localized; description: Localized; href: string };

const copy = {
  title: { fr: "Enseignements", en: "Teaching" },
  intro: { fr: "Enseignements en intelligence artificielle, optimisation, algorithmique et programmation, principalement à l’IFRI.", en: "Courses in artificial intelligence, optimization, algorithms, and programming, primarily at IFRI." },
  coursesCategoryTitle: { fr: "Cours enseignés", en: "Courses taught" },
  resourcesCategoryTitle: { fr: "Pédagogie et ressources générales", en: "Pedagogy and general resources" },
  pedagogyTitle: { fr: "Formation en pédagogie universitaire", en: "Training in university pedagogy" },
  pedagogy: { fr: "Major de la cohorte 2025 de la formation internationale en pédagogie universitaire numérique de l’Université libre de Bruxelles. En mai 2026, j’y suis intervenu comme titulaire de la Chaire du Sud sur les outils numériques au service de la pédagogie universitaire auprès d’enseignants-chercheurs de neuf pays.", en: "I was the top-ranked participant in the 2025 international training in digital university pedagogy at the Université libre de Bruxelles. In May 2026, I returned as a Chair of the South awardee, leading workshops on digital tools for university teaching for lecturers and researchers from nine countries." },
  pedagogyResourceLabel: { fr: "Ressources de la formation : FIPUN 2026 / Outils numériques (Padlet)", en: "Training resources: FIPUN 2026 / Digital tools (Padlet)" },
  resourceTitle: { fr: "Quelques ressources pédagogiques générales", en: "Some general teaching resources" },
} satisfies Record<string, Localized>;

const groups: CourseGroup[] = [
  { title: { fr: "Intelligence artificielle", en: "Artificial intelligence" }, courses: [
    { title: { fr: "Intelligence artificielle et applications", en: "Artificial intelligence and applications" }, program: { fr: "Master IFRI, depuis 2014–2015", en: "IFRI master's program, since 2014–2015" } },
    { title: { fr: "Concepts et applications de l’apprentissage automatique", en: "Machine learning concepts and applications" }, program: { fr: "Licence IA, depuis 2022–2023", en: "AI bachelor's program, since 2022–2023" } },
    { title: { fr: "Techniques de résolution de problèmes par la recherche", en: "Search-based problem-solving techniques" }, program: { fr: "Licence IA, depuis 2022–2023", en: "AI bachelor's program, since 2022–2023" } },
  ] },
  { title: { fr: "Optimisation et algorithmique", en: "Optimization and algorithms" }, courses: [
    { title: { fr: "Outils de résolution de problèmes complexes", en: "Complex problem-solving tools" }, program: { fr: "Master IFRI, depuis 2015–2016", en: "IFRI master's program, since 2015–2016" } },
    { title: { fr: "Algorithmes avancés", en: "Advanced algorithms" }, program: { fr: "Master IFRI, depuis 2019–2020", en: "IFRI master's program, since 2019–2020" } },
    { title: { fr: "Outils de résolution de problèmes d’optimisation", en: "Optimization problem-solving tools" }, program: { fr: "Licence IA, depuis 2022–2023", en: "AI bachelor's program, since 2022–2023" } },
  ] },
  { title: { fr: "Génie logiciel", en: "Software engineering" }, courses: [
    { title: { fr: "Analyse et conception orientées objet", en: "Object-oriented analysis and design" }, program: { fr: "Licence IFRI, depuis 2015–2016", en: "IFRI bachelor's program, since 2015–2016" } },
  ] },
];

const resources: TeachingResource[] = [
  {
    name: { fr: "Atelier des soutenances : visualiseur et contrôleur", en: "Defense scheduling workshop: visualizer and checker" },
    description: { fr: "un outil interactif pour explorer une instance et vérifier une solution JSON : présoutenances en ligne, finales en salle, conflits et temps creux. Traitement local dans le navigateur, sans solveur.", en: "a French-language interactive tool to explore an instance and check a JSON solution: online pre-defenses, in-room final defenses, conflicts, and idle time. Data is processed locally in your browser; no solver is included." },
    href: "/outils/soutenances/",
  },
  {
    name: { fr: "Modèle de cahier des charges de mémoire", en: "Thesis project specification template" },
    description: { fr: "un modèle Word détaillé et structuré pour guider les étudiants dans la rédaction du cahier des charges de leur mémoire.", en: "a detailed, structured Word template guiding students through the preparation of their thesis project specifications." },
    href: "/teaching-resources/modele-cahier-des-charges-memoire.docx",
  },
  {
    name: { fr: "Réussir son mémoire en informatique", en: "Succeeding with your computer science thesis" },
    description: { fr: "un guide synthétique de 10 pages présentant les repères essentiels, du choix du sujet à la soutenance.", en: "a concise 10-page guide in French covering the essential steps from topic selection to thesis defense." },
    href: "/teaching-resources/reussir-son-memoire-en-informatique.pdf",
  },
  {
    name: { fr: "Checklist de forme du mémoire en informatique", en: "Computer science thesis formatting checklist" },
    description: { fr: "une liste de vérification pour relire la forme du mémoire avant le dépôt.", en: "a French-language checklist for reviewing the presentation and formatting of your thesis before submission." },
    href: "/teaching-resources/checklist-forme-memoire-informatique.pdf",
  },
  {
    name: { fr: "Travailler en équipe", en: "Working as a team" },
    description: { fr: "un support pédagogique consacré au travail en équipe.", en: "a French-language teaching resource about teamwork." },
    href: "/teaching-resources/travailler-en-equipe.pdf",
  },
];

function GeneralTeachingResources({ language }: { language: Language }) {
  return <section className="teaching-subsection">
    <h3>{localize(copy.resourceTitle, language)}</h3>
    <ul className="compact-list">
      {resources.map((resource) => (
        <li key={resource.href}>
          <ExternalLink href={resource.href}>{localize(resource.name, language)}</ExternalLink>
          {" / "}{localize(resource.description, language)}
        </li>
      ))}
    </ul>
  </section>;
}

function CollapsibleTeachingSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="collapsible-page-section" aria-labelledby={id}>
      <details open>
        <summary><h2 id={id}>{title}</h2></summary>
        <div className="collapsible-page-content">{children}</div>
      </details>
    </section>
  );
}

export function TeachingContent({ language }: { language: Language }) {
  return <AcademicPage language={language}>
    <PageIntro title={localize(copy.title, language)}>{localize(copy.intro, language)}</PageIntro>

    <CollapsibleTeachingSection id="courses-taught" title={localize(copy.coursesCategoryTitle, language)}>
      {groups.map((group) => (
        <section className="teaching-subsection" key={group.title.fr}>
          <h3>{localize(group.title, language)}</h3>
          <ul>{group.courses.map((course) => <li key={course.title.fr}><strong>{localize(course.title, language)}</strong> / {localize(course.program, language)}</li>)}</ul>
        </section>
      ))}
    </CollapsibleTeachingSection>

    <CollapsibleTeachingSection id="general-teaching-resources" title={localize(copy.resourcesCategoryTitle, language)}>
      <section className="teaching-subsection">
        <h3>{localize(copy.pedagogyTitle, language)}</h3>
        <p>{localize(copy.pedagogy, language)}</p>
        <p className="teaching-resource-link"><ExternalLink href="https://padlet.com/ratheilesse/fipun-2026-outils-numeriques-w4wr2ohdtsc803e1">{localize(copy.pedagogyResourceLabel, language)}</ExternalLink></p>
      </section>
      <GeneralTeachingResources language={language} />
    </CollapsibleTeachingSection>
  </AcademicPage>;
}
