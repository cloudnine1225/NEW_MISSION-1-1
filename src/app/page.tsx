import Image from "next/image";
import Link from "next/link";

const MOODS = [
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

const REGIONS = [
  "전국 어디든",
  "수도권",
  "강원도",
  "충청도",
  "전라도",
  "경상도",
  "제주도",
] as const;

const TONES = [
  {
    id: "friend",
    name: "친근한 여행 친구형",
    description:
      "따뜻하고 친근한 말투로 지금의 기분에 어울리는 여행지를 편안하게 소개합니다.",
  },
  {
    id: "guide",
    name: "전문 여행 가이드형",
    description:
      "객관적이고 정보 중심의 말투로 여행지의 특징과 방문 포인트를 안내합니다.",
  },
] as const;

const FLOW_STEPS = [
  {
    step: "01",
    title: "현재 감정 선택",
    description: "지금 마음에 가장 가까운 기분 하나를 고릅니다.",
  },
  {
    step: "02",
    title: "여행 지역 선택",
    description: "전국 어디든, 혹은 떠나고 싶은 권역을 선택합니다.",
  },
  {
    step: "03",
    title: "추천 이유 말투",
    description: "친구형 또는 가이드형 중 원하는 말투를 고릅니다.",
  },
  {
    step: "04",
    title: "여행지·혜택 확인",
    description: "최대 5곳의 국내 여행지와 지원 사업 안내를 살펴봅니다.",
  },
] as const;

function BrandMark() {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-600 text-ivory"
      aria-hidden="true"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21s-6-5.2-6-9.8a6 6 0 1 1 12 0c0 4.6-6 9.8-6 9.8Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    </span>
  );
}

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

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <div className="flex items-baseline gap-2">
              <span className="text-[19px] font-bold tracking-[-0.02em] text-sage-900">
                Moodmap
              </span>
              <span className="text-[13px] font-medium tracking-[-0.01em] text-muted">
                무드맵
              </span>
            </div>
          </div>

          <Link
            href="/api/"
            className="inline-flex items-center gap-2 rounded-lg border border-sage-200 bg-ivory-card px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] text-sage-800 transition-colors hover:border-sage-400 hover:bg-sage-50"
          >
            <span
              className="h-2 w-2 rounded-full bg-sage-500"
              aria-hidden="true"
            />
            <span>서버 상태</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
        {/* Hero Section with Editorial Korea Map Graphic */}
        <section className="rounded-2xl border border-line bg-ivory-card p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1 text-[13px] font-medium tracking-[-0.01em] text-sage-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-sage-500"
                  aria-hidden="true"
                />
                기분에 맞는 국내 여행지 추천 · 준비 중
              </p>

              <h1 className="mt-5 text-[30px] leading-[1.3] font-bold tracking-[-0.03em] text-sage-900 sm:text-[42px] sm:leading-[1.24]">
                오늘의 기분, 내일의 여행.
              </h1>

              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] font-medium tracking-[-0.01em] text-muted sm:text-[17px] sm:leading-[1.68]">
                지금 당신의 마음에 어울리는 국내 여행지를 발견해 보세요.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <a
                  href="#preview"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-sage-600 px-6 text-[14px] font-medium tracking-[-0.01em] text-ivory transition-colors hover:bg-sage-700"
                >
                  서비스 구성 살펴보기
                </a>
                <Link
                  href="/api/"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-sage-300 bg-ivory-card px-6 text-[14px] font-medium tracking-[-0.01em] text-sage-800 transition-colors hover:border-sage-500 hover:bg-sage-50"
                >
                  API 상태 확인 (/api/)
                </Link>
              </div>

              <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 border-t border-line pt-6">
                <div>
                  <dt className="text-[12px] font-medium tracking-[-0.01em] text-muted">
                    감정 유형
                  </dt>
                  <dd className="mt-1 text-[16px] font-bold tracking-[-0.02em] text-sage-900">
                    10가지
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium tracking-[-0.01em] text-muted">
                    추천 권역
                  </dt>
                  <dd className="mt-1 text-[16px] font-bold tracking-[-0.02em] text-sage-900">
                    7개 권역
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium tracking-[-0.01em] text-muted">
                    AI 말투
                  </dt>
                  <dd className="mt-1 text-[16px] font-bold tracking-[-0.02em] text-sage-900">
                    2가지
                  </dd>
                </div>
              </dl>
            </div>

            {/* Minimal Korea Map Illustration Card */}
            <figure className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-line bg-[#f7f6f1] p-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#f7f6f1]">
                  <Image
                    src="/images/korea-moodmap.jpg"
                    alt="세이지 그린과 아이보리 톤으로 표현한 대한민국 및 제주도 여행 권역 지도 그래픽"
                    width={800}
                    height={800}
                    priority
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 border-t border-line/80 px-1 pt-2.5 text-[12px] font-medium tracking-[-0.01em] text-muted">
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sage-800">
                    <span
                      className="h-2 w-2 rounded-full bg-sage-600"
                      aria-hidden="true"
                    />
                    전국 무드맵
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-md bg-sage-50 px-2.5 py-0.5 text-[12px] font-medium text-sage-700">
                    6개 권역 · 제주
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* Service Preview (Static overview, no live recommendation yet) */}
        <section id="preview" className="mt-12 scroll-mt-24 sm:mt-14">
          <div className="mb-6 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.08em] text-sage-600 uppercase">
                Service Preview
              </p>
              <h2 className="mt-1 text-[22px] leading-[1.35] font-medium tracking-[-0.02em] text-sage-900 sm:text-[25px]">
                핵심 기능 미리보기
              </h2>
            </div>
            <p className="text-[13px] leading-[1.55] font-medium tracking-[-0.01em] text-muted">
              실제 추천 기능과 외부 API 연동은 다음 단계에서 연결됩니다.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Moods */}
            <article className="flex flex-col rounded-2xl border border-line bg-ivory-card p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <IconBadge>
                    <MoodIcon />
                  </IconBadge>
                  <h3 className="text-[17px] leading-[1.4] font-medium tracking-[-0.02em] text-sage-900">
                    1. 현재 감정 선택
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-sage-50 px-3 py-1 text-[12px] font-medium tracking-[-0.01em] text-sage-700">
                  10가지 감정
                </span>
              </div>
              <p className="mt-3 text-[14px] leading-[1.65] font-medium tracking-[-0.01em] text-muted">
                휴식, 위로, 설렘 등 지금 마음에 가장 가까운 기분을 고릅니다.
              </p>
              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label="지원 예정 감정 목록"
              >
                {MOODS.map((mood) => (
                  <li
                    key={mood}
                    className="rounded-lg border border-sage-200 bg-sage-50/70 px-3 py-1.5 text-[13px] leading-[1.4] font-medium tracking-[-0.01em] text-sage-800"
                  >
                    {mood}
                  </li>
                ))}
              </ul>
            </article>

            {/* Regions */}
            <article className="flex flex-col rounded-2xl border border-line bg-ivory-card p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <IconBadge>
                    <MapPinIcon />
                  </IconBadge>
                  <h3 className="text-[17px] leading-[1.4] font-medium tracking-[-0.02em] text-sage-900">
                    2. 여행 지역 선택
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-sage-50 px-3 py-1 text-[12px] font-medium tracking-[-0.01em] text-sage-700">
                  7개 권역
                </span>
              </div>
              <p className="mt-3 text-[14px] leading-[1.65] font-medium tracking-[-0.01em] text-muted">
                전국 어디든 또는 떠나고 싶은 권역을 선택할 수 있습니다.
              </p>
              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label="지원 예정 지역 목록"
              >
                {REGIONS.map((region) => (
                  <li
                    key={region}
                    className="rounded-lg border border-line bg-ivory px-3 py-1.5 text-[13px] leading-[1.4] font-medium tracking-[-0.01em] text-ink"
                  >
                    {region}
                  </li>
                ))}
              </ul>
            </article>

            {/* Tones */}
            <article className="rounded-2xl border border-line bg-ivory-card p-6 lg:col-span-12">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <IconBadge>
                    <ChatIcon />
                  </IconBadge>
                  <h3 className="text-[17px] leading-[1.4] font-medium tracking-[-0.02em] text-sage-900">
                    3. AI 추천 이유 말투 선택
                  </h3>
                </div>
                <span className="text-[13px] font-medium tracking-[-0.01em] text-muted">
                  장소별 한 문장 추천 이유 · 연동 예정
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {TONES.map((tone) => (
                  <div
                    key={tone.name}
                    className="flex items-start gap-3.5 rounded-xl border border-line bg-sage-50/60 p-5"
                  >
                    <span
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sage-200 bg-ivory-card text-sage-700"
                      aria-hidden="true"
                    >
                      {tone.id === "friend" ? <HeartIcon /> : <CompassIcon />}
                    </span>
                    <div>
                      <p className="text-[15px] leading-[1.45] font-medium tracking-[-0.015em] text-sage-900">
                        {tone.name}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-[1.65] font-medium tracking-[-0.01em] text-muted">
                        {tone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Flow Section */}
        <section className="mt-12 rounded-2xl border border-line bg-sage-50/75 p-6 sm:mt-14 sm:p-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.08em] text-sage-600 uppercase">
                How It Works
              </p>
              <h2 className="mt-1 text-[22px] leading-[1.35] font-medium tracking-[-0.02em] text-sage-900 sm:text-[24px]">
                간단한 네 단계로 이용하세요
              </h2>
            </div>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-muted">
              회원가입 없이 바로 이용할 수 있습니다.
            </p>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-xl border border-line bg-ivory-card p-5"
              >
                <span className="text-[13px] font-bold tracking-[0.04em] text-sage-600">
                  {item.step}
                </span>
                <h3 className="mt-2 text-[15px] leading-[1.45] font-medium tracking-[-0.015em] text-sage-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.65] font-medium tracking-[-0.01em] text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-line bg-ivory-soft">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-6 text-[13px] font-medium tracking-[-0.01em] text-muted sm:px-8 md:flex-row md:items-center">
          <p className="leading-[1.6]">
            <span className="text-sage-800">Moodmap (무드맵)</span> · 무료
            API·배포 기반 · 서체{" "}
            <span className="whitespace-nowrap">
              Gmarket Sans (SIL OFL 1.1)
            </span>
            <span className="block">자동 배포 테스트 중</span>
          </p>
          <div className="flex shrink-0 items-center gap-5 whitespace-nowrap">
            <Link
              href="/api/"
              className="text-sage-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-sage-900"
            >
              /api/ 상태 확인
            </Link>
            <span>© 2026 Moodmap</span>
          </div>
        </div>
      </footer>
    </>
  );
}
