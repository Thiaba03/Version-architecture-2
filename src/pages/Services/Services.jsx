import { useRef } from "react";
import { Armchair, Box, Building2, ClipboardList, Hammer, House } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../../animations/useScrollReveal";
import Icon from "../../components/Icon/Icon";
import InteriorStudy from "../../components/InteriorStudy/InteriorStudy";
import Process from "../../components/Process/Process";
import ProjectQuestions from "../../components/ProjectQuestions/ProjectQuestions";
import styles from "./Services.module.css";

const services = [
  [House, "Architecture résidentielle", "villa-contemporaine-facade.webp", "Villa contemporaine, façade principale.", "Le dessin d’une maison commence par les habitudes de ses habitants. Nous travaillons l’orientation, la disposition des pièces et les liens avec le jardin ou la cour. Les plans permettent de discuter de ce qui doit rester intime et de ce qui peut s’ouvrir vers l’extérieur."],
  [Building2, "Architecture commerciale", "femafoot-aile.webp", "Concours FEMAFOOT, perspective de la façade.", "Pour un bureau ou un lieu qui reçoit du public, le plan doit rendre les parcours lisibles. Nous étudions l’accueil, les zones de travail et les besoins de service à partir du fonctionnement réel de l’activité."],
  [Armchair, "Aménagement intérieur", "villa-contemporaine-salon.webp", "Villa contemporaine, détail du salon.", "Nous travaillons sur la distribution des pièces, l’éclairage, les finitions et la place du mobilier. Des plans et des échantillons permettent d’apprécier les usages, l’entretien et les associations de matières avant de les retenir."],
  [Hammer, "Rénovation", "projet-verriere.webp", "La Verrière, concept de transformation d’un atelier.", "Transformer un bâtiment commence par un examen de ce qui est déjà là. Nous identifions les éléments à conserver, les circulations à reprendre et les interventions qui peuvent améliorer l’usage du lieu."],
  [Box, "Visualisation 3D", "femafoot-entree.webp", "Concours FEMAFOOT, rendu 3D de l’entrée.", "Les vues en volume complètent les plans. Elles permettent de comparer des implantations, de comprendre la hauteur d’une pièce ou de voir comment une façade est perçue depuis la rue."],
  [ClipboardList, "Coordination de projet", "atelier-maquette.webp", "Illustration de travail sur plans et maquette.", "Selon la mission convenue, nous précisons les détails et échangeons avec les intervenants pour accompagner le passage du dessin à la réalisation."],
];

const questions = [
  ["Puis-je vous contacter sans plans ?", "Oui. Une adresse, quelques photos ou une description du lieu suffisent pour commencer à discuter des besoins et de la mission."],
  ["Peut-on conserver une partie d’un bâtiment existant ?", "L’étude de l’existant permet de repérer les éléments qui peuvent être conservés ou adaptés, et ceux dont la transformation serait utile au projet."],
  ["Puis-je vous solliciter uniquement pour un aménagement intérieur ?", "Oui. La mission peut porter sur un espace précis, par exemple la redistribution d’une pièce, l’éclairage ou les choix de mobilier et de finitions."],
  ["Comment définir le périmètre de la mission ?", "Le premier échange permet de préciser le lieu, vos besoins, le budget indicatif et les étapes sur lesquelles vous souhaitez être accompagné."],
];

const imageBase = `${import.meta.env.BASE_URL}images/`;

export default function Services() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef, "[data-services-reveal]", styles.reveal);

  return (
    <article className={styles.services} ref={pageRef}>
      <InteriorStudy className={`${styles.container} ${styles.openingStudy}`} headingAs="h1" loading="eager" />

      <section className={`${styles.container} ${styles.offers}`} aria-labelledby="services-offers-title">
        <div className={styles.sectionIntro} data-services-reveal>
          <h2 id="services-offers-title" className="editorial-title">Des prestations à l’échelle de votre projet.</h2>
          <p>De la première esquisse au choix des finitions, chaque mission se définit avec vous à partir du lieu et de vos besoins.</p>
        </div>
        <ul className={styles.grid} role="list">
          {services.map(([icon, title, image, caption, description]) => (
            <li key={title} className={styles.item} data-services-reveal>
              <figure>
                <img src={imageBase + image} alt="" loading="lazy" decoding="async" />
                <figcaption>{caption}</figcaption>
              </figure>
              <h3><Icon icon={icon} size={22} /> {title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className={`${styles.container} ${styles.methodBand}`}>
        <img
          className={styles.methodPhoto}
          src={imageBase + "villa-contemporaine-cuisine.webp"}
          alt=""
          width={1080}
          height={812}
          loading="lazy"
          decoding="async"
        />
        <div data-services-reveal>
          <Process
            className={styles.method}
            description="Nous avançons avec vous sur les décisions qui donnent sa forme au projet, de la lecture du lieu aux détails à préciser avant les travaux."
          />
        </div>
      </div>

      <div className={styles.questionsBand}>
        <section className={`${styles.container} ${styles.faq}`} aria-labelledby="services-faq-title">
          <div data-services-reveal>
            <p className={`eyebrow ${styles.faqLabel}`}>Questions fréquentes</p>
            <h2 id="services-faq-title" className="editorial-title">Avant de vous lancer.</h2>
            <Link to="/contact" className="action-link action-primary">Contactez-nous</Link>
          </div>
          <ProjectQuestions className={styles.questions} questions={questions} />
        </section>
      </div>
    </article>
  );
}
