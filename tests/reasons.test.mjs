import test from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../src/app/api/destinations/reasons.ts";

const places = Array.from({ length: 5 }, (_, i) => ({
  id: String(i), name: "정원", address: "비공개 주소", type: "관광지", photo: null,
}));
const ok = data => Response.json({
  candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(data) }] } }],
});
const friend = "오늘의 행복을 정원처럼 함께 가꿔 볼까?";
const guide = "정원이라는 명칭은 오늘의 행복과 어울립니다.";

test("추천 생성과 실패 처리 (네트워크 요청 없음)", async t => {
  const old = process.env.GEMINI_API_KEY;
  t.after(() => {
    if (old == null) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = old;
  });
  process.env.GEMINI_API_KEY = "test-only";
  const mock = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.ok(!url.includes("test-only"));
    assert.equal(options.headers["x-goog-api-key"], "test-only");
    assert.ok(!options.body.includes("비공개 주소"));
    const batch = JSON.parse(JSON.parse(options.body).contents[0].parts[0].text).places;
    assert.equal(batch.length, 5);
    return ok({0: friend, 1: "제주도에서 함께 기쁨을 나눠 볼까?", 2: "무료 입장 가능한 장소야.", 3: "두 문장. 두 문장.", 4: null});
  });
  const run = (tone = "friend", mood = "행복해요") => recommend(mood, tone, places);
  const [first, same] = await Promise.all([run(), run()]);
  assert.equal(first.status, "ready");
  assert.deepEqual(Object.keys(first.reasons), ["0", "1"]);
  assert.equal(same, first);
  assert.equal(await run(), first);
  assert.equal(mock.mock.callCount(), 1);
  mock.mock.mockImplementation(async () => ok({999: guide}));
  assert.equal((await run("guide")).status, "malformed");
  mock.mock.mockImplementation(async () => new Response("not JSON"));
  assert.equal((await run("guide")).status, "malformed");
  mock.mock.mockImplementation(async () => { throw new Error("private"); });
  assert.deepEqual(await run("guide"), {status: "unavailable", cause: "connection"});
  mock.mock.mockImplementation(async () => new Response("private", {status: 503}));
  assert.deepEqual(await run("guide"), {status: "unavailable", cause: "provider"});
  process.env.GEMINI_API_KEY = '"test-only"';
  mock.mock.mockImplementation(async (_, options) => {
    assert.equal(options.headers["x-goog-api-key"], "test-only");
    return Response.json({error: {details: [{reason: "API_KEY_INVALID"}], message: "private"}}, {status: 400});
  });
  assert.deepEqual(await run("guide"), {status: "unavailable", cause: "invalid_key"});
  mock.mock.mockImplementation(async () => new Response("private", {status: 429}));
  assert.deepEqual(await run("guide"), {status: "limited"});
  const count = mock.mock.callCount();
  assert.deepEqual(await run("friend", "설레요"), {status: "limited"});
  assert.equal(mock.mock.callCount(), count);
});
