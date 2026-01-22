"use client";

import { Place } from "@/hooks/use-places";
import { PlaceCard } from "./place-card";

interface PlaceListProps {
  places: Place[];
  organizationSlug: string;
}

export function PlaceList({ places, organizationSlug }: PlaceListProps) {
  if (places.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Aucun lieu trouvé</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} organizationSlug={organizationSlug} />
      ))}
    </div>
  );
}
