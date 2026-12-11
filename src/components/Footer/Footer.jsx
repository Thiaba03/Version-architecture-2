import { config } from "@fortawesome/fontawesome-svg-core";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUp, Phone } from "lucide-react";
import { Link, useMatch } from "react-router-dom";
import { instagramUrl, officeAddress, officePhone, officePhoneHref } from "../../data/cabinet";
import Icon from "../Icon/Icon";
import styles from "./Footer.module.css";

config.autoAddCss = false;

const instagramIcon = <FontAwesomeIcon icon={faInstagram} width={18} height={18} aria-hidden="true" focusable="false" />;

export default function Footer() {
  const studio = Boolean(useMatch("/studio"));

  function returnToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <footer className={studio ? `${styles.footer} ${styles.studioFooter}` : styles.footer}>
      <div className={styles.panel}>
        <div className={styles.columns}>
          <div className={styles.identity}>
            <Link to="/" className={styles.brand} aria-label="ADA Architecture — Accueil">
              <img src={`${import.meta.env.BASE_URL}images/ada-icone.png`} width={64} height={64} alt="" loading="lazy" />
              <span>ADA Architecture</span>
            </Link>
            <p>Studio d’architecture et de design. Nous concevons des lieux de vie, de travail et d’accueil.</p>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2 id="footer-navigation">Navigation</h2>
            <ul className={styles.list}>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/projets">Projets</Link></li>
              <li><Link to="/studio">Le studio</Link></li>
              <li><Link to="/services">Services</Link></li>
            </ul>
          </nav>

          <section aria-labelledby="footer-services">
            <h2 id="footer-services">Savoir-faire</h2>
            <ul className={styles.list}>
              <li>Architecture résidentielle</li>
              <li>Architecture commerciale</li>
              <li>Aménagement intérieur</li>
              <li>Rénovation</li>
            </ul>
          </section>

          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact</h2>
            <p>{officeAddress.street}<br />{officeAddress.city}, {officeAddress.country}</p>
            <div className={styles.contactDetails}>
              {officePhone && (
                <a className={styles.contactRow} href={officePhoneHref}>
                  <Icon icon={Phone} size={16} />
                  {officePhone}
                </a>
              )}
              {instagramUrl ? (
                <a className={styles.contactRow} href={instagramUrl} aria-label="ADA Architecture sur Instagram">
                  {instagramIcon}
                  Instagram
                </a>
              ) : (
                <span className={styles.contactRow}>
                  {instagramIcon}
                  Instagram
                </span>
              )}
            </div>
            <Link to="/contact" className={styles.contactLink}>Contactez-nous</Link>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} ADA Architecture</p>
          <button type="button" className={styles.topLink} onClick={returnToTop}>
            Retour en haut <Icon icon={ArrowUp} size={16} />
          </button>
        </div>
      </div>

      {!studio && <div className={styles.wordmark} aria-hidden="true">ADA</div>}
    </footer>
  );
}
