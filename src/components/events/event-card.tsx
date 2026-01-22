"use client";

import Link from "next/link";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Event } from "@/hooks/use-events";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface EventCardProps {
  event: Event;
  orgSlug: string;
}

export function EventCard({ event, orgSlug }: EventCardProps) {
  const startDate = new Date(event.startDate);
  const endDate = event.endDate ? new Date(event.endDate) : null;

  const formatEventDate = () => {
    if (event.allDay) {
      if (endDate && endDate.getTime() !== startDate.getTime()) {
        return `${format(startDate, "dd MMM yyyy", { locale: fr })} - ${format(endDate, "dd MMM yyyy", { locale: fr })}`;
      }
      return format(startDate, "dd MMMM yyyy", { locale: fr });
    }

    if (endDate) {
      const sameDay = startDate.toDateString() === endDate.toDateString();
      if (sameDay) {
        return `${format(startDate, "dd MMMM yyyy, HH:mm", { locale: fr })} - ${format(endDate, "HH:mm", { locale: fr })}`;
      }
      return `${format(startDate, "dd MMM HH:mm", { locale: fr })} - ${format(endDate, "dd MMM HH:mm", { locale: fr })}`;
    }

    return format(startDate, "dd MMMM yyyy à HH:mm", { locale: fr });
  };

  const isUpcoming = startDate > new Date();
  const isPast = endDate ? endDate < new Date() : startDate < new Date();

  return (
    <Link href={`/o/${orgSlug}/events/${event.slug}`}>
      <div className="flex h-full flex-col rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
        {/* Image */}
        {event.featuredImage && (
          <div className="-mx-6 -mt-6 mb-4">
            <img
              src={event.featuredImage}
              alt={event.title}
              className="h-48 w-full rounded-t-lg object-cover"
            />
          </div>
        )}

        {/* En-tête */}
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="mb-2 line-clamp-2 text-xl font-semibold">{event.title}</h3>
          </div>
          {isUpcoming && (
            <span className="ml-2 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
              À venir
            </span>
          )}
          {isPast && (
            <span className="ml-2 rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
              Passé
            </span>
          )}
        </div>

        {/* Description */}
        <p className="mb-4 line-clamp-3 flex-1 text-gray-600">{event.description}</p>

        {/* Métadonnées */}
        <div className="space-y-2 text-sm text-gray-500">
          {/* Date */}
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4" />
            <span>{formatEventDate()}</span>
          </div>

          {/* Lieu */}
          {event.location && (
            <div className="flex items-center">
              <MapPin className="mr-2 h-4 w-4" />
              <span className="line-clamp-1">
                {event.location}
                {event.address && ` - ${event.address}`}
              </span>
            </div>
          )}

          {/* RSVP */}
          {event.requiresRSVP && (
            <div className="flex items-center">
              <Users className="mr-2 h-4 w-4" />
              <span>
                Inscription requise
                {event.maxAttendees && ` (${event.maxAttendees} places max)`}
              </span>
            </div>
          )}

          {/* Date limite RSVP */}
          {event.rsvpDeadline && isUpcoming && (
            <div className="flex items-center text-orange-600">
              <Clock className="mr-2 h-4 w-4" />
              <span>
                Inscription avant le{" "}
                {format(new Date(event.rsvpDeadline), "dd/MM/yyyy à HH:mm", { locale: fr })}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm text-gray-500">
          <div className="flex items-center">
            {event.author.image ? (
              <img
                src={event.author.image}
                alt={event.author.name || "Auteur"}
                className="mr-2 h-6 w-6 rounded-full"
              />
            ) : (
              <div className="mr-2 h-6 w-6 rounded-full bg-gray-200" />
            )}
            <span>{event.author.name || "Anonyme"}</span>
          </div>
          <span>{format(new Date(event.createdAt), "dd/MM/yyyy", { locale: fr })}</span>
        </div>
      </div>
    </Link>
  );
}
