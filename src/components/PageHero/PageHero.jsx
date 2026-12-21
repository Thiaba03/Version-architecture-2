import styles from "./PageHero.module.css";

const imageBase = `${import.meta.env.BASE_URL}images/`;

export default function PageHero() {
  return (
    <section className={styles.banner} aria-label="Présentation des projets">
      <div className={styles.bannerScene}>
        <picture>
          <source media="(min-width: 600px)" srcSet={imageBase + "projets-villa-crepuscule-panoramique.webp"} />
          <img src={imageBase + "projets-villa-crepuscule.jpg"} alt="" width={735} height={985} fetchpriority="high" />
        </picture>
        <h1 className={styles.bannerTitle}>Projets</h1>
      </div>
    </section>
  );
}
