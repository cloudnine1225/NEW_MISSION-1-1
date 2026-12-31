"use client";

import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";

import { MOODS, REGIONS, type Destination, type ReasonResult, type SearchResult } from "./travel";

const TONES = [
  {
    id: "friend",
    name: "친근한 여행 친구",
    description:
      "따뜻하고 친근한 말투로 지금의 기분에 어울리는 여행지를 편안하게 소개합니다.",
  },
  {
    id: "guide",
    name: "전문 여행 가이드",
    description:
      "객관적이고 정보 중심의 말투로 여행지의 특징과 방문 포인트를 안내합니다.",
  },
] as const;

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sage-100 bg-sage-50 text-sage-600"
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

function MoodIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2" />
      <circle cx="9.2" cy="9.8" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="9.8" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.1a.5.5 0 0 1-.8-.4V17H6.5A2.5 2.5 0 0 1 4 14.5v-8Z" />
      <path d="M8.5 9.5h7" />
      <path d="M8.5 13h4.5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20s-7-4.5-7-10.1a4.2 4.2 0 0 1 7-3.1 4.2 4.2 0 0 1 7 3.1C19 15.5 12 20 12 20Z" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z" />
    </svg>
  );
}

// 감정마다 다른 선 아이콘을 같은 크기와 두께로 그린다.
const moodPaths: Record<(typeof MOODS)[number], string> = {
  행복해요: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 10v1m8-1v1M8 15q4 5 8 0",
  설레요: "M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6m-3-3h6",
  "사랑이 가득해요": "M12 21 4 13C-3 5 7 0 12 7C17 0 27 5 20 13Z",
  "활력이 넘쳐요": "M14 2 4 14h7l-1 8 10-12h-7Z",
  지쳤어요: "M3 8h16v9H3zM22 11v3M6 11v3",
  답답해요: "M2 9h11a3 3 0 1 0-3-3M2 13h17a2 2 0 1 0-2-2M4 17h8a2 2 0 1 1-2 2",
  외로워요: "M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13Z",
  "마음이 복잡해요": "M2 16C8-3 19 3 12 15S0 8 13 9 21 20 16 18 18 6 22 6",
  "호기심이 생겨요": "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  평온해요: "M12 21Q3 21 2 10Q12 11 12 21Q21 21 22 10Q12 11 12 21M8 12Q8 7 12 3Q16 7 16 12",
};

const groups = [
  { name: "mood", title: "현재 감정", icon: MoodIcon, options: MOODS },
  { name: "region", title: "여행 지역", icon: MapPinIcon, options: REGIONS },
  { name: "tone", title: "AI 추천 말투", icon: ChatIcon, options: TONES },
] as const;

function useTravelState() {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SearchResult | null>(null);
  const [ai, setAi] = useState<ReasonResult | null>(null);
  const [loading, setLoading] = useState(false);
  const pending = useRef<AbortController | null>(null);
  function choose(name: string, label: string) {
    if (choices[name] === label) return;
    setChoices(previous => ({ ...previous, [name]: label }));
    pending.current?.abort();
    pending.current = null;
    setLoading(false);
    setResult(null);
    setAi(null);
  }

  return { choices, choose, pending, result, setResult, ai, setAi, loading, setLoading };
}

const TravelContext = createContext<ReturnType<typeof useTravelState> | null>(null);

export function TravelProvider({ children }: { children: ReactNode }) {
  const state = useTravelState();
  return <TravelContext.Provider value={state}>{children}</TravelContext.Provider>;
}

function useTravel() {
  const state = useContext(TravelContext);
  if (!state) throw new Error("TravelProvider is required");
  return state;
}

// 원본 일러스트의 경로 위 여섯 점을 기준으로 한 백분율 좌표
const pinPositions: Record<Exclude<(typeof REGIONS)[number], "전국 어디든">, [number, number]> = {
  수도권: [40.2, 26.4],
  강원도: [53.2, 30.6],
  충청도: [45.6, 46.7],
  전라도: [38.6, 65.8],
  경상도: [62.1, 54.6],
  제주도: [33.8, 88.6],
};

