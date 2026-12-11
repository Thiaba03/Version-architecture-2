import { Link } from "react-router-dom";
import Process from "../../components/Process/Process";
import styles from "./Services.module.css";

const services = [
  ["Architecture résidentielle", "Le dessin d’une maison commence par les habitudes de ses habitants. Nous travaillons l’orientation, la disposition des pièces et les liens avec le jardin ou la cour. Les plans permettent de discuter de ce qui doit rester intime et de ce qui peut s’ouvrir vers l’extérieur."],
  ["Architecture commerciale", "Pour un bureau ou un lieu qui reçoit du public, le plan doit rendre les parcours lisibles. Nous étudions l’accueil, les zones de travail et les besoins de service à partir du fonctionnement réel de l’activité."],
  ["Aménagement intérieur", "Nous travaillons sur la distribution des pièces, l’éclairage, les finitions et la place du mobilier. Des plans et des échantillons permettent d’apprécier les usages, l’entretien et les associations de matières avant de les retenir."],
  ["Rénovation", "Transformer un bâtiment commence par un examen de ce qui est déjà là. Nous identifions les éléments à conserver, les circulations à reprendre et les interventions qui peuvent améliorer l’usage du lieu."],
  ["Visualisation 3D", "Les vues en volume complètent les plans. Elles permettent de comparer des implantations, de comprendre la hauteur d’une pièce ou de voir comment une façade est perçue depuis la rue."],
];

export default function Services() {
  return (
    <div className={`page-shell ${styles.services}`}>
      <header className={styles.heading}>
        <h1 className="page-title">Services d’architecture</h1>
        <p>Construire, transformer ou aménager un lieu implique des décisions différentes. La mission peut porter sur la conception, sur un aménagement précis ou sur l’accompagnement du projet jusqu’à sa réalisation.</p>
      </header>

      <div className={styles.list}>
        {services.map(([title, description]) => (
          <section key={title} className={styles.item}>
            <h2>{title}</h2>
            <p>{description}</p>
          </section>
        ))}
      </div>

      <Process />

      <section className={styles.invitation} aria-labelledby="services-invitation-title">
        <div>
          <h2 id="services-invitation-title" className="editorial-title">Parlons de votre projet</h2>
          <p>Un premier échange permet de préciser le lieu, vos besoins et le périmètre de la mission.</p>
        </div>
        <Link to="/contact" className="action-link action-primary">Contactez-nous</Link>
      </section>
    </div>
  );
}
