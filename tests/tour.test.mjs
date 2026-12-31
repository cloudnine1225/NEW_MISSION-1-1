import assert from "node:assert/strict";
import test from "node:test";
import { readPlaces, QuotaError } from "../src/app/api/destinations/tour.ts";

function payload(body, resultCode = "0000") {
  return JSON.stringify({ response: { header: { resultCode }, body } });
}

test("정상 응답에서 결과가 없을 때만 빈 목록을 반환한다", () => {
  assert.deepEqual(readPlaces(payload({ totalCount: 0, items: "" }), "12"), []);
  assert.deepEqual(readPlaces(payload({ totalCount: "0" }), "14"), []);
  assert.throws(() => readPlaces(payload({ totalCount: 2 }), "12"));
  assert.throws(() => readPlaces("Bad Gateway", "12"));
  assert.throws(() => readPlaces(payload({}, "30"), "12"));
});

test("한도 초과를 일반 오류와 구분한다", () => {
  assert.throws(() => readPlaces(payload({}, "22"), "12"), QuotaError);
  assert.throws(() => readPlaces("<returnReasonCode>22</returnReasonCode>", "12"), QuotaError);
});

test("대표 이미지 이용 조건을 확인하고 허용한 필드만 전달한다", () => {
  const fields = {
    contentid: "1", contenttypeid: "12", title: "검증용",
    addr1: "주소", addr2: "상세", privateField: true,
    firstimage: "http://tong.visitkorea.or.kr/test.jpg",
  };
  const parse = extra => readPlaces(payload({ items: { item: [{ ...fields, ...extra }] } }), "12")[0];
  const place = parse({ cpyrhtDivCd: "Type3" });
  assert.equal(place.photo.url, "https://tong.visitkorea.or.kr/test.jpg");
  assert.equal(place.address, "주소 상세");
  assert.equal(place.type, "관광지");
  assert.equal("privateField" in place, false);
  assert.equal(parse({}).photo, null);
  assert.equal(parse({ cpyrhtDivCd: "Type1", firstimage: "https://example.org/image" }).photo, null);
});
