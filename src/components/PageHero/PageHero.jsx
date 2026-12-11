import styles from "./PageHero.module.css";

const imageUrl = `${import.meta.env.BASE_URL}images/femafoot-facade.webp`;

export default function PageHero() {
  return (
    <section className={styles.banner} aria-label="Présentation des projets">
      <div className={styles.bannerScene} style={{ "--banner-image": `url("${imageUrl}")` }} aria-hidden="true">
        <img src={imageUrl} alt="" width={1080} height={540} fetchpriority="high" />
        <span className={styles.bannerTitle}>Projets</span>
      </div>
    </section>
  );
}
