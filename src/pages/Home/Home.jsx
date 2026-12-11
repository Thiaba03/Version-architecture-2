import { Link } from "react-router-dom";
import Process from "../../components/Process/Process";
import { officePhone, officePhoneHref } from "../../data/cabinet";
import projects from "../../data/projects";
import styles from "./Home.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const selectedProjects = projects.filter(project => project.homeSummary);

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroImageWrapper}>
          <img
            className={styles.heroImage}
            src={imageBase + "atelier-aube.webp"}
            alt="Villa en pierre et verre sur un coteau dans la brume du matin"
            fetchpriority="high"
          />
        </div>
        <div className={styles.heroLayout}>
          <p className={styles.heroLabel}>Cabinet d’architecture à Bamako</p>
          <h1 id="home-title" className={styles.heroTitle}>ADA Architecture</h1>
          <p className={styles.heroDescription}>Architecture, rénovation et aménagement intérieur pour les lieux où l’on vit et où l’on travaille.</p>
          <div className={styles.heroActions}>
            <Link to="/projets" className="action-link action-inverse">Découvrir nos projets</Link>
            <Link to="/contact" className="action-link action-on-image">Contactez-nous</Link>
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.editorial} aria-labelledby="site-visit-title">
          <h2 id="site-visit-title" className="editorial-title">Tout commence par le lieu.</h2>
          <div className={styles.prose}>
            <p>Pour une maison neuve comme pour un bâtiment à rénover, nous commençons par regarder le terrain ou l’existant. D’où vient la lumière ? Par où entre-t-on ? Quelles pièces doivent être proches les unes des autres ? Ces questions orientent le plan dès les premiers croquis.</p>
            <p>Nous mettons ensuite ces choix en regard de votre programme, de votre budget et de l’usage quotidien des lieux. Un plan ou une maquette permet de comparer plusieurs façons d’organiser le même espace avant de fixer un parti.</p>
            <Link to="/studio" className={styles.textLink}>Découvrir le studio</Link>
          </div>
        </section>

        <section className={styles.portfolio} aria-labelledby="work-title">
          <div className={styles.sectionHeading}>
            <h2 id="work-title" className="editorial-title">Deux projets, deux échelles</h2>
            <Link to="/projets" className={styles.textLink}>Voir tous les projets</Link>
          </div>
          {selectedProjects.map(project => (
            <article key={project.slug} className={styles.project}>
              <figure className={styles.projectImage}>
                <img src={project.cover} alt={project.coverCaption} loading="lazy" />
              </figure>
              <div className={styles.projectText}>
                <p className={styles.category}>{[project.status || project.category, project.location].filter(Boolean).join(" · ")}</p>
                <h3>{project.title}</h3>
                <p>{project.homeSummary}</p>
                <Link to={`/projet/${project.slug}`} className={styles.textLink} aria-label={`Lire la fiche du projet ${project.title}`}>Lire la fiche du projet</Link>
              </div>
            </article>
          ))}
        </section>

        <Process />

        <section className={styles.contact} aria-labelledby="contact-title">
          <img src={imageBase + "atelier-paysage.webp"} alt="" loading="lazy" />
          <div className={styles.contactContent}>
            <h2 id="contact-title">Votre projet commence par une conversation.</h2>
            <p>Parlons du terrain, du bâtiment ou de l’intérieur que vous souhaitez transformer.</p>
            <div className={styles.contactActions}>
              <Link to="/contact" className="action-link action-inverse">Contactez-nous</Link>
              {officePhone && <a className={styles.contactPhone} href={officePhoneHref}>Appeler le cabinet</a>}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
