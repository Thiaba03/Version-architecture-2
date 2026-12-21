import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import Icon from "../../components/Icon/Icon";
import { officeAddress } from "../../data/cabinet";
import styles from "./Studio.module.css";

const baseUrl = import.meta.env.BASE_URL;
const poster = baseUrl + "images/studio-locaux-facade.webp";
const videoUrl = baseUrl + "videos/studio-locaux.mp4";

function play(video) {
  video.play()?.catch(() => {
    // Autoplay can be blocked. The poster and the manual control remain available.
  });
}

export default function StudioHero({ onDiscover }) {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const wantsPlayback = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = typeof IntersectionObserver !== "function";
    wantsPlayback.current = !motion.matches && !navigator.connection?.saveData;

    function syncPlayback() {
      if (visible && !document.hidden && wantsPlayback.current && !video.error) {
        play(video);
      } else {
        video.pause();
      }
    }

    function onMotionChange(event) {
      if (event.matches) wantsPlayback.current = false;
      syncPlayback();
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: .12 });
    observer?.observe(heroRef.current);
    if (visible) syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener?.("change", onMotionChange);

    return () => {
      observer?.disconnect();
      video.pause();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    wantsPlayback.current = video.paused;
    if (wantsPlayback.current) play(video);
    else video.pause();
  }

  return (
    <header className={styles.hero} ref={heroRef}>
      <img className={styles.heroPoster} src={poster} alt="" width={1920} height={1080} fetchpriority="high" />
      <video
        ref={videoRef}
        className={styles.heroVideo}
        src={videoUrl}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        hidden={unavailable}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />
      <div className={styles.heroText}>
        <p>ADA Architecture · {officeAddress.city}</p>
        <h1>Le studio</h1>
        <p>Notre cabinet d’architecture, de rénovation et d’aménagement intérieur à Hamdallaye ACI 2000.</p>
        <button type="button" className={`action-link action-inverse ${styles.discover}`} onClick={onDiscover}>
          Découvrir le studio <Icon icon={ArrowDown} size={16} />
        </button>
      </div>
      <p className={styles.heroCredit}>Visuel d’illustration</p>
      {!unavailable && (
        <button type="button" className={styles.videoControl} onClick={togglePlayback}
          aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}>
          <Icon icon={playing ? Pause : Play} />
        </button>
      )}
    </header>
  );
}
