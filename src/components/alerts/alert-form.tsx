"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateAlertInput,
  UpdateAlertInput,
  createAlertSchema,
  updateAlertSchema,
  alertLevels,
} from "@/lib/validations/alert";
import { Alert } from "@/hooks/use-alerts";
import { AlertTriangle, Info, AlertOctagon, Zap } from "lucide-react";

interface AlertFormProps {
  initialData?: Alert;
  onSubmit: (data: CreateAlertInput | UpdateAlertInput) => void;
  isLoading?: boolean;
}

const levelIcons = {
  INFO: Info,
  WARNING: AlertTriangle,
  URGENT: AlertOctagon,
  CRITICAL: Zap,
};

const levelColors = {
  INFO: "text-blue-600",
  WARNING: "text-yellow-600",
  URGENT: "text-orange-600",
  CRITICAL: "text-red-600",
};

const levelLabels = {
  INFO: "Information",
  WARNING: "Avertissement",
  URGENT: "Urgent",
  CRITICAL: "Critique",
};

export function AlertForm({ initialData, onSubmit, isLoading }: AlertFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateAlertInput | UpdateAlertInput>({
    resolver: zodResolver(initialData ? updateAlertSchema : createAlertSchema) as any,
    defaultValues: initialData
      ? {
          title: initialData.title,
          message: initialData.message,
          level: initialData.level,
          expiresAt: initialData.expiresAt
            ? new Date(initialData.expiresAt).toISOString().slice(0, 16)
            : "",
          isActive: initialData.isActive,
          sendPushNotif: initialData.sendPushNotif,
          sendEmail: initialData.sendEmail,
        }
      : {
          level: "INFO",
          isActive: true,
          sendPushNotif: false,
          sendEmail: false,
        },
  });

  const selectedLevel = watch("level") || "INFO";
  const LevelIcon = levelIcons[selectedLevel as keyof typeof levelIcons];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Titre */}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">
          Titre de l&apos;alerte *
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Interruption de service..."
          disabled={isLoading}
        />
        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message *
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={6}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Détails de l'alerte..."
          disabled={isLoading}
        />
        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
      </div>

      {/* Niveau */}
      <div>
        <label className="mb-2 block text-sm font-medium">Niveau de priorité *</label>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {alertLevels.map((level) => {
            const Icon = levelIcons[level];
            const color = levelColors[level];
            const label = levelLabels[level];
            const isSelected = selectedLevel === level;

            return (
              <label
                key={level}
                className={`relative flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${isSelected ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"} `}
              >
                <input
                  type="radio"
                  value={level}
                  {...register("level")}
                  className="sr-only"
                  disabled={isLoading}
                />
                <Icon className={`h-6 w-6 ${color}`} />
                <span className="text-sm font-medium">{label}</span>
                {isSelected && (
                  <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
                )}
              </label>
            );
          })}
        </div>
        {errors.level && <p className="mt-1 text-sm text-red-500">{errors.level.message}</p>}
      </div>

      {/* Date d'expiration */}
      <div>
        <label htmlFor="expiresAt" className="mb-2 block text-sm font-medium">
          Date d&apos;expiration (optionnel)
        </label>
        <input
          id="expiresAt"
          type="datetime-local"
          {...register("expiresAt")}
          className="w-full rounded-lg border px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-primary"
          disabled={isLoading}
        />
        <p className="mt-1 text-sm text-gray-500">
          Laisser vide pour une alerte sans date d&apos;expiration
        </p>
        {errors.expiresAt && (
          <p className="mt-1 text-sm text-red-500">{errors.expiresAt.message}</p>
        )}
      </div>

      {/* Options */}
      <div className="space-y-4 rounded-lg border bg-gray-50 p-4">
        <div className="flex items-center">
          <input
            id="isActive"
            type="checkbox"
            {...register("isActive")}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            disabled={isLoading}
          />
          <label htmlFor="isActive" className="ml-2 text-sm">
            Alerte active
          </label>
        </div>

        <div className="flex items-center">
          <input
            id="sendEmail"
            type="checkbox"
            {...register("sendEmail")}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            disabled={isLoading}
          />
          <label htmlFor="sendEmail" className="ml-2 text-sm">
            Envoyer par email
          </label>
        </div>

        <div className="flex items-center">
          <input
            id="sendPushNotif"
            type="checkbox"
            {...register("sendPushNotif")}
            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            disabled={isLoading}
          />
          <label htmlFor="sendPushNotif" className="ml-2 text-sm">
            Notification push (à venir)
          </label>
        </div>
      </div>

      {/* Boutons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Enregistrement..." : initialData ? "Mettre à jour" : "Créer l'alerte"}
        </button>
      </div>
    </form>
  );
}
