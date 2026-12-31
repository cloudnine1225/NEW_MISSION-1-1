# Moodmap · 무드맵

**오늘의 기분, 내일의 여행.**

기분과 희망 지역을 고르면 한국관광공사 관광정보에서 국내 여행지를 최대 5곳 찾습니다. 같은 장소도 여행 친구와 전문 가이드의 두 가지 말투로 추천 이유를 읽을 수 있습니다.

[공개 홈페이지](https://moodmap-steel.vercel.app/) · [서버 상태](https://moodmap-steel.vercel.app/api/) · [기획서](기획서.md) · [제작·검증 기록](제작검증기록.md) · [프롬프트 비교](prompts/README.md)

## 직접 사용하기

1. **내 기분 선택하기**를 누르고 감정 10개 중 하나를 고릅니다.
2. 지역 7개 중 하나와 AI 말투를 고릅니다. 예를 들어 **지쳤어요 → 강원도 → 친근한 여행 친구**를 선택합니다.
3. **나만의 여행지 찾기**를 누릅니다. 사진·이름·유형·주소가 먼저 표시되고 추천 이유가 이어서 나타납니다.
4. **전문 여행 가이드**로 말투만 바꿔 다시 조회하면 두 표현을 비교할 수 있습니다.

추천 문장은 AI가 작성합니다. 방문 가능 여부나 운영시간은 방문 전에 해당 시설의 공지를 확인하세요. 사진을 사용할 수 없으면 지도 핀을, AI 생성에 실패하면 안내 문구와 관광지 정보를 표시합니다.

## 어떻게 추천하나요?

- Next.js 서버는 한국관광공사 [국문 관광정보 서비스 GW](https://www.data.go.kr/data/15101578/openapi.do)의 지역 기반 목록에서 감정에 맞는 유형을 조회합니다. 장소명 키워드와 사진 유무로 순서를 정하고 여러 시도에 걸친 권역에서는 결과를 번갈아 뽑습니다.
- Gemini 3.1 Flash-Lite에는 선택한 감정, 말투 지침, 선정된 장소의 ID·이름·유형을 전달합니다. 한 요청으로 최대 5곳의 문장을 생성하며, 같은 서버에서 동일한 응답을 재사용할 때는 추가 호출이 없습니다.
- 서버가 ID와 문장 형식 등을 검사합니다. AI는 여행지 목록을 편집할 수 없습니다. 추천 문장의 사실성까지 자동 검증하지는 않습니다.
- 서비스에는 대한민국 지도 일러스트가 있습니다. 지도 위 여섯 핀을 클릭하거나 터치하면 여행 지역이 선택됩니다. 아래에서 ‘전국 어디든’을 고르면 권역 선택이 해제됩니다. 관광지별 위치 표시와 관광 혜택 조회는 제외했습니다.

## 로컬 실행

Next.js 16, React 19, TypeScript, Tailwind CSS 4를 사용합니다. 검증 환경은 Node.js 26과 npm입니다. 새로 복제한 폴더에서 먼저 의존성을 설치합니다.

```sh
git clone https://github.com/cloudnine1225/NEW_MISSION-1-1.git
cd NEW_MISSION-1-1
npm ci
```

루트에 `.env.local`을 만들고 다음 두 항목의 등호 뒤에 각자 발급한 키를 입력합니다. 실제 키는 커밋하거나 제출 문서에 넣지 않습니다.

```dotenv
TOUR_API_KEY=
GEMINI_API_KEY=
```

`npm run dev` 실행 후 [로컬 홈페이지](http://localhost:3000/)에서 확인합니다. TourAPI 키가 있어야 관광지를 조회할 수 있습니다. Gemini 키가 없어도 관광지 정보는 표시됩니다.

| 명령 | 확인 내용 |
| --- | --- |
| `node --test tests/*.test.mjs` | 외부 호출 없이 응답 처리와 실패 상황 검사 |
| `npm run typecheck` | TypeScript 검사 |
| `npm run build` | 배포용 빌드 |

## 서버와 배포

| 경로 | 역할 |
| --- | --- |
| `GET /api/` | 서버 상태를 JSON으로 반환합니다. 외부 API의 정상 작동까지 검사하지는 않습니다. |
| `POST /api/destinations` | 감정과 지역으로 관광지를 조회합니다. 화면에서는 말투와 `Accept: application/x-ndjson`을 함께 보내 관광지와 AI 응답을 순서대로 받습니다. |
| [관광지 선정](src/app/api/destinations/tour.ts) · [추천 이유](src/app/api/destinations/reasons.ts) | 외부 API 호출 및 결과 검사 |
| [선택 화면과 카드](src/app/travel-preferences.tsx) · [프롬프트](prompts/reasons.json) | 사용자 입력과 결과 표시, 생성 지침 관리 |

GitHub의 `main`에 푸시하면 Vercel이 자동 배포합니다. Vercel Production에도 같은 이름의 서버 환경변수가 필요하며 값을 바꾼 뒤에는 재배포합니다. 무료 할당량은 프로젝트별로 확인합니다. [Google AI Studio 한도](https://aistudio.google.com/rate-limit) · [Gemini 요금 안내](https://ai.google.dev/gemini-api/docs/pricing)

## 출처

- 관광정보와 사진은 한국관광공사 TourAPI를 사용합니다. 사진은 [공공누리 제1유형](https://www.kogl.or.kr/info/licenseType1.do) 또는 [제3유형](https://www.kogl.or.kr/info/licenseType3.do)으로 확인되는 경우에 출처와 유형을 표시합니다. 제3유형은 변경 금지 조건을 적용합니다.
- 글꼴은 [Gmarket Sans](https://corp.gmarket.com/fonts/)를 사용합니다. SIL Open Font License 적용 서체입니다.
