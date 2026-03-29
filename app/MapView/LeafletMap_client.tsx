"use client";

import { useEffect, useId, useMemo } from "react";

type MapMarker = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  snippet: string;
};

declare global {
  interface Window {
    L?: {
      map: (element: HTMLElement) => LeafletMapInstance;
      tileLayer: (url: string, options: Record<string, unknown>) => { addTo: (map: LeafletMapInstance) => void };
      marker: (coords: [number, number], options?: Record<string, unknown>) => { addTo: (map: LeafletMapInstance) => LeafletMarkerInstance };
      latLngBounds: (coords: [number, number][]) => unknown;
    };
  }
}

type LeafletMapInstance = {
  fitBounds: (bounds: unknown, options?: { padding?: [number, number] }) => void;
  remove: () => void;
};

type LeafletMarkerInstance = {
  bindPopup: (html: string) => LeafletMarkerInstance;
};

const LEAFLET_CSS_ID = "leaflet-css-cdn";
const LEAFLET_SCRIPT_ID = "leaflet-script-cdn";
const LEAFLET_CSS_URL = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_SCRIPT_URL = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function ensureLeafletAssets(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }

    if (!document.getElementById(LEAFLET_CSS_ID)) {
      const link = document.createElement("link");
      link.id = LEAFLET_CSS_ID;
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS_URL;
      document.head.appendChild(link);
    }

    if (window.L) {
      resolve();
      return;
    }

    const existingScript = document.getElementById(LEAFLET_SCRIPT_ID) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("Failed to load Leaflet")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = LEAFLET_SCRIPT_ID;
    script.src = LEAFLET_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Leaflet"));
    document.body.appendChild(script);
  });
}

export default function LeafletMapClient(props: { markers: MapMarker[] }) {
  const mapId = useId().replaceAll(":", "");
  const markers = useMemo(() => props.markers, [props.markers]);

  useEffect(() => {
    let map: LeafletMapInstance | undefined;

    async function boot() {
      if (!markers.length) {
        return;
      }

      await ensureLeafletAssets();

      const target = document.getElementById(mapId);
      if (!target || !window.L) {
        return;
      }

      map = window.L.map(target);

      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      const coords: [number, number][] = [];

      markers.forEach((marker, index) => {
        coords.push([marker.latitude, marker.longitude]);
        window.L
          ?.marker([marker.latitude, marker.longitude])
          .addTo(map!)
          .bindPopup(
            `<div class="leaflet-popup-copy"><strong>${index + 1}. ${escapeHtml(marker.title)}</strong><br />${escapeHtml(marker.snippet || `${marker.latitude}, ${marker.longitude}`)}</div>`
          );
      });

      map.fitBounds(window.L.latLngBounds(coords), { padding: [36, 36] });
    }

    void boot();

    return () => {
      map?.remove();
    };
  }, [mapId, markers]);

  return <div id={mapId} className="map-leaflet-canvas" />;
}
