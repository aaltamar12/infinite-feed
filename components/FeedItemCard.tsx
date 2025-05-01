"use client";

import { useState } from "react";

interface FeedItem {
  id: string;
  author: { name: string; avatarUrl?: string };
  content: string;
  likeCount: number;
  createdAt: string;
}

interface FeedItemCardProps {
  item: FeedItem;
  onLike?: (id: string) => Promise<void>;
}

export function FeedItemCard({ item, onLike }: FeedItemCardProps) {
  const [likes, setLikes] = useState(item.likeCount);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleLike() {
    if (busy || liked) return;
    setBusy(true);
    setLikes((n) => n + 1);
    setLiked(true);
    try {
      await onLike?.(item.id);
    } catch {
      setLikes((n) => n - 1);
      setLiked(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        {item.author.avatarUrl ? (
          <img
            src={item.author.avatarUrl}
            alt={item.author.name}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-xs font-bold uppercase text-gray-500">
            {item.author.name[0]}
          </div>
        )}
        <div>
          <p className="text-sm font-medium">{item.author.name}</p>
          <p className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-700">{item.content}</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={handleLike}
          disabled={busy || liked}
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            liked
              ? "bg-pink-100 text-pink-600"
              : "hover:bg-gray-100 text-gray-500"
          }`}
          aria-label={`Like post — ${likes} likes`}
        >
          ♥ {likes}
        </button>
      </div>
    </article>
  );
}
