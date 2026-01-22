import { z } from "zod";

export const updateOrganizationSchema = z.object({
  name: z
    .string()
    .min(1, "Le nom est requis")
    .max(100, "Le nom ne peut pas dépasser 100 caractères")
    .optional(),
  description: z
    .string()
    .max(500, "La description ne peut pas dépasser 500 caractères")
    .optional()
    .transform((val) => (val === "" ? null : val)),
  logo: z
    .string()
    .optional()
    .transform((val) => (val === "" ? null : val)),
  primaryColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide")
    .optional(),
  secondaryColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Couleur invalide")
    .optional(),
  allowPublicView: z.boolean().optional(),
  enableAlerts: z.boolean().optional(),
  enableEvents: z.boolean().optional(),
  enablePlaces: z.boolean().optional(),
});

export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
