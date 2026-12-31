import { recommend } from "./reasons";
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
  const tone = input?.tone;
  if (tone !== undefined && tone !== "friend" && tone !== "guide") {
    return reply({ status: "invalid" }, 400);
  }
  try {
    const places = await search(mood, region);
    if (!places.length) return reply({ status: "empty" });
    if (!tone || request.headers.get("accept") !== "application/x-ndjson") {
      return reply({ status: "success", places });
    }
    // 관광지와 AI 문장을 순서대로 보내므로 모델 실패 시에도 첫 응답을 유지한다.
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(encoder.encode(JSON.stringify({ status: "success", places }) + "\n"));
        const result = await recommend(mood, tone, places);
        if (!request.signal.aborted) {
          controller.enqueue(encoder.encode(JSON.stringify(result) + "\n"));
          controller.close();
        }
      },
    });
    return new Response(stream, { headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
    } });
  } catch (error) {
    if (error instanceof QuotaError) return reply({ status: "limit" }, 429);
    return reply({ status: "error" }, 502);
  }
}
