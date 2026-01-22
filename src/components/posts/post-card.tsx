"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { Card } from "@/components/ui/card";
import type { Post } from "@/hooks/use-posts";
import { Eye, MessageSquare, FileText } from "lucide-react";

interface PostCardProps {
  post: Post;
  orgSlug: string;
}

export function PostCard({ post, orgSlug }: PostCardProps) {
  const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: fr,
  });

  return (
    <Link href={`/o/${orgSlug}/posts/${post.id}`}>
      <Card className="cursor-pointer p-6 transition-shadow hover:shadow-lg">
        {/* En-tête */}
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="mb-2 line-clamp-2 text-xl font-semibold">{post.title}</h3>
          </div>
          {post.status === "DRAFT" && (
            <span className="ml-3 rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
              Brouillon
            </span>
          )}
        </div>

        {/* Contenu */}
        <p className="mb-4 line-clamp-3 text-gray-600 dark:text-gray-300">{post.content}</p>

        {/* Métadonnées */}
        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center space-x-3">
            {post.author.image ? (
              <img
                src={post.author.image}
                alt={post.author.name || "Avatar"}
                className="h-8 w-8 rounded-full"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700">
                <span className="text-sm font-medium">
                  {post.author.name?.[0] || post.author.email[0].toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <p className="text-sm font-medium">{post.author.name || "Anonyme"}</p>
              <p className="text-xs text-gray-500">{timeAgo}</p>
            </div>
          </div>

          {/* Statistiques */}
          <div className="flex items-center space-x-4 text-gray-500">
            {post._count && post._count.attachments > 0 && (
              <div className="flex items-center space-x-1">
                <FileText className="h-4 w-4" />
                <span className="text-xs">{post._count.attachments}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
