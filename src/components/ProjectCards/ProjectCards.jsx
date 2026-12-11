import { useId, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./ProjectCards.module.css";

export default function ProjectCards({ projects, active, onSelect, galleryUrl }) {
  const galleryId = useId();
  const navigate = useNavigate();
  const touchStart = useRef(null);
  const total = projects.length;
  const visible = [...projects.slice(active), ...projects.slice(0, active)].slice(0, 3);

  function openProject(event, slug) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    navigate(`/projet/${slug}`, { state: { galleryUrl, galleryScroll: window.scrollY } });
  }

  function move(direction) {
    onSelect((active + direction + total) % total);
  }

  function startSwipe(event) {
    const { clientX, clientY } = event.touches[0];
    touchStart.current = { clientX, clientY };
  }

  function finishSwipe(event) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || total < 2) return;

    const { clientX, clientY } = event.changedTouches[0];
    const horizontal = clientX - start.clientX;
    const vertical = clientY - start.clientY;
    if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical)) {
      move(horizontal < 0 ? 1 : -1);
    }
  }

  return (
    <div className={styles.carousel} aria-label="Galerie de projets" role="region">
      <div className={styles.frame} onTouchStart={startSwipe} onTouchEnd={finishSwipe}>
        <div id={galleryId} className={styles.grid}>
          {visible.map(project => (
            <Link
              key={project.id}
              to={`/projet/${project.slug}`}
              onClick={event => openProject(event, project.slug)}
              className={styles.card}
              aria-label={`Voir le projet ${project.title}`}
            >
              <img src={project.cover} alt="" />
              <div className={styles.caption}>
                <p className={styles.meta}>
                  {[project.location, project.buildingType || project.category, project.status || (project.illustrative ? "Concept" : null)].filter(Boolean).join(" · ")}
                </p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        {total > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.previous}`} type="button" aria-label="Projet précédent" aria-controls={galleryId} onClick={() => move(-1)}>
              <Icon icon={ChevronLeft} />
            </button>
            <button className={`${styles.arrow} ${styles.next}`} type="button" aria-label="Projet suivant" aria-controls={galleryId} onClick={() => move(1)}>
              <Icon icon={ChevronRight} />
            </button>
          </>
        )}
      </div>
      {total > 1 && (
        <>
          <div className={styles.pagination} role="group" aria-label="Choisir un projet dans la galerie">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Afficher ${project.title}`}
                aria-controls={galleryId}
                aria-current={index === active ? "true" : undefined}
                onClick={() => onSelect(index)}
              >
                <span />
              </button>
            ))}
          </div>
          <p className={styles.status} role="status">{active + 1} sur {total} · {projects[active].title}</p>
        </>
      )}
    </div>
  );
}
