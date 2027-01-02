import { NextResponse, type NextRequest } from "next/server";
import { getNews } from "@/lib/data";
import type { NewsCategory } from "@/lib/types";

const VALID_CATEGORIES = new Set<NewsCategory>([
  "announcement",
  "meta",
  "promotion",
  "spotlight",
]);

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawCat = searchParams.get("category") ?? undefined;
  const category =
    rawCat && VALID_CATEGORIES.has(rawCat as NewsCategory)
      ? (rawCat as NewsCategory)
      : undefined;
  const cursor = searchParams.get("cursor") ?? undefined;

  const response = await getNews({ category, cursor });
  return NextResponse.json(response);
}
