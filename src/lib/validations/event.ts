import { z } from "zod";

/**
 * Schéma de validation pour la création d'un événement
 */
export const createEventSchema = z
  .object({
    title: z
      .string()
      .min(1, "Le titre est requis")
      .max(200, "Le titre ne peut pas dépasser 200 caractères"),
    description: z.string().min(1, "La description est requise"),
    startDate: z.string().min(1, "La date de début est requise"),
    endDate: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" || !val ? null : val)),
    allDay: z.boolean().optional().default(false),
    location: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
    address: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
    lat: z.number().optional().nullable(),
    lng: z.number().optional().nullable(),
    featuredImage: z
      .string()
      .url("URL invalide")
      .or(z.literal(""))
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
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
    maxAttendees: z
      .number()
      .int()
      .positive("Le nombre maximum doit être positif")
      .optional()
      .nullable(),
    requiresRSVP: z.boolean().optional().default(false),
    rsvpDeadline: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" || !val ? null : val)),
  })
  .refine(
    (data) => {
      if (data.endDate) {
        return new Date(data.endDate) >= new Date(data.startDate);
      }
      return true;
    },
    {
      message: "La date de fin doit être après la date de début",
      path: ["endDate"],
    }
  )
  .refine(
    (data) => {
      if (data.rsvpDeadline) {
        return new Date(data.rsvpDeadline) <= new Date(data.startDate);
      }
      return true;
    },
    {
      message: "La date limite RSVP doit être avant la date de début",
      path: ["rsvpDeadline"],
    }
  );

/**
 * Schéma de validation pour la mise à jour d'un événement
 */
export const updateEventSchema = z
  .object({
    title: z
      .string()
      .min(1, "Le titre est requis")
      .max(200, "Le titre ne peut pas dépasser 200 caractères")
      .optional(),
    description: z.string().min(1, "La description est requise").optional(),
    startDate: z.string().optional(),
    endDate: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" || !val ? null : val)),
    allDay: z.boolean().optional(),
    location: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
    address: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
    lat: z.number().optional().nullable(),
    lng: z.number().optional().nullable(),
    featuredImage: z
      .string()
      .url("URL invalide")
      .or(z.literal(""))
      .optional()
      .nullable()
      .transform((val) => (val === "" ? null : val)),
    maxAttendees: z
      .number()
      .int()
      .positive("Le nombre maximum doit être positif")
      .optional()
      .nullable(),
    requiresRSVP: z.boolean().optional(),
    rsvpDeadline: z
      .string()
      .optional()
      .nullable()
      .transform((val) => (val === "" || !val ? null : val)),
  })
  .refine(
    (data) => {
      if (data.endDate && data.startDate) {
        return new Date(data.endDate) >= new Date(data.startDate);
      }
      return true;
    },
    {
      message: "La date de fin doit être après la date de début",
      path: ["endDate"],
    }
  )
  .refine(
    (data) => {
      if (data.rsvpDeadline && data.startDate) {
        return new Date(data.rsvpDeadline) <= new Date(data.startDate);
      }
      return true;
    },
    {
      message: "La date limite RSVP doit être avant la date de début",
      path: ["rsvpDeadline"],
    }
  );

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
