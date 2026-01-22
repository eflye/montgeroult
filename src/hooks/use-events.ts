"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CreateEventInput, UpdateEventInput } from "@/lib/validations/event";

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  startDate: Date;
  endDate: Date | null;
  allDay: boolean;
  location: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  featuredImage: string | null;
  maxAttendees: number | null;
  requiresRSVP: boolean;
  rsvpDeadline: Date | null;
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
  _count?: {
    attachments: number;
  };
}

export interface EventsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  upcoming?: boolean;
}

export interface EventsResponse {
  events: Event[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

function buildQueryString(params?: EventsQueryParams): string {
  if (!params) return "";

  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.set("page", params.page.toString());
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.upcoming !== undefined)
    queryParams.set("upcoming", params.upcoming ? "true" : "false");
  if (params?.search) queryParams.set("search", params.search);

  return queryParams.toString() ? `?${queryParams.toString()}` : "";
}

/**
 * Hook pour récupérer la liste des événements
 */
export function useEvents(orgSlug: string, params?: EventsQueryParams) {
  return useQuery<EventsResponse>({
    queryKey: ["events", orgSlug, params],
    queryFn: async () => {
      const queryString = buildQueryString(params);
      const res = await fetch(`/api/organizations/${orgSlug}/events${queryString}`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la récupération des événements");
      }

      return res.json();
    },
  });
}

/**
 * Hook pour récupérer un événement spécifique
 */
export function useEvent(orgSlug: string, eventId: string) {
  return useQuery<Event>({
    queryKey: ["event", orgSlug, eventId],
    queryFn: async () => {
      const res = await fetch(`/api/organizations/${orgSlug}/events/${eventId}`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la récupération de l'événement");
      }

      return res.json();
    },
    enabled: !!eventId,
  });
}

/**
 * Hook pour créer un événement
 */
export function useCreateEvent(orgSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateEventInput) => {
      const res = await fetch(`/api/organizations/${orgSlug}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la création de l'événement");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events", orgSlug] });
      toast.success("Événement créé avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

/**
 * Hook pour mettre à jour un événement
 */
export function useUpdateEvent(orgSlug: string, eventId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateEventInput) => {
      const res = await fetch(`/api/organizations/${orgSlug}/events/${eventId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la mise à jour de l'événement");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events", orgSlug] });
      queryClient.invalidateQueries({ queryKey: ["event", orgSlug, eventId] });
      toast.success("Événement mis à jour avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

/**
 * Hook pour supprimer un événement
 */
export function useDeleteEvent(orgSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (eventId: string) => {
      const res = await fetch(`/api/organizations/${orgSlug}/events/${eventId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la suppression de l'événement");
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events", orgSlug] });
      toast.success("Événement supprimé avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
