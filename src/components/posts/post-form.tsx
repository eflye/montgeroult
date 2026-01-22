"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPostSchema, type CreatePostInput } from "@/lib/validations/post";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ImageUpload } from "@/components/upload/image-upload";
import { FileAttachments } from "@/components/upload/file-attachments";

interface PostFormProps {
  onSubmit: (data: CreatePostInput) => void;
  isLoading?: boolean;
  defaultValues?: Partial<CreatePostInput>;
  submitLabel?: string;
}

export function PostForm({
  onSubmit,
  isLoading,
  defaultValues,
  submitLabel = "Publier",
}: PostFormProps) {
  const [featuredImage, setFeaturedImage] = useState(defaultValues?.featuredImage || "");
  const [attachments, setAttachments] = useState(defaultValues?.attachments || []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreatePostInput>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      ...defaultValues,
    },
  });

  const content = watch("content", "");
  const status = watch("status");

  const handleFormSubmit = (data: CreatePostInput) => {
    onSubmit({
      ...data,
      featuredImage: featuredImage || undefined,
      attachments: attachments.length > 0 ? attachments : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          {/* Titre */}
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-medium">
              Titre <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              {...register("title")}
              className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
              placeholder="Entrez le titre de votre publication..."
              disabled={isLoading}
            />
            {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>}
          </div>

          {/* Contenu */}
          <div>
            <label htmlFor="content" className="mb-2 block text-sm font-medium">
              Contenu <span className="text-red-500">*</span>
            </label>
            <textarea
              id="content"
              {...register("content")}
              rows={12}
              className="w-full resize-y rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
              placeholder="Rédigez votre publication..."
              disabled={isLoading}
            />
            <div className="mt-1 flex items-center justify-between">
              {errors.content && <p className="text-sm text-red-500">{errors.content.message}</p>}
              <p className="ml-auto text-sm text-gray-500">{content.length} / 10000 caractères</p>
            </div>
          </div>

          {/* Image à la une */}
          <div>
            <label className="mb-2 block text-sm font-medium">Image à la une</label>
            <ImageUpload value={featuredImage} onChange={setFeaturedImage} disabled={isLoading} />
          </div>

          {/* Pièces jointes */}
          <div>
            <label className="mb-2 block text-sm font-medium">Pièces jointes</label>
            <FileAttachments value={attachments} onChange={setAttachments} disabled={isLoading} />
          </div>

          {/* Publier immédiatement */}
          <div className="flex items-center space-x-2">
            <input
              id="published"
              type="checkbox"
              {...register("status")}
              value="PUBLISHED"
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
            <label htmlFor="published" className="text-sm font-medium">
              Publier immédiatement
            </label>
          </div>

          {status !== "PUBLISHED" && (
            <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500 dark:bg-gray-800">
              💡 Cette publication sera enregistrée en brouillon. Vous pourrez la publier plus tard.
            </p>
          )}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
          disabled={isLoading}
        >
          Annuler
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "En cours..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
