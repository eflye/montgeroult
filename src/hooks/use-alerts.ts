"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CreateAlertInput, UpdateAlertInput, AlertLevel } from "@/lib/validations/alert";

export interface Alert {
  id: string;
  title: string;
  message: string;
  level: AlertLevel;
  expiresAt: Date | null;
  isActive: boolean;
  sendPushNotif: boolean;
  sendEmail: boolean;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  organizationId: string;
  author: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
  };
}

export interface AlertsQueryParams {
  page?: number;
  limit?: number;
  active?: boolean;
}

export interface AlertsResponse {
  alerts: Alert[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

function buildQueryString(params?: AlertsQueryParams): string {
  if (!params) return "";

  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.set("page", params.page.toString());
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.active !== undefined) queryParams.set("active", params.active.toString());

  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : "";
}

export function useAlerts(organizationSlug: string, params?: AlertsQueryParams) {
  return useQuery<AlertsResponse>({
    queryKey: ["alerts", organizationSlug, params],
    queryFn: async () => {
      const queryString = buildQueryString(params);
      const response = await fetch(`/api/organizations/${organizationSlug}/alerts${queryString}`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des alertes");
      }

      return response.json();
    },
  });
}

export function useAlert(organizationSlug: string, alertId: string) {
  return useQuery<Alert>({
    queryKey: ["alert", organizationSlug, alertId],
    queryFn: async () => {
      const response = await fetch(`/api/organizations/${organizationSlug}/alerts/${alertId}`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération de l'alerte");
      }

      return response.json();
    },
    enabled: !!alertId,
  });
}

export function useCreateAlert(organizationSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateAlertInput) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/alerts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la création de l'alerte");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts", organizationSlug] });
      toast.success("Alerte créée avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useUpdateAlert(organizationSlug: string, alertId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateAlertInput) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/alerts/${alertId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la mise à jour de l'alerte");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts", organizationSlug] });
      queryClient.invalidateQueries({ queryKey: ["alert", organizationSlug, alertId] });
      toast.success("Alerte mise à jour avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useDeleteAlert(organizationSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alertId: string) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/alerts/${alertId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la suppression de l'alerte");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["alerts", organizationSlug] });
      toast.success("Alerte supprimée avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
