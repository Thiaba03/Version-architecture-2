import { faComments, faCompassDrafting, faListCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useId } from "react";
import styles from "./Process.module.css";

const steps = [
  {
    icon: faComments,
    title: "Écouter",
    text: "Le premier échange sert à préciser le programme, les priorités et les contraintes du lieu. Sur un bâtiment existant, nous repérons aussi ce qui peut être conservé ou adapté.",
  },
  {
    icon: faCompassDrafting,
    title: "Concevoir",
    text: "Les croquis, les plans et les vues en volume permettent de discuter de la circulation, des ouvertures et de l’implantation du mobilier avant d’affiner les matériaux.",
  },
  {
    icon: faListCheck,
    title: "Coordonner",
    text: "Selon la mission convenue, nous précisons les détails et échangeons avec les intervenants pour accompagner le passage du dessin à la réalisation.",
  },
];

export default function Process({ className = "", title = "Du premier croquis au lieu de vie.", description }) {
  const titleId = useId();

  return (
    <section className={`${styles.section} ${className}`} aria-labelledby={titleId}>
      <header>
        <h2 id={titleId} className="editorial-title">{title}</h2>
        {description && <p>{description}</p>}
      </header>
      <ol className={styles.list} role="list">
        {steps.map(({ icon, title, text }) => (
          <li key={title}>
            <h3>
              <FontAwesomeIcon icon={icon} className={styles.icon} width={18} height={18} aria-hidden="true" focusable="false" />
              {title}
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
