"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreatePostInput, UpdatePostInput } from "@/lib/validations/post";

/**
 * Type pour un post avec ses relations
 */
export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  status: "DRAFT" | "PUBLISHED";
  publishedAt: Date | null;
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
  attachments?: Array<{
    id: string;
    name: string;
    url: string;
    type: string;
    size: number;
  }>;
}

/**
 * Type pour la réponse paginée
 */
export interface PostsResponse {
  posts: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Paramètres de requête pour lister les posts
 */
export interface PostsQueryParams {
  page?: number;
  limit?: number;
  status?: "DRAFT" | "PUBLISHED";
  search?: string;
}

/**
 * Hook pour récupérer la liste des posts
 */
export function usePosts(orgSlug: string, params?: PostsQueryParams) {
  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.set("page", params.page.toString());
  if (params?.limit) queryParams.set("limit", params.limit.toString());
  if (params?.categoryId) queryParams.set("categoryId", params.categoryId);
  if (params?.search) queryParams.set("search", params.search);

  return useQuery<PostsResponse>({
    queryKey: ["posts", orgSlug, params],
    queryFn: async () => {
      const url = `/api/organizations/${orgSlug}/posts?${queryParams.toString()}`;
      const res = await fetch(url);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la récupération des posts");
      }

      return res.json();
    },
  });
}

/**
 * Hook pour récupérer un post par son ID
 */
export function usePost(orgSlug: string, postId: string) {
  return useQuery<Post>({
    queryKey: ["post", orgSlug, postId],
    queryFn: async () => {
      const res = await fetch(`/api/organizations/${orgSlug}/posts/${postId}`);

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la récupération du post");
      }

      return res.json();
    },
    enabled: !!postId,
  });
}

/**
 * Hook pour créer un post
 */
export function useCreatePost(orgSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreatePostInput) => {
      const res = await fetch(`/api/organizations/${orgSlug}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la création du post");
      }

      return res.json();
    },
    onSuccess: () => {
      // Invalider la liste des posts pour forcer un rafraîchissement
      queryClient.invalidateQueries({ queryKey: ["posts", orgSlug] });
    },
  });
}

/**
 * Hook pour mettre à jour un post
 */
export function useUpdatePost(orgSlug: string, postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdatePostInput) => {
      const res = await fetch(`/api/organizations/${orgSlug}/posts/${postId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la mise à jour du post");
      }

      return res.json();
    },
    onSuccess: () => {
      // Invalider le post et la liste des posts
      queryClient.invalidateQueries({ queryKey: ["post", orgSlug, postId] });
      queryClient.invalidateQueries({ queryKey: ["posts", orgSlug] });
    },
  });
}

/**
 * Hook pour supprimer un post
 */
export function useDeletePost(orgSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      const res = await fetch(`/api/organizations/${orgSlug}/posts/${postId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Erreur lors de la suppression du post");
      }

      return res.json();
    },
    onSuccess: () => {
      // Invalider la liste des posts
      queryClient.invalidateQueries({ queryKey: ["posts", orgSlug] });
    },
  });
}
