"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Clock, Edit, Trash2 } from "lucide-react";
import { useEvent, useDeleteEvent } from "@/hooks/use-events";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface EventDetailPageProps {
  params: Promise<{ slug: string; id: string }>;
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const { data: event, isLoading, error } = useEvent(slug, id);
  const deleteEvent = useDeleteEvent(slug);

  const handleDelete = async () => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
      return;
    }

    await deleteEvent.mutateAsync(id);
    router.push(`/o/${slug}/events`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-500">Chargement de l&apos;événement...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-red-600">Événement non trouvé</p>
        </div>
      </div>
    );
  }

  const startDate = new Date(event.startDate);
  const endDate = event.endDate ? new Date(event.endDate) : null;
  const isUpcoming = startDate > new Date();
  const canEdit = session?.user?.id === event.authorId;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/events`}
          className="mb-4 inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux événements
        </Link>

        {isUpcoming && (
          <span className="ml-4 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            À venir
          </span>
        )}
      </div>

      {/* Contenu */}
      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        {/* Image */}
        {event.featuredImage && (
          <div className="h-64 w-full md:h-96">
            <img
              src={event.featuredImage}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-8">
          {/* Titre et actions */}
          <div className="mb-6 flex items-start justify-between">
            <h1 className="flex-1 text-4xl font-bold">{event.title}</h1>
            {canEdit && (
              <div className="ml-4 flex gap-2">
                <Link
                  href={`/o/${slug}/events/${id}/edit`}
                  className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                  title="Modifier"
                >
                  <Edit className="h-5 w-5" />
                </Link>
                <button
                  onClick={handleDelete}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  title="Supprimer"
                  disabled={deleteEvent.isPending}
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          {/* Métadonnées principales */}
          <div className="mb-6 grid grid-cols-1 gap-4 rounded-lg bg-gray-50 p-4 md:grid-cols-2">
            {/* Date */}
            <div className="flex items-start">
              <Calendar className="mr-3 mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-gray-600">Date de début</p>
                <p className="font-medium">
                  {format(startDate, event.allDay ? "dd MMMM yyyy" : "dd MMMM yyyy à HH:mm", {
                    locale: fr,
                  })}
                </p>
                {endDate && (
                  <>
                    <p className="mt-2 text-sm text-gray-600">Date de fin</p>
                    <p className="font-medium">
                      {format(endDate, event.allDay ? "dd MMMM yyyy" : "dd MMMM yyyy à HH:mm", {
                        locale: fr,
                      })}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Lieu */}
            {event.location && (
              <div className="flex items-start">
                <MapPin className="mr-3 mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-gray-600">Lieu</p>
                  <p className="font-medium">{event.location}</p>
                  {event.address && <p className="text-sm text-gray-500">{event.address}</p>}
                </div>
              </div>
            )}

            {/* RSVP */}
            {event.requiresRSVP && (
              <div className="flex items-start">
                <Users className="mr-3 mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-gray-600">Inscription</p>
                  <p className="font-medium">Inscription requise</p>
                  {event.maxAttendees && (
                    <p className="text-sm text-gray-500">{event.maxAttendees} places maximum</p>
                  )}
                </div>
              </div>
            )}

            {/* Date limite RSVP */}
            {event.rsvpDeadline && isUpcoming && (
              <div className="flex items-start">
                <Clock className="mr-3 mt-1 h-5 w-5 text-orange-500" />
                <div>
                  <p className="text-sm text-gray-600">Date limite d&apos;inscription</p>
                  <p className="font-medium text-orange-600">
                    {format(new Date(event.rsvpDeadline), "dd MMMM yyyy à HH:mm", { locale: fr })}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="prose mb-8 max-w-none">
            <h2 className="mb-4 text-2xl font-bold">Description</h2>
            <p className="whitespace-pre-wrap text-gray-700">{event.description}</p>
          </div>

          {/* Carte (si coordonnées GPS) */}
          {event.lat && event.lng && (
            <div className="mb-8">
              <h2 className="mb-4 text-2xl font-bold">Localisation</h2>
              <div className="flex h-64 items-center justify-center rounded-lg bg-gray-100">
                <p className="text-gray-500">
                  Carte à implémenter (lat: {event.lat}, lng: {event.lng})
                </p>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between border-t pt-6 text-sm text-gray-500">
            <div className="flex items-center">
              {event.author.image ? (
                <img
                  src={event.author.image}
                  alt={event.author.name || "Auteur"}
                  className="mr-3 h-10 w-10 rounded-full"
                />
              ) : (
                <div className="mr-3 h-10 w-10 rounded-full bg-gray-200" />
              )}
              <div>
                <p className="font-medium text-gray-900">{event.author.name || "Anonyme"}</p>
                <p className="text-xs">
                  Créé le {format(new Date(event.createdAt), "dd MMMM yyyy", { locale: fr })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
