import { z } from "zod";

/**
 * Schéma de validation pour la création d'un post
 */
export const createPostSchema = z.object({
  title: z
    .string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères"),
  content: z
    .string()
    .min(10, "Le contenu doit contenir au moins 10 caractères")
    .max(10000, "Le contenu ne peut pas dépasser 10000 caractères"),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  featuredImage: z.string().optional(),
  attachments: z
    .array(
      z.object({
        filename: z.string(),
        url: z.string(),
        mimeType: z.string(),
        size: z.number(),
      })
    )
    .optional(),
});

/**
 * Schéma de validation pour la mise à jour d'un post
 */
export const updatePostSchema = z.object({
  title: z
    .string()
    .min(3, "Le titre doit contenir au moins 3 caractères")
    .max(200, "Le titre ne peut pas dépasser 200 caractères")
    .optional(),
  content: z
    .string()
    .min(10, "Le contenu doit contenir au moins 10 caractères")
    .max(10000, "Le contenu ne peut pas dépasser 10000 caractères")
    .optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  featuredImage: z.string().optional(),
  attachments: z
    .array(
      z.object({
        filename: z.string(),
        url: z.string(),
        mimeType: z.string(),
        size: z.number(),
      })
    )
    .optional(),
});

/**
 * Types TypeScript dérivés des schémas Zod
 */
export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
