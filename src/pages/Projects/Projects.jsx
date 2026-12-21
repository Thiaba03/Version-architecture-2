import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useLocation, useSearchParams } from "react-router-dom";
import Icon from "../../components/Icon/Icon";
import PageHero from "../../components/PageHero/PageHero";
import ProjectLink from "../../components/ProjectCards/ProjectLink";
import projects from "../../data/projects";
import styles from "./Projects.module.css";

const clients = ["Particuliers", "État et organismes publics", "Entreprises et organismes privés"];
const buildings = [...new Set(projects.map(project => project.buildingType).filter(Boolean))];

export default function Projects() {
  const galleryRef = useRef(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const client = params.get("commanditaire") || "";
  const building = params.get("batiment") || "";
  const filterCount = Number(Boolean(client)) + Number(Boolean(building));
  const filters = [
    { key: "batiment", title: "Type de bâtiment", all: "Tous les bâtiments", options: buildings, value: building },
    { key: "commanditaire", title: "Commanditaire", all: "Tous les commanditaires", options: clients, value: client },
  ];
  const visible = projects.filter(project =>
    (!client || project.clientType === client) &&
    (!building || project.buildingType === building)
  );
  const first = Math.max(0, visible.findIndex(project => project.slug === params.get("carte")));
  const ordered = [...visible.slice(first), ...visible.slice(0, first)];
  const galleryUrl = location.pathname + location.search;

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

  return (
    <>
      <PageHero />
      <div className={`page-shell ${styles.pageContent}`}>
        <section ref={galleryRef} className={styles.gallery} aria-label="Galerie des projets">
          <div className={styles.controls}>
            <button type="button" className={`action-link ${styles.filterToggle}`}
              aria-controls="project-filters" aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen(open => !open)}>
              <Icon icon={SlidersHorizontal} size={16} />
              {filterCount ? `Filtres (${filterCount})` : "Filtres"}
            </button>
            <div className={styles.filters} id="project-filters" data-expanded={filtersOpen}>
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
              {filterCount > 0 && <button type="button" onClick={() => setParams({}, { replace: true })}>Réinitialiser les filtres</button>}
            </div>
          </div>
          {ordered.length > 0 ? (
            <ul className={styles.projectGrid} role="list">
              {ordered.map(project => {
                const status = project.status || (project.illustrative ? "Concept" : null);
                const details = [project.buildingType || project.category, project.location].filter(Boolean).join(" · ");

                return (
                  <li key={project.id}>
                    <ProjectLink slug={project.slug} galleryUrl={galleryUrl} className={styles.projectCard}>
                      <div className={styles.cardImage}>
                        <img src={project.cover} alt="" loading="lazy" decoding="async" />
                        {status && <span className={styles.tag}>{status}</span>}
                      </div>
                      <h2>{project.title}</h2>
                      <p className={styles.cardMeta}>{details}</p>
                      <p className={styles.cardDescription}>{project.description}</p>
                      <span className={`action-link action-primary ${styles.cardAction}`} aria-hidden="true">Voir le projet</span>
                    </ProjectLink>
                  </li>
                );
              })}
            </ul>
          ) : <p className={styles.empty}>Aucun projet ne correspond à ces critères.</p>}
        </section>
      </div>
    </>
  );
}
