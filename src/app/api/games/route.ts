import { NextResponse, type NextRequest } from "next/server";
import { getGames } from "@/lib/data";
import { isValidGameMode } from "@/lib/format";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const limitParam = searchParams.get("limit");
  const parsedLimit = limitParam ? Number.parseInt(limitParam, 10) : 6;
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 6;
  const cursor = searchParams.get("cursor") ?? undefined;
  const modeParam = searchParams.get("mode") ?? undefined;
  const mode = isValidGameMode(modeParam) ? modeParam : undefined;
  const map = searchParams.get("map") || undefined;

  const response = await getGames({ limit, cursor, mode, map });
  return NextResponse.json(response);
}
