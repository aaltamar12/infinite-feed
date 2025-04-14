import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get("cursor");
  const limit  = Math.min(parseInt(searchParams.get("limit") ?? "20"), 50);

  const posts = await prisma.post.findMany({
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, body: true, author: { select: { name: true } }, createdAt: true }
  });

  const hasMore = posts.length > limit;
  const items   = hasMore ? posts.slice(0, -1) : posts;

  return NextResponse.json({
    items: items.map(p => ({ ...p, author: p.author.name })),
    nextCursor: hasMore ? items[items.length - 1]?.id ?? null : null,
    hasMore
  });
}
