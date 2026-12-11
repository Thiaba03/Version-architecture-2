import { useEffect, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import PageHero from "../../components/PageHero/PageHero";
import ProjectCards from "../../components/ProjectCards/ProjectCards";
import projects from "../../data/projects";
import styles from "./Projects.module.css";

const clients = ["Particuliers", "État et organismes publics", "Entreprises et organismes privés"];
const buildings = [...new Set(projects.map(project => project.buildingType).filter(Boolean))];
const feature = projects.find(project => project.slug === "villa-contemporaine");

export default function Projects() {
  const galleryRef = useRef(null);
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const client = params.get("commanditaire") || "";
  const building = params.get("batiment") || "";
  const filters = [
    { key: "batiment", title: "Type de bâtiment", all: "Tous les bâtiments", options: buildings, value: building },
    { key: "commanditaire", title: "Commanditaire", all: "Tous les commanditaires", options: clients, value: client },
  ];
  const visible = projects.filter(project =>
    (!client || project.clientType === client) && (!building || project.buildingType === building)
  );
  const active = Math.max(0, visible.findIndex(project => project.slug === params.get("carte")));

  useEffect(() => {
    if (!location.state?.restoreGallery) return;
    const frame = requestAnimationFrame(() => {
      const scroll = location.state.galleryScroll;
      if (Number.isFinite(scroll)) window.scrollTo({ top: scroll, behavior: "auto" });
      else galleryRef.current?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.state]);

  function updateFilter(key, value) {
    if ((params.get(key) || "") === value) return;

    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("carte");
    setParams(next, { replace: true });
  }

  function selectCard(index) {
    const next = new URLSearchParams(params);
    if (index === 0) next.delete("carte");
    else next.set("carte", visible[index].slug);
    setParams(next, { replace: true });
  }

  function showGallery() {
    const gallery = galleryRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gallery.focus({ preventScroll: true });
    gallery.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <>
      <PageHero />
      <div className={`page-shell ${styles.pageContent}`}>
        <header className={styles.hero}>
          <div className={styles.introduction}>
            <h1 className="page-title">Les projets <em>d’ADA Architecture</em></h1>
            <p>De la maison individuelle au siège institutionnel, les projets posent des questions différentes. Dans une villa, les ouvertures et les circulations organisent la vie quotidienne. Pour un équipement qui reçoit du public, le rapport entre le parvis, l’entrée et les espaces d’accueil détermine l’arrivée des visiteurs.</p>
            <button className="action-link action-primary" type="button" onClick={showGallery}>Découvrir la galerie</button>
          </div>
          {feature && (
            <Link to={`/projet/${feature.slug}`} className={styles.feature} aria-label={`Voir la fiche de ${feature.title}`}>
              <img src={feature.cover} alt="" fetchpriority="high" />
              <div className={styles.featureText}>
                <span>{feature.location || feature.buildingType}</span>
                <strong>{feature.title}</strong>
              </div>
            </Link>
          )}
        </header>

        <section ref={galleryRef} tabIndex={-1} className={styles.gallery} aria-labelledby="projects-gallery-title">
          <div className={styles.heading}>
            <h2 id="projects-gallery-title" className="editorial-title">Explorer les projets</h2>
            <p>Les fiches rassemblent les vues de chaque projet et précisent, lorsqu’il est connu, son statut. Les propositions de concours et les études de démonstration sont signalées dans la galerie.</p>
          </div>
          <div className={styles.filters}>
            {filters.map(({ key, title, all, options, value }) => (
              <fieldset key={key} className={styles.filterGroup}>
                <legend>{title}</legend>
                <div className={styles.options}>
                  {["", ...options].map(option => (
                    <button
                      key={option}
                      className={styles.option}
                      type="button"
                      aria-pressed={option === value}
                      onClick={() => updateFilter(key, option)}
                    >
                      {option || all}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className={styles.results}>
            <p role="status">{visible.length} {visible.length === 1 ? "projet" : "projets"}</p>
            {(client || building) && <button type="button" onClick={() => setParams({}, { replace: true })}>Réinitialiser les filtres</button>}
          </div>
          {visible.length > 0
            ? <ProjectCards projects={visible} active={active} onSelect={selectCard} galleryUrl={location.pathname + location.search} />
            : <p className={styles.empty}>Aucun projet ne correspond à ces critères.</p>}
        </section>
      </div>
    </>
  );
}
