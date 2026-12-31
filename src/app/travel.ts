export const MOODS = [
  "행복해요",
  "설레요",
  "사랑이 가득해요",
  "활력이 넘쳐요",
  "지쳤어요",
  "답답해요",
  "외로워요",
  "마음이 복잡해요",
  "호기심이 생겨요",
  "평온해요",
] as const;

export const REGIONS = [
  "전국 어디든",
  "수도권",
  "강원도",
  "충청도",
  "전라도",
  "경상도",
  "제주도",
] as const;

export type Destination = {
  id: string;
  name: string;
  address: string;
  type: string;
  photo: { url: string; license: "Type1" | "Type3" } | null;
};

export type SearchResult =
  | { status: "success"; places: Destination[] }
  | { status: "empty" | "error" | "limit" | "invalid" };

export type ReasonResult =
  | { status: "ready"; reasons: Record<string, string> }
  | { status: "limited" | "malformed" }
  | { status: "unavailable"; cause?: "configuration" | "invalid_key" | "region" | "model" | "access" | "request" | "provider" | "connection" };
