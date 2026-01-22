import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1, "Le nom est requis").max(50, "Le nom ne peut pas dépasser 50 caractères"),
  description: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide (format: #RRGGBB)")
    .default("#6b7280"),
  icon: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
});

export const updateCategorySchema = z.object({
  name: z
    .string()
    .min(1, "Le nom est requis")
    .max(50, "Le nom ne peut pas dépasser 50 caractères")
    .optional(),
  description: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide (format: #RRGGBB)")
    .optional(),
  icon: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
