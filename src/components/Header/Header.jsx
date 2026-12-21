import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Icon from "../Icon/Icon";
import styles from "./Header.module.css";

const links = [
  { name: "Accueil", path: "/" },
  { name: "Projets", path: "/projets" },
  { name: "Le studio", path: "/studio" },
  { name: "Services", path: "/services" }
];
const logoSrc = `${import.meta.env.BASE_URL}images/ada-architecture.png`;

export default function Header() {
  const { key, pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const openButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => setMenuOpen(false), [key]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)");
    function handleResize(event) {
      if (!event.matches) setMenuOpen(false);
    }
    mobile.addEventListener("change", handleResize);
    return () => mobile.removeEventListener("change", handleResize);
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    menu.showModal();
    document.body.style.overflow = "hidden";
    closeButtonRef.current.focus();
    return () => {
      menu.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && menuRef.current.contains(document.activeElement)) {
      openButtonRef.current.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const overHero = ["/", "/projets", "/studio"].includes(pathname) && !scrolled;

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${overHero ? styles.overHero : ""}`}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <img src={logoSrc} width={432} height={412} alt="ADA Architecture — Accueil" />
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
          <button ref={openButtonRef} type="button" className={styles.menuButton} onClick={event => {
            event.currentTarget.focus({ preventScroll: true });
            setMenuOpen(true);
          }}
            aria-label="Ouvrir le menu" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-haspopup="dialog">
            <Icon icon={Menu} size={22} />
          </button>
        </div>
      </header>
      <dialog id="mobile-menu" className={styles.mobileMenu} ref={menuRef}
        aria-label="Menu" data-lenis-prevent onCancel={event => {
          event.preventDefault();
          closeMenu();
        }}>
        <div className={`${styles.menuHeader} ${scrolled ? styles.menuHeaderCompact : ""}`}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <img src={logoSrc} width={432} height={412} alt="ADA Architecture — Accueil" />
          </Link>
          <Link to="/contact" className={styles.contactButton} onClick={closeMenu}>Contactez-nous</Link>
          <button ref={closeButtonRef} type="button" className={styles.menuButton} onClick={closeMenu} aria-label="Fermer le menu">
            <Icon icon={X} size={22} />
          </button>
        </div>
        <nav className={styles.mobileNav} aria-label="Navigation mobile">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} onClick={closeMenu}
              className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`}>
              {link.name}
            </NavLink>
          ))}
        </nav>
        <span className={styles.menuCaption}>CRÉER DES ESPACES QUI ONT DU SENS.</span>
      </dialog>
    </>
  );
}
