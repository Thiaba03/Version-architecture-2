import { useCallback, useLayoutEffect, useRef, useState } from "react";
import styles from "./Opening.module.css";

const maximumDuration = 3000;

function shouldPlay() {
  return typeof window !== "undefined" &&
    typeof window.HTMLDialogElement?.prototype.showModal === "function" &&
    !window.matchMedia("(max-width: 650px), (prefers-reduced-motion: reduce)").matches;
}

function OpeningDialog({ onFinish }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    const timeout = window.setTimeout(onFinish, maximumDuration);

    return () => {
      window.clearTimeout(timeout);
      dialog.close();
    };
  }, [onFinish]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.screen}
      aria-label="Ouverture d’ADA Architecture"
      data-lenis-prevent
      onCancel={event => {
        event.preventDefault();
        onFinish();
      }}
      onAnimationEnd={event => {
        if (event.currentTarget === event.target) onFinish();
      }}
    >
      <div className={styles.light} aria-hidden="true" />
      <img
        className={styles.logo}
        src={`${import.meta.env.BASE_URL}images/ada-architecture.png`}
        width={432}
        height={412}
        alt="ADA Architecture"
        fetchpriority="high"
      />
    </dialog>
  );
}

export default function Opening() {
  const [playing, setPlaying] = useState(shouldPlay);
  const finish = useCallback(() => setPlaying(false), []);

  return playing ? <OpeningDialog onFinish={finish} /> : null;
}
