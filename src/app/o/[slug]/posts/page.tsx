"use client";

import { useState } from "react";
import { use } from "react";
import Link from "next/link";
import { usePosts } from "@/hooks/use-posts";
import { PostList } from "@/components/posts/post-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Search, Filter } from "lucide-react";

interface PostsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function PostsPage({ params }: PostsPageProps) {
  const { slug } = use(params);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showDrafts, setShowDrafts] = useState(false);

  const { data, isLoading, error } = usePosts(slug, {
    page,
    limit: 10,
    search: search || undefined,
    status: showDrafts ? undefined : "PUBLISHED",
  });

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Publications</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Actualités et informations de votre organisation
          </p>
        </div>
        <Link href={`/o/${slug}/posts/new`}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle publication
          </Button>
        </Link>
      </div>

      {/* Filtres et recherche */}
      <Card className="p-4">
        <div className="flex flex-col gap-4 md:flex-row">
          {/* Barre de recherche */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une publication..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1); // Reset à la page 1 lors d'une recherche
                }}
                className="w-full rounded-lg border py-2 pl-10 pr-4 focus:border-transparent focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filtres */}
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <label className="flex cursor-pointer items-center space-x-2">
              <input
                type="checkbox"
                checked={showDrafts}
                onChange={(e) => {
                  setShowDrafts(e.target.checked);
                  setPage(1);
                }}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary"
              />
              <span className="text-sm font-medium">Afficher les brouillons</span>
            </label>
          </div>
        </div>
      </Card>

      {/* Liste des posts */}
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse p-6">
              <div className="mb-3 h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="mb-3 h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="mb-2 h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card className="p-6 text-center">
          <p className="text-red-500">
            Erreur lors du chargement des publications. Veuillez réessayer.
          </p>
        </Card>
      ) : data ? (
        <>
          <PostList
            posts={data.posts}
            orgSlug={slug}
            emptyMessage={
              search
                ? "Aucune publication ne correspond à votre recherche."
                : "Aucune publication pour le moment. Créez-en une !"
            }
          />

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-6">
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Précédent
              </Button>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Page {page} sur {data.pagination.totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
                disabled={page === data.pagination.totalPages}
              >
                Suivant
              </Button>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}
