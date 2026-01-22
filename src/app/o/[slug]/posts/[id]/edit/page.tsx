"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { usePost, useUpdatePost } from "@/hooks/use-posts";
import { PostForm } from "@/components/posts/post-form";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CreatePostInput } from "@/lib/validations/post";

interface EditPostPageProps {
  params: Promise<{
    slug: string;
    id: string;
  }>;
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: post, isLoading, error } = usePost(slug, id);
  const updatePost = useUpdatePost(slug, id);

  const handleSubmit = async (data: CreatePostInput) => {
    try {
      await updatePost.mutateAsync(data);
      toast.success("Publication mise à jour avec succès !");
      router.push(`/o/${slug}/posts/${id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur lors de la mise à jour");
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Card className="animate-pulse p-8">
          <div className="mb-4 h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mb-6 h-8 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-32 w-full rounded bg-gray-200 dark:bg-gray-700" />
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

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Modifier la publication</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Apportez des modifications à votre publication
          </p>
        </div>
        <Link href={`/o/${slug}/posts/${id}`}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Annuler
          </Button>
        </Link>
      </div>

      {/* Formulaire */}
      <PostForm
        onSubmit={handleSubmit}
        isLoading={updatePost.isPending}
        defaultValues={{
          title: post.title,
          content: post.content,
          status: post.status,
        }}
        submitLabel="Enregistrer les modifications"
      />
    </div>
  );
}
