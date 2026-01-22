"use client";

import { Event } from "@/hooks/use-events";
import { EventCard } from "./event-card";

interface EventListProps {
  events: Event[];
  orgSlug: string;
}

export function EventList({ events, orgSlug }: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="rounded-lg bg-white py-12 text-center shadow">
        <p className="text-gray-500">Aucun événement trouvé</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} orgSlug={orgSlug} />
      ))}
    </div>
  );
}
