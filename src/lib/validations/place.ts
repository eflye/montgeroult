import { z } from "zod";

export const createPlaceSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  description: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  email: z
    .string()
    .email("Email invalide")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  phone: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  website: z
    .string()
    .url("URL invalide")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  address: z.string().min(1, "L'adresse est requise"),
  city: z.string().min(1, "La ville est requise"),
  postalCode: z.string().min(1, "Le code postal est requis"),
  lat: z.number().optional(),
  lng: z.number().optional(),
  logo: z
    .string()
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  images: z
    .array(
      z.object({
        filename: z.string(),
        url: z.string(),
        mimeType: z.string(),
        size: z.number(),
      })
    )
    .optional(),
  openingHours: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
});

export const updatePlaceSchema = z.object({
  name: z.string().min(1, "Le nom est requis").optional(),
  description: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  email: z
    .string()
    .email("Email invalide")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  phone: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  website: z
    .string()
    .url("URL invalide")
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  address: z.string().min(1, "L'adresse est requise").optional(),
  city: z.string().min(1, "La ville est requise").optional(),
  postalCode: z.string().min(1, "Le code postal est requis").optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
  logo: z
    .string()
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" || !val ? null : val)),
  images: z
    .array(
      z.object({
        filename: z.string(),
        url: z.string(),
        mimeType: z.string(),
        size: z.number(),
      })
    )
    .optional(),
  openingHours: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
});

export type CreatePlaceInput = z.infer<typeof createPlaceSchema>;
export type UpdatePlaceInput = z.infer<typeof updatePlaceSchema>;
