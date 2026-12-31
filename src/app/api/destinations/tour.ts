import { get } from "node:https";
import type { Destination, MOODS, REGIONS } from "../../travel";

type Mood = (typeof MOODS)[number];
type Region = (typeof REGIONS)[number];

// TourAPI 법정동 시도 코드. 전국 검색에는 지역 제한을 보내지 않는다.
const areas: Record<Region, string[]> = {
  "전국 어디든": [""],
  수도권: ["11", "28", "41"],
  강원도: ["51"],
  충청도: ["30", "36", "43", "44"],
  전라도: ["29", "46", "52"],
  경상도: ["26", "27", "31", "47", "48"],
  제주도: ["50"],
};

const types = { "12": "관광지", "14": "문화시설", "28": "레포츠" };
type TypeId = keyof typeof types;
const preferences: Record<Mood, [TypeId, RegExp]> = {
  행복해요: ["12", /공원|정원|꽃|해변/],
  설레요: ["12", /전망|야경|해변|벚꽃|노을/],
  "사랑이 가득해요": ["12", /산책|정원|호수|꽃|일몰/],
  "활력이 넘쳐요": ["28", /자전거|서핑|레포츠|등산|트레킹/],
  지쳤어요: ["12", /휴양|숲|수목원|온천|치유/],
  답답해요: ["12", /해변|바다|전망|봉|산|폭포/],
  외로워요: ["14", /공연|문화|예술|전시/],
  "마음이 복잡해요": ["12", /사찰|산책|휴양|숲|호수/],
  "호기심이 생겨요": ["14", /박물관|과학|체험|역사/],
  평온해요: ["12", /사찰|호수|정원|숲|수목원/],
};

export class QuotaError extends Error {}

function photo(row: Record<string, unknown>): Destination["photo"] {
  const license = row.cpyrhtDivCd;
  if (license !== "Type1" && license !== "Type3") return null;
  if (typeof row.firstimage !== "string") return null;
  // 공사 이미지 주소만 허용하고 쿼리 문자열과 인증 정보를 차단한다.
  if (!/^https?:\/\/(?:tong|cdn|korean)\.visitkorea\.or\.kr\/[^?#\s]+$/.test(row.firstimage)) return null;
  return { url: row.firstimage.replace(/^http:/, "https:"), license };
}

export function readPlaces(raw: string, type: TypeId): Destination[] {
  if (/<returnReasonCode>\s*22\s*<\/returnReasonCode>/.test(raw)) throw new QuotaError();
  const response = JSON.parse(raw)?.response;
  const code = response?.header?.resultCode;
  if (["22", "LIMITED_NUMBER_OF_SERVICE_REQUESTS_EXCEEDS_ERROR"].includes(code)) throw new QuotaError();
  if (code === "03" || code === "0003") return [];
  if (code !== "0000" && code !== "00") throw new Error();
  const body = response.body;
  if (body?.totalCount === 0 || body?.totalCount === "0") return [];
  const rows = body?.items?.item;
  if (Array.isArray(rows) && rows.length === 0 && body.totalCount == null) return [];
  if (!rows) throw new Error();
  const places: Destination[] = [];
  for (const row of Array.isArray(rows) ? rows : [rows]) {
    if (!row || String(row.contenttypeid) !== type || !/^\d+$/.test(row.contentid)
      || typeof row.title !== "string" || !row.title.trim()) continue;
    places.push({
      id: String(row.contentid),
      name: row.title.trim(),
      address: [row.addr1, row.addr2].filter(v => typeof v === "string" && v.trim()).join(" "),
      type: types[type],
      photo: photo(row),
    });
  }
  if (!places.length) throw new Error();
  return places;
}

// Avoid logging a URL containing serviceKey in development fetch diagnostics.
async function requestPlaces(area: string, type: TypeId): Promise<Destination[]> {
  const key = process.env.TOUR_API_KEY?.trim();
  if (!key) throw new Error();
  const serviceKey = key.includes("%") ? decodeURIComponent(key) : key;
  const url = new URL("https://apis.data.go.kr/B551011/KorService2/areaBasedList2");
  url.search = new URLSearchParams({
    serviceKey,
    MobileOS: "WEB", MobileApp: "Moodmap", _type: "json",
    pageNo: "1", numOfRows: "60", arrange: "C", contentTypeId: type,
  }).toString();
  if (area) url.searchParams.set("lDongRegnCd", area);

  const raw = await new Promise<string>((resolve, reject) => {
    const req = get(url, { signal: AbortSignal.timeout(9000) }, res => {
      res.setEncoding("utf8");
      let data = "";
      res.on("error", () => reject(new Error()));
      res.on("data", chunk => {
        data += chunk;
        if (data.length > 2000000) req.destroy(new Error());
      });
      res.on("end", () => {
        if (res.statusCode === 429) reject(new QuotaError());
        else if (res.statusCode !== 200) reject(new Error());
        else resolve(data);
      });
    });
    req.on("error", () => reject(new Error()));
  });
  if (raw.includes(serviceKey) || raw.includes(encodeURIComponent(serviceKey))) throw new Error();
  return readPlaces(raw, type);
}

// Per-process cache with a fixed set of region/type keys. Coalesce concurrent requests.
const cache = new Map<string, { expires: number; result: Promise<Destination[]> }>();
function load(area: string, type: TypeId) {
  const id = area + ":" + type;
  const existing = cache.get(id);
  if (existing && existing.expires > Date.now()) return existing.result;
  const result = requestPlaces(area, type).catch(error => {
    // 일시적인 오류가 있을 때 반복 클릭으로 호출량이 급증하지 않도록 한다.
    const item = cache.get(id);
    if (item) item.expires = Date.now() + (error instanceof QuotaError ? 600000 : 15000);
    throw error;
  });
  cache.set(id, { result, expires: Date.now() + 6 * 3600000 });
  return result;
}

export async function search(mood: Mood, region: Region) {
  const [type, keywords] = preferences[mood];
  const lists = await Promise.all(areas[region].map(area => load(area, type)));
  const score = (p: Destination) => Number(keywords.test(p.name)) * 2 + Number(!!p.photo);
  const ranked = lists.map(list => [...list].sort((a, b) => score(b) - score(a)));
  const unique = new Map<string, Destination>();
  // Mix provinces so the first city cannot occupy all five cards.
  for (let i = 0; i < Math.max(...ranked.map(list => list.length)); i++) {
    for (const list of ranked) {
      if (list[i]) unique.set(list[i].id, list[i]);
      if (unique.size === 5) return [...unique.values()];
    }
  }
  return [...unique.values()];
}
