"use client";

import { use, useState } from "react";
import { usePost, useDeletePost } from "@/hooks/use-posts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow, format } from "date-fns";
import { fr } from "date-fns/locale";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Edit, Trash2, Calendar, User, Tag, FileText } from "lucide-react";

interface PostDetailPageProps {
  params: Promise<{
    slug: string;
    id: string;
  }>;
}

export default function PostDetailPage({ params }: PostDetailPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: post, isLoading, error } = usePost(slug, id);
  const deletePost = useDeletePost(slug);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = async () => {
    try {
      await deletePost.mutateAsync(id);
      toast.success("Publication supprimée avec succès");
      router.push(`/o/${slug}/posts`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur lors de la suppression");
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Card className="animate-pulse p-8">
          <div className="mb-4 h-8 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mb-2 h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
        </Card>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-4xl">
        <Card className="p-8 text-center">
          <p className="mb-4 text-red-500">Publication non trouvée</p>
          <Link href={`/o/${slug}/posts`}>
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux publications
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: fr,
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Barre d'actions */}
      <div className="flex items-center justify-between">
        <Link href={`/o/${slug}/posts`}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Button>
        </Link>
        <div className="flex items-center space-x-2">
          <Link href={`/o/${slug}/posts/${id}/edit`}>
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Modifier
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer
          </Button>
        </div>
      </div>

      {/* Contenu principal */}
      <Card className="p-8">
        {/* Statut */}
        {post.status === "DRAFT" && (
          <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800 dark:bg-yellow-900/20">
            <p className="font-medium text-yellow-800 dark:text-yellow-200">
              📝 Cette publication est en brouillon
            </p>
          </div>
        )}

        {/* Titre */}
        <h1 className="mb-6 text-4xl font-bold">{post.title}</h1>

        {/* Métadonnées */}
        <div className="mb-8 flex flex-wrap gap-4 border-b pb-6 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center space-x-2">
            {post.author.image ? (
              <img
                src={post.author.image}
                alt={post.author.name || "Avatar"}
                className="h-6 w-6 rounded-full"
              />
            ) : (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700">
                <User className="h-3 w-3" />
              </div>
            )}
            <span className="font-medium">{post.author.name || "Anonyme"}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>{timeAgo}</span>
            <span className="text-gray-400">•</span>
            <span>{format(new Date(post.createdAt), "dd MMMM yyyy", { locale: fr })}</span>
          </div>
        </div>

        {/* Contenu */}
        <div className="prose dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap">{post.content}</div>
        </div>

        {/* Pièces jointes */}
        {post.attachments && post.attachments.length > 0 && (
          <div className="mt-8 border-t pt-6">
            <h3 className="mb-4 flex items-center text-lg font-semibold">
              <FileText className="mr-2 h-5 w-5" />
              Pièces jointes ({post.attachments.length})
            </h3>
            <div className="grid gap-3">
              {post.attachments.map((attachment) => (
                <a
                  key={attachment.id}
                  href={attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 rounded-lg border p-3 transition hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{attachment.name}</p>
                    <p className="text-sm text-gray-500">
                      {(attachment.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Modal de confirmation de suppression */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <Card className="mx-4 max-w-md p-6">
            <h3 className="mb-4 text-xl font-bold">Confirmer la suppression</h3>
            <p className="mb-6 text-gray-600 dark:text-gray-400">
              Êtes-vous sûr de vouloir supprimer cette publication ? Cette action est irréversible.
            </p>
            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deletePost.isPending}
              >
                Annuler
              </Button>
              <Button
                variant="default"
                onClick={handleDelete}
                disabled={deletePost.isPending}
                className="bg-red-600 hover:bg-red-700"
              >
                {deletePost.isPending ? "Suppression..." : "Supprimer"}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
