"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Plus, Search, Calendar } from "lucide-react";
import { useEvents } from "@/hooks/use-events";
import { EventList } from "@/components/events/event-list";

interface EventsPageProps {
  params: Promise<{ slug: string }>;
}

export default function EventsPage({ params }: EventsPageProps) {
  const { slug } = use(params);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showUpcoming, setShowUpcoming] = useState(true);

  const { data, isLoading, error } = useEvents(slug, {
    page,
    limit: 12,
    search: search || undefined,
    upcoming: showUpcoming,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* En-tête */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Événements</h1>
          <p className="text-gray-600">
            {showUpcoming ? "Découvrez les événements à venir" : "Tous les événements"}
          </p>
        </div>
        <Link
          href={`/o/${slug}/events/new`}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90"
        >
          <Plus className="h-5 w-5" />
          Nouvel événement
        </Link>
      </div>

      {/* Filtres */}
      <div className="mb-8 rounded-lg bg-white p-6 shadow">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Recherche */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un événement..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border py-2 pl-10 pr-4 focus:border-transparent focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filtre à venir */}
          <div className="flex items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={showUpcoming}
                onChange={(e) => {
                  setShowUpcoming(e.target.checked);
                  setPage(1);
                }}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Calendar className="h-4 w-4 text-gray-600" />
              <span className="text-sm">Uniquement les événements à venir</span>
            </label>
          </div>
        </div>
      </div>

      {/* Contenu */}
      {isLoading && (
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-500">Chargement des événements...</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-red-600">Erreur lors du chargement des événements</p>
        </div>
      )}

      {data && (
        <>
          <EventList events={data.events} orgSlug={slug} />

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-lg border px-4 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Précédent
              </button>
              <span className="px-4 py-2">
                Page {page} sur {data.pagination.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
                disabled={page === data.pagination.totalPages}
                className="rounded-lg border px-4 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Suivant
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
