"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useCreatePost } from "@/hooks/use-posts";
import { PostForm } from "@/components/posts/post-form";
import { toast } from "sonner";
import type { CreatePostInput } from "@/lib/validations/post";

interface NewPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function NewPostPage({ params }: NewPostPageProps) {
  const { slug } = use(params);
  const router = useRouter();
  const createPost = useCreatePost(slug);

  const handleSubmit = async (data: CreatePostInput) => {
    try {
      await createPost.mutateAsync(data);
      toast.success("Publication créée avec succès !");
      router.push(`/o/${slug}/posts`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erreur lors de la création");
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold">Nouvelle publication</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Partagez une actualité avec votre communauté
        </p>
      </div>

      {/* Formulaire */}
      <PostForm
        onSubmit={handleSubmit}
        isLoading={createPost.isPending}
        submitLabel="Créer la publication"
      />
    </div>
  );
}
