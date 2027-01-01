import { NextResponse } from "next/server";
import { getPlayerProfile } from "@/lib/data";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || id.length > 64) {
    return NextResponse.json(
      { error: "Invalid player id" },
      { status: 400 }
    );
  }
  const response = await getPlayerProfile(id);
  if (!response.data) {
    return NextResponse.json(response, { status: 404 });
  }
  return NextResponse.json(response);
}
