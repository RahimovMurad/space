import { NextResponse } from "next/server";
import { getCachedMissions } from "@/lib/space-service";

export async function GET() {
  const data = await getCachedMissions();
  return NextResponse.json(data);
}
