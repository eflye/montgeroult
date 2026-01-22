import { z } from "zod";

export const alertLevels = ["INFO", "WARNING", "URGENT", "CRITICAL"] as const;

export const createAlertSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  message: z.string().min(1, "Le message est requis"),
  level: z.enum(alertLevels, { required_error: "Le niveau est requis" }),
  expiresAt: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  isActive: z.boolean().default(true),
  sendPushNotif: z.boolean().default(false),
  sendEmail: z.boolean().default(false),
});

export const updateAlertSchema = z.object({
  title: z.string().min(1, "Le titre est requis").optional(),
  message: z.string().min(1, "Le message est requis").optional(),
  level: z.enum(alertLevels).optional(),
  expiresAt: z
    .string()
    .optional()
    .transform((val) => (val === "" || !val ? null : val)),
  isActive: z.boolean().optional(),
  sendPushNotif: z.boolean().optional(),
  sendEmail: z.boolean().optional(),
});

export type CreateAlertInput = z.infer<typeof createAlertSchema>;
export type UpdateAlertInput = z.infer<typeof updateAlertSchema>;
export type AlertLevel = (typeof alertLevels)[number];
