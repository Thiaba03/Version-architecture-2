import { useRef } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../../animations/useScrollReveal";
import ProjectQuestions from "../../components/ProjectQuestions/ProjectQuestions";
import { officeAddress, officePhones } from "../../data/cabinet";
import StudioHero from "./StudioHero";
import styles from "./Studio.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const studioQuestions = [
  ["À quel moment contacter le studio ?", "Le premier échange peut avoir lieu dès que vous avez un terrain, un bâtiment ou un besoin à préciser. Les plans et le budget peuvent encore évoluer à ce stade."],
  ["Le studio intervient-il sur des bâtiments existants ?", "Oui. Pour une rénovation, nous examinons les éléments à conserver et les transformations qui amélioreraient les usages, la circulation ou la lumière."],
  ["Que préparer pour un premier rendez-vous ?", "L’adresse du lieu, des photos ou des plans si vous en disposez, et les éléments qui comptent le plus pour vous. Un délai et un budget indicatifs peuvent aider à préciser la mission."],
  ["Comment organiser un rendez-vous au cabinet ?", <>Appelez le cabinet pour convenir d’un rendez-vous. Le numéro et l’itinéraire figurent sur la <Link to="/contact">page Contact</Link>.</>],
];

export default function Studio() {
  const contentRef = useRef(null);
  const introRef = useRef(null);

  useScrollReveal(contentRef, "[data-studio-reveal]", styles.reveal);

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
          <h2 id="studio-intro" className="editorial-title">ADA Architecture, un cabinet à Bamako</h2>
          <div className={styles.prose}>
            <p>ADA Architecture conçoit des maisons et des lieux de travail, rénove des bâtiments existants et aménage des intérieurs. Le cabinet peut intervenir dès l’étude du lieu ou sur une partie précise du projet, comme la redistribution d’un espace ou le choix de ses finitions.</p>
            <p>Nous travaillons avec les personnes qui utiliseront le lieu. Les plans, les vues en volume et les échantillons servent à comparer les options et à décider ensemble de ce qui convient à leurs usages.</p>
          </div>
        </section>

        <section className={styles.office} aria-labelledby="studio-office-title" data-studio-reveal>
          <div className={styles.officeText}>
            <h2 id="studio-office-title" className="editorial-title">Rencontrons-nous au cabinet</h2>
            <p>Le cabinet est situé à Hamdallaye ACI 2000. Lors d’un premier rendez-vous, nous parlons du lieu, de vos besoins et de la mission qui vous serait utile. Vos photos, croquis ou plans peuvent servir de point de départ à la discussion.</p>
            <address className={styles.officeAddress}>
              <strong>Adresse du cabinet</strong>
              <span>{officeAddress.building}, {officeAddress.floor}<br />{officeAddress.district}<br />{officeAddress.city}, {officeAddress.country}</span>
              <span className={styles.officePhones}>
                {officePhones.map(({ number, href }) => (
                  <a key={href} className={styles.textLink} href={href}>{number}</a>
                ))}
              </span>
            </address>
            <Link to="/contact" className="action-link action-primary">Contact et itinéraire</Link>
          </div>
          <figure className={styles.officeReferences}>
            <div className={styles.officePhotos}>
              <img src={imageBase + "studio-reference-salle-reunion.jpg"} alt="Salle de réunion vitrée avec une grande table et un plafond à lames" width={736} height={981} loading="lazy" decoding="async" />
              <img src={imageBase + "studio-reference-circulation.jpg"} alt="Circulation de bureaux bordée de cloisons vitrées" width={736} height={1104} loading="lazy" decoding="async" />
            </div>
            <figcaption>Références visuelles · Salle de réunion et circulation de bureaux</figcaption>
          </figure>
        </section>

        <section className={styles.method} aria-labelledby="studio-method-title" data-studio-reveal>
          <h2 id="studio-method-title" className="editorial-title">Travailler avec le cabinet</h2>
          <ol className={styles.steps} role="list">
            <li>
              <h3>Définir la mission</h3>
              <p>Préciser les besoins, les contraintes du lieu et les étapes sur lesquelles vous souhaitez être accompagné.</p>
            </li>
            <li>
              <h3>Examiner les options</h3>
              <p>Discuter des croquis et des plans pour décider des circulations, des ouvertures et de la place du mobilier.</p>
            </li>
            <li>
              <h3>Préparer la réalisation</h3>
              <p>Affiner les matériaux et les détails retenus, puis échanger avec les intervenants selon la mission convenue.</p>
            </li>
          </ol>
        </section>

        <section className={styles.faq} aria-labelledby="studio-faq-title" data-studio-reveal>
          <h2 id="studio-faq-title" className="editorial-title">Questions fréquentes</h2>
          <ProjectQuestions className={styles.questions} questions={studioQuestions} chevron />
        </section>

        <section className={styles.invitation} aria-labelledby="studio-invitation-title" data-studio-reveal>
          <h2 id="studio-invitation-title" className="editorial-title">Parlons de votre projet.</h2>
          <p>Indiquez le lieu et ce que vous aimeriez construire, rénover ou aménager.</p>
          <div className={styles.invitationActions}>
            <Link to="/contact" className="action-link action-primary">Contactez-nous</Link>
            <Link to="/projets" className={styles.textLink}>Voir les projets</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
