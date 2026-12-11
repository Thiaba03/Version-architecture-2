import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

const links = [
  { name: "Accueil", path: "/" },
  { name: "Projets", path: "/projets" },
  { name: "Le studio", path: "/studio" },
  { name: "Services", path: "/services" }
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".mobileLink", { y: 25, opacity: 0 }, {
        y: 0, opacity: 1, duration: .6, stagger: .09, ease: "power3.out"
      });
    });
    return () => ctx.revert();
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const overHero = ["/", "/projets", "/studio"].includes(pathname) && !scrolled && !menuOpen;

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${overHero ? styles.overHero : ""}`}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <img src={`${import.meta.env.BASE_URL}images/ada-architecture.png`} width={432} height={412} alt="ADA Architecture — Accueil" />
          </Link>
          <nav className={styles.desktopNav} aria-label="Navigation principale">
            {links.map(link => (
              <NavLink key={link.path} to={link.path}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                {link.name}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className={styles.contactButton} onClick={closeMenu}>
            Contactez-nous
          </Link>
          <button className={styles.menuButton} onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen}>
            <Icon icon={menuOpen ? X : Menu} size={22} />
          </button>
        </div>
      </header>
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ""}`}
        aria-hidden={!menuOpen}>
        <nav className={styles.mobileNav} aria-label="Navigation mobile">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={({ isActive }) => `mobileLink ${styles.mobileLink} ${isActive ? styles.active : ""}`}>
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}
            className={`mobileLink ${styles.mobileContact}`}>
            Contactez-nous
          </Link>
        </nav>
        <span className={styles.menuCaption}>CRÉER DES ESPACES QUI ONT DU SENS.</span>
      </div>
    </>
  );
}
