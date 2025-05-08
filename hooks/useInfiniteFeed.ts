"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

interface FeedPage {
  items: { id: string; content: string }[];
  nextCursor: string | null;
}

async function fetchFeedPage(cursor: string | null): Promise<FeedPage> {
  const url = cursor ? `/api/feed?cursor=${cursor}` : "/api/feed";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch feed");
  return res.json();
}

export function useInfiniteFeed() {
  return useInfiniteQuery({
    queryKey: ["feed"],
    queryFn: ({ pageParam }) => fetchFeedPage(pageParam),
    // Fix: previously initialPageParam was undefined which caused the first
    // page to be re-fetched with an empty cursor on background refetches,
    // resulting in duplicate items at the top of the feed.
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 30_000,
  });
}
