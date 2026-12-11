import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, ChevronDown, CircleCheck, MapPin, Phone } from "lucide-react";
import Icon from "../../components/Icon/Icon";
import ProjectQuestions from "../../components/ProjectQuestions/ProjectQuestions";
import { officeAddress, officeMap, officePhone, officePhoneHref } from "../../data/cabinet";
import OfficeMap from "./OfficeMap";
import styles from "./Contact.module.css";

const projectTypes = ["Maison individuelle", "Rénovation", "Aménagement intérieur", "Projet commercial", "Autre"];
const imageBase = `${import.meta.env.BASE_URL}images/`;
const directionsParams = new URLSearchParams({
  api: "1",
  destination: officeMap.coordinates.join(","),
});
const requiredFields = {
  name: "Indiquez votre nom et votre prénom.",
  email: "Indiquez votre adresse e-mail.",
  message: "Décrivez votre projet en quelques mots.",
};

function ProjectForm() {
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState("");
  const confirmationRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (submitted) confirmationRef.current?.focus();
  }, [submitted]);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = {};

    for (const [name, emptyMessage] of Object.entries(requiredFields)) {
      const field = form.elements.namedItem(name);
      if (!field.value.trim()) nextErrors[name] = emptyMessage;
      else if (field.validity.typeMismatch) nextErrors[name] = "Saisissez une adresse e-mail valide, par exemple vous@exemple.fr.";
    }

    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      requestAnimationFrame(() => form.elements.namedItem(firstInvalid)?.focus());
      return;
    }
    setSubmitted(form.elements.namedItem("name").value.trim());
  }

  function clearFieldError(event) {
    const { name } = event.target;
    if (errors[name]) setErrors(current => ({ ...current, [name]: "" }));
  }

  function validationAttributes(name) {
    return {
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  function startNewRequest() {
    setSubmitted("");
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  if (submitted) {
    return (
      <div className={styles.formPanel}>
        <div className={styles.confirmation} ref={confirmationRef} tabIndex={-1} role="status">
          <Icon icon={CircleCheck} size={22} />
          <h2>Saisie validée</h2>
          <p>Merci {submitted}. Ce formulaire est en mode démonstration. Aucun message n’a été envoyé.</p>
        </div>
        <button className={`action-link ${styles.secondaryButton}`} type="button" onClick={startNewRequest}>Nouvelle demande</button>
      </div>
    );
  }

  return (
    <form className={styles.formPanel} onSubmit={submit} onChange={clearFieldError} aria-labelledby="request-title" noValidate>
      <div className={styles.formHeading}>
        <h2 id="request-title">Votre demande</h2>
        <p>Les champs marqués d’un astérisque (*) sont obligatoires.</p>
      </div>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Nom et prénom <span aria-hidden="true">*</span></label>
          <input id="contact-name" name="name" ref={nameRef} autoComplete="name" placeholder="Votre nom" maxLength={100} required {...validationAttributes("name")} />
          {errors.name && <span id="contact-name-error" className={styles.fieldError}>{errors.name}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">E-mail <span aria-hidden="true">*</span></label>
          <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="vous@exemple.fr" required {...validationAttributes("email")} />
          {errors.email && <span id="contact-email-error" className={styles.fieldError}>{errors.email}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-phone">Téléphone <span className={styles.optional}>(facultatif)</span></label>
          <input id="contact-phone" type="tel" name="phone" autoComplete="tel" placeholder="Votre numéro" />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-organization">Organisme <span className={styles.optional}>(facultatif)</span></label>
          <input id="contact-organization" name="organization" autoComplete="organization" placeholder="Votre organisme" />
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="contact-type">Type de projet <span className={styles.optional}>(facultatif)</span></label>
          <div className={styles.selectField}>
            <select id="contact-type" name="type" defaultValue="">
              <option value="">Sélectionner un type de projet</option>
              {projectTypes.map(type => <option key={type}>{type}</option>)}
            </select>
            <Icon icon={ChevronDown} size={16} />
          </div>
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="contact-budget">Budget indicatif en FCFA <span className={styles.optional}>(facultatif)</span></label>
          <input id="contact-budget" name="budget" inputMode="numeric" placeholder="Ex. 10 000 000 FCFA" />
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="contact-message">Votre message <span aria-hidden="true">*</span></label>
          <textarea id="contact-message" name="message" rows={5} placeholder="Décrivez le lieu et ce que vous aimeriez réaliser…" maxLength={4000} required {...validationAttributes("message")} />
          {errors.message && <span id="contact-message-error" className={styles.fieldError}>{errors.message}</span>}
        </div>
      </div>
      <button className={`action-link action-primary ${styles.primaryButton}`} type="submit" aria-describedby="contact-demo-note">Valider ma demande</button>
      <p id="contact-demo-note" className={styles.note}>Formulaire de démonstration. Les messages ne sont pas envoyés.</p>
    </form>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const mapRef = useRef(null);

  function showSection(section) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="page-shell">
      <div className={styles.inner}>
        <section className={styles.layout} aria-labelledby="contact-title">
          <header className={styles.heading}>
            <div>
              <h1 id="contact-title" className="page-title">Contactez-nous</h1>
              <p>Racontez-nous ce que vous imaginez et où en est votre projet.</p>
            </div>
            <div className={styles.details}>
              <span className={styles.icon}><Icon icon={MapPin} /></span>
              <address>
                <strong>Adresse du cabinet</strong>
                <p>{officeAddress.street}<br />{officeAddress.city}, {officeAddress.country}</p>
                <button className={styles.mapShortcut} type="button" onClick={() => showSection(mapRef.current)}>Voir la carte</button>
              </address>
            </div>
            {officePhone && (
              <a className={`${styles.details} ${styles.phone}`} href={officePhoneHref}>
                <span className={styles.icon}><Icon icon={Phone} /></span>
                <span><strong>Téléphone</strong><span className={styles.number}>{officePhone}</span></span>
              </a>
            )}
          </header>
          <div className={styles.formArea} ref={formRef} tabIndex={-1} aria-label="Formulaire de contact" role="region">
            <ProjectForm />
          </div>
          <figure className={styles.projectPhoto}>
            <img src={imageBase + "villa-contemporaine-salon.webp"} alt="Salon aux baies vitrées et aux finitions en bois et en pierre claire" />
            <figcaption>Villa contemporaine · Salon</figcaption>
          </figure>
        </section>

        <section className={styles.mapSection} aria-labelledby="office-map-title" ref={mapRef} tabIndex={-1}>
          <div className={styles.mapHeader}>
            <div>
              <h2 id="office-map-title" className="editorial-title">Venir au cabinet</h2>
              <p>{officeAddress.street}, {officeAddress.city}, {officeAddress.country}.</p>
            </div>
            <a className="action-link" href={`https://www.google.com/maps/dir/?${directionsParams}`} target="_blank" rel="noopener noreferrer">
              Ouvrir l’itinéraire <Icon icon={ArrowUpRight} size={16} />
            </a>
          </div>
          <OfficeMap />
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <div><h2 id="faq-title" className="editorial-title">Questions fréquentes</h2><p>Avant de prendre contact avec le studio.</p></div>
          <ProjectQuestions className={styles.questions} />
        </section>

        <section className={styles.invitation} aria-labelledby="contact-invitation">
          <img src={imageBase + "villa-contemporaine-sejour.webp"} alt="" loading="lazy" />
          <div className={styles.invitationText}>
            <h2 id="contact-invitation" className="editorial-title">Commençons par un échange.</h2>
            <button type="button" className="action-link action-inverse" onClick={() => showSection(formRef.current)}>
              Accéder au formulaire <Icon icon={ArrowUp} size={16} />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
