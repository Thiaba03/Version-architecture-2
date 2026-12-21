import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon/Icon";
import styles from "./ProjectPerspectives.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;

const comparisons = [
  {
    slug: "villa-contemporaine",
    title: "Villa contemporaine",
    views: [
      { image: "villa-contemporaine-facade.webp", label: "Façade", alt: "Façade de la villa avec ses balcons en pierre et ses baies vitrées" },
      { image: "villa-contemporaine-salon.webp", label: "Salon", alt: "Salon en double hauteur donnant sur le jardin" },
    ],
  },
  {
    slug: "femafoot",
    title: "FEMAFOOT · Concours",
    views: [
      { image: "femafoot-facade.webp", label: "Parvis", alt: "Perspective du siège proposé pour la FEMAFOOT depuis le parvis" },
      { image: "femafoot-entree.webp", label: "Entrée", alt: "Vue rapprochée du porche et des terrasses de l’entrée principale" },
    ],
  },
];

export default function ProjectPerspectives() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(50);
  const { slug, title, views: [firstView, secondView] } = comparisons[active];

  function changeProject(direction) {
    setActive(index => (index + direction + comparisons.length) % comparisons.length);
    setPosition(50);
  }

  return (
    <section className={styles.section} aria-labelledby="perspectives-title">
      <div className={styles.comparison}>
        <div className={styles.heading}>
          <h2 id="perspectives-title" className="editorial-title">Un projet, deux perspectives.</h2>
          <div className={styles.controls} role="group" aria-label="Choisir le projet à comparer">
            <button type="button" aria-label="Comparaison précédente" aria-controls="perspective-images" onClick={() => changeProject(-1)}>
              <Icon icon={ChevronLeft} />
            </button>
            <button type="button" aria-label="Comparaison suivante" aria-controls="perspective-images" onClick={() => changeProject(1)}>
              <Icon icon={ChevronRight} />
            </button>
          </div>
        </div>
        <p className={styles.intro}>Déplacez le curseur pour passer de la façade au salon de la villa, ou du parvis à l’entrée du siège proposé pour la FEMAFOOT.</p>

        <figure>
          <div id="perspective-images" className={styles.images} style={{ "--split": position / 100 }}>
            <div className={styles.view}>
              <img src={imageBase + secondView.image} alt={secondView.alt} loading="lazy" decoding="async" />
              <span className={styles.rightLabel} aria-hidden="true">{secondView.label}</span>
            </div>
            <div className={`${styles.view} ${styles.leftView}`}>
              <img src={imageBase + firstView.image} alt={firstView.alt} loading="lazy" decoding="async" />
              <span className={styles.leftLabel} aria-hidden="true">{firstView.label}</span>
            </div>
            <div className={styles.divider} aria-hidden="true">
              <span><Icon icon={ChevronsLeftRight} /></span>
            </div>
            <input
              className={styles.slider}
              type="range"
              min="0"
              max="100"
              value={position}
              aria-label={`Part visible de la vue « ${firstView.label} »`}
              aria-valuetext={`${position} % ${firstView.label}, ${100 - position} % ${secondView.label}`}
              onChange={event => setPosition(Number(event.currentTarget.value))}
            />
          </div>
          <figcaption className={styles.caption}>
            <span aria-live="polite">{title}</span>
            <Link to={`/projet/${slug}`}>Voir la fiche du projet</Link>
          </figcaption>
        </figure>
      </div>

      <div className={styles.stories}>
        <article className={styles.story}>
          <img
            src={imageBase + "femafoot-aile.webp"}
            alt="Perspective d’une aile du siège proposé pour la FEMAFOOT, bordée de palmiers"
            width={1080}
            height={607}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.storyText}>
            <h3>Du parvis à l’entrée.</h3>
            <p>Dans les perspectives du concours FEMAFOOT, les bassins et les plantations rythment la traversée. En approchant, le porche sous les terrasses marque le passage de la place au bâtiment.</p>
            <Link to="/studio" className="action-link action-primary">Découvrir notre démarche</Link>
          </div>
        </article>
        <article className={`${styles.story} ${styles.reverse}`}>
          <img
            src={imageBase + "villa-contemporaine-salle-a-manger.webp"}
            alt="Salle à manger de la villa ouverte sur sa cuisine et son jardin"
            width={1080}
            height={812}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.storyText}>
            <h3>De la salle à manger au jardin.</h3>
            <p>La salle à manger prolonge le séjour et s’ouvre sur la cuisine. Les vues intérieures permettent de lire les distances entre les pièces et de voir comment le bois, la pierre et la lumière les relient.</p>
            <Link to="/services" className="action-link action-primary">Découvrir nos services</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
