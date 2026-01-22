"use client";

import { PostCard } from "./post-card";
import type { Post } from "@/hooks/use-posts";

interface PostListProps {
  posts: Post[];
  orgSlug: string;
  emptyMessage?: string;
}

export function PostList({
  posts,
  orgSlug,
  emptyMessage = "Aucune publication pour le moment.",
}: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} orgSlug={orgSlug} />
      ))}
    </div>
  );
}
