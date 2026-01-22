"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Plus, Bell } from "lucide-react";
import { useAlerts } from "@/hooks/use-alerts";
import { AlertList } from "@/components/alerts/alert-list";

interface AlertsPageProps {
  params: Promise<{ slug: string }>;
}

export default function AlertsPage({ params }: AlertsPageProps) {
  const { slug } = use(params);
  const [page, setPage] = useState(1);
  const [showActiveOnly, setShowActiveOnly] = useState(true);

  const { data, isLoading, error } = useAlerts(slug, {
    page,
    limit: 12,
    active: showActiveOnly,
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* En-tête */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Alertes</h1>
          <p className="text-gray-600">
            {showActiveOnly ? "Alertes actives et à venir" : "Toutes les alertes"}
          </p>
        </div>
        <Link
          href={`/o/${slug}/alerts/new`}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90"
        >
          <Plus className="h-5 w-5" />
          Nouvelle alerte
        </Link>
      </div>

      {/* Filtre */}
      <div className="mb-8 rounded-lg bg-white p-6 shadow">
        <div className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showActiveOnly}
              onChange={(e) => {
                setShowActiveOnly(e.target.checked);
                setPage(1);
              }}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <Bell className="h-4 w-4 text-gray-600" />
            <span className="text-sm">Uniquement les alertes actives</span>
          </label>
        </div>
      </div>

      {/* Contenu */}
      {isLoading && (
        <div className="py-12 text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">
          Une erreur est survenue lors du chargement des alertes
        </div>
      )}

      {data && (
        <>
          <AlertList alerts={data.alerts} organizationSlug={slug} />

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="rounded-lg border px-4 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Précédent
              </button>
              <span className="px-4 py-2">
                Page {page} sur {data.pagination.totalPages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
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