export function RegionPins() {
  const { choices, choose } = useTravel();
  const [preview, setPreview] = useState<string | null>(null);
  return (
    <div role="group" aria-label="지도에서 여행 지역 선택" className="absolute inset-0">
      {Object.entries(pinPositions).map(([name, [x, y]]) => {
        const selected = choices.region === name;
        const visible = (preview ?? choices.region) === name;
        return (
          <button
            type="button"
            key={name}
            aria-label={name}
            aria-pressed={selected}
            style={{ left: x + "%", top: y + "%" }}
            className="absolute grid aspect-square w-[13%] max-w-11 -translate-x-1/2 -translate-y-1/2 touch-manipulation cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-sage-800"
            onPointerEnter={event => {
              if (event.pointerType === "mouse") setPreview(name);
            }}
            onPointerLeave={() => setPreview(null)}
            onFocus={() => setPreview(name)}
            onBlur={() => setPreview(null)}
            onClick={() => {
              setPreview(null);
              choose("region", name);
            }}
          >
            <span aria-hidden="true" className={`rounded-full border-2 border-ivory shadow-sm transition-colors ${
              selected ? "size-4 bg-sage-800 ring-4 ring-sage-600/30" : "size-3.5 bg-sage-600"
            }`} />
            {visible && (
              <span aria-hidden="true" className="pointer-events-none absolute bottom-[calc(50%+12px)] z-1 whitespace-nowrap rounded-lg bg-sage-800 px-2.5 py-1 text-xs text-ivory shadow-sm">
                {name}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function TravelPreferences() {
  const [attempted, setAttempted] = useState(false);
  const { choices, choose, pending, result, setResult, ai, setAi, loading, setLoading } = useTravel();
  const missing = groups.filter(({ name }) => !choices[name]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (missing.length) {
      const first = event.currentTarget.querySelector<HTMLInputElement>(
        `input[name="${missing[0].name}"]`
      );
      first?.focus({ preventScroll: true });
      first?.closest("fieldset")?.scrollIntoView({ block: "start" });
      return;
    }
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setResult(null);
    setAi(null);
    let received = false;
    try {
      const response = await fetch("/api/destinations", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/x-ndjson" },
        body: JSON.stringify({
          mood: choices.mood, region: choices.region,
          tone: TONES.find(tone => tone.name === choices.tone)?.id,
        }),
        signal: controller.signal,
      });
      if (!response.body || !response.headers.get("content-type")?.includes("application/x-ndjson")) {
        const data: SearchResult = await response.json();
        if (!controller.signal.aborted) setResult(data);
        return;
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      while (!controller.signal.aborted) {
        const { value, done } = await reader.read();
        if (controller.signal.aborted) return;
        if (done) throw new Error();
        const lines = (buffer + value).split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!received) {
            setResult(JSON.parse(line));
            received = true;
          } else {
            setAi(JSON.parse(line));
            return;
          }
        }
      }
    } catch {
      if (!controller.signal.aborted) {
        if (received) setAi({ status: "unavailable" });
        else setResult({ status: "error" });
      }
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setLoading(false);
      }
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-12">
      {groups.map(({ name, title, icon: Icon, options }, index) => (
        <fieldset
          key={name}
          className={`min-w-0 scroll-mt-24 rounded-2xl border border-line bg-ivory-card p-4 sm:p-6 ${
            name === "mood" ? "lg:col-span-7" : name === "region" ? "lg:col-span-5" : "lg:col-span-12"
          }`}
        >
          <legend className="sr-only">{title} 선택 (필수)</legend>
          <div aria-hidden="true" className="flex items-center gap-2.5 text-[17px] text-sage-900">
            <IconBadge><Icon /></IconBadge>
            {index + 1}. {title} 선택
          </div>
          <div className={name === "tone" ? "mt-5 grid gap-3 sm:grid-cols-2" : "mt-5 flex flex-wrap gap-2"}>
            {options.map((option) => {
              const tone = typeof option === "string" ? null : option;
              const label = typeof option === "string" ? option : option.name;
              return (
                <label key={label} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name={name}
                    value={label}
                    required
                    checked={choices[name] === label}
                    onChange={() => choose(name, label)}
                    aria-invalid={attempted && !choices[name]}
                    aria-describedby={attempted && !choices[name] ? name + "-error" : undefined}
                    className="peer sr-only"
                  />
                  <span className={`flex h-full min-h-11 gap-2 border text-sage-800 transition-colors hover:border-sage-500 peer-checked:border-sage-700 peer-checked:bg-sage-600 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sage-700 ${
                    tone ? "items-start rounded-xl border-line bg-sage-50/60 p-4 sm:p-5" :
                    "items-center rounded-lg px-3 py-2 text-[13px] " + (name === "mood" ? "border-sage-200 bg-sage-50/70" : "border-line bg-ivory")
                  }`}>
                    {name === "mood" && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={moodPaths[label as keyof typeof moodPaths]} />
                      </svg>
                    )}
                    {tone ? (
                      <>
                        <IconBadge>{tone.id === "friend" ? <HeartIcon /> : <CompassIcon />}</IconBadge>
                        <span className="text-[15px]">
                          {label}
                          <span className="mt-1.5 block text-[14px]">{tone.description}</span>
                        </span>
                      </>
                    ) : label}
                  </span>
                  <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 hidden size-4 rounded-full bg-sage-800 text-center text-xs text-white peer-checked:block">✓</span>
                </label>
              );
            })}
          </div>
          {attempted && !choices[name] && (
            <p id={name + "-error"} role="alert" className="mt-3 text-sm text-[#923f31]">
              {title} 항목에서 하나를 선택해 주세요.
            </p>
          )}
        </fieldset>
      ))}
      <div className="mt-3 text-center lg:col-span-12">
        <p className="mb-3 text-sm text-muted" aria-live="polite">
          {missing.length
            ? `세 가지 항목을 모두 선택해 주세요. (${3 - missing.length}/3)`
            : groups.map(({ name }) => choices[name]).join(" · ")}
        </p>
        <button
          type="submit"
          disabled={loading}
          className="min-h-12 w-full cursor-pointer rounded-xl bg-sage-600 px-8 text-[15px] text-ivory transition-colors hover:bg-sage-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-700 sm:w-auto"
        >
          {loading ? (result ? "추천 이유를 쓰고 있어요…" : "여행지를 찾고 있어요…") : "나만의 여행지 찾기"}
        </button>
        <p role="status" className="mt-3 text-sm text-sage-800">
          {loading && !result && "관광지 정보를 불러오고 있어요."}
          {result?.status === "success" && `여행지 ${result.places.length}곳을 찾았어요.`}
          {result?.status === "empty" && "조건에 맞는 여행지가 없어요. 다른 지역이나 기분을 선택해 보세요."}
          {result?.status === "invalid" && "감정과 여행 지역을 다시 선택해 주세요."}
          {result?.status === "limit" && "오늘의 관광정보 조회 한도에 도달했어요. 내일 다시 이용해 주세요."}
          {result?.status === "error" && "관광지 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요."}
        </p>
      </div>
      {result?.status === "success" && (
        <section className="min-w-0 lg:col-span-12" aria-label="추천 여행지">
          <h2 className="mb-4 text-xl text-sage-900">지금 마음에 어울리는 여행지</h2>
          <div role="status" className="mb-4 text-sm text-sage-700">
            {loading && !ai && "AI가 선택한 말투로 여행지마다 어울리는 이유를 쓰고 있어요."}
            {ai?.status === "ready" && Object.keys(ai.reasons).length < result.places.length &&
              "일부 여행지의 AI 추천 이유를 만들지 못했어요."}
            {ai?.status === "limited" && "AI 사용 한도에 도달해 추천 이유를 만들지 못했어요. 여행지 정보는 아래에서 확인하세요."}
            {(ai?.status === "malformed" || ai?.status === "unavailable") &&
              "AI 추천 이유를 만들지 못했어요. 여행지 정보는 그대로 확인할 수 있어요."}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {result.places.map(place => (
              <PlaceCard key={place.id} place={place}
                reason={ai?.status === "ready" ? ai.reasons[place.id] : undefined} />
            ))}
          </div>
          <a href="https://www.data.go.kr/data/15101578/openapi.do" className="mt-4 inline-block text-xs text-muted underline">
            관광정보 제공 · 한국관광공사 TourAPI
          </a>
        </section>
      )}
    </form>
  );
}

function PlaceCard({ place, reason }: { place: Destination; reason?: string }) {
  const [failed, setFailed] = useState(false);
  const photo = failed ? null : place.photo;
  const license = photo?.license === "Type1" ? 1 : 3;
  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-line bg-ivory-card">
      {photo ? (
        <figure>
          <img
            className="aspect-[3/2] w-full bg-ivory-soft object-contain"
            src={photo.url}
            alt={place.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
          <figcaption className="px-5 pt-3 text-xs text-muted">
            사진 제공 · 한국관광공사 TourAPI ·{" "}
            <a className="underline" href={`https://www.kogl.or.kr/info/licenseType${license}.do`}>
              공공누리 제{license}유형{license === 3 && " (변경 금지)"}
            </a>
          </figcaption>
        </figure>
      ) : (
        <div className="flex aspect-[3/2] items-center justify-center bg-sage-50 text-sage-600" aria-hidden="true">
          <MapPinIcon />
        </div>
      )}
      <div className="p-5">
        <p className="text-xs text-sage-600">{place.type}</p>
        <h3 className="mt-1 text-lg text-sage-900">{place.name}</h3>
        <p className="mt-2 text-sm text-muted">{place.address || "주소 정보가 없어요."}</p>
        {reason && (
          <div className="mt-4 rounded-xl bg-sage-50 p-4 text-sage-800">
            <p className="flex items-center gap-1.5 text-xs text-sage-600">
              <ChatIcon /> AI 추천 이유
            </p>
            <p className="mt-1.5 text-sm leading-6">{reason}</p>
          </div>
        )}
      </div>
    </article>
  );
}
