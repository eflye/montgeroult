"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useCategory, useUpdateCategory } from "@/hooks/use-categories";
import { CategoryForm } from "@/components/categories/category-form";
import { Loader2 } from "lucide-react";
import type { UpdateCategoryInput } from "@/lib/validations/category";

export default function EditCategoryPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = use(params);
  const router = useRouter();
  const { data: category, isLoading } = useCategory(slug, id);
  const updateCategory = useUpdateCategory(slug, id);

  const handleSubmit = (data: UpdateCategoryInput) => {
    updateCategory.mutate(data, {
      onSuccess: () => {
        router.push(`/o/${slug}/categories`);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!category) {
    return <div>Catégorie non trouvée</div>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Modifier la catégorie</h1>
        <p className="mt-2 text-muted-foreground">Modifiez les informations de la catégorie</p>
      </div>

      <CategoryForm
        onSubmit={handleSubmit}
        isLoading={updateCategory.isPending}
        defaultValues={{
          name: category.name,
          description: category.description || undefined,
          color: category.color,
          icon: category.icon || undefined,
        }}
        submitLabel="Mettre à jour"
      />
    </div>
  );
}
