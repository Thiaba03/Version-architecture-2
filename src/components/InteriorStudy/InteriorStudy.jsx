import { useId } from "react";
import styles from "./InteriorStudy.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;

export default function InteriorStudy({ className = "", headingAs: Heading = "h2", loading = "lazy", ...sectionProps }) {
  const titleId = useId();

  return (
    <section {...sectionProps} className={`${styles.study} ${className}`} aria-labelledby={titleId}>
      <div className={styles.intro}>
        <Heading id={titleId} className="editorial-title">L’aménagement intérieur en images</Heading>
        <p>Un patio vitré fait entrer la lumière au cœur d’une pièce. Dans un séjour haut de plafond, une suspension peut donner une échelle à l’espace au-dessus du mobilier.</p>
      </div>
      <figure>
        <img src={imageBase + "inspiration-salon-patio.jpg"} alt="Canapé vert olive devant un patio vitré planté d’un arbre" width={736} height={1092} loading={loading} decoding="async" />
        <figcaption>Inspiration · Un salon ouvert sur un patio.</figcaption>
      </figure>
      <figure>
        <img src={imageBase + "inspiration-sejour-suspension.jpg"} alt="Séjour en double hauteur avec des suspensions tressées et un canapé vert" width={736} height={1106} loading={loading} decoding="async" />
        <figcaption>Inspiration · Des suspensions pour habiter la double hauteur.</figcaption>
      </figure>
    </section>
  );
}
