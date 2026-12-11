import { useId } from "react";
import { Ear, Layers, PencilRuler } from "lucide-react";
import Icon from "../Icon/Icon";
import styles from "./Process.module.css";

const steps = [
  {
    icon: Ear,
    title: "Écouter",
    text: "Le premier échange sert à préciser le programme, les priorités et les contraintes du lieu. Sur un bâtiment existant, nous repérons aussi ce qui peut être conservé ou adapté.",
  },
  {
    icon: PencilRuler,
    title: "Concevoir",
    text: "Les croquis, les plans et les vues en volume permettent de discuter de la circulation, des ouvertures et de l’implantation du mobilier avant d’affiner les matériaux.",
  },
  {
    icon: Layers,
    title: "Coordonner",
    text: "Selon la mission convenue, nous précisons les détails et échangeons avec les intervenants pour accompagner le passage du dessin à la réalisation.",
  },
];

export default function Process({ className = "" }) {
  const titleId = useId();

  return (
    <section className={`${styles.section} ${className}`} aria-labelledby={titleId}>
      <h2 id={titleId} className="editorial-title">Du premier croquis au lieu de vie.</h2>
      <ol className={styles.list} role="list">
        {steps.map(({ icon, title, text }) => (
          <li key={title}>
            <h3>
              <Icon icon={icon} className={styles.icon} />
              {title}
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
