import { Link, useLocation, useParams } from "react-router-dom";
import projects from "../../data/projects";
import ModelViewer from "../../components/ModelViewer/ModelViewer";
import styles from "./ProjectDetails.module.css";

export default function ProjectDetails() {
  const { slug } = useParams();
  const { state } = useLocation();
  const galleryUrl = state?.galleryUrl;
  const project = projects.find(item => item.slug === slug);

  if (!project) {
    return <section className="page-shell"><h1 className="page-title">Projet introuvable</h1><Link className="action-link" to="/projets">Retour aux projets</Link></section>;
  }

  return (
    <article className="page-shell">
      <Link className={`action-link ${styles.back}`} to={galleryUrl || "/projets"} state={galleryUrl ? { restoreGallery: true, galleryScroll: state.galleryScroll } : undefined}>
        {galleryUrl ? "Retour aux projets" : "Tous les projets"}
      </Link>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">{[project.status || (project.illustrative ? "Concept d’architecture" : project.category), project.location].filter(Boolean).join(" · ")}</p>
          <h1 className="page-title">{project.detailTitle || project.title}</h1>
        </div>
        {!project.narrative && <p className={styles.description}>{project.description}</p>}
      </header>
      <div className={styles.overview}>
        <figure className={styles.coverFigure}>
          <img className={project.preserveImageRatio ? styles.coverOriginal : styles.cover} src={project.cover} alt={project.coverCaption || project.title} fetchpriority="high" />
          {project.coverCaption && <figcaption>{project.coverCaption}</figcaption>}
        </figure>
        <dl className={styles.meta}>
          {!project.illustrative && project.year && <div><dt>Année</dt><dd>{project.year}</dd></div>}
          {project.location && <div><dt>Localisation</dt><dd>{project.location}</dd></div>}
          {project.surface && <div><dt>Surface</dt><dd>{project.surface}</dd></div>}
          {project.status && <div><dt>Statut</dt><dd>{project.status}</dd></div>}
          <div><dt>Typologie</dt><dd>{project.buildingType || project.category}</dd></div>
        </dl>
      </div>
      {project.narrative && (
        <section className={styles.narrative} aria-labelledby="narrative-title">
          <h2 id="narrative-title" className="editorial-title">Le projet</h2>
          {project.narrative.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      )}
      {project.images.length > 0 && (
        <section className={styles.gallery} aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="editorial-title">En images</h2>
          <div className={project.preserveImageRatio ? `${styles.photos} ${styles.originalPhotos}` : styles.photos}>
            {project.images.map((image, i) => {
              const caption = project.imageCaptions?.[i];
              return (
                <figure key={image}>
                  <img src={image} alt={caption || `${project.title} — vue ${i + 1}`} loading="lazy" />
                  {caption && <figcaption>{caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        </section>
      )}
      {project.model && (
        <section className={styles.modelSection}>
          <h2 className="editorial-title">Le projet en volume</h2>
          <ModelViewer modelUrl={project.model} />
        </section>
      )}
      <Link className="action-link action-primary" to="/contact">Contactez-nous</Link>
    </article>
  );
}
