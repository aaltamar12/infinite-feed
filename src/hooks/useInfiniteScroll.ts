"use client";

import { useRef, useCallback, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

interface FetchPageParams { cursor?: string; limit?: number }
interface PageData<T> { items: T[]; nextCursor: string | null; hasMore: boolean }

export function useInfiniteScroll<T>(
  queryKey: string[],
  fetchFn: (params: FetchPageParams) => Promise<PageData<T>>,
  limit = 20
) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchFn({ cursor: pageParam as string | undefined, limit }),
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
    initialPageParam: undefined
  });

  const setSentinelRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) observerRef.current.disconnect();
    sentinelRef.current = node;

    if (node) {
      observerRef.current = new IntersectionObserver(
        entries => { if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage(); },
        { rootMargin: "200px" }
      );
      observerRef.current.observe(node);
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => () => { observerRef.current?.disconnect(); }, []);

  const items = data?.pages.flatMap(p => p.items) ?? [];
  return { items, isLoading, isError, isFetchingNextPage, hasNextPage, sentinelRef: setSentinelRef };
}
