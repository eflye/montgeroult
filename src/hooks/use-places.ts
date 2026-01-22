"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CreatePlaceInput, UpdatePlaceInput } from "@/lib/validations/place";

export interface Place {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  address: string;
  city: string;
  postalCode: string;
  lat: number | null;
  lng: number | null;
  logo: string | null;
  openingHours: string | null;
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
    images: number;
  };
}

export interface PlacesQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  city?: string;
}

export interface PlacesResponse {
  places: Place[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

function buildQueryString(params?: PlacesQueryParams): string {
  if (!params) return "";

  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.set("page", params.page.toString());
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.search) queryParams.set("search", params.search);
  if (params?.city) queryParams.set("city", params.city);

  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : "";
}

export function usePlaces(organizationSlug: string, params?: PlacesQueryParams) {
  return useQuery<PlacesResponse>({
    queryKey: ["places", organizationSlug, params],
    queryFn: async () => {
      const queryString = buildQueryString(params);
      const response = await fetch(`/api/organizations/${organizationSlug}/places${queryString}`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des lieux");
      }

      return response.json();
    },
  });
}

export function usePlace(organizationSlug: string, placeId: string) {
  return useQuery<Place>({
    queryKey: ["place", organizationSlug, placeId],
    queryFn: async () => {
      const response = await fetch(`/api/organizations/${organizationSlug}/places/${placeId}`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération du lieu");
      }

      return response.json();
    },
    enabled: !!placeId,
  });
}

export function useCreatePlace(organizationSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreatePlaceInput) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/places`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la création du lieu");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places", organizationSlug] });
      toast.success("Lieu créé avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useUpdatePlace(organizationSlug: string, placeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdatePlaceInput) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/places/${placeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la mise à jour du lieu");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places", organizationSlug] });
      queryClient.invalidateQueries({ queryKey: ["place", organizationSlug, placeId] });
      toast.success("Lieu mis à jour avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useDeletePlace(organizationSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (placeId: string) => {
      const response = await fetch(`/api/organizations/${organizationSlug}/places/${placeId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erreur lors de la suppression du lieu");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places", organizationSlug] });
      toast.success("Lieu supprimé avec succès");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
