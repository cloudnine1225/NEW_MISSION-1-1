import { MOODS, REGIONS, type SearchResult } from "../../travel";
import { QuotaError, search } from "./tour";

export const runtime = "nodejs";

function reply(result: SearchResult, status = 200) {
  return Response.json(result, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const mood = MOODS.find(value => value === input?.mood);
  const region = REGIONS.find(value => value === input?.region);
  if (!mood || !region) return reply({ status: "invalid" }, 400);
  try {
    const places = await search(mood, region);
    return places.length ? reply({ status: "success", places }) : reply({ status: "empty" });
  } catch (error) {
    if (error instanceof QuotaError) return reply({ status: "limit" }, 429);
    return reply({ status: "error" }, 502);
  }
}
