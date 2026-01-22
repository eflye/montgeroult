"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCategorySchema, type CreateCategoryInput } from "@/lib/validations/category";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CategoryFormProps {
  onSubmit: (data: CreateCategoryInput) => void;
  isLoading?: boolean;
  defaultValues?: Partial<CreateCategoryInput>;
  submitLabel?: string;
}

const PRESET_COLORS = [
  "#ef4444", // red
  "#f97316", // orange
  "#f59e0b", // amber
  "#eab308", // yellow
  "#84cc16", // lime
  "#22c55e", // green
  "#10b981", // emerald
  "#14b8a6", // teal
  "#06b6d4", // cyan
  "#0ea5e9", // sky
  "#3b82f6", // blue
  "#6366f1", // indigo
  "#8b5cf6", // violet
  "#a855f7", // purple
  "#d946ef", // fuchsia
  "#ec4899", // pink
  "#f43f5e", // rose
  "#6b7280", // gray
];

export function CategoryForm({
  onSubmit,
  isLoading,
  defaultValues,
  submitLabel = "Créer la catégorie",
}: CategoryFormProps) {
  const [selectedColor, setSelectedColor] = useState(defaultValues?.color || "#6b7280");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<CreateCategoryInput>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      ...defaultValues,
      color: selectedColor,
    },
  });

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    setValue("color", color);
  };

  const handleFormSubmit = (data: CreateCategoryInput) => {
    onSubmit({ ...data, color: selectedColor });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          {/* Nom */}
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Nom <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
              placeholder="Événements culturels"
              disabled={isLoading}
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              {...register("description")}
              rows={3}
              className="w-full resize-y rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
              placeholder="Description de la catégorie..."
              disabled={isLoading}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          {/* Couleur */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Couleur <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-9 gap-2">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColorSelect(color)}
                  className={`h-10 w-10 rounded-lg transition-all ${
                    selectedColor === color
                      ? "scale-110 ring-2 ring-primary ring-offset-2"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => handleColorSelect(e.target.value)}
                className="h-10 w-10 cursor-pointer rounded"
              />
              <input
                type="text"
                value={selectedColor}
                onChange={(e) => handleColorSelect(e.target.value)}
                placeholder="#6b7280"
                className="flex-1 rounded-lg border px-3 py-2 text-sm"
              />
            </div>
            {errors.color && <p className="mt-1 text-sm text-red-500">{errors.color.message}</p>}
          </div>

          {/* Icône (optionnel - Lucide icon name) */}
          <div>
            <label htmlFor="icon" className="mb-2 block text-sm font-medium">
              Icône (nom Lucide)
            </label>
            <input
              id="icon"
              type="text"
              {...register("icon")}
              className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
              placeholder="Calendar, MapPin, Bell..."
              disabled={isLoading}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Nom d'icône Lucide React (ex: Calendar, MapPin, Bell)
            </p>
            {errors.icon && <p className="mt-1 text-sm text-red-500">{errors.icon.message}</p>}
          </div>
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
