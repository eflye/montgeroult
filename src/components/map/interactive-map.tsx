"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  description?: string;
  slug?: string;
}

interface InteractiveMapProps {
  locations: MapLocation[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onMarkerClick?: (location: MapLocation) => void;
  className?: string;
}

export function InteractiveMap({
  locations,
  center = [48.8566, 2.3522], // Paris par défaut
  zoom = 12,
  height = "500px",
  onMarkerClick,
  className,
}: InteractiveMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      scrollWheelZoom: true,
    });

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, [center, zoom]);

  // Update markers when locations change
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;
    const markers: L.Marker[] = [];

    // Add markers for each location
    locations.forEach((location) => {
      const marker = L.marker([location.latitude, location.longitude])
        .addTo(map)
        .bindPopup(
          `<div class="p-2">
            <h3 class="font-semibold text-sm">${location.name}</h3>
            ${location.description ? `<p class="text-xs text-gray-600 mt-1">${location.description}</p>` : ""}
          </div>`
        );

      if (onMarkerClick) {
        marker.on("click", () => onMarkerClick(location));
      }

      markers.push(marker);
    });

    // Fit bounds to show all markers
    if (locations.length > 0) {
      const bounds = L.latLngBounds(locations.map((loc) => [loc.latitude, loc.longitude]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [locations, onMarkerClick]);

  return (
    <div
      ref={mapContainerRef}
      className={className}
      style={{ height, width: "100%", borderRadius: "0.5rem" }}
    />
  );
}
