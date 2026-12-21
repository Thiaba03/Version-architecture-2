import { useEffect, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import Process from "../../components/Process/Process";
import ProjectPerspectives from "./ProjectPerspectives";
import ProjectCards from "../../components/ProjectCards/ProjectCards";
import { officePhones } from "../../data/cabinet";
import projects from "../../data/projects";
import styles from "./Home.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;
const expertise = [
  ["Habitat", "Des maisons et des logements pensés autour des usages quotidiens et du lien avec l’extérieur."],
  ["Bureaux et lieux d’accueil", "Des espaces de travail et d’accueil où les visiteurs et les équipes s’orientent facilement."],
  ["Aménagement intérieur", "Des pièces redistribuées autour de la lumière, des matières et du mobilier."],
  ["Rénovation", "Des transformations qui s’appuient sur les qualités du bâtiment existant."],
];
const selectedProjects = projects.filter(project => project.homeSummary);

export default function Home() {
  const galleryRef = useRef(null);
  const { pathname, search, state } = useLocation();
  const [params, setParams] = useSearchParams();
  const active = Math.max(0, projects.findIndex(project => project.slug === params.get("carte")));

  useEffect(() => {
    if (!state?.restoreGallery) return;

    const frame = requestAnimationFrame(() => {
      if (Number.isFinite(state.galleryScroll)) {
        window.scrollTo({ top: state.galleryScroll, behavior: "auto" });
      } else {
        galleryRef.current?.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  function selectCard(index) {
    if (index === active) return;

    const next = new URLSearchParams(params);
    if (index === 0) next.delete("carte");
    else next.set("carte", projects[index].slug);
    setParams(next, { replace: true });
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroImageWrapper}>
          <img
            className={styles.heroImage}
            src={imageBase + "accueil-villa-allee.webp"}
            alt="Allée menant à une maison contemporaine en béton aux grandes baies éclairées"
            width={1536}
            height={1024}
            fetchpriority="high"
          />
        </div>
        <div className={styles.heroLayout}>
          <p className={styles.heroLabel}>ADA Architecture · Bamako</p>
          <h1 id="home-title" className={styles.heroTitle}>Avant le plan, il y a le lieu.</h1>
          <p className={styles.heroDescription}>Nous concevons, rénovons et aménageons à partir du terrain et de la façon dont vous souhaitez y vivre ou y travailler.</p>
          <div className={styles.heroActions}>
            <Link to="/projets" className="action-link action-inverse">Découvrir nos projets</Link>
            <Link to="/contact" className="action-link action-on-image">Contactez-nous</Link>
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.editorial} aria-labelledby="site-visit-title">
          <h2 id="site-visit-title" className="editorial-title">Ce que nous regardons sur place.</h2>
          <div className={styles.prose}>
            <p>Lors de la première visite, nous faisons le parcours qui sera celui des habitants ou des visiteurs. Depuis la rue jusqu’à l’intérieur, nous regardons où arrive la lumière, quelles vues s’ouvrent et ce qui mérite d’être conservé.</p>
            <p>Ces observations font naître des questions concrètes. Où placer l’entrée ? Quelles pièces rapprocher ? Nous en discutons avec vous en tenant compte de vos priorités et de votre budget. Les premiers croquis permettent de comparer plusieurs réponses.</p>
            <Link to="/studio" className={styles.textLink}>Découvrir le studio</Link>
          </div>
        </section>

        <Process
          className={styles.process}
          description="Une fois les premières options dessinées, nous précisons avec vous les parcours, les ouvertures et les matériaux. C’est à ces décisions que le projet doit sa forme."
        />

        <section className={styles.expertise} aria-labelledby="expertise-title">
          <div className={styles.sectionHeading}>
            <h2 id="expertise-title" className="editorial-title">Nos domaines d’expertise</h2>
            <Link to="/services" className={styles.textLink}>Découvrir nos services</Link>
          </div>
          <ul className={styles.expertiseList} role="list">
            {expertise.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.portfolio} aria-labelledby="work-title">
          <div className={styles.sectionHeading}>
            <div className={styles.portfolioIntro}>
              <h2 id="work-title" className="editorial-title">Deux projets, deux échelles</h2>
              <p>Accueillir du public ou dessiner une maison pour une famille pose des questions différentes. Le concours FEMAFOOT et la villa contemporaine en donnent deux exemples.</p>
            </div>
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

        {projects.length > 0 && (
          <section ref={galleryRef} className={styles.gallery} aria-labelledby="home-gallery-title">
            <h2 id="home-gallery-title" className="editorial-title">Explorer les projets</h2>
            <p className={styles.projectCount}>{projects.length} {projects.length === 1 ? "projet" : "projets"}</p>
            <ProjectCards projects={projects} active={active} onSelect={selectCard} galleryUrl={pathname + search} />
          </section>
        )}

        <ProjectPerspectives />

        <section className={styles.contact} aria-labelledby="contact-title">
          <img src={imageBase + "atelier-paysage.webp"} alt="" loading="lazy" />
          <div className={styles.contactContent}>
            <h2 id="contact-title">Votre projet commence par une conversation.</h2>
            <p>Racontez-nous où se trouve le lieu et ce que vous aimeriez y construire ou transformer. Ce sera le point de départ de notre échange.</p>
            <div className={styles.contactActions}>
              <Link to="/contact" className="action-link action-inverse">Contactez-nous</Link>
              <a className={styles.contactPhone} href={officePhones[0].href}>Appeler le cabinet</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
