import { useEffect, useRef, useState } from "react";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import "leaflet/dist/leaflet.css";
import { officeAddress, officeMap } from "../../data/cabinet";
import styles from "./Contact.module.css";

export default function OfficeMap() {
  const mapRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const container = mapRef.current;
    let active = true;
    let map;

    async function showMap() {
      try {
        const leaflet = await import("leaflet");
        if (!active) return;

        map = leaflet.map(container, {
          center: officeMap.coordinates,
          zoom: 17,
          scrollWheelZoom: false,
          zoomControl: false,
        });

        leaflet.control.zoom({
          zoomInTitle: "Agrandir la carte",
          zoomOutTitle: "Réduire la carte",
        }).addTo(map);

        const tiles = leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          referrerPolicy: "strict-origin-when-cross-origin",
        });
        tiles.on("tileload", () => setUnavailable(false));
        tiles.on("load", () => {
          if (!container.querySelector(".leaflet-tile-loaded")) setUnavailable(true);
        });
        tiles.addTo(map);

        const pin = leaflet.divIcon({
          className: styles.mapPin,
          html: icon(faLocationDot, { attributes: { "aria-hidden": "true" } }).html.join(""),
          iconSize: [26, 34],
          iconAnchor: [13, 34],
        });
        leaflet.marker(officeMap.coordinates, { icon: pin, interactive: false, keyboard: false })
          .bindTooltip(officeMap.building, { permanent: true, direction: "right", offset: [12, -16] })
          .addTo(map);
      } catch {
        if (active) setUnavailable(true);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      showMap();
    }, { rootMargin: "200px" });
    observer.observe(container);

    return () => {
      active = false;
      observer.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <>
      <div
        ref={mapRef}
        className={styles.mapFrame}
        role="region"
        aria-label={`Carte de l’immeuble ABK2 à ${officeAddress.city}`}
        data-lenis-prevent-touch
      />
      <p className={styles.mapNote} role="status">
        {unavailable
          ? "Le fond de carte est indisponible. Le bouton « Ouvrir l’itinéraire » reste accessible."
          : "L’épingle rouge indique l’immeuble ABK2."}
      </p>
    </>
  );
}
