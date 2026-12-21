import { useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ZoomIn } from "lucide-react";
import projects from "../../data/projects";
import Icon from "../../components/Icon/Icon";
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

  return <ProjectArticle key={slug} project={project} galleryUrl={galleryUrl} galleryScroll={state?.galleryScroll} />;
}

function ProjectArticle({ project, galleryUrl, galleryScroll }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const lightboxRef = useRef(null);
  const closeRef = useRef(null);
  const status = project.status || (project.illustrative ? "Concept" : null);
  const reference = project.illustrative || status === "Démonstration";
  const photos = [
    { src: project.cover, caption: project.coverCaption },
    ...project.images.map((src, index) => ({ src, caption: project.imageCaptions?.[index] })),
  ];
  const currentPhoto = photos[photoIndex];

  function openPhoto(index, button) {
    button.focus({ preventScroll: true });
    setPhotoIndex(index);
    lightboxRef.current.showModal();
    closeRef.current.focus();
  }

  function changePhoto(step) {
    setPhotoIndex(index => (index + step + photos.length) % photos.length);
  }

  function handlePhotoKeys(event) {
    if (photos.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      changePhoto(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function photoFigure(photo, index, imageClass) {
    const caption = photo.caption || (reference ? "Image d’illustration" : null);
    return (
      <figure key={photo.src} className={index === 0 ? styles.coverFigure : undefined}>
        <button type="button" className={styles.photoButton} aria-haspopup="dialog"
          aria-label={`Agrandir l’image ${index + 1} sur ${photos.length}`}
          onClick={event => openPhoto(index, event.currentTarget)}>
          <img className={imageClass} src={photo.src} alt={caption || `${project.title} — vue ${index + 1}`}
            loading={index === 0 ? "eager" : "lazy"} decoding="async" />
          <span className={styles.zoomIcon}><Icon icon={ZoomIn} size={19} /></span>
        </button>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    );
  }

  return (
    <article className="page-shell">
      <Link className={`action-link ${styles.back}`} to={galleryUrl || "/projets"} state={galleryUrl ? { restoreGallery: true, galleryScroll } : undefined}>
        {galleryUrl ? "Retour aux projets" : "Tous les projets"}
      </Link>
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">{[status || project.category, project.location].filter(Boolean).join(" · ")}</p>
          <h1 className="page-title">{project.detailTitle || project.title}</h1>
        </div>
        {!project.narrative && <p className={styles.description}>{project.description}</p>}
      </header>
      <div className={styles.overview}>
        {photoFigure(photos[0], 0, project.preserveImageRatio ? styles.coverOriginal : styles.cover)}
        <dl className={styles.meta}>
          <div><dt>Localisation</dt><dd>{project.location || "Non renseignée"}</dd></div>
          <div><dt>Nature de la mission</dt><dd>{project.mission || (reference ? "Étude illustrative" : "Non renseignée")}</dd></div>
          <div><dt>Année</dt><dd>{project.year && project.year !== "—" ? project.year : "Non renseignée"}</dd></div>
          <div><dt>Statut</dt><dd>{status || "Non renseigné"}</dd></div>
          {project.surface && <div><dt>Surface</dt><dd>{project.surface}</dd></div>}
          <div><dt>Typologie</dt><dd>{project.buildingType || project.category}</dd></div>
        </dl>
      </div>
      {project.narrative && (
        <section className={styles.narrative} aria-labelledby="narrative-title">
          <h2 id="narrative-title" className="editorial-title">Le projet</h2>
          {project.narrative.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      )}
      {photos.length > 1 && (
        <section className={styles.gallery} aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="editorial-title">En images</h2>
          <div className={project.preserveImageRatio ? `${styles.photos} ${styles.originalPhotos}` : styles.photos}>
            {photos.slice(1).map((photo, index) => photoFigure(photo, index + 1))}
          </div>
        </section>
      )}
      {project.model && (
        <section className={styles.modelSection}>
          <h2 className="editorial-title">Le projet en volume</h2>
          <ModelViewer modelUrl={project.model} />
        </section>
      )}
      <dialog className={styles.lightbox} ref={lightboxRef} aria-label={`Galerie — ${project.title}`}
        data-lenis-prevent onKeyDown={handlePhotoKeys}>
        <div className={styles.lightboxHeader}>
          <span aria-live="polite">Image {photoIndex + 1} sur {photos.length}</span>
          <button type="button" ref={closeRef} onClick={() => lightboxRef.current.close()}>Fermer</button>
        </div>
        <figure className={styles.lightboxPhoto}>
          <img src={currentPhoto.src} alt={currentPhoto.caption || (reference ? "Image d’illustration" : `${project.title} — vue ${photoIndex + 1}`)} loading="lazy" />
          {(currentPhoto.caption || reference) && <figcaption>{currentPhoto.caption || "Image d’illustration"}</figcaption>}
        </figure>
        {photos.length > 1 && (
          <div className={styles.lightboxControls}>
            <button type="button" onClick={() => changePhoto(-1)}>Précédente</button>
            <button type="button" onClick={() => changePhoto(1)}>Suivante</button>
          </div>
        )}
      </dialog>
      <Link className="action-link action-primary" to="/contact">Contactez-nous</Link>
    </article>
  );
}
