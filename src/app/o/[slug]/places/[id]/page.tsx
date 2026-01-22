"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Edit, Trash2, MapPin, Phone, Mail, Globe, Clock } from "lucide-react";
import { usePlace, useDeletePlace } from "@/hooks/use-places";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface PlaceDetailPageProps {
  params: Promise<{ slug: string; id: string }>;
}

export default function PlaceDetailPage({ params }: PlaceDetailPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const { data: place, isLoading, error } = usePlace(slug, id);
  const deletePlace = useDeletePlace(slug);

  const handleDelete = async () => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce lieu ?")) {
      return;
    }

    await deletePlace.mutateAsync(id);
    router.push(`/o/${slug}/places`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg bg-red-50 p-4 text-red-600">Lieu non trouvé</div>
      </div>
    );
  }

  const isAuthor = session?.user?.id === place.authorId;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* En-tête */}
      <div className="mb-8">
        <Link
          href={`/o/${slug}/places`}
          className="mb-4 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;annuaire
        </Link>

        <div className="flex items-start justify-between">
          <div className="flex flex-1 gap-4">
            {place.logo && (
              <img
                src={place.logo}
                alt={place.name}
                className="h-24 w-24 rounded-lg object-cover"
              />
            )}
            <div>
              <h1 className="mb-2 text-3xl font-bold">{place.name}</h1>
              <p className="text-sm text-gray-500">
                Par {place.author.name || place.author.email} •{" "}
                {new Date(place.createdAt).toLocaleDateString("fr-FR")}
              </p>
            </div>
          </div>

          {isAuthor && (
            <div className="flex gap-2">
              <Link
                href={`/o/${slug}/places/${id}/edit`}
                className="rounded-lg border p-2 text-gray-600 hover:border-primary hover:text-primary"
              >
                <Edit className="h-5 w-5" />
              </Link>
              <button
                onClick={handleDelete}
                className="rounded-lg border p-2 text-gray-600 hover:border-red-600 hover:text-red-600"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className="space-y-6 rounded-lg bg-white p-8 shadow">
        {/* Description */}
        {place.description && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Description</h2>
            <p className="whitespace-pre-line text-gray-700">{place.description}</p>
          </div>
        )}

        {/* Informations de contact */}
        <div>
          <h2 className="mb-3 text-xl font-semibold">Contact</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-gray-400" />
              <div>
                <p className="font-medium">{place.address}</p>
                <p className="text-gray-600">
                  {place.postalCode} {place.city}
                </p>
              </div>
            </div>

            {place.phone && (
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <a href={`tel:${place.phone}`} className="text-primary hover:underline">
                  {place.phone}
                </a>
              </div>
            )}

            {place.email && (
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <a href={`mailto:${place.email}`} className="text-primary hover:underline">
                  {place.email}
                </a>
              </div>
            )}

            {place.website && (
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-gray-400" />
                <a
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Visiter le site web
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Horaires */}
        {place.openingHours && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Horaires d&apos;ouverture</h2>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-gray-400" />
              <p className="whitespace-pre-line text-gray-700">{place.openingHours}</p>
            </div>
          </div>
        )}

        {/* Carte si coordonnées GPS disponibles */}
        {place.lat && place.lng && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Localisation</h2>
            <div className="rounded-lg bg-gray-100 p-4 text-center text-gray-600">
              <MapPin className="mx-auto mb-2 h-8 w-8" />
              <p>Carte à venir</p>
              <p className="text-sm">
                Coordonnées: {place.lat.toFixed(6)}, {place.lng.toFixed(6)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
