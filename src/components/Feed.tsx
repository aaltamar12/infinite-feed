"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

interface Post { id: string; title: string; body: string; author: string; createdAt: string }

const fetchPosts = async ({ cursor, limit = 20 }: { cursor?: string; limit?: number }) => {
  const params = new URLSearchParams({ limit: String(limit), ...(cursor ? { cursor } : {}) });
  const res = await fetch(`/api/posts?${params}`);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

const PostSkeleton = () => (
  <div className="rounded-lg border p-4 animate-pulse">
    <div className="h-4 bg-muted rounded w-3/4 mb-2" />
    <div className="h-3 bg-muted rounded w-full mb-1" />
    <div className="h-3 bg-muted rounded w-5/6" />
  </div>
);

export function Feed() {
  const { items, isLoading, isFetchingNextPage, hasNextPage, sentinelRef } = useInfiniteScroll<Post>(
    ["posts"],
    fetchPosts
  );

  if (isLoading) return <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <PostSkeleton key={i} />)}</div>;

  return (
    <div className="space-y-3">
      {items.map(post => (
        <article key={post.id} className="rounded-lg border p-4 hover:bg-muted/50 transition-colors">
          <h2 className="font-semibold">{post.title}</h2>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{post.body}</p>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <span>{post.author}</span>
            <span>·</span>
            <time>{new Date(post.createdAt).toLocaleDateString()}</time>
          </div>
        </article>
      ))}

      <div ref={sentinelRef} className="py-2 text-center">
        {isFetchingNextPage && <span className="text-sm text-muted-foreground">Loading more...</span>}
        {!hasNextPage && items.length > 0 && <span className="text-sm text-muted-foreground">You've reached the end</span>}
      </div>
    </div>
  );
}
