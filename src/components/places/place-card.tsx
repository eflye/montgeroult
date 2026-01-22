"use client";

import { Place } from "@/hooks/use-places";
import Link from "next/link";
import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";

interface PlaceCardProps {
  place: Place;
  organizationSlug: string;
}

export function PlaceCard({ place, organizationSlug }: PlaceCardProps) {
  return (
    <Link
      href={`/o/${organizationSlug}/places/${place.id}`}
      className="block rounded-lg bg-white p-6 shadow transition-shadow hover:shadow-lg"
    >
      <div className="flex gap-4">
        {/* Logo */}
        {place.logo && (
          <div className="flex-shrink-0">
            <img src={place.logo} alt={place.name} className="h-16 w-16 rounded-lg object-cover" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          {/* Titre */}
          <h3 className="mb-2 truncate text-lg font-semibold">{place.name}</h3>

          {/* Description */}
          {place.description && (
            <p className="mb-3 line-clamp-2 text-sm text-gray-600">{place.description}</p>
          )}

          {/* Informations */}
          <div className="space-y-1 text-sm text-gray-500">
            {/* Adresse */}
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span className="line-clamp-1">
                {place.address}, {place.postalCode} {place.city}
              </span>
            </div>

            {/* Contact */}
            <div className="flex flex-wrap gap-4">
              {place.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{place.phone}</span>
                </div>
              )}
              {place.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{place.email}</span>
                </div>
              )}
              {place.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="text-primary hover:underline">Site web</span>
                </div>
              )}
            </div>

            {/* Horaires */}
            {place.openingHours && (
              <div className="mt-2 flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span className="line-clamp-2 whitespace-pre-line text-xs">
                  {place.openingHours}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
