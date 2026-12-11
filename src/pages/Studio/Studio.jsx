import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ProjectQuestions from "../../components/ProjectQuestions/ProjectQuestions";
import { officeAddress } from "../../data/cabinet";
import StudioHero from "./StudioHero";
import styles from "./Studio.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const studioQuestions = [
  ["À quel moment contacter le studio ?", "Le premier échange peut avoir lieu dès que vous avez un terrain, un bâtiment ou un besoin à préciser. Les plans et le budget peuvent encore évoluer à ce stade."],
  ["Le studio intervient-il sur des bâtiments existants ?", "Oui. Pour une rénovation, nous examinons les éléments à conserver et les transformations qui amélioreraient les usages, la circulation ou la lumière."],
  ["Que préparer pour un premier rendez-vous ?", "L’adresse du lieu, des photos ou des plans si vous en disposez, et les éléments qui comptent le plus pour vous. Un délai et un budget indicatifs peuvent aider à préciser la mission."],
  ["À quoi servent les vues en volume ?", "Elles complètent les plans pour comparer des choix concrets, comme la taille d’une ouverture, la hauteur d’un plafond ou la place du mobilier."],
  ["Où rencontrer le cabinet ?", <>Le cabinet est situé à Hamdallaye ACI 2000, à {officeAddress.city}. L’adresse et l’itinéraire sont disponibles sur la <Link to="/contact">page Contact</Link>.</>],
];

export default function Studio() {
  const contentRef = useRef(null);
  const introRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.reveal);
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });
    contentRef.current.querySelectorAll("[data-studio-reveal]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function discoverStudio() {
    const intro = introRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    intro.focus({ preventScroll: true });
    intro.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <article className={styles.studio}>
      <StudioHero onDiscover={discoverStudio} />

      <div className={styles.content} ref={contentRef}>
        <section className={styles.intro} aria-labelledby="studio-intro" ref={introRef} tabIndex={-1} data-studio-reveal>
          <h2 id="studio-intro" className="editorial-title">Concevoir à partir du lieu</h2>
          <div className={styles.prose}>
            <p>Sur un terrain, nous commençons par regarder l’orientation, les accès et les vues. Dans un bâtiment existant, nous cherchons aussi ce qui mérite d’être gardé. Ces observations guident les premières décisions, de la position de l’entrée à la relation entre les pièces.</p>
            <p>Nous travaillons ensuite le plan avec les personnes qui vont habiter ou utiliser le lieu. C’est à cette étape que l’on peut discuter de la circulation, de la profondeur d’une terrasse ou de la façon dont le séjour s’ouvre sur le jardin.</p>
          </div>
        </section>

        <section className={styles.method} aria-labelledby="studio-interior" data-studio-reveal>
          <h2 id="studio-interior" className="editorial-title">Du premier croquis aux matériaux</h2>
          <ol className={styles.steps} role="list">
            <li>
              <h3>Comprendre le lieu</h3>
              <p>Faire le point sur le programme, l’existant et les usages avant d’écarter ou de retenir les premières pistes.</p>
            </li>
            <li>
              <h3>Comparer les propositions</h3>
              <p>Mettre les plans et les vues en volume côte à côte pour discuter des ouvertures, des hauteurs et de la place du mobilier.</p>
            </li>
            <li>
              <h3>Préciser les matériaux</h3>
              <p>Observer les échantillons à la lumière du lieu et regarder comment les matières se raccordent d’une pièce à l’autre.</p>
            </li>
          </ol>
          <div className={styles.photos}>
            <figure>
              <img src={imageBase + "villa-contemporaine-sejour.webp"} alt="Séjour en double hauteur avec de grandes baies vitrées" width={1080} height={812} loading="lazy" />
              <figcaption>Villa contemporaine. Le séjour s’ouvre sur la salle à manger et le jardin.</figcaption>
            </figure>
            <figure>
              <img src={imageBase + "villa-contemporaine-cuisine.webp"} alt="Cuisine avec un îlot en pierre claire et des meubles en bois" width={1080} height={812} loading="lazy" />
              <figcaption>Villa contemporaine. Le bois et la pierre claire se prolongent jusque dans la cuisine.</figcaption>
            </figure>
          </div>
          <Link to="/projet/villa-contemporaine" className={styles.textLink}>Voir la fiche de la villa</Link>
        </section>

        <section className={styles.faq} aria-labelledby="studio-faq-title" data-studio-reveal>
          <h2 id="studio-faq-title" className="editorial-title">Questions fréquentes</h2>
          <ProjectQuestions className={styles.questions} questions={studioQuestions} chevron />
        </section>

        <section className={styles.invitation} aria-labelledby="studio-invitation-title" data-studio-reveal>
          <h2 id="studio-invitation-title" className="editorial-title">Votre projet commence ici.</h2>
          <p>Parlons du lieu, de ce que vous souhaitez y faire et des premières décisions à prendre.</p>
          <div className={styles.invitationActions}>
            <Link to="/contact" className="action-link action-primary">Contactez-nous</Link>
            <Link to="/projets" className={styles.textLink}>Voir les projets</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
