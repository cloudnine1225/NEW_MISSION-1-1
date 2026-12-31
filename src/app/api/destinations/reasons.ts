import prompt from "../../../../prompts/reasons.json" with { type: "json" };
import type { Destination, ReasonResult, MOODS } from "../../travel";

type Tone = "friend" | "guide";
type Mood = (typeof MOODS)[number];
const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent";

function validate(text: string, ids: string[], tone: Tone): ReasonResult {
  const invalid = { status: "malformed" } as const;
  let obj;
  try {
    obj = JSON.parse(text);
  } catch {
    return invalid;
  }
  if (!obj || Array.isArray(obj) || Object.keys(obj).length !== ids.length) return invalid;
  const reasons: Record<string, string> = {};
  const seen = new Set<string>();
  for (const id of ids) {
    if (!Object.hasOwn(obj, id)) return invalid;
    if (typeof obj[id] !== "string") continue;
    const line = obj[id].trim().replace(/!$/, ".");
    if (!/^[가-힣 ,·‘’'“”()]{10,110}[.?]$/u.test(line)) continue;
    if (tone === "guide" ? !/니다\.$/.test(line) : /(?:니다|요)[.?]$/.test(line)) continue;
    if (/입장료|영업시간|무료|운영시간|개장|휴무|주차장|혼잡|한적|햇살|날씨|노랗|노란|푸른|거닐|산책로|걸으며|입장|탐방|붐비|적막|만개/.test(line)) continue;
    if (seen.has(line)) continue;
    seen.add(line);
    reasons[id] = line;
  }
  return seen.size ? { status: "ready", reasons } : invalid;
}

async function generate(mood: Mood, tone: Tone, places: Destination[]): Promise<ReasonResult> {
  const key = process.env.GEMINI_API_KEY?.trim()
    .replace(/^GEMINI_API_KEY=\s*/, "")
    .replace(/^(['"])(.*)\1$/, "$2")
    .replace(/(?:\\[nr])+$/, "").trim();
  if (!key) return { status: "unavailable", cause: "configuration" };
  const ids = places.map(p => p.id);
  const payload = {
    systemInstruction: { parts: [{ text: [...prompt.instructions, prompt[tone]].join("\n") }] },
    contents: [{ role: "user", parts: [{ text: JSON.stringify({
      mood, places: places.map(({ id, name, type }) => ({
        id, name, type,
      })),
    }) }] }],
    generationConfig: {
      maxOutputTokens: 1024,
      thinkingConfig: { thinkingLevel: "minimal" },
      responseMimeType: "application/json",
      responseJsonSchema: {
        type: "object", required: ids, additionalProperties: false,
        properties: Object.fromEntries(ids.map(id => [id, { type: "string" }])),
      },
    },
  };
  try {
    const response = await fetch(endpoint, {
      method: "POST", cache: "no-store", redirect: "error",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(15000),
    });
    if (response.status === 429) return { status: "limited" };
    if (!response.ok) {
      if (response.status === 400) {
        const error = (await response.json().catch(() => null))?.error;
        if (error?.details?.some((item: { reason?: string }) => item.reason === "API_KEY_INVALID")
          || /api key not valid|invalid api key/i.test(error?.message)) {
          return { status: "unavailable", cause: "invalid_key" };
        }
        if (/location is not supported|free tier is not available/i.test(error?.message)) {
          return { status: "unavailable", cause: "region" };
        }
      }
      const cause = response.status >= 500 ? "provider"
        : [401, 403].includes(response.status) ? "access" : "request";
      return { status: "unavailable", cause };
    }
    const data = await response.json().catch(() => null);
    const candidate = data?.candidates?.[0];
    if (candidate?.finishReason !== "STOP") return { status: "malformed" };
    return validate(candidate.content?.parts?.[0]?.text, ids, tone);
  } catch {
    return { status: "unavailable", cause: "connection" };
  }
}

// 인스턴스 내 동일 요청은 하나로 합치고 429 이후에는 즉시 재호출하지 않는다.
const saved = new Map<string, { until: number; task: Promise<ReasonResult> }>();
let pausedUntil = 0;
export function recommend(mood: Mood, tone: Tone, places: Destination[]): Promise<ReasonResult> {
  const batch = places.slice(0, 5);
  if (!batch.length) return Promise.resolve({ status: "unavailable" });
  const key = JSON.stringify([mood, tone, batch.map(p => [p.id, p.name, p.address, p.type])]);
  const prior = saved.get(key);
  if (prior && prior.until > Date.now()) return prior.task;
  if (Date.now() < pausedUntil) return Promise.resolve({ status: "limited" });
  const task = generate(mood, tone, batch).then(result => {
    if (result.status === "limited") pausedUntil = Date.now() + 60000;
    if (result.status !== "ready") saved.delete(key);
    return result;
  });
  if (saved.size >= 160) saved.delete(saved.keys().next().value!);
  saved.set(key, { until: Date.now() + 3600000, task });
  return task;
}
