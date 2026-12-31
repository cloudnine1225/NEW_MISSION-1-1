import Image from "next/image";
import TravelPreferences, { RegionPins, TravelProvider } from "./travel-preferences";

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

export default function HomePage() {
  return (
    <TravelProvider>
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
                기분에 맞는 국내 여행지 추천
              </p>

              <h1 className="mt-5 text-[30px] leading-[1.3] font-bold tracking-[-0.03em] text-sage-900 sm:text-[42px] sm:leading-[1.24]">
                오늘의 기분, 내일의 여행.
              </h1>

              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] font-medium tracking-[-0.01em] text-muted sm:text-[17px] sm:leading-[1.68]">
                지금 당신의 마음에 어울리는 국내 여행지를 발견해 보세요.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <a
                  href="#preferences"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-sage-600 px-6 text-[14px] font-medium tracking-[-0.01em] text-ivory transition-colors hover:bg-sage-700"
                >
                  내 기분 선택하기
                </a>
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
                    여행 지역
                  </dt>
                  <dd className="mt-1 text-[16px] font-bold tracking-[-0.02em] text-sage-900">
                    전국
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
                    preload
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                  <RegionPins />
                </div>
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line/80 px-1 pt-2.5 text-[12px] font-medium tracking-[-0.01em] text-muted">
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sage-800">
                    <span
                      className="h-2 w-2 rounded-full bg-sage-600"
                      aria-hidden="true"
                    />
                    전국 무드맵
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-md bg-sage-50 px-2.5 py-0.5 text-[12px] font-medium text-sage-700">
                    제주 포함
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section id="preferences" className="mt-12 scroll-mt-24 sm:mt-14">
          <h2 className="mb-6 text-[22px] font-medium tracking-[-0.02em] text-sage-900 sm:text-[25px]">
            어떤 여행을 떠나고 싶으세요?
          </h2>
          <TravelPreferences />
        </section>
      </main>

      <footer className="border-t border-line bg-ivory-soft">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-6 text-[13px] font-medium tracking-[-0.01em] text-muted sm:px-8 md:flex-row md:items-center">
          <p className="leading-[1.6]">
            © 2026 Moodmap (무드맵)
          </p>
          <a href="https://corp.gmarket.com/fonts/" className="hover:underline">
            Gmarket Sans · SIL Open Font License
          </a>
        </div>
      </footer>
    </TravelProvider>
  );
}
