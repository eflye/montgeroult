"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useCreateCategory } from "@/hooks/use-categories";
import { CategoryForm } from "@/components/categories/category-form";
import type { CreateCategoryInput } from "@/lib/validations/category";

export default function NewCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const createCategory = useCreateCategory(slug);

  const handleSubmit = (data: CreateCategoryInput) => {
    createCategory.mutate(data, {
      onSuccess: () => {
        router.push(`/o/${slug}/categories`);
      },
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Nouvelle catégorie</h1>
        <p className="mt-2 text-muted-foreground">
          Créez une nouvelle catégorie pour organiser vos contenus
        </p>
      </div>

      <CategoryForm
        onSubmit={handleSubmit}
        isLoading={createCategory.isPending}
        submitLabel="Créer la catégorie"
      />
    </div>
  );
}
