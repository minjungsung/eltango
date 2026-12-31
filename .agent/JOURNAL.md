# eltango journal

Append-only, newest-first. Curated milestones only — raw commits live in `git log`.

Note: historical commit messages were mostly Korean shorthand (`temp`, `폰`, `내용때려넣기`, etc.). Journal entries below reconstruct meaning from diffs. Going forward, prefer conventional-commit style (see `AGENTS.md`).

---

## 2026-12-31 — 홈(첫 페이지) 2027년 1월 기준 + 초급 메인/원데이 서브 위계 + 공식 반명

**Shipped (PR 대기):** 원장님 지시(2026-12-31) — "홈페이지 첫 페이지에 원데이·초급강습 둘 다 최신 시간으로", "초급신청 버튼도 만들고 네이버 예약으로 연결해줘", "초급이 메인이 되고 원데이가 서브로 보이게 해줘", 2027년 1월 전체 시간표 이미지의 공식 반명·기간.

- **components/warmwhite-home.tsx** — ① 초급 시간표 `CLASSES`를 12월 3개 반 → **2027년 1월 4개 반(공식 반명)**: `Lv.1_초급 주말` 일 17:00–18:30 · 90분 · 1/3~1/24 · 3040 추천 · 태봉 / `Lv.1_초급 평일` 수 19:00–20:30 · 90분 · 1/6~1/27 · 3040 직장인 · 태봉 / `크루즈_초급` 수 11:30–12:30 · 60분 · 1/6 개강 · 5060 낮반 · A·B홀 병행 운영(크루즈_인텐시브와 양쪽 홀 동시 진행) · 겐샤이 / `웰니스탱고_Lv.1` 월 11:30–12:20 · 50분 · 1/4 개강 · 5060 낮반 · LEO. 섹션 eyebrow `Schedule · Dec 2026` → `Schedule · Jan 2027`, 리드 문장도 1월 네 반 + 원데이 서브 옵션으로. ② 수강료 안내(`.ww-fee`)에 원데이 후 당일 등록 1만 원 할인(90,000원) · 리뷰 작성 시 1만 원 추가 할인(최저 80,000원) · 등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시) + 그 아래 **`초급반 신청하기` 메인 버튼(네이버 예약 7711384)**. ③ 히어로 CTA: **`초급반 신청하기`(실선·첫 번째, 7711384)** 아래 **`원데이 예약하기 · 3만 원`(외곽선·두 번째, 8200234)**. ④ 원데이 카드 tag `Sub · One day · 90 min`, 버튼은 `원데이 예약하기` 하나(초급 버튼은 초급 시간표 카드로). ⑤ 예약 밴드: 제목·문구를 초급 기준으로, **`초급반 신청하기`(메인)** + `원데이 예약하기`·`카톡으로 1분 문의`(서브). ⑥ 종료한 12/25 크리스마스 공지 바(`/xmas`) 제거.
- **components/warmwhite-nav.tsx · warmwhite-cta.tsx** — 상단바 `원데이 예약 ↗` → `초급반 신청 ↗`(7711384), 모바일 하단 고정바 `원데이 예약` → `초급반 신청`(7711384); 드로어에는 초급·원데이 둘 다. **app/warmwhite.css** — 히어로 버튼 2개 간격 `.ww-hero .ww-btn + .ww-btn`. 
- **lib/home-faq.ts** — "12월에는 언제 개강하나요?" → "1월에는 언제 개강하나요?"(공식 반명·기간), 정규반 수강료 답변 `주 1회 90분` → 반별 50~90분 + 무료 재수강, 원데이 연계 시간에 수 11:30, 밀롱가 ON `12/5` → `매월 첫째 주 토요일`.
- **lib/school-info.ts** — JSON-LD Offer·llms 공용 `hoursText`·초급반 Offer 설명·`description`·`oneday` 문장을 1월 4개 반 공식 반명·기간으로.
- **검증** — `tsc --noEmit`·`eslint`(변경 5파일 0 errors)·`npm run build` 통과. 로컬 `next start` Playwright 390/1440px: 4개 반 전부 렌더, 히어로 첫 버튼 = 초급반 신청하기(solid #0F3D31, 7711384) · 둘째 = 원데이 예약하기(ghost, 8200234), `.ww-tti` 첫 카드 = 초급 시간표 · 둘째 = 원데이, 가로넘침 0, `70,000`·`전액`·`9,000명`·`12/6 개강`·`12/9 개강`·`Schedule · Dec 2026` 0건. 스크린샷 `downloads/eltango/2026-12-31-home-verify/`.
- **범위 밖(남김)** — `lib/timetable.ts` 12월 전체 시간표(`TIMETABLE_LABEL "2026년 12월"` + `public/images/schedule.png`): 원장님이 보낸 2027년 1월 전체 시간표 이미지는 개인번호 노출·`PM 11:30` 오타가 있어 웹에 올릴 수 없고 깨끗한 1월 이미지가 있어야 교체한다. 영어 홈(MainPage)·`/xmas` 라우트·시니어 과정 섹션 문구 그대로.

---

## 2026-12-25 — 수 11:30–12:30 A·B홀 병행 운영 표기 (시니어 탱고 전문가 과정 ↔ 수요일 낮반 Lv.1)

**Shipped (PR 대기):** 원장님 확정(`"병행 a홀 b홀"`, `"상황에따라"`)에 따라 `수 11:30–12:30`에 함께 열리는 시니어 탱고 전문가 과정(6개월)과 수요일 낮반 Lv.1(60분)을 특정 홀에 고정하지 않고 `A·B홀 병행 운영(홀 배정은 상황에 따라)`으로 표기했다.

- **lib/school-info.ts** — `hours`에 `수요일 낮반 Lv.1 (60분)` 추가, 두 반 label에 병행 표기, `hoursText` 한 줄과 시니어 과정 offer description에 병행 문장 추가.
- **lib/timetable.ts** — 수요일 11:30 시니어 과정 note에 `수요일 낮반 Lv.1과 A·B홀 병행 운영(홀 배정은 상황에 따라)` 추가(12월 시간표에 1월 개강 반 행은 새로 넣지 않음).
- **app/llms.txt/route.ts · app/llms-full.txt/route.ts** — `수 11:30–12:30 병행 안내` 불릿 추가, llms-full 시니어 과정 FAQ 답변에 병행 문장 추가.
- **components/warmwhite-home.tsx** — 홈 시간표 안내 `수요일 11:30은 시니어 탱고 전문가 과정으로 진행합니다` → 두 반 병행으로 수정, 시니어 카드 목록·시간 행에 병행 표기.
- **app/[locale]/beginner/classes.ts · beginner-form.tsx** — 수요일 낮반 신청 안내 문구에 병행 문장 추가.
- **무변경** — 가격·시간·개강일·다른 반 정보·기존 두 반 이름. `public/intro.html`·`public/columns/gangnam-tango-first-month-cost.html`·블로그 글 일부의 `수 11:30=시니어 과정` 단독 표기는 이번 범위 밖.
- **검증** — `tsc --noEmit`·`eslint`(변경 7파일 0 errors)·`npm run build` 통과, 프리렌더 HTML·`llms.txt`·`llms-full.txt`에서 병행 문구 확인.

---

## 2026-12-25 — SEO·GEO·스키마 수정: robots.txt·llms.txt 보강 + Event JSON-LD 경고 2건 + /beginner 색인 허용

**Shipped (PR 대기):** SEOExpress.ai 제안 중 무료 1·2번(robots.txt·llms.txt 점검, Search Console 이벤트 스키마 경고 2건)을 반영하고, 점검에서 찾은 `/beginner` noindex를 해제했다.

- **robots.ts** — 공개 콘텐츠(/, /beginner, /oneday, /blog, /guide, /xmas) 허용 유지(차단된 검색·AI봇 0건), AI 목록에 `Claude-User` 추가, 비공개 경로 `/api`·`/review`·`/wellness-admin`·`/staff`·`/student`·`/rental`·`/guide-v6` Disallow 추가(각 화면 noindex 메타는 유지).
- **llms.txt / llms-full.txt** — 2027년 1월 초급반 4개 반(일 17:00–18:30 90분 3040 · 수 19:00–20:30 90분 3040 · 수 11:30–12:30 60분 5060 · 월 11:30–12:20 50분 웰니스 Lv.1 5060), `등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시)`, 핵심 랜딩 `/beginner`·`/oneday`·`/blog`(43편)·`/guide` 추가. 옛 `전액 차감`·`첫 4주 7만`·`평생`·개인번호·타 학원 실명 0건.
- **Event JSON-LD** — `/xmas`·`/championship` 두 페이지에 `performer`(PerformingGroup, 부부원장 이인경(피쉬)·길태호(태봉))와 `offers.validFrom`(xmas 2026-12-14 · championship 2026-12-11, +09:00) 추가 → Search Console 경고 2건(offers.validFrom · performer) 해소.
- **/beginner 색인 전환** — `robots: { index: true, follow: true }` + `alternates.canonical` `${SITE_URL}/beginner`(종전에는 레이아웃의 홈 canonical 을 상속) + `sitemap.ts` LANDING_PAGES 추가(사이트맵 100→101 URL).
- **검증** — `tsc --noEmit`·`eslint`(변경 7파일 0 errors)·`npm run build` 통과, 로컬 `next start`에서 GPTBot UA로 공개 경로 200·robots.txt·llms.txt·llms-full.txt·sitemap 확인, 프리렌더 HTML에서 Event JSON-LD `performer`·`validFrom`과 `/beginner` 메타 확인.

---

## 2026-12-25 — /blog 2027년 1월 핵심 4편 + /oneday 수업 길이·무료 재수강 패치

**Shipped (PR 대기):** 2027년 1월 개강에 맞춘 `/blog` 핵심 4편을 ko/en 으로 추가하고 `/oneday` 오류를 고쳤다. `blogPosts` 39 → 43편.

- **4편** — ① `seoul-tango-academy-criteria-2027-01` 「서울 탱고학원 추천, 처음 배우는 분이 고르는 법 (2027년 1월 기준)」 ② `jigumabul-tango-basic-step-seoul-2027` 「지구마불 세계여행4 빠니보틀·강소라 탱고 베이직스텝, 서울에서 배우려면 어디서?」 ③ `2027-new-year-bucket-list-tango-oneday-90min` 「새해 목표 버킷리스트, 탱고 원데이 체험 90분으로 시작」 ④ `men-solo-tango-winter-indoor-hobby-2027` 「남자 혼자 탱고학원 가도 되나? 겨울 실내 취미 추천」.
- **각색** — 티스토리 발행본과 문장·표·FAQ 구성을 다르게 썼다. 질문형 H2 4~6개, 표 1~2개, FAQ 5문항, 마무리 인용구, 끝 CTA `https://eltango.vercel.app/beginner?source=blog-<slug>`·`/oneday?source=blog-<slug>`.
- **고정값(2027년 1월 기준)** — 2002년 시작 25년차 · 2009년 개원 18년 · 누적 1만 명 · 2023 로마 FARABUTE 부부 챔피언 · 원데이 30,000원(땅게라 35,000원) · 4주 100,000원 · 당일+리뷰 최저 80,000원 · 등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시) · 네 반 · 안심번호 0507-1404-9899. 타 상호 실명·`전액 차감`·`70,000`·`평생`·개인레슨 가격·마감 표현·개인번호 0건.
- **부속** — OG 카드 4장(1200×630) + `lib/og-images.ts` 등록, sitemap·rss·llms 자동, 관련 글 3개씩.
- **/oneday** — `lib/oneday.ts` 월 웰니스 낮반 11:30–12:20(50분)·시니어 월 50분, 수 낮반·시니어 11:30–12:30(60분); `page.tsx`·`oneday-form.tsx`에 `등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시)` 추가·메타 설명 갱신.
- **검증** — `tsc --noEmit`·`eslint`(변경 파일)·`next build --webpack` 통과, 로컬 `next start` 5개 라우트 200 + sitemap 8줄 + 프리렌더 HTML 에서 FAQPage·OG·source 링크 확인.

---

## 2026-12-15 — /blog 대형 키워드 AEO 칼럼 3편 (탱고 배우기 · 직장인 취미 · 50대 유산소)

**Shipped (PR 대기):** 신규 수강생 유입 1단계로 대형 키워드 타깃 칼럼 3편을 ko/en 동시 작성했다. `blogPosts` 36 → 39편.

- **슬러그·타깃** — ① `tango-first-class-4050-three-checks` 「탱고 배우기, 4050 직장인이 첫 수업 전 꼭 확인해야 할 3가지」 ② `office-worker-hobby-after-work-alone` 「퇴근 후 직장인 취미 추천, 혼자 가도 어색하지 않은 이유」 ③ `50s-cardio-joint-friendly-tango-walking` 「관절에 무리 없는 50대 유산소 운동, 왜 걷기 기반 탱고일까」.
- **구조** — 세 편 모두 4단 8:2(문제 찌르기 → 오해 깨기 + 원리 1개 → 맛보기(첫 90분·첫 4주) → 수업 연결)에 질문형 H2 7개(질문 5~6개), 비교표 1개, FAQ 5문항(FAQPage 스키마 자동), 관련 글 3개(신규 3편이 서로를 잇는 링), 마무리 인용구 + `/guide?source=blog`.
- **분량(ko, 공백 제외)** — 2,144 / 2,155 / 2,121자. en 은 직역이 아니라 같은 구성으로 다시 써 4,174 / 4,041 / 4,043자.
- **중복 회피** — 준비물·위치는 `tango-beginner-5things-before-start`·`seoul-tango-beginner-where-to-start`, 혼자 등록은 `tango-alone-partner-not-needed`·`tango-beginner-alone-guide`, 관절은 `senior-tango-knee-back-wellness`·`50s-hobby-dance-comparison-joint-friendly-tango` 가 이미 맡고 있어 각도를 갈랐다 — 편1은 '몸·시간·가르치는 순서' 3항목, 편2는 '퇴근 후 취미 5종 비교 + 첫 10분 루틴', 편3은 '유산소(심폐)·중강도' 축.
- **고정값** — 2002 시작·2026 24년차·2009 개원·2023 로마 파바부테 부부 챔피언 원장 부부 직접 수업·누적 1만 명·원데이 90분 30,000원(당일 등록 전액 차감, 첫 4주 70,000원)·정규 4주 100,000원·수 19:00·일 17:00·월 11:30·주흥길 12 2층·신논현역 1번 출구 도보 4분·안심번호 `0507-1404-9899`. 땅게라 35,000원·개인번호·`저희`·임박/마감 표현 0건.
- **부속** — OG 카드 3장(1200×630, 기존 카드와 같은 팔레트·규격) + `lib/og-images.ts` 등록, sitemap·rss·llms 는 `blogPosts` 에서 자동.
- **검증** — 발행 전 자동 검사 15항 통과, lint 신규 0건(사전 존재 2 errors: `checkup`·`salon` 의 `<a href="/guide/">`), build 111/111·ko·en 블로그 39편씩, 프리렌더 HTML 에서 표·FAQPage·OG 경로·`/guide?source=blog` 확인. 390px 실측은 로컬 Chromium 실행 불가(`libnspr4.so` 없음)로 못 했다 — 표는 기존 36편과 같은 `overflow-x-auto`·`min-w-[520px]` 래퍼 그대로다.

---

## 2026-12-11 — /blog 4대 악단 글 (칼럼 36편, ko/en)

**Shipped (PR 대기):** 예비 목록에서 고른 「탱고 초보가 귀에 익혀두면 춤이 확 편해지는 4대 악단」을 `/blog` 글로 발행했다. 슬러그 `tango-four-great-orchestras-beginner-guide`.

- **왜 이 글이 먹히는가** — 밀롱가 음악은 곡이 아니라 악단 묶음(딴다)으로 나오므로, 네 악단만 구분하면 처음 듣는 곡도 속도와 분위기를 미리 알 수 있다는 원리 하나로 글 전체를 세웠다.
- **본문(ko 2,192자)** — 결론 → 오르케스타 티피카 정의 → 오해 깨기 → 5열 비교표(성격·박자와 리듬·걸음·입문곡) → 들을 순서 4단(다렌조→디 사를리→트로일로→푸글리에세) → 1분 맛보기 → 초보 실수 3 → 초급반·밀롱가 연결 → 오시는 길 → 인용구 + `/guide?source=blog`.
- **사실 확인** — 악단 별명(박자의 왕·신사·반도네온 명인·윰바), `dos por cuatro`·`la yumba`, 입문곡(D'Arienzo 9 de Julio·El Choclo / Di Sarli Bahía Blanca·Verdemar / Troilo Garúa·Sur / Pugliese Recuerdo·La Yumba)을 외부 자료로 대조했다.
- **고정값** — 24년차·17년째·원데이 30,000·정규 4주 100,000·당일 70,000·수 19:00·일 17:00·월 11:30·토 밀롱가 ON(첫째 주)·주흥길 12 2층·안심번호. 땅게라 35,000원은 쓰지 않았다.
- **부속** — en 재작성(4,416자), FAQ 5, 관련 글 3, OG 카드 1장 + `lib/og-images.ts` 등록.
- **검증** — 발행 전 12항 자동 검사 통과, lint 0 errors(기존 warning 3), build 91/91, 프리렌더 HTML(제목·표·FAQPage·OG) 확인.

---

## 2026-12-10 — GA4 page_view 1회만 (로드당 2건 → 1건)

**Shipped (PR 대기):** 페이지 로드 1회에 GA4 `page_view` 가 2건(자동 1 + 수동 1)으로 잡히던 것을 1건으로 줄였다.

- **원인(로컬 실측)** — 데이터 스트림 `16518774047` 의 향상된 측정 '페이지 조회'가 잠겨 있어(UI 에서 끌 수 없음) gtag.js 가 `config` 를 처리할 때 `page_view` 1건을 스스로 보낸다. `send_page_view:false` 로도, config 를 gtag.js 로드 앞/뒤 어느 쪽에 보내도 같았다. 사이트가 따로 보내던 1건이 더해져 2건이 됐다.
- **`components/ga4.tsx`** — 태그를 처음 싣는 화면(문서 첫 화면)은 gtag.js 자동 1건에 맡기고, **경로가 바뀔 때만** `sendGaPageView` 로 1건. `/review` 는 태그 자체를 싣지 않아 자동 page_view 까지 0건(전에는 자동 1건이 남았다). 컴포넌트가 다시 붙어도 config 가 두 번 처리되어 page_view 가 늘지 않게 `window.__eltangoGaInit` 한 번 가드.
- **`public/eltango-track.js`** (`/guide`·`/link`) — GA4 page_view 수동 전송 삭제, 메타 픽셀 `PageView` 는 그대로 한 번(`?source=` 동봉).
- **무변경** — 메타 `PageView`·`Lead`/`InitiateCheckout`/`Contact`, GA4 `generate_lead`/`begin_checkout`/`contact`, `engaged_30s`·`scroll_50`/`80`, `?source=` 동봉 규칙.
- **트레이드오프** — 첫 화면의 page_view 는 gtag.js 자동 1건이라 그 1건에는 `source` 이벤트 파라미터가 없다(대신 `page_location` 에 `?source=threads` 가 남고, 모든 전환 이벤트에는 그대로 실린다). `source` 를 page_view 필터로도 쓰려면 GA4 맞춤 정의에서 쿼리 파라미터 차원을 등록하면 된다.
- **검증** (`next start` + Chromium 390×844) — `/guide?source=test`·`/link?source=test`·`/blog`·`/`·`/ko/blog`·같은 방문 새로고침 각 **1건**, `/blog`→글 클라이언트 이동 2회 각 **1건**(문서 유지 확인, `collect` POST 배치 본문까지 합산), `/review`·`/rental` **0건**, JS 오류 0. 메타 `PageView` 각 1건·`/review` 0건, `/link` 예약 클릭 `InitiateCheckout`/`begin_checkout`·전화 클릭 `Contact`/`contact`, `/guide` 전화 클릭 `contact` 확인. lint 0 errors(기존 warning 3) · build 89/89.

---

## 2026-12-10 — GA4 · Meta Pixel 전환 퍼널 통일 (앱 · /guide · /link)

**Shipped (PR 대기):** 광고·검색 유입에서 `무료 안내서 신청 → 원데이 예약`까지 어디서 몇 명이 멈추는지 볼 수 있게, 흩어져 있던 집계를 GA4 `G-0GSVQHS3YE` + Meta Pixel `1755151798087402` 두 곳으로 통일했다.

- **기본값 내장** — `NEXT_PUBLIC_META_PIXEL_ID`·`NEXT_PUBLIC_GA_ID` 를 비워 두면 엘땅고 기본 ID 를 쓴다(환경변수가 있으면 그 값 우선). 환경변수가 없어서 픽셀이 통째로 꺼져 있던 상태를 없앴다.
- **단일 출구** — `lib/tracking.ts` 가 클릭 전환·체류·스크롤을 메타·GA4 양쪽으로 한 번에 보낸다. 같은 클릭이 두 번 집계되지 않도록 클릭 위임은 `components/conversion-tracker.tsx` 한 곳에만 두고, `components/meta-pixel.tsx` 의 클릭 리스너는 걷어냈다.
- **이벤트** — `Lead`→GA4 `generate_lead`, `InitiateCheckout`→`begin_checkout`, `Contact`→`contact`(GA4 권장 이름, `meta_event` 파라미터로 양쪽 연결). 체류 `engaged_30s`(탭 가려진 시간 제외), 스크롤 `scroll_50`·`scroll_80` 은 메타 `trackCustom` + GA4 커스텀.
- **`/guide`** — 30초 체류·50/80% 스크롤·폼 성공 `Lead`(classInterest 포함)·원데이 예약 `InitiateCheckout`·전화/톡톡/카톡 `Contact`, `?source=` 를 모든 이벤트에 실음.
- **`/link`** — 버튼 클릭(예약·구글 폼·톡톡·전화)과 페이지뷰. 두 정적 페이지는 `public/eltango-track.js` 한 파일을 같이 쓰고 `guide-v6.html` 은 무변경.
- **`/review`** — 메타 픽셀과 같은 규칙으로 GA4 page_view 도 보내지 않는다.

**검증 (로컬 프로덕션 빌드 + 실제 브라우저)** — lint 0 errors(기존 warning 3) · build 89/89 · JS 오류 0. 홈 `page_view → Contact(전화) → InitiateCheckout(원데이) → Contact(톡톡)`, `/guide?source=threads` `page_view(source) → scroll_50 → scroll_80 → generate_lead(폼 성공, API 목 응답) → begin_checkout`, `/link` `begin_checkout(초급 정규반) → generate_lead(수강 신청서) → contact(톡톡)`, `/review` 이벤트 0건. gtag.js·`collect` 요청 200, fbevents.js·픽셀 config(1755151798087402) 200, fbq 큐 소진 확인. 검증 스크립트 `_work/ga4check/`.

**Working on:** ① GA4 관리 화면에서 `generate_lead`·`begin_checkout`·`contact` 를 '키 이벤트'로 표시하고 광고 계정과 연결 ② 메타 이벤트 관리자에서 `Lead`·`InitiateCheckout`·`Contact` 우선순위 설정 ③ `/link` → `/guide` 이동 클릭은 아직 집계하지 않는다(필요하면 `ViewContent` 후보) ④ 머지 뒤 GA4 실시간 보고서에서 값이 보이는지 확인.

---

## 2026-12-10 — AEO 위치 교정(강남본점 vs 홍대 특강) · 원데이 상시 · /guide FAQPage · /blog 서울 탱고 1편

**Shipped:** 대형 키워드 4종 AEO 실측에서 Gemini가 엘땅고를 "홍대 소규모 커뮤니티"로, 네이버 AI 탭이 "원데이는 매월 첫째 주"로 인용한 문제를 한 PR 로 교정했다. 원장님이 확인한 사실(2026-12-10) — **정규반·원데이 체험은 모두 서울 서초구 신논현역 1번 출구 도보 4분 강남본점(주흥길 12, 2층, 2009년 개원 17년)**에서 하고, **홍대는 연 1회 1~2월 시즌 특강만** 진행한다. **원데이 90분 3만 원은 매월 첫째 주가 아니라 매주 상시**(수 19:00 · 일 17:00 · 월 11:30 정규반과 연계).

- **단일 출처** — `lib/school-info.ts` 에 `location`(label·full·mainBranch·hongdae·disambiguation)과 `oneday`(head·body·oneLine)를 신설하고 `description` 에 위치 문장을 넣었다. llms·JSON-LD·블로그가 이 값을 읽으므로 다음 수정도 한 곳에서 끝난다.
- **JSON-LD** — `components/json-ld.tsx` 에 `disambiguatingDescription` + `location`(Place: 주소·좌표) 를 더했다. `public/guide.html` 은 구조화 데이터가 아예 없었는데, LocalBusiness/DanceSchool(`@id` `https://eltango.vercel.app/#school`, 주소·좌표·sameAs·OfferCatalog 에 원데이 30,000·4주 100,000)과 **FAQPage 7문항**을 넣었다. `/guide` 는 raw-HTML 리드 페이지라 next-intl 스키마가 닿지 않던 구멍이었다.
- **/guide** — Q&A 에 Q6 `원데이 체험은 매월 첫째 주에만 하나요?`, Q7 `홍대에 있는 학원인가요?` 를 더하고 섹션 제목을 `탱고 배우기 전에 제일 많이 묻는 것들` 로. 웹 전용 챕터 두 개를 09장 뒤에 붙였다 — `#check` **탱고 배우기 전에 꼭 확인하는 것**(강남본점/홍대 구분 카드 + 원데이 상시 facts), `#choose` **서울 탱고학원 고르는 기준**(한 장르 · 첫 시간에 무엇을 가르치는지 · 4주 뒤 다음 과정). 목차 PART 3 에 `+` 두 줄, chnet 배지는 `웹 전용`(PDF 10페이지는 01~09 그대로). 메타 설명에 위치·원데이 상시 문장 추가.
- **홈** — 히어로 서브 `서울 서초구 신논현역 1번 출구 도보 4분 · 2009년 개원 17년 탱고 전문 학원 · 첫날 체험 3만 원`, 원데이 카드에 `매월 첫째 주가 아니라 매주 상시 · 수 19:00 · 일 17:00 · 월 11:30 정규반과 연계`, 오시는 길 아래 `정규반과 원데이 체험은 모두 이 강남본점… 홍대에서는 연 1회, 1~2월 시즌 특강만` 한 줄. `lib/home-faq.ts` 15 → **17문항**(홍대에 있는 학원인가요 / 원데이 체험은 매월 첫째 주에만 하나요).
- **AI 표면** — `llms.txt`·`llms-full.txt` 에 `위치 구분`·`원데이 운영` 한 줄과 FAQ 2건. AI 검색이 가장 먼저 읽는 파일이라 여기서부터 막았다.
- **/blog** — `seoul-tango-beginner-where-to-start` 신규(제목 `서울에서 탱고 배우기 — 아르헨티나 탱고, 처음 알아볼 때 확인하는 것들`), ko/en 동시 발행, FAQ 5, 관련 글 3, 1200×630 OG 카드. `sitemap`·`rss`·`llms` 는 `blogPosts` 에서 자동으로 따라오고, `/guide` lastModified 를 2026-12-10 으로 올렸다. 본문 구성은 4단 8:2(문제 → 오해 깨기 `박자를 세는 춤이 아니다` → 첫 90분 맛보기 → 혼자 영상으로 안 되는 이유와 수업 연결).
- **지킨 것** — `public/guide-v6.html` 무변경, 원장님이 지운 3곳(무게/걷기/한 곡 3원칙 · Lv.2~4 로드맵 · 실부담 비교카드)과 신청 전 목차 게이트 무변경, 개인 휴대폰 번호 0건(안심번호 `0507-1404-9899` 만), 없는 마감·잔여석 표현 없음.

**Measured (로컬 프로덕션 빌드 `next start`, 390×844 dpr2 / 1440×900):** `scrollWidth = clientWidth` 390/390 · 1440/1440 (홈·`/guide`·새 글 모두), JS 오류 0. `/guide` Q&A 7문항 렌더, **화면 문구 ↔ FAQPage 스키마 문구 불일치 0건**(공백 제외 비교), LocalBusiness `@id` 확인. 새 글 `BlogPosting` + `FAQPage 5` + OG `…/og/seoul-tango-beginner-where-to-start.png`, 관련 글 3, 목록 첫 항목. 홈 FAQ 17문항, `홍대`·`매주 상시`·`서초구 신논현역` 문구 노출 확인. `/llms.txt`·`/llms-full.txt` 200, `/sitemap.xml` 에 새 글 포함. `npm run lint` 0 errors(기존 warning 3), `npm run build` 통과. 스크린샷 `downloads/eltango-aeo-faq/`.

**남긴 것:** `/guide` 본문은 신청 전 잠금(원장님 결정)이라 FAQPage 가 잠긴 상태의 HTML 에 있다 — 크롤러는 읽지만 구글 FAQ 리치결과 노출은 홈·블로그 쪽이 확실하다. `lib/home-faq.ts`·블로그 글 일부에 남은 `12/9 개강` 같은 12월 날짜는 별건. 앱 내 `G-0GSVQHS3YE`·Meta Pixel 은 이번 PR 범위 밖.

## 2026-12-10 — /guide CRO 패치 · 지나간 날짜를 상시 요일로 정리

**Shipped:** 원장님이 승인한 `/guide` 전환 패치 + `"지나간 날짜는 일단 상시 요일로 정리"` 지시를 한 PR 로 넣었다(PR #192 squash `3b09646`, `public/guide.html` · `app/api/guide/route.ts` 두 파일 +51/−12, 디자인·클래스 무변경). 근거는 `downloads/eltango/2026-12-10_마케팅스킬_1_2단계_적용안.md` 3.4(G1·G2·G4·G5·G6).

- **신뢰 한 줄** — 폼 제목 바로 아래 `2009년 개원 · 2023 로마 부부 챔피언 · 누적 수강생 1만 명`(PDF 표지와 같은 문구).
- **유입 경로(G2)** — `?source=` 값을 허용 목록(`threads·ig·reel·yt·blog·naver·daangn·link`)으로만 hidden `#g-source` 에 담고 POST 본문에 실음. 서버는 같은 목록으로 검증(`INVALID_SOURCE` 400), 시트 `출처` 열은 **`guide` 그대로**, `메모` 끝에만 `유입: threads`(없으면 `직접`)를 붙여 노션 대시보드·주간 리포트 필터가 깨지지 않게 했다.
- **감사 화면 다음 행동(G1)** — 신청 완료 카드에 `원데이 90분 예약 · 30,000원`(기존 네이버 예약 URL 그대로) + `리뷰 1만 원 환급 · 안심번호 0507-1404-9899` 한 줄.
- **중간 CTA(G4)** — 05장 4주 로드맵 아래 `이 4주는 수 19:00 · 일 17:00 · 월 11:30 초급반에서 같은 순서로 갑니다` + 같은 예약 버튼.
- **버튼·기본값(G5)** — 제출 버튼 `안내서 받기` → `무료 10페이지 PDF 받기`(실패 시 복원 문구도 동일), 관심 수업 첫 옵션을 `아직 정하지 못했어요` 로(미선택자가 원데이로 기록되던 문제 제거). `CLASS_OPTIONS` 도 새 value 와 일치.
- **지나간 날짜 → 상시 요일** — 폼 셀렉트 `초급반 · 일 17:00 (12/6 개강)`·`초급반 · 수 19:00 (12/9 개강)` → `초급반 · 일 17:00`·`초급반 · 수 19:00`(value 포함) / 09장 밀롱가 `12월은 12/5(토).` → `매월 첫째 주 토요일.` / 시간표 `12/6~12/27`·`12/9~12/30` → `4주 과정`, 소제목 `12월 초급반` → `초급반 시간표` / 목차 09 `12월 일정과…` → `뿌락·밀롱가 일정과…`. 확정값(2026년 17년·24년차·원데이 30,000원·땅게라 35,000원·4주 100,000원·`월 11:30`·안심번호)은 그대로.
- **지킨 것** — 원장님이 지운 3곳(무게/걷기/한 곡, Lv.2~4 로드맵, 비교카드·온누리 팁박스) 되살리지 않음. 개인번호 0건.

**Measured (live, 2026-12-10 04:05~04:12 KST — PR #192 `3b09646` 배포 40초 뒤부터, 390×844 dpr2 Chromium):** 라이브 HTML 이 저장소 파일과 **md5 동일**(`76f6ef68…`, Vercel etag 일치). `scrollWidth 390 = clientWidth 390`(잠금·해제 양쪽), JS 오류 0. 폼 캡처 — 신뢰 한 줄 노출, 관심 수업 기본 선택 `아직 정하지 못함 / 아직 정하지 못했어요`, 옵션 6개에 `12/6`·`12/9` 없음, 버튼 `무료 10페이지 PDF 받기`. `?source=threads` → hidden `threads`, `?source=IG` → `ig`, `?source=<script>`·파라미터 없음 → 빈 값. 폼을 실제로 제출하되 `/api/guide` 는 **가로채 가짜 응답**으로 돌려(시트 무기록) POST 본문 `{classInterest:"초급반 수 19:00", preferredDay:"평일 저녁", source:"threads", consent:true}` 확인 → 감사 카드 4개 링크(PDF·본문·원데이 예약·안심번호) 노출 → 05장 뒤 중간 CTA `원데이 90분 예약 · 30,000원`(312×54, `<a>` → 네이버 예약) 노출, 본문 잠금 해제 정상. 09장 실측 문구 `매월 첫째 주 토요일.` / `일 17:00 · Lv.1 초급 · 4주 과정` / `수 19:00 · Lv.1 초급 · 4주 과정` / 소제목 `초급반 시간표`. 서버 검증 — `source:"spam-test"` → `400 INVALID_SOURCE`, 동의 누락 → `400 CONSENT_REQUIRED` (둘 다 Apps Script 호출 전이라 **시트 무기록**). 스크린샷 `downloads/eltango/2026-12-10_guide_live_verify/00_hero_390.png`·`01_form_390.png`·`02_done_card_390.png`·`03c_roadmap_cta_viewport_390.png`·`04_schedule_390.png`·`05_milonga_390.png`.

**남긴 것:** `/guide-v6.html`(비교용 판)과 `messages/ko.json` 의 12월 블로그 글, `lib/home-faq.ts` 에는 아직 `12/5(토)`·`12/9 개강` 표기가 남아 있다(이번 지시 범위 밖). 1월 개강일이 정해지면 폼 셀렉트·09장에 날짜를 다시 넣는 것이 다음 단계.

---

## 2026-12-09 — /rental 비밀번호 제거 · 일별 시간표 시간눈금 제거 · 정산에서 피쉬·태봉 제외

**Shipped:** 원장님 `"강력한 암호 필요없어. 사실 아예 비번 필요없어"`·`"시간 칸 길 필요 없는 거 같아. 어차피 클릭하면 시간선택하니까"`·`"정산 총 정산금액은 맨 아래로 / 피쉬 태봉은 정산하지마"` 세 지시를 한 번에 넣었다(PR #190 `a433eea`). 기준은 그대로 `"모든 건 심플하게 딱 필요한 것만"`.

- **비밀번호 완전 제거** — 화면(등록·수정 모달의 `강사 비밀번호 (4자리)` 칸·안내문·`저장된 비밀번호 지우기`, 상세 창의 `삭제하려면 강사 비밀번호 4자리`), JS(`rental_pw`·`savedPw`·`savePw`·`forgetPw`·`syncPwClear`·401 자동 삭제), 라우트(`password` 요구·검증·중계, `WRONG_PASSWORD`→401 매핑), Apps Script(`CONFIG.password`·`checkPassword_`·네 액션의 검증줄) 네 곳 모두 삭제. **비밀번호 없음 — 링크를 아는 사람은 등록·수정·삭제 가능.** 남은 localStorage는 강사 선택 `rental_instructor` 하나뿐.
- **일별 시간표** — 왼쪽 `10·11·…·23` 눈금(`.axis`·`.hline`)과 시간 비례 절대배치를 없애고, A홀·B홀 두 칸에 `대관 가능`·등록 일정을 시간순으로 flex 세로 스택. 블록 안에 시간 범위가 글자로 들어간다. **390px 실측: 시간표 856→253px, 날짜 카드 1187→584px, 페이지 전체 2373→1770px(−603px).**
- **정산표** — `SETTLE_EXCLUDE = ['피쉬','태봉','외부대관']` 한 곳으로 제외 목록 관리(달력·시간표에는 그대로 표시). 요약 카드를 표 뒤로 옮겨 **표 → (없으면 `이 달은 정산할 강사 일정이 없습니다`) → 건수·시간 → 가장 큰 `총 정산 금액`** 순서로. 제외 안내는 한 줄 고정. 단가 1시간 15,000원·분 단위 비례 그대로.
- **백엔드** — Apps Script 「엘땅고 대관일정표 DB」 **버전 5**(2026-12-09 14:53 KST), 같은 배포 ID `AKfycbxR…YQw`·같은 URL. 비밀번호 없이 `add`·`addMany`·`update`·`delete` 실측 통과, 틀린 `password`를 넣어도 무시.

**Measured (live, 2026-12-09 15:05~15:30 KST, 390px):** `시트 연결됨 · 12월 23건` · `scrollWidth 390 = clientWidth 390` · JS 오류 0. 12/9 시간표 = `대관 가능 10:00~18:00 / 피쉬 18:00~19:00 / 대관 가능 19:00~23:00` + B홀 같은 모양. 등록 모달 필드에 비밀번호 없음(`날짜·홀·강사명·시작·종료·반복·메모`), **비밀번호 없이** 12/8 B홀 15:00~16:00 등록 → `등록했습니다 — 12월 8일 B 15:00~16:00` → 새로고침 후 유지 → 상세에 비밀번호 칸 없음 → `수정`(16:00→17:00) 저장 → 시트에 15:00~17:00 반영 → **4주 반복** `4주 반복 4건을 등록했습니다.`(12/7·14·21·28 A홀 20:00 MK) → 테스트 5건 전부 삭제. **시트 원복: 작업 시작 시점 20건 id 목록과 삭제 후 비교해 missing 0**, 그 사이 강사가 실제 등록한 3건(12/16·23·30 B홀 18:00 태봉)은 보존 → 현재 **23건**. 정산표 12월은 `0건 · 0분 · 0원` + `이 달은 정산할 강사 일정이 없습니다.`(피쉬·태봉·외부대관뿐). 스크린샷 `downloads/eltango-rental-pw/final_*.png`·`cmp_before_*`·`cmp_after_*`.

---

## 2026-12-09 — /rental 반복 등록(4주·10주)·수정·비밀번호 저장·강사 선택

**Shipped:** 원장님 `"4주반복 10주 반복 저장하기 기능추가"`·`"비번 한번 저장하면 계속 스케쥴 저장할 수 있게"`·`"맨 윗 줄 강사 선택하기"`·`"저장 수정 삭제"` 네 지시를 한 번에 넣었다. `"모든 건 심플하게 딱 필요한 것만"` 기준 그대로.

- **반복 등록** — 등록 모달에 `반복` 셀렉트 하나(`반복 없음`/`4주 반복`/`10주 반복`)와 한 줄 안내(`매주 목요일 17:00 · 4회 등록됩니다.`). 저장은 한 번의 호출(`addMany`)로 주간 반복, 겹치는 주만 건너뛰고 `4건 중 3건 등록 · 1건은 이미 일정이 있어 건너뛰었습니다 (12/16).` 한 줄 요약. 10주는 12월→1월→2월로 달을 넘어가도 그대로 들어간다.
- **수정** — 상세 창에 `수정`·`삭제하기` 두 버튼. `수정`은 같은 등록 모달을 `대관·개인레슨 수정`/`저장`으로 열어 기존 값으로 채우고 같은 행(id)을 덮어쓴다(`update`). 수정 모드에서는 반복을 숨긴다. 겹치게 바꾸면 `409` 안내가 뜨고 원래 값이 그대로 남는다.
- **비밀번호 기억** — 등록에 성공한 4자리를 그 브라우저 `localStorage`(`rental_pw`)에만 저장, 다음에 모달을 열면 자동으로 채워져 입력 없이 저장·삭제. `저장된 비밀번호 지우기` 텍스트 버튼 하나, `401 WRONG_PASSWORD`면 저장값·입력값 자동 삭제. 서버·시트·소스에는 값 없음(그대로 `CONFIG.password`).
- **강사 선택** — 제목 아래 `강사 선택` 셀렉트(등록 모달과 같은 `INSTRUCTORS`), `localStorage`(`rental_instructor`)에 기억해 등록 모달 기본 강사로 사용. 달력·일별 시간표·정산표는 필터링하지 않고 전체 그대로.
- **백엔드** — Apps Script 「엘땅고 대관일정표 DB」에 `addMany`(비밀번호 1회 검증·기존 일정과 배치 안 항목끼리 겹침 확인·겹치면 `skipped`)·`update`(자기 자신 제외 겹침·없는 id 404) 추가. `add`·`list`·`delete` 무변경. **버전 4**(2026-12-09 14:20 KST), 같은 배포 ID `AKfycbxR…YQw`. `app/api/rental/route.ts`에 두 액션 중계 분기.

**Measured (live, 2026-12-09 14:33~14:52 KST — PR #188 `2e69701` 배포 후):** 390px `scrollWidth 390 = clientWidth 390`·JS 오류 0. 첫 등록(12/16 A홀 19:00~20:00, 비번 직접 입력) `등록했습니다 — …` → 새로고침 후 모달 비번 `1234` 자동 입력·`저장된 비밀번호 지우기` 노출·강사 기본값 피쉬 → **입력 없이** 12/9부터 `4주 반복` 저장 `4건 중 3건 등록 · 1건은 이미 일정이 있어 건너뛰었습니다 (12/16).`(시트 12/9·12/23·12/30 3건) → 상세 `수정`→18:00~19:00 저장 `409 이미 그 시간에 일정이 있습니다 — 피쉬 18:00~19:00 (A홀)`·원래 값 19:00~20:00 유지 → `수정`→19:00~21:00 `수정했습니다 — 12월 9일 A홀 19:00~21:00` → 상세에서 **비번 입력 없이** 삭제 `삭제했습니다 — 2026-12-23 A홀 19:00~20:00` → `저장된 비밀번호 지우기` 칸·localStorage 비움 → 틀린 비번 `401 비밀번호 4자리가 맞지 않습니다.`·저장값 자동 삭제. **10주 반복** 일요일 20:00 → `10주 반복 10건을 등록했습니다.` 12/13~2/14 10건 확인 후 삭제. **시트 복구: 테스트 전 17건 id 목록과 삭제 후 id 목록 완전 일치**(원장님이 실제 등록한 12/9 A 18:00·12/9 B 18:00·12/10 B 21:30·12/11 A 15:00 4건 포함, 손대지 않음). 스크린샷 `downloads/eltango-rental/live_rr_*.png`.

---

## 2026-12-09 — /rental 정규 수업 겹침 차단 해제 (개인레슨·대관끼리만 검사)

**Shipped:** 원장님 `"정규수업 시간 신경쓰지말고 개인레슨 일정 등록하고 강사끼리 겹치지 않게 할 거야"` → Apps Script 웹앱 「엘땅고 대관일정표 DB」에서 `REGULAR_CLASSES` 상수와 그 검사(`findClass_`)를 지웠다. 이제 수 19:00·일 17:00 같은 정규 수업 시간대에도 등록된다. **같은 날·같은 홀**의 기존 대관·개인레슨과 겹치면 그대로 `409 OVERLAP`(`이미 그 시간에 일정이 있습니다 — 태봉 19:00~20:00 (B홀)`). 시트 스키마·비밀번호·API 계약 무변경.

- 배포: **버전 3**(2026-12-09 13:57 KST) — 같은 배포 ID `AKfycbxR…YQw`·같은 URL 유지.
- 화면(`public/rental.html`) — 원장님 `"모든 건 심플하게 딱 필요한 것만"`에 맞춰 설명·배지 정리(−21/+5): 머리말 `강사님 공유용`·`검색 비노출` 알약 제거(시트 연결 상태 알약은 유지), 달력 아래 안내·타임테이블 하단 안내·정산표 안내·푸터를 각각 한 줄로 축약. 기능·정산표·안심번호 그대로.
- 정규 수업 코드는 이미 PR #185에서 화면에서 빠져 있어 `WEEK`·정규 수업 잔여 코드는 0건이었다.

**Measured (라이브 웹앱 직접 호출, 2026-12-09 13:5x KST):** ① 정규 수업 시간대(12/9 수 19:00~20:00 B홀) 등록 `ok:true` — 차단 해제 확인 ② 같은 홀 겹침(19:30~20:30) `OVERLAP` 409 상당 ③ 테스트 행 삭제 `ok:true` → 시트 13건 원상복구(삭제 전후 목록 동일 확인).

---

**Shipped:** 원장님 확정 — 월별 정산표의 요약 카드·강사별 표·전체 합계는 `instructor`가 `외부대관`인 항목을 빼고 강사 대관만 더한다. 달력 칩에는 외부대관도 대관 일정이라 그대로 남긴다. `public/rental.html`.

- `renderSettlement` 에서 `whoLabel(b) !== "외부대관"` 만 집계(`isInstructorBooking`). 요약·표·합계 모두 강사 기준.
- 요약 카드 아래 한 줄 — `외부대관 4건 · 4시간 · 60,000원은 강사 정산에서 뺐습니다(달력에는 그대로 보입니다).` 빼고 나서 0건이면 `이 달은 강사 대관이 없습니다(외부대관만 있습니다).`
- 12월 실데이터: 태봉 5건 5시간 75,000 · 피쉬 4건 4시간 60,000 → **9건 9시간 135,000원**(외부대관 4건 60,000 제외). 달력 칩은 13개 그대로.

**Measured (local, 2026-12-09):** 390px `390/390`·넘침 0·JS 오류 0. 목 응답 6건(외부대관 1건 포함) → 5건 5시간 15분 78,750원(315분×250원) 검산 일치.

---

## 2026-12-09 — /rental 달력 = 대관 일정 칩 + 강사별 월별 정산표 (1시간 15,000원)

**Shipped:** 원장님이 아이폰 캘린더 캡처를 보내며 두 가지를 요청했다 — ① 달력에 정규 수업 말고 **대관 일정만** 날짜 칸 안에 색 배지로 ② **강사별 월별 대관료 정산표** 페이지. `public/rental.html` 한 파일(+639/−42).

- **달력 칩** — 날짜 칸에 대관·개인레슨만 파스텔 칩으로 넣었다. 칩은 `17:00` / `태봉` 두 줄이고 홀은 색으로 구분(A홀 골드 `#f6ead0`, B홀 세이지 `#e2efe6`). 하루 최대 3개, 넘치면 `+N`. 정규 수업은 달력에서 빼고(일별 시간표·겹침 검사는 그대로) 390px 기준 칸 높이 70px·폰트 9/8.5px·`text-overflow: ellipsis`.
- **두 보기 탭** — 상단 `📅 대관 달력`(`/rental`) / `💰 월별 정산표`(`/rental#settlement`). 해시로 바로 열리고, 달 이동(`‹ 2026년 12월 ›`·이번 달)은 두 보기가 같은 상태를 공유한다.
- **정산표** — 월 요약 카드(총 대관 건수·총 시간·총 정산 금액) + `강사명 | 건수 | 총 시간 | 정산 금액(원)` 표 + 전체 합계 행. 강사 행을 누르면 상세(날짜·홀·시간·이용 시간·금액·메모)가 펼쳐진다. 계산은 **1시간 15,000원**, 분 단위 비례 `Math.round(분/60*15000)`.
- **데이터** — 화면이 달마다 `GET /api/rental?month=YYYY-MM` 을 호출해 `MONTHS` 에 캐시한다(그전에는 전월 목록을 한 번에 받았다). 달 이동·주간 스트립이 달을 걸칠 때만 추가 호출하고, 등록·삭제 뒤에는 그 달만 새로 받는다(`refreshMonth`). noindex·안심번호·정규 시간표·등록/삭제 모달은 그대로.

**Measured (local, 2026-12-09 13:2x KST, 실제 시트 12월 13건):** 390px `scrollWidth 390 = clientWidth 390`·가로 넘침 0·JS 오류 0, 칸 높이 70px·칩 13개. 정산표 — 태봉 5건 5시간 75,000 · 외부대관 4건 4시간 60,000 · 피쉬 4건 4시간 60,000 · **합계 13건 13시간 195,000원**(13×15,000 검산 일치). 강사 행 펼침·탭 전환(`#settlement` ↔ `#calendar`)·1월 이동(0건 0분 0원 + "이 달은 등록된 대관이 없습니다") 실측. API 목 응답으로 45분 11,250원·90분 22,500원·하루 5건 `+2` 확인. 320·360·430·768·1440px 가로 넘침 0.
**Note:** 로컬 검증 환경의 Chromium 이 시스템 라이브러리 부재로 뜨지 않아 Debian trixie 패키지를 `_libs/chrome` 에 풀어 `LD_LIBRARY_PATH` 로 띄웠다(저장소와 무관).

---

## 2026-12-09 — /guide 불필요 블록 3곳 삭제 (PR #181)

**Shipped:** 원장님이 폰(`eltango.vercel.app/guide`)에서 직접 짚어 보낸 캡처 4장·복사 텍스트대로 세 곳만 삭제했다(`public/guide.html`, +0/−59).

- **01 자세 테스트** — `8:2 / 몸 8 · 설명 2` 설명 카드는 남기고, 그 아래 3원칙 목록(`무게부터`·`걷기 먼저`·`한 곡 통째로`)을 삭제. 이어지는 걷기 안내 문장과 홀 사진·90분 타임라인은 그대로.
- **05 4주 후** — 끝의 `🔜 4주 다음, 이어지는 과정` 라벨, Lv.2 기초피구라·Lv.3·Lv.4 목록, `4주를 마쳐도 같은 반을 한 번 더…` 안내를 통째로 삭제. 1~4주 카드만 남는다.
- **07 실부담** — 리드 문장(원데이가 손해가 아니라는 설명), 비교 카드 3장(`원데이만`·`원데이 + 당일 등록`·`정규반 바로 등록`), `온누리상품권까지 겹치면` 팁박스를 삭제. 섹션 제목과 ①그날 등록·②리뷰 한 줄·③온누리 확인 목록, 가격 안내(일반 원데이 30,000원 · 땅게라클래스 원데이만 35,000원 · 숨은 비용 없음)는 남겼다.

**Why 범위:** 세 곳 모두 배경 설명이지 결정에 필요한 값이 아니라서, 판매 팩트(가격·당일 차감·리뷰 환급·온누리 계산)는 문구 그대로 두었다. 이제 안 쓰는 `.compare`·`.cmp` CSS는 지우지 않고 남겼다(다른 판·재사용 여지, 삭제 범위 최소화). 다운로드 PDF(`public/files/eltango-first-tango-guide.pdf`)는 이번 지시 범위 밖이라 손대지 않았다 — 여전히 실부담 비교표·온누리·3원칙이 들어 있다.

**Validation:** `npm run build`(Next 16, Node 22) 통과, `npm run lint` 기존 경고 3건 외 신규 0. 390px 로컬 렌더 — `scrollWidth 390 = clientWidth 390`·넘침 0·JS 오류 0. 삭제 문구 8종이 본문에서 사라지고, 남길 문구 8종(8:2 설명·걷기 안내·4주 카드·섹션 제목·①②③ 목록·원데이 30,000원·땅게라 35,000원)이 그대로인 것을 스크립트로 확인. 라이브 `https://eltango.vercel.app/guide` 390px 실측은 배포 후 같은 스크립트로 재확인.

---

## 2026-12-09 — /guide v7.1 이모티콘 포인트 + 레퍼런스식 섹션 리듬·스텝 배지·사진 카드 (PR #180)

**Shipped:** 원장님이 보낸 이모티콘(`📍👠📌💃🕺👞👔🍷🧉🎼🎹⏰⌛️🛁🪭❌⭕️🔜🔻📣`, 🇬🇹→🇦🇷)을 `/guide`(v7 다바코단식)에 배치하고, 같은 날 추가로 보낸 레퍼런스(`dabakodan-aibot.vercel.app`) 모바일 캡처 11장의 디테일을 함께 반영했다. `public/guide.html` 한 파일(+283/−51).

- **섹션 리듬** — 구역마다 배경을 갈랐다: 01·03·05·08 웜화이트 / 02·09 연그레이 `#EBE7DB` / **04 탱고 4곡·06 밀롱가 다크 차콜 `#1B1B1D` + 도트** / **07 실부담 딥그린 `#0F3D31` + 도트**. 다크·딥그린 구역은 제목·리드·타임라인·3원칙 리스트 색을 밝은 톤으로 전환(`.chap.dark`·`.chap.field` 스코프), 카드는 흰색 유지.
- **이모티콘 아이콘 배지**(`.eb` 46/38/54px 둥근 사각, 골드·와인·그린·그레이 톤) — 챕터 머리 9개(🕺 자세 · 👔 준비물 · 🪭 용어 · 🎼 4곡 · 💃 4주 · 🍷 밀롱가 · 🔻 실부담 · 📌 Q&A · 🧉 뿌락), 첫날 90분 5단계(💃20·👞25·🕺15·🪭20·🎼10), 밀롱가 카드(🍷·🎼·⌛️·🧉), 뿌락 카드(💃 일·🍷 토). OX는 `X/O` 글자 → ❌/⭕️, 준비물은 👠·👔·👞, 에티켓은 🛁(땀·향수), 히어로 🇦🇷·📍, 하단 CTA 📣, 다음 단계 🔜. 모든 이모티콘은 `aria-hidden`.
- **스텝 연결 ∨**(`.chain`) — 타임라인·4주 로드맵 카드 경계에 원형 ∨ 배지(28px). 모바일은 세로 중앙, 760px+ 타임라인은 열 사이 왼쪽 경계.
- **실사 사진 카드 4장**(`.pcard`, 760px+ 사진·설명 2단) — 홀 `space-hall.jpg`(01) · 탈의실 `dress-room.jpg`(02) · 원장 부부 `main.png`(06) · 입구 `entrance.jpg`(09). 캡션 8줄만 새로 썼고 수치·약속은 넣지 않았다.
- **부수 정리** — 4곡 카드는 데스크톱 2×2(기존 3열에서 4번째 카드만 남던 것), 768~860px에서 헤더 필 버튼이 13px 넘쳐 가로 스크롤이 생기던 것을 폰트·패딩 축소로 보정.
- **무변경** — 본문 20px·h1 31px·h2 27px(모바일), 3파트 목차, 리드 게이트(`#guide-body hidden`·`localStorage`·PDF 언락), 확정 팩트(원데이 30,000원·땅게라 35,000원·월 11:30 낮반·실내 운동화·안심번호 `0507-1404-9899`), 하단 `네이버 원데이 예약 바로가기`. 본문 텍스트는 원본과 diff 전수 대조 — 사라진 것은 OX의 `X`/`O` 글자뿐.

**Measured (local→live):** 390px `scrollWidth 390 = clientWidth 390`·넘침 0·JS 오류 0·이미지 5장 로드, 1440px `1440/1440`(h1 60·h2 46), 320·360·430·768·800·820·860px 가로 스크롤 0.

**Follow-up:** 원장님이 폰에서 보고 ① 다크 구역(04·06)이 너무 무거운지 ② 사진 4장 중 바꿀 것 ③ 배지 크기 지시 주시면 반영. `/guide-v6` 비교 판 정리는 별건.

---

## 2026-12-09 — `/rental` 강사 직접 등록·삭제 + 구글 시트 연동 라이브

**Shipped:** 강사님이 `/rental`에서 **빈 시간을 눌러 4자리 비밀번호로 대관·개인레슨을 직접 등록·삭제**하고, 그 내용이 원장님 구글 시트 「엘땅고 A·B홀 대관일정표 DB」에 바로 쌓인다. 서버비 0원(Apps Script 무료 + Vercel 함수).

- **저장소** — 시트 `bookings` 탭(id·date·hall·start·end·instructor·note·created_at), 12월 확정 일정 **13건**(태봉 B홀 목 5회 · 피쉬 A홀 금 4회 · 외부대관 B홀 토 4회)을 초기 행으로 넣었다. 시트 https://docs.google.com/spreadsheets/d/1PnijnHoYHOPa45bhjpjevI4izCbDTrdo0IIGZZUcUvc/edit
- **백엔드** — 원장님 계정의 Apps Script 웹앱(「엘땅고 대관일정표 DB」, 모든 사용자 액세스). `GET action=list` · `POST action=add`(비밀번호 검증 + 겹침 검사 + 행 추가) · `POST action=delete`(비밀번호 검증 + 행 삭제), `LockService`로 동시 등록 직렬화. 등록 폼과 같은 이유로 **서비스 계정 대신 Apps Script**를 썼다(`.agent/decisions/2026-12-09-rental-sheet-backend.md`).
- **사이트** — `app/api/rental/route.ts`가 서버에서 웹앱을 호출한다(브라우저 직접 호출은 CORS·302로 불가). 화면에 오류 코드를 400/401/409/404로 옮겨 주고, 12초 타임아웃·`Cache-Control: no-store`. 웹앱 주소는 `RENTAL_SCRIPT_URL`로 덮어쓸 수 있다.
- **화면** (`public/rental.html`) — ① 상단 배지 `시트 연결됨 · N건`(실패하면 주황 + 기본 일정 안내 배너 + 다시 불러오기) ② `＋ 대관 등록` 버튼과 **대관 가능 블록 클릭**으로 등록 모달(날짜·홀·강사명·시작~종료·메모·비밀번호) ③ 등록된 블록 클릭 → 상세(강사·홀·날짜·시간·메모·등록시각) + **삭제하기**(비밀번호) ④ 겹치면 빨간 안내(`이미 그 시간에 일정이 있습니다 — 태봉 15:00~16:00 (A홀)` / `정규 수업 시간과 겹칩니다 — 걷기안기 19:30~20:30`) ⑤ 토스트·Esc·배경 클릭 닫기. 강사명은 피쉬·태봉·LEO·유미·라파엘·네니아·MK·조·둘쎄·외부대관 + 직접입력.
- **비밀번호** — 4자리 공용 비밀번호는 **Apps Script `CONFIG.password`에만** 둔다(공개 저장소·화면·시트에 값 없음). 판정은 웹앱이 하고 사이트는 전달만 한다.
- **정규 수업 겹침** — Apps Script `REGULAR_CLASSES`가 화면 `WEEK`와 같은 값. 홀 배정을 모르는 수업은 A·B홀 양쪽에서 막는다. 달이 바뀌면 `lib/timetable.ts`·`WEEK`·`REGULAR_CLASSES` 셋을 함께 고친다(`.agent/RENTAL-BACKEND.md`).
- **유지** — noindex·nofollow 메타, 사이트맵·llms 제외, 안심번호 `0507-1404-9899`, 개인번호 0건, 12월 정규 시간표·A·B홀 타임테이블.

**Measured (2026-12-09 04:20 KST):** 390px `scrollWidth 390 = clientWidth 390`·본문 16px, 1440px `1440/1440`. 흐름 실측(로컬 next dev + headless Chromium) — 초기 로드 `시트 연결됨 · 13건` → 12/8 A홀 15:00~16:00 등록(`등록했습니다 — 12월 8일 A홀 15:00~16:00`) → **새로고침 후에도 유지** → 같은 시간대 재등록 `409 이미 그 시간에 일정이 있습니다 — 태봉 15:00~16:00 (A홀)` → 화 20:00~21:00 등록 `409 정규 수업 시간과 겹칩니다 — 걷기안기 19:30~20:30` → 틀린 비밀번호 `401 비밀번호 4자리가 맞지 않습니다.` → 블록 클릭 상세(등록 2026-12-09 04:19) → 틀린 비밀번호 삭제 401 → 맞는 비밀번호로 삭제(`삭제했습니다 — 2026-12-08 A홀 15:00~16:00`) → **시트 13건 복구**. JS 오류 0(콘솔에는 의도한 409·401 응답만). 스크린샷 `downloads/eltango-rental/ui_*.png`.

**Measured (live, 2026-12-09 04:26 KST — `70a0b46` 배포 후):** `https://eltango.vercel.app/rental` 200 · `/ko/rental` 307 → `/rental` · `/rental/` 308 → `/rental`. 로드 `시트 연결됨 · 13건` → 12/8 A홀 15:00~16:00(네니아) 등록(`등록했습니다 — 12월 8일 A홀 15:00~16:00`) → **새로고침 유지** → 같은 시간 재등록 `409 이미 그 시간에 일정이 있습니다 — 네니아 15:00~16:00 (A홀)` → 상세(등록 2026-12-09 04:25) → 삭제(`삭제했습니다 — 2026-12-08 A홀 15:00~16:00`) → **시트 13건 복구**. 390px `scrollWidth 390 = clientWidth 390`·본문 16px·noindex 메타 유지, 320·360·430·820px 넘침 0, 1440px `1440/1440`. `sitemap.xml`·`llms.txt` rental 0건, 안심번호 `0507-1404-9899` 2곳·개인번호 0건. 스크린샷 `downloads/eltango-rental/live_*.png`.

**Working on:** 원장님이 강사 카톡방에 링크를 올리기 전에 ① 강사 공용 비밀번호를 알려 줄 방법 ② 정규 수업 홀 배정(A/B) ③ 1월 시간표 — 셋이 정해지면 `WEEK`·`REGULAR_CLASSES`·`DATA_MONTH`를 함께 고친다.

---

## 2026-12-09 — /guide 이전 판 비교용 임시 페이지 `/guide-v6` 라이브

**Shipped:** 원장님이 폰에서 **현재 `/guide`(v7 다바코단식)와 이전 판(v6 큰 글씨 3파트)을 직접 눌러보고 고르실 수 있게** 이전 판을 `https://eltango.vercel.app/guide-v6` 로 같이 띄웠다. 고르신 뒤 되돌리기·정리는 원장님 지시로 한 번에 한다.

- **파일** — 커밋 `f92e4c0`(`public/guide.html` v6 판)을 그대로 꺼내 `public/guide-v6.html` 로 저장. 문구·수치·게이트 로직·이미지 경로 무변경(라이브 `/guide` v7 은 손대지 않았다).
- **noindex** — `<head>` 에 `<meta name="robots" content="noindex, nofollow, noarchive">` + `googlebot` noindex. `app/sitemap.ts`(`STATIC_PAGES` = `["/guide"]`)·`llms.txt`·`llms-full.txt`·`robots.ts` 무변경 — 사이트맵에 넣지 않았다.
- **라우팅** — `next.config.mjs` rewrite `/guide-v6 → /guide-v6.html` **+** `proxy.ts` `LOCALE_FREE_PATHS` 에 `/guide-v6`·`/guide-v6/` 추가. `/link`·`/guide`·`/rental` 과 같은 방식(없으면 next-intl 이 `/ko/guide-v6` 로 rewrite 해 404).
- **비교 화면 동작** — v6 은 본문이 리드 폼 뒤에 잠겨 있어(`#guide-body hidden` + `localStorage eltango-guide-unlocked-v1`) 신청 안 한 기기에서는 상단·목차·폼만 보였다. 큰 글씨 본문이 v6 의 핵심이라 비교가 안 되므로, **이 판에서만** 로드 시 `unlock()` 을 한 번 불러 본문·PDF 링크를 펼쳤다. `localStorage` 는 건드리지 않아(`remember()` 호출 없음) 라이브 `/guide` 잠금 상태에 영향이 없다. 본문 위 안내를 `비교용으로 띄운 이전 판(v6)입니다. 신청하지 않아도 본문 전체가 보입니다…` 로 바꿨다.

**Cleanup (비교가 끝나면):** 파일 `public/guide-v6.html` + `next.config.mjs` rewrite 한 줄 + `proxy.ts` 의 `LOCALE_FREE_PATHS` 두 항목 + 이 JOURNAL·CURRENT 기록을 한 PR 로 지운다.

**Measured (live):** 아래 CURRENT.md 참고 — `/guide-v6` 200 + noindex 메타, `/guide` v7 무변경, `/ko/guide-v6` 307 → `/guide-v6`.
---

## 2026-12-09 — 강사 공유용 숨은 대관일정표 `/rental` 라이브

**Shipped:** 피클을 쓰지 않는 강사님이 **로그인 없이 카톡 링크로 바로 보는 A·B홀 대관일정표** — `https://eltango.vercel.app/rental` (PR #170 · #172 / `3a42533`). 원장님이 12/3 미니앱(`mini-apps/eltango-schedule`)을 강사들과 공유할 방법으로 고른 **3번 = 공식 홈페이지 숨은 페이지**.

- **화면** (`public/rental.html` 단일 파일, 외부 의존은 Pretendard 폰트뿐) — ① 월 달력(날짜마다 A홀 딥그린·B홀 버건디 점) ② 선택일 **A·B홀 2열 타임테이블**(10:00~23:00 — 빈 시간은 `대관 가능 13:00~19:00` 연세이지 점선 블록, 정규 수업은 빗금 블록, 예약은 강사 색 블록) ③ **정규 수업 시간표 고정 블록**(`lib/timetable.ts` 2026년 12월 값 그대로 — 월 11:30·수 11:30·수 19:00·일 17:00·목 11:30~14:30) ④ 강사 안내 박스(안심번호 `0507-1404-9899` 큰 버튼 + "카톡은 원장님께 직접" + 톡톡·위치, 개인번호 0건).
- **숨은 페이지** — `<meta name="robots" content="noindex, nofollow, noarchive">` + `googlebot` noindex. `app/sitemap.ts`·`llms.txt`·`llms-full.txt`·`robots.ts` 무변경(차단하지 않고 색인만 막음). `/ko/rental` 307 → `/rental`, `/rental/` 308 → `/rental`.
- **라우팅** — `next.config.mjs` rewrite `/rental → /rental.html` **+** `proxy.ts` `LOCALE_FREE_PATHS` 에 `/rental` 추가(없으면 next-intl 이 `/ko/rental` 로 rewrite 해 404). `/link`·`/guide` 와 같은 방식.
- **데이터** — 개인레슨·대관은 12월 미니앱 기본 일정 그대로(태봉 B홀 목 17:00~18:00 5회, 피쉬 A홀 금 18:00~19:00 4회, B홀 외부 대관 토 12:00~13:00 4회). `BOOKINGS`·`WEEK` 두 배열만 고치면 달력·타임테이블·고정 시간표가 함께 바뀐다. `DATA_MONTH = "2026-12"` 밖의 달은 "일정 없음"으로 두고 '대관 가능'을 표시하지 않는다.
- **홀 배정을 모르는 정규 수업은 A·B홀 양쪽에 '정규 수업'으로 표시**하고 그 이유를 페이지에 적었다 — 한 홀만 쓰는 날 대관을 막는 보수적 쪽으로 결정. 수업 종료 시각은 안내된 값(목 쁘락 14:30 · 토 밀롱가 ON 23:00 · 목 미니 쁘락 22:00 · 수 낮밀롱가 16:00) 외에는 다음 수업 시작 전까지로 잡았다.

**Measured (live, 2026-12-09 03:15 KST):** 390px — `scrollWidth 390 = clientWidth 390`, 넘침 요소 0, JS 오류 0, 본문 16px · 시간표 블록 13.5px · 날짜 제목 20px. 1440px — `1440/1440`, 넘침 0, 본문 17px. 320·360·430·820px 동일(넘침 0). `/rental` 200 + noindex 메타, `sitemap.xml`·`llms.txt`·`llms-full.txt` 에 `rental` 0건. 12/3(목)·12/5(토)를 눌러 예약 블록(`태봉 17:00~18:00`, `외부 대관 12:00~13:00`)과 수업·가능 블록 배치 확인. 스크린샷 `downloads/eltango-rental/live*.png`.

**Working on:** 원장님이 강사 카톡방에 링크를 올리기 전에 ① 정규 수업 홀 배정(A/B) ② 1월 이후 일정 ③ 개강일·휴강(12/25 등) 확정값을 주시면 `BOOKINGS`·`WEEK` 배열만 고쳐 반영한다. 개인레슨·대관이 늘면 같은 배열에 한 줄씩 추가.

---

## 2026-12-09 — /guide 다바코단식 화면구성 리뉴얼 (PR #171)

**Shipped:** 원장님이 보낸 레퍼런스 `https://dabakodan-aibot.vercel.app/` 의 **화면 구성**대로 `/guide`(`public/guide.html`)를 다시 지었다. 문구·수치·게이트 로직은 그대로 두고 구조와 시각 언어만 바꿨다.

- **상단 고정 헤더** — `position: sticky` + blur, 왼쪽 `EL TANGO` 워드마크(＋`GUIDE` 태그), 가운데 앵커 `목차 / PART 1 / PART 2 / PART 3 / 신청하기`, 오른쪽 버건디 필 버튼. 버튼은 신청 전 `안내서 받기`(→ `#apply`), 신청 후 `원데이 예약`(→ 네이버 원데이 상품). 앵커도 신청 전에는 목차의 PART 카드로, 신청 후에는 본문 챕터(`#test`·`#terms`·`#milonga`)로 `data-sec`/`data-toc` 로 갈아탄다. 모바일은 2줄(워드마크·버튼 / 가로 스크롤 앵커).
- **화이트·오프화이트 + 1px 실선 + 여백** — 바탕 `#F8F7F3`, 카드 `#fff` 16px 라운드, 구역마다 `border-top: 1px`, 데스크톱(≥960px)은 1200px 본문에 양옆 세로 안내선(`.sec>.wrap`·`.chap>.wrap`). 구역 여백 64 → 96 → 108px.
- **아이브로우 + 굵은 제목** — `— 목차 · CONTENTS`, `PART 1 · 방문 전 준비` 같은 라벨 아래 27~46px 제목, 핵심 단어만 버건디(`<em>`). 본문은 회색 `--muted`로 강약.
- **카드 그리드** — 자세 테스트 3 · 에티켓 5 · 용어 3 · 4곡 · 4주 로드맵 · 실부담 3 · 뿌락 3을 카드로. 90분 타임라인은 데스크톱에서 **가로 5노드**(모바일은 세로 목록), 8:2 카드는 데스크톱 2단(숫자 | 설명).
- **아코디언 Q&A** — `Q1`~`Q5` `details/summary`, 첫 항목 `open`, 열림 시 흰 카드 + 그림자, `＋/－` 원형 표시. 질문은 `h3`.
- **히어로** — 왼쪽 글 / 오른쪽 홀 실사(`/images/warmwhite/hero-hall.jpg`) 2단, 오른쪽에 점 패턴. 모바일은 글 → 그림 순서.
- **헤더 표시** — 스크롤 위치로 현재 구역을 표시하되, 목차의 PART 카드는 세 장이 한 줄이라 위치로 구분되지 않아 클릭한 메뉴를 그대로 남기고(900ms 유지) 스크롤 표시는 `목차/01/03/06/신청` 구역 단위로만 따라간다. 신청 전에는 클릭 표시만 동작.

**유지:** 게이트(`#guide-body`·`#done-card` hidden, `localStorage eltango-guide-unlocked-v1`, PDF 언락, `/api/guide` 페이로드 동일), 확정 팩트(2박에 한 걸음 · 90분 20/25/15/20/10분 · 실내 운동화 한 켤레 · 아브라소/살리다/론다/딴다/까베세오/꼬르띠나 · Lv.2~4 · 원데이 30,000 · 땅게라 35,000 · 4주 100,000 · 당일 70,000 · 리뷰 10,000 환급 · 월 11:30 웰니스 낮반 · 온누리), 하단 `네이버 원데이 예약 바로가기` + 안심번호 `0507-1404-9899`.

**Validation:** `<style>` 중괄호 282/282, HTML 파서 검사(태그 짝) 오류 0, 필수 팩트 31건 존재, 금지 문자열(양말·개인번호) 0. 폼 제출을 API 응답 목으로 흉내 내 확인 — 제출 전 `#guide-body`/`#done-card` hidden·`#pdf-btn` href 없음 → 제출 후 본문 열림·PDF href 설정·헤더 버튼 `원데이 예약`으로 교체·앵커 본문 타깃 전환·localStorage 저장.

**Measured (headless Chromium):** 390px `scrollWidth 390 = clientWidth 390`, 넘침 요소 0 — body 20px · h1 31px · 섹션 제목 27px · 카드 본문 19px · Q&A 답 19px · 하단 CTA 23.4px · 목차 항목 19px. 1920px `scrollWidth 1920 = clientWidth 1920`, 넘침 0 — h1 60px · 섹션 제목 46px · 본문 19px · Q&A 질문 22px · CTA 30px. Q&A 열린 항목 1개.

## 2026-12-09 — /guide 글씨 2배 확대 + 3묶음 분류 개편

**Shipped:** 원장님 요청 `"글씨 2배로 키우고 더 분류 명확히 보기 좋게 해줄래?"` 반영. `public/guide.html` 단일 파일(문구·수치는 그대로, 크기·구조만 개편).

- **글씨** — 4050·시니어 타깃 기준으로 본문급을 12~12.5px → **20px(390px) / 21~22px(데스크톱)**, 소제목 16.5px → **27~33px**, 대제목 25px → **31~46px**, 캡션·라벨 10~11.5px → **15.5~17px**로 올렸다. `clamp()` 로 390px에서 1440px까지 같은 비율이 유지되고, 줄간격은 본문 1.75~1.8로 넉넉히 늘렸다(`:root --fs-body / --fs-h1..h3`).
- **3묶음 분류** — 목차를 `PART 1 방문 전 준비`(01~02) · `PART 2 첫날 90분 & 기초`(03~05) · `PART 3 밀롱가·비용·Q&A`(06~09) 세 카드로 나눴다. 각 카드에 딥그린·버건디·골드 색 배지와 왼쪽 색 띠, 카드 배경 톤(연세이지/연로즈/연크림)을 달리해 한눈에 구분되고, 항목마다 `01` 번호 + 제목 + 한 줄 티저 + PDF 페이지(`p.2`~`p.10`)가 그대로 남는다.
- **본문 챕터 머리** — 9개 챕터 상단을 `큰 번호 배지(60px) + PART 라벨 + 굵은 2px 구분선`으로 통일(`<header class="ch p1|p2|p3">`). 배지 색은 소속 PART 색을 따라간다. 챕터 안 소제목(`나이가 걱정돼요`·`12월 초급반`·`오시는 길`)은 `h3` + 위쪽 실선으로 계층을 한 단계 낮췄다.
- **타임라인** — 40px 막대 + 9.5px 라벨은 큰 글씨에서 읽히지 않아 **세로 5단계 목록**(`.steps`, 분 배지 + 20px 이름)으로 바꿨다. 20/25/15/20/10분과 순서는 그대로.
- **카드화** — 자세 테스트·용어·4곡·비교표·뿌락 카드의 여백·테두리·글자를 키우고, `.facts` 는 라벨(골드) 위 / 값(본문색) 아래 2단 행으로 바꿔 표처럼 읽히게 했다.
- **유지** — 게이트 구조(`#guide-body`·`done-card` hidden, `localStorage eltango-guide-unlocked-v1`, PDF 언락), 확정 팩트(2박에 한 걸음 · 90분 20/25/15/20/10 · 실내 운동화 한 켤레 · 볼레오/딴다/론다 · Lv.2~4 · 원데이 30,000 · 땅게라 35,000 · 4주 100,000 · 당일 70,000 · 리뷰 10,000 환급), 하단 `네이버 원데이 예약 바로가기` CTA 와 안심번호 `0507-1404-9899`.

**Validation:** `<style>` 중괄호 225/225, 태그 25종 개수 일치, 미정의 클래스 0, 금지 문자열(양말·볼레오·뗀다·라운다·개인번호) 0, 필수 팩트 21건 존재.

**Measured (live, PR #168 → `f92e4c0`, 2026-12-09 01:33 KST):** 390px 콘텐츠 폭에서 `documentElement.scrollWidth 390 = clientWidth 390`(가로 스크롤 0), 넘침 요소 0건. 계산된 글자 크기 — 본문 `.ox li` 19.5px / `.test p` 19.5px / `.gloss dd` 19.5px / `.steps .what` 19.5px · 챕터 제목 `.ch h2` 27px · 히어로 h1 31px · 목차 항목 19.5px·티저 16.5px · 폼 라벨 18px·입력 19px·제출 20px · 실부담 `.real b` 27px · 하단 CTA `.main` 24.3px · 푸터 15.5px · `body` 20px. 데스크톱(1920px 뷰포트) — `scrollWidth = clientWidth 1905`, 넘침 0, `body` 21px · h1 46px · 챕터 33px · CTA 28px. 신청 전 화면에서 `#guide-body`·`#done-card` 가 `hidden` 인 채로 렌더되는 것도 확인(게이트 유지). 스크린샷 `downloads/eltango-guide/`.

## 2026-12-08 — `/guide` 하단 주 CTA를 원데이 예약 바로가기로 교체

**Shipped:** 안내서(`/guide`) 맨 아래 가장 큰 버튼을 전화 문의에서 **네이버 원데이 예약 바로가기**로 바꿨다.

- **CTA** (`public/guide.html`) — `.phone`(안심번호 전화 버튼) 자리에 `.book-cta` 를 새로 넣었다: 캡션 `원데이 90분 · 30,000원`, 본문 `네이버 원데이 예약 바로가기 →`, 보조 `리뷰를 쓰면 10,000원 환급 · 네이버 예약 화면으로 이동합니다`. 딥그린(`--ink`) 채움 + 골드 캡션, 높이 약 100px(모바일 기준)로 페이지에서 가장 큰 버튼.
- **URL** — 홈·`/link` 가 이미 쓰는 원데이 상품 링크 `https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234` (`BOOK_ONEDAY`) 그대로, `target="_blank" rel="noopener noreferrer"`.
- **전화 유지** — `0507-1404-9899` 는 삭제하지 않고 버튼 아래 `.phone-line` 보조 줄(`전화가 편하시면 0507-1404-9899 (안심번호) / 누르면 바로 연결됩니다`)로 남겼다. 굵기·크기를 줄여 주 CTA와 위계를 나눴다.
- **CSS** — `.phone`/`.phone .cap`/`.phone .num`/`.phone .sub2` 규칙을 `.book-cta` 계열로 대체하고 데스크톱 미디어쿼리(760px·520px) 참조도 함께 바꿨다. 죽은 선택자 0건.

**Validation:** 공개 페이지 정적 HTML/CSS — `<style>` 중괄호 198/198, `section`·`div`·`a`·`p`·`span`·`footer`·`main` 태그 수 일치, `class="phone"` 잔존 0, 원데이 URL 1건·`tel:` 2건(뿌락 안내 1 + 하단 보조 1). 이 환경에는 Node 런타임이 없어 `tsc`·`lint` 는 로컬에서 돌리지 못했고(변경 파일이 `public/*.html` 단일, TS/JSX 무변경), 빌드·CI 는 GitHub Actions `ci.yml`(`npm ci` → `npm run build`)로 확인했다.

---

## 2026-12-08 — 개인정보 수집·이용 동의 + `/privacy` 개인정보처리방침

**Shipped:** 홈페이지에서 개인정보를 받는 모든 지점에 수집·이용 동의 문구를 넣고, 사이트에 없던 개인정보처리방침 `/privacy` 를 만들었다.

- **동의 문구(기준값)** — 제목 `개인정보 수집·이용 동의 (필수)`, 목적 문장, 수집 항목 `성명(닉네임), 연락처, 성별, 연령대`, 보유·이용 기간 `수강 종료 및 안내 완료 후 1년 (요청 시 즉시 삭제)`, 거부 시 안내, 체크 문구 `위 개인정보 수집 및 이용에 동의합니다.` — `messages/{ko,en}.json` `registerForm.consent*` 10개 키.
- **영문 홈 상담 폼** (`components/register-form.tsx`) — 한 줄짜리 동의 문장을 `fieldset` 상세 안내(수집 항목·보유 기간·거부 시 3행) + 체크박스로 바꾸고 `개인정보처리방침 보기` 링크(새 창)를 넣었다. 동의 없이는 제출되지 않는 검증은 기존 클라이언트 검사 + `/api/register` 서버 검사(`CONSENT_REQUIRED`) 그대로.
- **한국어 홈** (`components/warmwhite-home.tsx`) — 예약 밴드 바로 아래에 `개인정보 수집·이용 동의 (필수)` 접이식 안내(3행 표 + 방침 링크)를 넣었다. 한국어 홈은 직접 입력 폼이 없어(네이버 예약·구글 폼 접수) 동의는 신청서에서 받는다는 문장을 함께 적었다.
- **`/privacy`** (ko/en) — 9개 조항(수집 항목·보유 기간·제3자 제공·위탁/국외 이전·정보주체 권리·파기·쿠키·거부권·고지) + 개인정보 보호책임자(이인경) + 권익침해 구제. 본문 `lib/privacy-policy.ts`, 화면 `app/[locale]/privacy/page.tsx`, 스타일 `app/warmwhite.css` `.ww-pp`.
- **푸터** — 링크 없이 글자만 있던 `개인정보처리방침` 을 `/privacy` 링크로(영문 홈 `components/sections.tsx`, 웜화이트 푸터 두 곳).
- **헤더** — 홈이 아닌 화면(`/blog`·`/privacy`)에서 섹션 링크가 `/privacy#steps` 같은 없는 앵커로 가던 문제를 `/#steps` 로 고쳤다(`components/warmwhite-nav.tsx`). 브랜드 로고도 `Link` 로 바꿔 lint 오류를 없앴다.
- **sitemap** — `/privacy` ko/en 추가(priority 0.3, monthly).

- **영문 폼 높이 조정(후속)** — 상세 3행을 `details`(수집 항목·보유 기간 자세히 보기)로 접고 글자 크기를 12px 고정으로 바꿨다. `/en` 은 풀페이지 슬라이드(`.fp-section` 높이 `100dvh-4rem`, 바퀴 이벤트를 `preventDefault` 로 잡음)라 섹션이 화면보다 길면 제출 버튼에 닿을 수 없다. 동의 박스가 473px → 약 250px 로 줄어 상담 폼이 한 화면에 들어온다.

**Validation:** `npx tsc --noEmit` clean, `npm run lint` 0 errors(기존 warning 3), `npm run build` clean(`/ko/privacy`·`/en/privacy` 정적 생성), 로컬 `next start` 에서 두 주소 200·canonical·hreflang·`og:title`, sitemap 2건, 개인번호(`010-2415-0563`) 0건. 가격(원데이 30,000·땅게라 35,000)·시간표(월 11:30)·24년차·`1만 명+`·안심번호 값은 건드리지 않았다.

---

## 2026-12-08 — /guide 안내서 v4: 걷기 설명 · 첫날 90분 타임라인 · 준비물(운동화·양말) 수정

**Shipped:** 원장님 수정 원문(#56290·#56304) 반영. `public/guide.html` + `public/files/eltango-first-tango-guide.pdf`(10페이지 v4) 둘 다 같은 문장.

- **걷기 설명** — 3원리 2번 `한 걸음에 1~2초` → **`2박에 한 걸음이 탱고의 정박. 천천히 걷는 것이 이 춤의 기본기입니다.`** `/guide` 에는 걷기 박스(`한 곡에 맞춰 걷기, 걷다 멈추기, 앞·옆·뒤로 걸어보기. 함께 걷다 보면 한 곡이 짧게 느껴질 겁니다.`)를 rules 아래 신설, PDF p.5 `걷기 연습 3단계` 머리에 같은 문장.
- **첫날 90분 타임라인** — 20분 인사 & 탱고 히스토리 / 25분 몸풀기 걷기 / 15분 Salida 탱고 기본스텝 / 20분 아브라소 / 10분 한 곡에 맞춰(마무리 1곡). PDF 막대 폭은 분 비례로 다시 계산(20·25·15·20·10), 마지막 칸만 두 줄 라벨.
- **8:2 설명** — `설명은 앞뒤 20분` → **`앞 20분`**(새 타임라인과 일치; 몸 8:설명 2 비율 자체는 유지).
- **준비물** — 실내 운동화 문구를 `밑창이 미끄러워 턴이 잘되는 운동화나 재즈화. 실내에서만 신을 신발을 가방에 넣어 오세요.`로 교체, **`양말 여분` 항목 삭제** → **OX 6 → 5**(p.3 목록, p.1 목차, `/guide` 목차·섹션 카운트). p.3 행 간격은 5행에 맞춰 7.9 → 8.7mm.
- **문장 충돌 정리(판단)** — `바닥이 잡히는 신발이어야 합니다`(/guide 리드·슬리퍼 X 항목, PDF p.3)가 새 기준(밑창이 미끄러운 신발)과 반대라 `/guide` 리드는 `신발만 실내에서 신을 수 있는 것으로`, 슬리퍼 X 항목은 `발에 맞게 잡아 주는 신발이어야 합니다`로 바꿨다.
- **워드 원고(수정용)** — `_work/guide/make_docx.py` → `downloads/eltango/엘땅고_첫탱고_안내서_원고_수정용.docx`. p.1~p.10 문장을 페이지별로 담고 표 14개(목차·3원리·타임라인·OX·에티켓·용어·걷기 3단계·4주·밀롱가·계산표·팁·Q&A·시간표·오시는 길)로 구성. build_v3.py 상수에서 읽어 PDF와 글자 단위로 같다.
- 생성기 `_work/guide/build_v3.py`(저장소 밖).

**Working on:** 블로그·FAQ에 남은 `양말` 문구는 이번에 건드리지 않았다 — `/blog` `tango-beginner-5things-before-start` 준비물 표 `여분 양말`, FAQ 2건(`tango-shoes-when-to-buy`·`latin-shoes-vs-jazz-sneakers`, ko/en), `public/columns/gangnam-tango-first-month-cost.html` 2곳. 원장님 의도(양말을 준비물에서 빼는 것)가 이 문장들까지인지 확인 후 정리.

---

## 2026-12-08 — /guide 10페이지 개편: 원장님 요청 5항목 + 부록 3종

**Shipped:** `/guide` 안내서를 원장님 요청 5항목(초급 용어 3 · 에티켓 · 산책용 탱고 4곡 · 나이 걱정 · 준비물)과 부록 3종(4곡 바로 듣기 QR · 4주 로드맵 · 첫 밀롱가 치트키)으로 다시 짰다. PDF 6 → **10페이지**, `public/guide.html`도 같은 목차로 재구성.

- **PDF 10페이지** — ① 표지·목차(9항목) ② 1분 자세 테스트(유지) ③ 준비물 OX 6 + 지켜야 할 에티켓 5 + 내 또래 반 + 원장님 문구 ④ 딱 초급 용어 3(아브라소·살리다·론다) ⑤ 산책용 탱고 4곡 + 곡별 QR ⑥ 4주 로드맵 ⑦ 첫 밀롱가 치트키 ⑧ 할인 계산표(유지) ⑨ 초보 Q&A 5(용어 6은 삭제) ⑩ 뿌락·밀롱가·시간표·오시는 길.
- **용어 3개만** — 아브라소(포옹) · 살리다(첫걸음) · 론다(반시계 흐름). 까베세오·딴다·꼬르띠나는 p.7 밀롱가 치트키로 옮겼다.
- **에티켓 5** — 론다(반시계·앞사람 1m) / 손과 거리(파트너 배려) / 땀·향수 / 파트너 교대 / 홀 안에서(실내화·무음·“한 번 더요”).
- **탱고 4곡 (검증된 실제 음원)** — Carlos Di Sarli 《Bahía Blanca》1957-11-21 RCA Victor 연주곡 · Francisco Canaro 《Poema》1935-06 Roberto Maida · Miguel Caló 《Al compás del corazón》1942-04-29 Raúl Berón · Aníbal Troilo 《Sur》1948-02-23 Edmundo Rivero. 곡마다 유튜브 검색 URL QR(`youtube.com/results?search_query=…`) — 없는 watch ID를 지어내지 않았다. 채널 `@seoultango` 안내 병기.
- **나이 걱정** — 3040 직장인반(수 19:00 · 일 17:00) / 60+ 시니어반(월 11:30 낮반). 홈페이지에는 두 카드로, PDF에는 2단 패널로.
- **커리큘럼 최신화** — Lv.2 기초피구라 4개월(응용동작 16개) · Lv.3 6개월(클로즈 임브레이스·아브라소 세라도, 좁은 공간) · Lv.4 1년 코스(2개월마다 심화동작). `/guide` Q5·로드맵과 PDF p.6·p.9에 반영.
- **오타 정리** — `올레오` → `볼레오`(messages/ko.json 2건, `lib/timetable.ts` 반 1건), `뗀다` → `딴다`(14건), `라운다` → `론다`(2건). `까미나타` 표기로 통일. 저장소 grep 결과 `올레오`·`뗀다`·`라운다` 0건.
- **사실값** — 일반 원데이 30,000 / 땅게라 원데이 35,000 / 리뷰 10,000 환급 / 당일 등록 첫 4주 70,000 / 정규 4주 100,000, 수 19:00 12/9~12/30 · 일 17:00 12/6~12/27 · 월 11:30 낮반, 목 웰니스 뿌락 11:30~14:30, 일 둘리 11:00·불꽃 18:00, 토 밀롱가 ON 19:00~23:00, 안심번호 0507-1404-9899. 개인번호 0건. 뿌락·밀롱가 참가비는 미확인이라 “전화 확인” 유지.
- **생성기** — `_work/guide/build_v3.py`(reportlab). 10페이지 렌더를 PNG로 전수 검수(겹쳨·넘쳨·글리프 누락 0).

**Validation:** `npx tsc --noEmit`·`npm run build` clean, CI·Vercel 프리뷰 pass. 라이브 `/guide` 390px 렌더 — 가로 스크롤 0(390px), 콘솔 오류 0, 목차 9항목·5개 섹션 앙커 전부 연결. PDF 텍스트 추출로 용어·가격·시간표·번호 교차 검증.

**남긴 것:** ① `60+ 시니어반`을 원장님 지시대로 `월 11:30 낮반`으로 적었는데 사이트 시간표에는 `수 11:30 시니어 탱고 전문가 과정`(6개월 150만 원)도 있다 — 두 반의 관계 확인 필요. ② 블로그·홈 FAQ의 레벨 설명(`Lv.2 기초피구라 = 앞·뒤·옆 걷기 조합`)은 이번 지시 범위 밖이라 그대로 — 새 커리큘럼 기준으로 맞추려면 별도 작업.

---

## 2026-12-08 — 네이버 서치어드바이저 소유확인 메타태그

**Shipped:** 네이버 서치어드바이저 사이트 소유확인용 메타태그를 사이트 전체 `<head>` 에 넣었다.

- **`app/\[locale\]/layout.tsx`** — `generateMetadata` 반환값에 `verification.other` 추가: `"naver-site-verification": ["48420c693acf07c275031a32261d60e5bd8946d3"]`. 루트 레이아웃이 하나뿐이라 홈(`/`)·`/en`·`/blog`·`/review`·`/sns` 등 모든 라우트가 같은 태그를 물려받는다(하위 페이지는 `title`/`description`/`alternates` 만 덮는다).

**Validation:** 라이브 `curl -sL https://eltango.vercel.app` HTML `<head>` 에 `<meta name="naver-site-verification" content="48420c693acf07c275031a32261d60e5bd8946d3"/>` 1건 확인(하위 라우트도 동일). 기존 `title`·`description`·`keywords`·`canonical`·`hreflang`·OG 출력 무변경.

---

## 2026-12-08 — /guide 리드마그넷 3요소 업그레이드 (6페이지 PDF + 페이지 전면 보강)

**Shipped:** `/guide` 안내서를 "학원 소개"에서 "저장해 두는 실전 가이드"로 바꿨다. 사용자 확정 3요소 + 요청 2요소.

- **제목/부제** — 표지·H1 `첫 수업 가기 전, 90%가 몰라서 손해 보는 4050 첫 탱고 가이드 (무료 PDF)`, 부제 `집에서 해보는 1분 자세 테스트 · 복장 OX · 첫날 에티켓 5가지 · 최대 할인 계산표`. (1번 안심형 시안은 사용자 지시로 제외, 2번 호기심형 + 3번 4050 자세형 결합)
- **PDF 4 → 6페이지** — ① 1분 자세 테스트(벽·문틀·한 발 10초) + 8:2 법칙(몸 8·설명 2) + 90분에 걷게 되는 3원리 + 90분 타임라인 ② 복장·신발 OX 6 + 에티켓 5 + 혼자 80%·4050 ③ 최대 할인 실부담 계산표(원데이만 2만 / 원데이+당일 9만 / 정규 10만) + 온누리 10% + 챙길 3가지 ④ 초보 Q&A 5(보강·남자 리더·5060 관절·혼자 80%·4주 뒤) + 용어 6 ⑤ 목 웰니스 뿌락 11:30~14:30 · 일 둘리 11:00/불꽃 18:00 · 토 밀롱가 ON + 활용 팁 + 12월 시간표·오시는 길·QR.
- **페이지** — `public/guide.html` 히어로(제목·부제·칩 6개), 목차 5줄, 섹션 01~05(테스트 카드·OX 리스트·비교 카드 3장·Q&A 아코디언·뿌락 카드), 기존 폼/`api/guide` 동작·문구 체계는 그대로. `/link` 카드 문구를 `4050 첫 탱고 가이드 · 6페이지 PDF`로 교체.
- **사실값** — 일반 원데이 30,000 / 땅게라 원데이 35,000 / 리뷰 10,000 환급 / 당일 등록 첫 4주 70,000 / 정규 4주 100,000, 수 19:00 12/9~12/30 · 일 17:00 12/6~12/27 · 월 11:30 낮반, 안심번호 0507-1404-9899, 신논현역 1번 출구 도보 4분, 언구비공영주차장 도보 1분 1,800원. 뿌락 참가비는 미확인이라 "전화 확인" 문구 유지. `저희`·개인번호 0건.
- **생성기** — `_work/guide/build_v2.py`(reportlab, 저장소 밖). 6페이지 렌더를 페이지별 PNG로 검수해 겹침·여백·QR 넘침·글리프 누락(⊂ 텍스트 추출 `\x00` 0건)을 잡았다.

**Validation:** `npx tsc --noEmit` clean, `npm run build` clean. HTML 태그 균형·앵커(`#test`·`#first-day`·`#discount`·`#qa`·`#after`) 확인, 텍스트 여백(19~190mm) 넘침 0건.

## 2026-12-08 — /blog 2차 10편 (25~34호, 34편 완성)

**Shipped:** AI 브리핑 공략 목록의 2차 10편을 `/blog` 에 올려 칼럼이 **24 → 34편**이 됐다.

- **필수 25호** — `4050-dance-comparison-salsa-swing-ballroom-latin-vs-tango`(살사·스윙·댄스스포츠·라틴댄스 vs 아르헨티나 탱고, 5열 비교표 · 관절 부담 · 혼자 시작 · 지속성).
- **26~34호 9편** — `40s-hobby-dance-why-tango-picked`(헬스·필라테스 비교) · `no-rhythm-beginner-tango-walking-first-90`(몸치·박치) · `text-neck-rounded-shoulder-tango-walking`(거북목·라운드숄더·아브라소) · `male-leader-tango-guide-4050`(4050 남성 리더) · `couple-hobby-tango-married-couple`(부부·커플) · `tango-shoes-when-to-buy`(슈즈 4주 기준) · `tango-level-2-4-after-beginner`(Lv.2~4 로드맵) · `tanguera-oneday-35000-vs-30000`(땅게라 원데이 3.5만 vs 일반 3만) · `yearend-indoor-experience-tango-oneday`(연말 실내 체험). 기존 24편과 겹치는 주제(시니어 무릎·허리, 밀롱가 에티켓, 초급 5가지, 17년 원칙, 50대 셔플·라인댄스)는 대체해 중복 슬러그 0건.
- **서식** — `##` 질문형 소제목 + 첫 문장 결론 → 오해 깨기 → 맛보기 → 수업 연결, 비교표 1개 이상, 숫자 리스트, FAQ 4문항, `related` 3개씩, 글별 OG 카드 10장(`public/og/`)과 `lib/og-images.ts` 등록. 모바일 짧은 문단, `저희` 0건.
- **수정 파일** — `messages/{ko,en}.json`(각 +310줄, JSON 전체 재직렬화 없이 문자열 삽입), `lib/blog-data.ts`(시드 10개, 같은 발행일 안에서 최신이 위로 오도록 배열 선두), `lib/og-images.ts`, `public/og/*.png` 10장.
- **사실값** — 안심번호 `0507-1404-9899`(개인번호 0건), 일반 원데이 30,000 / 땅게라클래스 원데이 35,000 / 리뷰 10,000 환급 / 당일 등록 첫 4주 70,000 / 정규 4주 100,000, 수 19:00 12/9~12/30 · 일 17:00 12/6~12/27 · 월 11:30 웰니스 낮반, 목 11:30~14:30 쁘락(웰니스)·19:30 땅게라 Lv.2·땅게로, 일 15:00 땅게라 Lv.1, 신논현역 1번 출구 도보 4분, 언구비공영주차장 도보 1분 1,800원. 90분 타임테이블은 기존 원데이 글과 같은 값(10/25/15/30/10분).
- **`추미추` 오타 점검** — 저장소 전체(`messages/`, `lib/`, `app/`, `public/`, 전 브랜치 history) grep 결과 `추미추`·`#추미추` 0건. `50s-hobby-dance-comparison-joint-friendly-tango` 태그는 `50대취미·50대댄스·관절·아르헨티나탱고·취미추천` 으로 정상. 고칠 대상 없음.

**Validation:** `npx tsc --noEmit` clean, `npm run build` clean(칼럼 34편 × 2 = 68경로). 빌드 산출물에서 `sitemap` 반영·`rss` 35 item(칼럼 1 포함)·`llms.txt` 34편·개인번호 0건, 신규 글 HTML에 표 1개·`<details>` 4개·관련 글 카드 3개·글별 `og:image` 확인. `12/9~12/30` 취소선 0건(#153 수정 유지).

---

## 2026-12-08 — /blog 신규 10편 + 홈 FAQ 15문항 (#152)

**Shipped:** AI 브리핑 공략 목록의 1차 10편을 `/blog` 에 올리고, 홈 `#faq` 를 5 → 15문항으로 넓혔다.

- **신규 10편 (ko/en)** — `tango-alone-partner-not-needed`(#1) · `50s-hobby-dance-comparison-joint-friendly-tango`(#10) · `seocho-tango-1209-beginner-class-schedule`(#19) · `sinnonhyeon-4min-parking-1min-guide`(#20) · `gangnam-tango-oneday-30000-90-minutes`(#22) · `oneday-30000-register-refund-real-cost`(#23) · `tango-vs-vals-34-waltz`(#46) · `tango-vs-milonga-24-candombe`(#47) · `thursday-wellness-pracica-sunday-guide-pracica`(#48) · `gangnam-tango-faq-top10-registration`(#30). 본문은 `##` 소제목 + 질문형 첫 문장 + 숫자 리스트 + 비교표 + FAQ 3~5문항, `related` 3개씩, 글별 OG 카드 10장(`public/og/`)과 `lib/og-images.ts` 등록.
- **홈 `#faq` 15문항** — `lib/home-faq.ts` 확장(주차·원데이 비용·정규 수강료·12월 개강·보강·남자 리더·5060 관절·뿌락 참석·밀롱가·레벨). 화면과 `FAQPage` 스키마가 같은 파일을 읽어 문장이 글자 단위로 같다. 리드 문구 `다섯 가지` → `…것들이에요`, 첫 문항만 `open` 으로 두어 15줄이 닫힌 벽처럼 보이지 않게 했다.
- **`llms-full.txt`** 자주 묻는 질문 4건 추가(파트너 없이 수강·주소·주차 / 12월 개강일 / 뿌락 참석).
- **수정 파일** — `messages/{ko,en}.json`(+306줄, JSON 전체 재직렬화 없이 문자열 삽입), `lib/blog-data.ts`, `lib/og-images.ts`, `lib/home-faq.ts`, `components/warmwhite-home.tsx`, `app/llms-full.txt/route.ts`, `public/og/*.png` 10장.
- **사실값** — 안심번호 `0507-1404-9899`(개인번호 0건), 일반 원데이 30,000 / 땅게라클래스 원데이 35,000 / 리뷰 10,000 환급 / 당일 등록 첫 4주 70,000 / 정규 4주 100,000, 수 19:00 12/9~12/30 · 일 17:00 12/6~12/27 · 월 11:30 웰니스 낮반, 목 11:30~14:30 쁘락, 토 19:00 밀롱가 ON(12/5), 신논현역 1번 출구 도보 4분, 언구비공영주차장 도보 1분 1,800원. `저희` 0건.

**Validation:** `npx tsc --noEmit` clean, `npm run build` clean(칼럼 24편 × 2 = 48경로). 로컬 `next start` 스모크 — `/`, `/blog`, `/en/blog`, 신규 글 3편, `/sitemap.xml`, `/rss.xml`, `/llms.txt`, `/og/*.png` 전부 200. 빌드 산출물에서 홈 `Question` 15개·`BlogPosting` 24개·`rss` 25 item·`llms.txt` 24편·개인번호 0건 확인. CI(`ci`·`dependency-gate`·`secret-scanning`)와 Vercel 프리뷰 pass.

**남긴 것:** ① 기존 `tango-beginner-alone-guide` 와 신규 `tango-alone-partner-not-needed` 가 같은 '혼자' 주제 — 순위가 서로 잡아먹으면 합치고 301 로 정리. ② 환불 기준은 확인된 자료가 없어 숫자를 쓰지 않고 "결제 전 전화 확인"으로만 적었다 — 원장님 기준 확정 시 교체. ③ 뿌락 참가비도 미확인이라 전화 확인 문구.

**후속 수정 (#153, 2026-12-08):** 라이브 검증 중 `/blog` 본문의 범위 표기(`12/9~12/30`)가 **취소선**으로 보이는 것을 발견했다. `remark-gfm` 기본값 `singleTilde` 가 홑물결표를 취소선으로 파싱하는 탓이고, `oneday-30000-register-refund-real-cost`·`tango-vs-vals-34-waltz`·기존 `latin-shoes-vs-jazz-sneakers` 3편에서 실제로 `<del>` 이 나왔다. `components/blog-markdown.tsx` 의 `remarkGfm` 에 `{ singleTilde: false }` 를 넘겨 취소선은 `~~…~~` 만 인정하게 고쳤다(본문 데이터가 아니라 렌더러 수정이라 기존 글 포함 전부 적용). 빌드 산출물에서 `<del>` 0건·표 렌더 유지 확인.

---

## 2026-12-08 — /guide 첫 수업 안내서 리드 자산 (#130)

**Shipped:** `/guide` 를 라이브로 올렸다. 4페이지 PDF(《처음 배우는 탱고, 첫 수업 안내서》 — 표지·몸치/혼자 걱정·90분 흐름·체크리스트 8·용어 6·신청 3단계·QR), 신청 페이지 `public/guide.html`, `app/api/guide/route.ts`(기존 `GOOGLE_SCRIPT_URL` 파이프라인 그대로, 관심 수업·희망 요일은 memo 한 칸, `source=guide`), `/link` 의 「첫 수업 안내서 무료로 받기」 카드.

- **라우팅** — `next.config.mjs` rewrite `/guide` → `/guide.html`, `proxy.ts` `LOCALE_FREE_PATHS` 에 `/guide`·`/guide/` 추가, `app/sitemap.ts` 에 `/guide` 1건.
- **main 병합(2026-12-08)** — PR 이 12/3 분기라 `public/link.html`·`app/sitemap.ts` 는 자동 병합, `.agent/*` 두 파일만 충돌 → main 내용 기준으로 정리하고 이 항목을 추가했다.
- **사실값 정정** — PR 작성 시점의 `월 10:30 낮반` 을 최신 기준 `월 11:30`(웰니스탱고 Lv.1)으로 3곳 고쳤다: `public/guide.html` 옵션 값·라벨 + 하단 초급반 목록, `app/api/guide/route.ts` `CLASS_OPTIONS`, PDF 4페이지 표. PDF 는 생성기(`_work/guide/build.py`)에서 `("월","10:30",…)` → `("월","11:30",…)` 로 바꿔 재생성하고, 텍스트 추출 diff 로 4페이지 한 곳만 바뀐 것을 확인했다.
- **확인한 값** — 원데이 30,000 / 당일 등록 첫 4주 70,000 / 정규 4주 100,000(회당 25,000), 수 19:00 12/9 개강, 일 17:00 12/6~12/27, 안심번호 `0507-1404-9899`, `eltango.vercel.app`. 개인번호·netlify 주소 0건. 2009 잠원동 개원 → 2020 주흥길 이전 서술은 원장님 2026-12-02 정정과 일치해 그대로 뒀다.

**Validation:** `npx tsc --noEmit` clean, `npm run build` clean. CI(`ci`)·Vercel 프리뷰 success. 프로덕션 `/guide` 200 + PDF 200 확인.

**남긴 것:** `/guide` 는 정적 HTML 이라 React 레이아웃을 타지 않아 메타 픽셀(#146)이 실리지 않는다 — 필요하면 그 파일에 기본 스니펫을 직접 넣는 별도 작업.

---

## 2026-12-08 — /blog 칼럼 6편 (1편 최신화 + 신규 5편, #149)

**Shipped:** `/blog` 에 칼럼 6편을 반영했다. 기존 `tango-academy-vs-club-choice` 는 5행 비교표(운영 방식·가장 큰 장점·추천 대상·비용·커리큘럼)로 다시 썼고, `senior-tango-knee-back-wellness`·`40s-hobby-dance-digital-detox-tango`·`tango-beginner-5things-before-start`·`tango-terms-for-beginners-top15`·`eltango-17years-rome-champion-couple-milonga` 5편을 새로 넣었다. 발행일은 6편 모두 2026-12-08.

- **본문** — `messages/{ko,en}.json` 의 `blog.posts`. 기존 글 블록은 그대로 두고 새 글만 posts 끝에 이어 붙였다(글마다 들여쓰기가 달라 섹션을 통째로 다시 직렬화하면 기존 diff 가 190줄 생김).
- **`lib/blog-data.ts`** — 신규 5편 시드 + `related`(관련 글 슬러그 3개) 필드. 같은 날짜는 배열 순서가 화면 순서가 된다(학원vs동호회 → 부부원장/밀롱가 → 시니어 → 40대 → 5가지 → 용어).
- **`app/[locale]/blog/[slug]/page.tsx`** — 본문·FAQ 아래 "관련 글" 카드 섹션(카테고리 배지 + 제목, 로케일 인식 `Link`). `blog.relatedTitle` 문구 추가(ko/en).
- **`lib/og-images.ts` + `public/og/*.png` 5장** — 신규 5편 OG 카드(1200×630, 기존 카드와 같은 구성: 크림 바탕·왼쪽 골드 선·EL TANGO 브랜드).
- **사실값** — 안심번호 `0507-1404-9899` 만 사용, 개인번호 0건. 수 11:30 은 저장소 기준값 그대로 `시니어 탱고 전문가 과정(크루즈 인텐시브 포함 · 6개월 150만 원)` 으로 적었다(시간표 이미지의 `크루즈_인텐시브` 표기와 갈리는 항목 — 아래 '남긴 것' 참고). 낙상 예방·관절 효과는 '연습' 수준으로만 서술하고 치료로 단정하지 않았다.

**Validation:** 로컬 Node 22 로 `npx tsc --noEmit` clean, `npm run build` clean — `/[locale]/blog/[slug]` 28경로(14편×2). 빌드 산출물에서 `/sitemap.xml` 신규 5편 각 8회, `/rss.xml` item 15개, `/llms.txt` 글 14편 + 정적 칼럼, 각 글 HTML 에 표·FAQPage·관련 글 3건·`0507-1404-9899` 확인(`2415-0563` 0건).

**남긴 것(원장님 확인 필요):** 수 11:30 반 이름이 사이트(`시니어 탱고 전문가 과정`)와 시간표 이미지(`크루즈_인텐시브`)로 갈린다 — 이번 글은 "시니어 탱고 전문가 과정(크루즈 인텐시브)"로 둘을 함께 적었다. 통일 지시가 오면 `lib/timetable.ts`·칼럼 2편·이미지를 같이 고친다.

---

## 2026-12-08 — 목 웰니스 쁘락 11:30~14:30 복귀 + 12월 시간표 이미지 2칸 교정

**Shipped:** 원장님이 새 12월 시간표 이미지와 사이트 값이 어긋난 3건을 확정해 주셔서 그대로 반영했다.

1. **목 웰니스 쁘락 = `11:30` 시작, `14:30` 종료**(이미지 `AM 11:30/180분` 기준). `lib/timetable.ts` 목 `11:00 · (14:00까지)` → `11:30 · (14:30까지)`. 홈 `#schedule`·`/llms.txt`·`/llms-full.txt` 가 이 파일 하나에서 나온다.
2. **수 `Lv.1_초급 평일` 기간 = `12/9~12/30`** — 이미지가 `(12/2~12/23)` 으로 찍혀 있었고 사이트 값(`12/9~12/30`)이 맞아 **이미지만 교정**.
3. **수 `크루즈_인텐시브` = 오전(AM)** — 이미지가 `PM 11:30` 으로 찍혀 있어 **이미지만 교정**.

- **`public/images/schedule.png`** — 직전 배포본(1620e7e)과 현재본을 픽셀 비교해, 두 이미지에서 **달라진 구간이 정확히 의도된 내용 6곳뿐**임을 확인한 뒤, 잘못 찍힌 두 칸만 같은 좌표의 이전 배포본 픽셀로 교체(리사이즈·재렌더 없음). 좌표 `(440,674)-(600,702)` 기간줄, `(455,428)-(595,460)` 시간줄. 교체 영역 밖은 현재본과 픽셀 완전 일치, 워터마크·격자·폰트 그대로. 1:1·3배·6배 확대 검수. 스크립트 `_tmp/timetable/fix_schedule.py`(세션 워크스페이스).
- **`public/images/schedule.jpg`** — png 에서 재생성(직전 배포본 기준으로 뒤처져 있었다).
- **영업시간(`school-info.ts` businessHours) 목 11:00 은 그대로 뒀다.** 이 값은 수업 시간이 아니라 매장 오픈 시간이고, 수업이 11:30 이던 시절(12/1 이전)에도 11:00 이었다 — 화·금 저녁반도 수업 30분 전 오픈. 네이버 플레이스는 요일별 시간을 공개하지 않고 오늘 시간만 노출(2026-12-08 확인).

**Validation:** `npx tsc --noEmit` clean, `npm run build` clean(Node 22). 빌드 산출물에서 `/llms.txt`·`/ko` 홈에 `11:30 웰니스 쁘락 (14:30까지)` 반영 확인.

**남긴 것(원장님 확인 필요):** 사이트는 수 11:30 반을 `시니어 탱고 전문가 과정`(6개월 150만 원)으로, 새 이미지는 `크루즈_인텐시브`(60분)로 적고 있다 — 이름·길이 표기가 다르다. 이번 지시 범위 밖이라 손대지 않았다.

---

## 2026-12-01 — 목요일 웰니스 쁘락 11:30 → 11:00 (#129)

**Shipped:** 원장님 지시("목욜 쁘락 시간 변경 11:00-14:00")로 **목요일 웰니스 쁘락 시작 시간을 11:00으로** 옮겼다. 180분(14:00 종료)은 그대로.

- **`lib/timetable.ts`** — 목 `11:30 웰니스 쁘락` → `11:00 웰니스 쁘락 (14:00까지)`. 홈 `#schedule`·`/llms.txt`·`/llms-full.txt` 가 이 파일 하나에서 나오므로 같이 반영된다.
- **`public/images/schedule.png`** — THU 칸 `AM 11:30/180분` → `AM 11:00/180분`. 지운 자리는 글자 픽셀만 마스크로 잡아 inpaint(베이지 워터마크 X 유지), 새 숫자는 같은 잉크색 `(45,95,15)`·Paperlogy 7Bold 15px. 스크립트 `downloads/eltango/fix_schedule_thu1100.py`, 1:1·3·8배 확대 검수.
- `public/images/schedule.jpg` 는 png 에서 재생성.

**Validation:** 로컬 node 없음 → PR CI(`npm ci` + `npm run build`)로 검증. 프로덕션 `/`·`/link`·`/llms.txt` 에서 목 `11:00` 반영, `목 11:30`/`11:30 웰니스` 잔존 0건 확인.

---

## 2026-12-01 — 수요일 초급반 개강일 12/2 → 12/9 (#128)

**Shipped:** 원장님 지시("12/2일 개강을 9일로 다 바꿔줘")로 **수 19:00 Lv.1 초급 평일반 개강일을 12/9(수)로, 4주 종료일을 12/30으로** 밀었다. 원장님 확정: **초급반만 이동, 수 20:00 Lv.2 기초피구라는 12/2~12/23 그대로**.

- **코드/문구** — `components/warmwhite-home.tsx` CLASSES(`12/9 개강 · 12/30까지 4주`), `lib/timetable.ts`(수 19:00 note `12/9~12/30`), `lib/school-info.ts` hoursText, `public/link.html` 초급반 부제(`수 19:00(12/9~)`), `public/intro.html`(화면 FAQ·JSON-LD·tt-note 3곳), `public/columns/gangnam-tango-first-month-cost.html`(본문·JSON-LD 2곳). 일 17:00 주말반(12/6~12/27)·월 10:30 낮반·Lv.2 기초피구라는 손대지 않았다.
- **시간표 이미지** — `public/images/schedule.png` 의 수 19:00 칸 `(12/2~12/23)` → `(12/9~12/30)`. 원본 배경(베이지 워터마크)은 글자 위·아래 깨끗한 줄에서 세로 보간해 복원하고, 같은 자리·Paperlogy 7Bold 19px·회색 `(126,122,122)` 으로 다시 그렸다. 실측 bbox 127×19px(원본 124×19px), 세로 위치 동일(679~697). 스크립트 `downloads/eltango/fix_schedule_1209.py`, 변경 픽셀 영역 `(455,677)-(592,701)` 밖 0건.

**Validation:** 로컬 node 없음 → PR CI(`ci` — `npm ci` + `npm run build`)로 검증. 프로덕션 `/`·`/link`·`/intro.html`·`/llms.txt`·`/columns/…` 에서 `12/9`·`12/30` 반영, `12/2` 잔존은 Lv.2 기초피구라 1건만(의도).

---

## 2026-12-01 — 누적 수강생 1만 명 · 월 낮수업 10:30 통일 · 시간표 이미지 최종 보정

**Shipped:** 원장님 지시로 사이트·이미지의 기준값을 한 번에 맞췄다. ① 누적 수강생 **9,000/9천명 → 1만 명** ② 월요일 낮수업 **11:30/12:30/13:30 → 10:30 Lv.1 · 11:30 Lv.2 · 12:30 Lv.3** ③ 12월 시간표 이미지에서 **수 11:30 칸 `크루즈_인텐시브` → `시니어 전문가 과정`**, 그 칸 시간 표기 **PM 11:30 → AM 11:30** ④ 헤더 우측 상단 개인번호 자리를 **안심번호 `0507.1404.9899`** 로(원본 서체·자리 유지, 숫자만 교체).

- **누적 수강생 `1만 명+`** — `components/warmwhite-home.tsx` 의 RECORD/TRUST/히어로 실적(`17년 · 1만 명+`), `public/link.html` 히어로·og:description(`17년째 1만 명이 선택한`), `public/intro.html` 원장 소개(`누적 수강생 1만 명+ 배출`). 숫자만 바꾸고 다른 실적(2009 개원·17년·24년차·2023 로마)은 그대로 뒀다.
- **월 낮수업 10:30** — `lib/timetable.ts`(월 10:30/11:30/12:30), `lib/school-info.ts`(hours `opens 10:30 closes 11:20`, hoursText, 초급반 offer 설명), 홈 `CLASSES`(`월 10:30 – 11:20`), `link.html` 초급반 부제, `intro.html`(JSON-LD `OpeningHoursSpecification`·tt 목록 2곳·FAQ 답변·offer 설명), `messages/{ko,en}.json` 크루즈 칼럼 시간표, `app/llms-full.txt` FAQ, 칼럼 `columns/gangnam-tango-first-month-cost.html`(체크리스트·표·JSON-LD). **`월 11:30` 잔존 0건.**
- **칼럼 표 정리** — 같은 칼럼 시간표 목록에 남아 있던 `월 10:30–11:30`(끝시간 오기)·`수 11:30–12:30 웰니스 낮반(60+)`(옛 이름)을 `월 10:30–11:20`·`시니어 탱고 전문가 과정` 으로 바로잡았다.
- **`public/images/schedule.png` 교체** — `downloads/eltango/2026년_12월_시간표_최종_안심번호.png`(1654×1123). 원장님 원본 표를 그대로 두고 손댄 곳만: 월 Lv.1~3 시간(기존 줄 조각을 재배치해 서체·색 그대로), 수 11:30 제목(Paperlogy 8ExtraBold 27px → 188px 폭으로 맞춤)·시간 AM, 헤더 숫자. 1:1·7~14배 확대 검수로 폰트·정렬·오타 확인, 개인번호 0건.

**Validation:** 로컬 node 없음 → PR CI(`ci` — `npm ci` + `npm run build`)로 검증 후 스쿼시 머지. 프로덕션(`/`, `/link`, `/intro.html`, `/llms.txt`, `/llms-full.txt`, `/columns/…`, `/images/schedule.png`)에서 `1만 명` 반영·`9,000`/`9천` 0건, `월 10:30`/`월 11:30` 0건, 개인번호 0건 확인. 증빙: `downloads/eltango/eltango_1man_*.png`.

---

## 2026-12-01 — 홈 전환 구조 개편: 훅 · 가치 환산 · 후기 · 신청 전 Q&A (#125)

**Shipped:** 원장님 지시(`handoffs/🌐-공식-사이트-전환-구조-개편` — "이상한마케팅 클로드코드·닉스 마스터클래스" 4단 설득 구조를 홈에 적용, 프로덕션 배포까지)로 한국어 홈의 설득 순서를 다시 짰다. 기존 `#senior`·`#schedule`·`#timetable` 값은 그대로 뒀다.

- **① 첫 문장 훅** — 히어로 맨 위 `혼자 와도 괜찮은 강남 탱고 · 2009년부터 17년`, H1 은 `동호회 눈치 없이` → **`40대 자세교정, 세계 챔피언에게 배우는 첫 90분`**(대표 키워드를 H1 으로), 그 아래 공감 문장 "어깨 굽은 채 하루 종일 앉아 계셨다면, 첫 90분은 잘 추는 법보다 **몸이 편해지는 법**부터 시작합니다."
- **② 가치 환산 `#value` (신규)** — 시간표보다 앞에 4행: 자세 / 균형과 체형 / 활력 / 취미와 사람. 가격 환산은 사실 그대로 — `4주 10만 원 · 주 1회 회당 2만 5천 원 · 4주로 나누면 하루 3,600원쯤`. 합계·할인을 새로 만들지 않았다.
- **③ 사회적 증거 `#reviews` (신규)** — `messages/ko.json` testimonials 의 **실제 네이버 플레이스 방문자 리뷰 4건**(t4 용용블루 1회 방문 · t5 필라테스애플 1개월 · t2 순정**** 1년 9개월 · t1 리얼초코***25 1년)을 **문장 그대로** 카드로 옮기고 "네이버 플레이스 방문자 리뷰에서 발췌" 표기를 붙였다. 옆에 확인된 실적 4개(2009년 개원 17년 · 9,000명+ · 2023 로마 세계대회 부부 챔피언 · 24년차)와 `네이버 리뷰 전체 보기 →`. **지어낸 후기·수치 0건.**
- **④ 신청 전 Q&A `#faq` (신규)** — 예약 밴드 CTA **바로 위**에 5문항(`<details>` 아코디언): 몸치 / 혼자 / 복장·신발 / 40대 시작 / 체험만 해 보고 결정. 문장은 **`lib/home-faq.ts` 한 곳**에 두고 화면과 `FaqJsonLd`(`app/[locale]/warmwhite-page.tsx`)가 같이 읽어 **화면 문장 = FAQPage 스키마 문장**이 된다.
- **그 밖** — 헤더 nav 에 `후기`, 한국어 메타 title/description 을 대표 키워드 중심으로(`40대 자세교정, 혼자 와도 되는 성인 취미 탱고`), description 의 "신논현역 도보 3분"을 사이트 공통 표기인 **4분**으로 정정. CSS 는 `app/warmwhite.css` 끝에 `.ww-hook`·`.ww-value*`·`.ww-review*`·`.ww-trust`·`.ww-faq*` 로 추가(웜화이트 정책 유지: 1px 구분선·여백, 그림자 없음).
- **지킨 것** — 개인번호 `010-2415-0563` 0건(안심번호만), 거짓 마감·잔여석 표현 0건, `/en` 화면 무변경.

**Validation:** 로컬 node 가 없어 빌드는 **PR #125 의 CI(`ci` — `npm ci` + `npm run build`) 통과**로 검증하고 스쿼시 머지(`01db889`)했다. 프로덕션(`https://eltango.vercel.app/`) 직접 확인 — `/` HTML 에 훅·H1·`#value`·`#reviews`(후기 4건 원문)·`#faq`(5문항)·`#senior`(6개월 150만 원)·`#schedule`(12월 전체 시간표) 전부 존재, `010-2415-0563`·`010.2415`·`2415. 0563` **0건**, 안심번호 `0507-1404-9899` 포함. `/`·`/en`·`/blog`·`/link`·`/intro.html`·`/llms.txt`·`/sitemap.xml`·`/rss.xml`·`/columns/…first-month-cost.html` 전부 200. `ld+json` 블록 2개(엔티티 + `FAQPage`), **FAQ 5문항의 스키마 답변이 렌더 HTML 과 글자 단위로 일치**함을 확인. 아코디언 클릭 동작(+/− 토글) 확인. 폭 384px(줌 렌더)에서 `scrollWidth 381 ≤ 384` — **가로 스크롤 0**, 후기·실적 1열 스택, 햄버거 메뉴·하단 고정 바 전환 확인. 증빙 스크린샷: `downloads/eltango/eltango_hook_hero_desktop_2026-12-01.png`·`eltango_value_desktop_…png`·`eltango_reviews_desktop_…png`·`eltango_faq_cta_desktop_…png`·`eltango_faq_open_desktop_…png`.

---

## 2026-11-30 — 2026년 12월 시간표 · 시니어 탱고 전문가 과정(수 11:30 · 6개월 150만 원)

**Shipped:** 원장님 지시("수 11:30분 시니어 전문가 과정 6개월 150만원으로 다 바꿔주고 12월 일정표도 올려줘")로 사이트 전체의 시간표·가격·안내 문구를 **2026년 12월 기준**으로 한 번에 갈아 끼웠다.

- **새 단일 출처 `lib/timetable.ts`** — 12월 전체 시간표(요일별 30여 개 반, 시작 시각·기간 메모)를 `TIMETABLE` / `TIMETABLE_LABEL` / `timetablePlainLines()` 로 두고 홈 화면과 `llms.txt`·`llms-full.txt` 가 같이 읽는다. 시간표가 바뀌면 이 파일만 고치면 된다.
- **수 11:30 = 시니어 탱고 전문가 과정** — 기존 "수 11:30 웰니스 낮반(60+)" 표기를 전부 **시니어 탱고 전문가 과정(수 11:30–12:30 · 6개월 · 150만 원 · 크루즈 인텐시브 포함)** 으로 교체. `school-info.ts` hours/hoursText/offers, JSON-LD `OpeningHoursSpecification`·`OfferCatalog`(price `1500000`, `/#senior`), 홈, `intro.html`, `link.html`, 칼럼 1편, 크루즈 칼럼(ko/en) 전부 반영.
- **홈(`components/warmwhite-home.tsx`)** — ① #timetable 초급 3반을 12월 개강일(수 19:00 12/2~12/23, 일 17:00 12/6~12/27, 월 11:30 웰니스 Lv.1)로 수정 ② 새 `#senior` 섹션(딥그린 카드 + 6개월 150만 원 + 구글폼 상담) ③ 새 `#schedule` 섹션 — 7요일 카드 그리드 + 대표 시간표 이미지. CSS 는 `warmwhite.css` 끝에 `.ww-senior*`·`.ww-tt-*` 로 추가(720px 2열, 1000px 7열).
- **시간표 이미지 교체** — `public/images/schedule.png`(구 **10월** 표)를 원장님이 보내신 **12월 표(안심번호 보정본)** 로 교체. ⚠️ 구 이미지 우측 상단에 **개인번호 `010. 2415. 0563` 이 그대로 박혀 라이브(`/images/schedule.png`, `/en` 화면)에 노출되고 있었다** — 이번 교체로 함께 사라졌다(신 이미지는 `0507. 1404. 9899`). 참조 없는 `schedule.jpg` 도 같은 이미지로 맞춰 두었다.
- **`/intro` · `/link`** — intro: 초급 시간표 4행·푸터 시간표·FAQ(화면=스키마 동일 문구)·JSON-LD 시간/오퍼/ knowsAbout 수정, 시니어 배지 `6개월`. link: 정규 초급반 부제를 12월 개강일로, 시니어 버튼을 "시니어 탱고 전문가 과정 (수 11:30 · 6개월 150만 원)" 으로.
- **AEO** — `llms.txt`·`llms-full.txt` 에 `## 2026년 12월 전체 시간표`(요일별 평문)와 시니어 과정 불릿·FAQ 추가.

**Validation:** 로컬에 node 가 없어 `npm run build` 대신 **PR #123 의 Vercel 프리뷰 + CI(`ci` 1m24s, `validate-dependencies`, `secret-scanning`) 통과**로 빌드를 검증했고, 스쿼시 머지(`dde8ddd`) 후 프로덕션에서 직접 확인했다. `/`·`/en`·`/llms.txt`·`/llms-full.txt`·`/intro.html`·`/link`·`/columns/…first-month-cost.html`·`/blog/cruise-2027-tango-preparation`·`/sitemap.xml`·`/rss.xml`·`/images/schedule.png` 전부 200(`/ko` 만 기존대로 307). 홈 HTML 에 12월 27개 반 이름 전부 존재, `#senior`(6개월 150만 원·1,500,000원·JSON-LD `price:"1500000"`)·`#schedule`(7요일 카드) 렌더 확인, 옛 표기 `월 10:30 – 11:30`·`웰니스 낮반(60+)` 0건. `/images/schedule.png` 는 md5 `0f89cb93…` 로 새 12월 표와 일치. **개인번호 `010-2415-0563`·`010.2415`·`2415. 0563` — 라이브 HTML 7개 페이지 + `/en` 전부 0건.** PC 렌더 스크린샷으로 시니어 카드·7열 시간표 확인(`browser/eltango_dec_timetable_pc-*.png`, `…_grid_pc-*.png`). `/link` 시니어 버튼은 라벨이 두 줄로 어색하게 끊겨(`…150만` / `원)`) 라벨을 "시니어 탱고 전문가 과정", 부제를 "수 11:30 · 6개월 150만 원 · 크루즈 인텐시브 포함" 으로 다듬었다.

---

## 2026-11-29 — 프로필 링크 페이지 `/link` (인스타·유튜브·스레드용)

**Shipped:** `https://eltango.vercel.app/link` — SNS 프로필에 한 주소만 꽂아 쓰는 모바일 링크 모음. `public/link.html` 단일 파일(의존성 0, JS 0)이고 라우팅만 두 곳 손봤다.

- **라우팅** — `next.config.mjs` 의 `rewrites()` 로 `/link` → `/link.html`. `proxy.ts` 에 `LOCALE_FREE_PATHS = {"/link", "/link/"}` 를 새로 두어 로케일 미들웨어를 비켜 준다. 그냥 두면 next-intl 이 `/ko/link` 로 내부 rewrite 해 404 가 되고, `public/` 파일은 확장자 없는 주소로 서벼되지 않기 때문. `/link/` 는 Next 가 308 로 `/link` 에 붙인다.
- **디자인** — 웜화이트 `#FBF9F5` 바탕 + 연한 세이지 `#F2F7F4` 히어로·보조 카드 + 딥그린 `#0F3D31` 메인 카드 + 골드 `#A87F38`·`#E3C68C` 포인트. 390px 기준, 버튼 최소 높이 68px·라운드 16px, 그림자는 메인 카드 하나만(웜화이트 정책 유지). 원장님 실사 `/images/fish.jpg` 를 92px 원형으로 크롭(`background-size:305%; background-position:63% 17%`).
- **내용** — 헤더 `EL TANGO · 엘땅고 강남본점` + 확정 한 문장 + `2009년 개원 · 2023 로마 세계대회 부부 챔피언`, 버튼 9개(원데이 예약 8200234 · 정규 7711384 · 시니어 구글폼 · 톡톡 `wcbkhh` · 오시는 길 20526245 · 유튜브 `@seoultango` · 카페 `eltango2009` · 공식 홈페이지 `/ko` · 여행 티스토리), 하단 `tel:0507-1404-9899`(안심번호). 항목 사이에 `더 둘러보기` 구분선을 두어 예약·문의 5개와 탐색 4개를 나눴다.

**Validation:** `npm run build` 성공. `next start` 로컬 확인 — `/link` **200 `text/html`** 15,830 bytes, `/link/` 308 → `/link`, 기존 `/`·`/ko`·`/en`·`/sns`·`/llms.txt`·`/rss.xml`·`/columns/gangnam-tango-first-month-cost.html`·`/intro.html`·`/editor.html` 그대로 200. Playwright(390×844 · 320×720) 렌더 — 가로 스크롤 0, 콘솔 오류 0, 링크 9개 href 전부 계획값, `010-2415-0563` 0건 · `0507-1404-9899` 포함. `npm run lint` 새 오류 0(기존 `warmwhite-nav.tsx` 2건만). 라이브 화면 증빙 `downloads/eltango/eltango_link_page_mobile_2026-11-29.png`.

---

## 2026-11-29 — 릴스 편집기: 연한 그린톤(라이트 세이지) UI 개편 (#118 · #119 · #120)

**Shipped:** 원장님 피드백 "배경이 너무 진한 녹색이라 눈이 피곤하다" 로 `/editor.html` 의 **웹 UI 껍데기** 색 팔레트를 다크 딥그린에서 **연한 그린톤(라이트 세이지)** 으로 바꿨다. CSS 만 손댔고 `public/editor.html` 단일 파일이다(1파일 105+/86-, 이후 보정 2건).

- **팔레트** — 페이지 바탕 `#F8FBF9 → #EDF4F0 → #F3F8F5` 세로 그라데이션 + 옅은 골드(12% 0%)·딥그린(88% 4%) 라디얼, 바탕색 `#F1F7F3` 폴백. 카드/패널 `#FFFFFF`, 보조 카드 `#F8FBF9`, 보더 `#D4E4DC`, 잉크 `#153328`, 보조 글자 `#4E6B5E`.
- **골드 글자** — 연한 바탕에서 `#E8C87A`/`#C99A4C` 는 읽히지 않아 `--gold-ink:#8A6620` 을 새로 두고 프리셋 칩·1줄 생성기 카드 라벨·`.sg-out-head` 에만 적용. 골드 버튼(`#E8C87A→#C99A4C` + `#2A1B06`)과 딥그린 버튼(`#0F3D31` + 크림)은 그대로 강조로 남겼다.
- **깨지던 것 전수 수정** — 다크 배경 전제였던 반투명 크림(`rgba(251,249,245,…)`) 40곳을 잉크·뮤트·세이지 보더로 교체. 재생헤드 `#fff` → 딥그린, `.clip.sel`/`.sub-block.sel` 선택 링 `#fff` → 딥그린, 무음 구간 빗금을 연한 바탕용 저채도 레드로, 타임라인 3트랙(영상·자막·효과음) 바탕 `--sage-200`, 프리셋 칩/`.preset-chip.custom` 점선, 세그먼트 선택 상태(스테이지=딥그린 채움, 패널=딥그린 채움), 스위치 off 색, 슬라이더·체크박스 `accent-color`, 내보내기 모달 스크림을 `rgba(15,50,40,.58)` 로, 토스트는 딥그린 유지.
- **건드리지 않은 것** — 영상 결과물. `canvas#stage` 프리뷰, `THEMES`(burgundy/deepgreen), 타이틀 스타일 6종 정의, 모션 미리보기 캔버스(`#0E1A16`), 테마 스와치는 그대로. `drawFrame`/캔버스 드로잉 코드 무변경.
- **빈 상태** — 영상이 없을 때 캔버스(검정) 위에 반투명 흰 드롭존이 덮여 회색 판처럼 보이던 것을, 드롭존을 세이지 카드(불투명)로 바꿔 미리보기 영역이 하나의 카드로 읽히게 했다.

**후속 2건(같은 날):**
- #119 — `background-attachment:fixed` 를 `scroll` 로 바꿔 전체 페이지 캡처·긴 문서에서 바탕이 뷰포트마다 반복되던 이음선 제거.
- #120 — 그 과정에서 `html,body{height:100%}` 때문에 body 배경이 캔버스로 전파될 때 기준 상자가 뷰포트(1000px)가 되어 **스크롤 뒤 바탕이 흰색으로 끊기는 회귀**가 났다(프로덕션에서 확인). 루트 고정 높이를 없애 기준 상자를 문서 높이로 잡고 `background-color:#F1F7F3` 폴백을 깔아 해결. 9:16·모바일 레이아웃은 `vh`·미디어쿼리만 써서 영향 없음.

**Validation:** 로컬 headless Chromium(Playwright, `LD_LIBRARY_PATH` 로 nspr/nss 주입)으로 빈 상태 · 9:16 12.6초 영상 로드 · 1줄 생성기 "5분 탱고 홈트" · 모션/자막/효과음/템플릿/컷 탭 · 내보내기 모달 · 모바일 420px 캡처 — 전부 `window.__errors` 0, 콘솔 오류 0. 프로덕션(`https://eltango.vercel.app/editor.html`) 재확인: 영상 로드 → 1줄 생성기 실행 → 자막 6블록·효과음 7개 배치, 재생 0:06.3 진행, 모션 탭 스타일 6·모션 14 렌더, `window.__errors` 0, `body` 바탕 `rgb(241,247,243)`·잉크 `rgb(21,51,40)`·패널 `#fff`, 스크롤 최하단까지 바탕 연속. 화면 증빙 `downloads/eltango-editor/editor_light_green_live.png`(1440×1972, 스티키 패널을 static 으로 둔 전체 페이지 캡처).

**Note:** 모바일 420px 에서 헤더 브랜드와 [사용법]/[MP4 내보내기] 가 겹치는 것은 **개편 전 원본에서도 동일**(색 개편과 무관, 레이아웃은 이번에 손대지 않음). 프리뷰 배포는 여전히 Vercel SSO 뒤라 이 브라우저로는 검수 불가 — PR 체크 통과 후 머지하고 프로덕션에서 확인하는 순서를 유지했다.

---

## 2026-11-29 — 릴스 편집기: 엘땅고·여행 쇼츠 1줄 생성기 (#116)

**Shipped:** `/editor.html` 타임라인 위에 `⚡ 엘땅고·여행 쇼츠 1줄 생성기` 카드. 주제(또는 링크) 한 줄 + [1줄로 만들기] → 3초 훅 · 자막 6컷(0~3/3~8/8~14/14~20/20~26/26~30초) · 썸네일 문구 · 태그(키워드) · 해시태그 5개 · 설명란 CTA 가 한 번에 채워지고 `💃 엘땅고 쇼츠` / `✈️ 여행 쇼츠` 프리셋이 같이 적용된다.

- **두 갈래만** — 💃 엘땅고(tango/homefit/gear/oneday 가지)와 ✈️ 여행(buenos/korea/packing/food/travel). 부업·일반 상품 리뷰 갈래와 수익화 문구는 원장님 지시로 제외.
- **문안표** — `<script id="shopBank" type="application/json">` 한 곳(카테고리·가지·스크립트·태그·설명·슬롯·정지단어). 단일 소스는 워크스페이스 `scripts/eltango_shorts_builder.py` 이고 `--emit-bank public/editor.html` 가 이 블록을 다시 심는다. 같은 해시·가지 판정·치환 규칙을 JS 와 파이썬에 각각 두어 **같은 주제 → 같은 대본**.
- **인터랙션** — 결과 패널의 자막 6줄은 인라인 편집(고치면 `S.subs`·자막 트랙·캔버스가 즉시 따라옴), `다른 안으로 다시 뽑기`(변형 +1), `타임라인에 다시 채우기`, `SRT 저장`, 훅/썸네일/태그/설명 각각 복사. 영상이 30초보다 짧으면 자막 간격을 영상 길이에 비례 축소하고 토스트로 알린다.
- **프리셋 2종** — `tango-shopping`(버건디·자막 스타일 5·모션 8 zoomin·1.15배속·두둥/쉭/뿅), `travel-shopping`(딥그린·박스 자막·스타일 4·모션 6 dissolve·1.0배속·딩동/쉭/뿅). 둘 다 `outro:false`(아웃트로가 마지막 3초 CTA 자막을 덮어서).
- **파이썬** — `scripts/eltango_shorts_builder.py`(`-c tango|travel`, `-v`, `--json/--srt/--md`, `--dump-bank`, `--emit-bank`), `scripts/eltango_templates.py` 에 두 프리셋 + 별칭(탱고쇼츠/여행쇼츠/엘땅고/여행). 자동편집기 `--template tango-shopping|travel-shopping` 이 style·motion·transition·theme·speed·sub_max_chars 를 그대로 받는다.
- **안전장치** — 없는 마감·잔여석·선착순 금지, 숫자·가격은 직접 확인한 값만 넣으라는 안내를 카드에 고정. 설명란은 안심번호 `0507-1404-9899`, 원데이 30,000원·정규 4주 100,000원·수 19:00/일 17:00/월 10:30 만 사실로 넣었다. 해시태그는 5개로 자른다.

**Validation:** 추출 JS `node --check` 통과, jsdom 하네스 `tmp/domtest/shop_smoke.js` 37항목 전부 PASS(프리셋 6칩·카테고리 2칩·6컷 0~30초·훅/라벨/테마/모션/효과음 자동 배치·자막 트랙 6블록·인라인 수정·12초 영상 맞춤·링크 파싱·SRT·`window.__errors` 0). 웹↔파이썬 패리티 2건 완전 일치. 파이썬으로 JSON·SRT·MD 생성 후 빌더 SRT 를 자동편집기 `load_srt` 로 되읽어 6큐 확인. 프로덕션에서 탱고(5분 탱고 홈트)·여행(지리산 한옥 숙소) 두 갈래를 4컷 31.7초 영상에 생성해 타임라인·전환·효과음까지 확인 — 화면 증빙 `downloads/eltango-editor/editor_shopping_shorts_live.png`(탱고, 페이지 두 단면을 캔버스 열만 이어 붙임)와 `..._travel.png`.

**Note:** 프리뷰 배포는 Vercel SSO 뒤여서 이 브라우저로 프리뷰 검수가 불가능하다 — PR 체크 통과 후 머지하고 프로덕션에서 검수하는 순서를 유지한다.

---

## 2026-11-29 — 릴스 편집기: 세바시 훅 템플릿 · 자막/효과음 트랙 · 장면 전환

**Shipped:** `public/editor.html` 에 원장님이 보내주신 세바시 2162회(노희영) 레퍼런스의 편집 문법과 캡처 2장의 기능을 넣었다.

- **프리셋 바** — 타임라인 위에 `🔥 세바시 노희영 훅` / `🌿 엘땅고 딥그린 살롱` / `🍷 버건디 감성 썰` / `⚡ 5분 홈트 코어` 4칩. 한 번 누르면 테마·자막 스타일·모션(스타일/모션 번호)·배속·컷 전환·효과음 규칙이 일괄 적용되고, 프로젝트의 모든 컷에 전환이 깔린다. 저장된 내 템플릿은 점선 칩으로 옆에 붙는다.
- **내 스타일 템플릿(localStorage)** — `eltango_editor_templates_v1` 에 지금 설정(테마·자막 스타일·표시 항목·모션·배속·기본 전환·효과음 규칙)을 이름 붙여 저장하고 1클릭 불러오기·삭제. 템플릿 탭에 목록.
- **자막 트랙** — 타임라인 아래 `자막` 트랙. 블록 몸통 드래그로 시작 시간 이동, 양끝 핸들로 길이 조절, `드래그로 자막 추가` 를 켜면 빈 구간을 끌어 새 자막이 즉시 생긴다. 자막 목록과 양방향 동기화.
- **효과음 6종 + 트랙** — Web Audio 로 그 자리에서 합성하는 뿅·쉭·딩동·짠·두둥·찰칵. 카드를 누르면 미리듣기 + 선택, `효과음` 트랙 빈 곳을 누르면 그 자리에 배치, 블록 드래그로 시간 이동, × 로 삭제, 볼륨은 0~100%. mp3/wav 업로드도 같은 트랙에. 효과음은 `monitorGain` 과 `recordDest` 에 동시에 연결돼 **내보내기 녹화에 그대로 믹싱**되고, 재생 중에는 `sfxPump(t)` 가 시간 경과로 이벤트를 울린다(되감으면 다시 무장).
- **장면 전환** — 컷 탭에 `없음(컷)/줌 펀치인/화이트 플래시/슬라이드 쉭/크로스 디졸브` 를 블록별로 지정, `모든 컷에 적용`·`전부 컷으로` 버튼. 그리기는 `drawVideoLayer()` 가 맡아 컷 경계에서 직전 프레임 스냅샷과 함께 처리한다(줌 1.16→1, 흰 섬광 0.24초, 오른쪽에서 밀기, 크로스페이드). 직접 시크할 때는 전환을 다시 틀지 않는다(`TR.hold`).

**Companion (같은 날, 워크스페이스 스크립트):** `scripts/eltango_sfx.py`(웹과 같은 계산식의 6종 WAV 합성기 + `track` 서브커맨드), `scripts/eltango_templates.py`(같은 4종 정의), `eltango_motion.py` 에 `--template`·`--transition`·`--sfx`·`sfx` 서브커맨드, `eltango_auto_editor.py` 에 `--template sebasi-hook`·`--transition`(xfade)·`--sfx`·`--trans-dur`·`--size`.

**Follow-up (#114):** 프로덕션에서 확인해 보니 이 원격 브라우저(CPU 전용 Chrome)의 MP4 내보내기가 0바이트로 끝났다. 효과음·전환을 모두 끈 대조 시험에서도 같아 이번 기능과 무관한 브라우저/인코더 문제로 보이며(JS 오류 0, MediaRecorder 청크만 없음), 그때 나오는 안내를 "탭을 새로 고쳐 한 번 더, 계속 비면 피클 자동편집기로 MP4를 뽑아 주세요"로 바꿨다(#114, `845c186`). 최종 H.264 MP4 경로는 `scripts/eltango_auto_editor.py --template sebasi-hook`이며 720p 렌더로 검증했다.

**Validation:** 추출 JS `node --check` 통과. jsdom 하네스 2종(`work` 밖 `tmp/domtest/`)으로 26개 항목 — 템플릿 일괄 적용(테마·모션 5/8·전 컷 zoom·효과음 5개 자동), 자막/효과음 트랙 렌더, 효과음 6종 합성 피크 0.92 정규화, `sfxPump` 교차 발화·되감기 재무장·중복 없음, 전환 5종 `drawFrame` 무오류, `window.__errors` 0. 파이썬: `sebasi-hook` 으로 720x1280 6.3초 테스트 렌더(`downloads/eltango-editor/test_sebasi_hook.mp4`) — 무음 6곳 감지→3토막, xfade 로 6.4→6.3초, 효과음 6개(두둥·쉭2·뿅3) 믹싱(두둥 피크 -1.8dB), 자동 자막 3토막.

---

## 2026-11-25 — 릴스 편집기: 구간 순서 재배치 + 아이폰 무음 분석 폴백 (PR #99)

**Shipped:** `/editor.html` 컷 탭에 **⭐ 맨 앞으로 · ◀ 앞으로 · ▶ 뒤로 · 복제** 버튼을 넣어, 뒤에 나온 하이라이트·결론 장면을 0초로 끌어올릴 수 있게 했다. `S.clips` 배열 순서가 그대로 재생·내보내기 순서이고 타임라인 블록에 순번 배지가 붙는다. 미리보기(`clipAt`)는 원래도 배열 순서를 따랐지만, 내보내기(`playSequenceForExport`)는 `srcTimeToOut`으로 원본 시간만 보고 출력 시간을 계산해 순서를 바꾸면 진행바·자막 타이밍이 어긋났으므로 클립별 누적 출력 오프셋(`accOut`)으로 바꿨다. 블록 손잡이 트림 범위도 이웃 블록 대신 원본 전체(0~dur)로 풀어 순서를 바꾼 뒤에도 트림이 튀지 않는다. 무음 후보 표시는 `srcRangeToOut`으로 새 순서의 여러 토막에 매핑했다.

**Silence fallback:** 아이폰 5분 54초 영상에서 `decodeAudioData()`가 실패해 무음 분석이 통째로 죽던 문제를 고쳤다. 120MB 이하는 기존 파일 디코딩(빠름) → 실패하거나 그보다 크면 **배속 재생 + `AnalyserNode` 스캔**(2x, 오디오가 안 흐르면 1x, 스캔 중 모니터 음소거)으로 폴백한다. 처음엔 8x였는데 표본 간격(128ms)이 분석 창(42ms)보다 길어 말소리 사이 빈틈을 무음으로 오인했다(프로덕션 실측 12.6초 영상: 디코딩 3곳·1.7초 vs 8x 7곳·6.4초). `fftSize` 4096(85ms 창)·4x로 올려도 3곳이 아닌 5곳이 나왔고 0~3초 거짓 무음·겹친 구간이 남았다 — 시작 직후 아직 소리가 흐르기 전의 0과, `video.currentTime` 이 뚝뚝 끊기며 역행하는 탓이었다. 2x + `AudioContext` 시계 + 시작 시 실제 소리 대기로 바꾼 뒤에도 0·끝자락 거짓 무음이 남았는데, 그 구간의 표본이 **정확한 0**(peak 0)이었다 — 방의 정적이 아니라 오디오 파이프라인이 아직/잠시 안 흘러온 것이라, 이제 peak 0 표본은 무음으로 세지 않고 소리가 끊긴 틈으로 처리해 무음 구간을 잇지 않는다. 추가 실측에서도 배속 재생 중 오디오 프레임이 빠져 RMS 가 낮게 나오는 탓에 0~3초·끝자락에 거짓 후보가 남았으므로, 이제 스캔은 **peak 기준**으로 판정하고 앞·뒤 끝자락(±0.4초) 구간은 후보에서 빼며, 결과에 '어림값 · 타임라인 확인 후 컷' 표시를 붙인다. 실제 발화 사이 무음(5.75–7.0, 9.6–10.1)은 디코딩 경로와 같게 잡힌다 — PR #100·#101·#102. 둘 다 실패하면 “타임라인에서 직접 자르거나 피클에 보내기”를 안내한다.

**Validation:** 추출 JS `node --check` 통과. DOM 스텁 하네스(`work/eltango-seg-test/logic_test.js`)로 재배치·배속 매핑·스캔 표본→무음 23개 항목 통과(맨 앞으로 이동 후 0초가 새 첫 구간의 원본 시각을 가리킴, 1.5x에서 출력↔원본 오차 0, 블록 경계를 넘는 무음이 두 토막으로 갈라짐). 이 워크스페이스의 Chromium은 시스템 라이브러리(libnspr4 등)가 없어 띄울 수 없고 Vercel 프리뷰는 Deployment Protection에 막혀, 배포 후 프로덕션 `/editor.html`에서 직접 확인했다.

**Companion:** 같은 날 `scripts/eltango_auto_editor.py`에 `--segments`(`--clips`/`--reorder` 별칭, `@구간.json` 지원)·`--segments-trim-silence`·`--transcribe-only`를 추가했다. 웹 편집기와 같은 “뒤 하이라이트를 맨 앞으로” 작업을 5분 영상에서도 할 수 있다.

---

## 2026-11-25 — 릴스 편집기 후속 수정 (PR #95–#97)

**Shipped:** `/editor.html` 초기 배포(#93, `fdc3615`) 뒤 세 번 다듬었다. #95(`8e99188`) 내보내기 중 캔버스를 매 프레임 다시 그려 녹화 fps를 0.35 → 정자·웹캠 수준으로 올렸고(미리보기 rAF 상시 구동, MediaRecorder mimeType 대신 실제 컨테이너로 확장자 결정), #96(`e3b25fe`) 훅 배너·자막 줄바꿈을 DP 균형 배분으로 바꿔 외톨이 단어를 없애고 스크림/아웃트로 그라데이션을 캐시, #97(`bbce822`)는 내보낸 파일 헤더에서 `avc1` 유무를 확인해 Chromium처럼 H.264 없이 VP9로 녹화된 MP4에는 “SNS 업로드 거부 가능” 안내를 띄운다.
**Validation:** 프로덕션 `/editor.html` 200, `window.ELTANGO_EDITOR` 노출, 15초 생영상으로 무음 감지(3곳·1.7초) → 컷(4구간) → 자막 → 딥그린 → 내보내기까지 실제 수행, `window.__errors` 빈 배열.
**Known:** 이 원격 브라우저(CPU 전용, H.264 없음)에서 1080p 녹화가 9fps 수준 — 기기 GPU에 따라 달라지며, 최종 H.264 MP4가 필요하면 `scripts/eltango_auto_editor.py`가 정답.

---

## 2026-11-25 — 릴스 편집기 추가 (`/editor.html`)

**Shipped:** `public/editor.html` — 엘땅고 전용 브라우저 릴스 편집기(단일 파일, 의존성 0). 라우트는 `/editor.html`(파일명에 점이 있어 `proxy.ts`의 로케일 미들웨어를 타지 않음). `noindex, nofollow`.
**기능:** 드래그앤드롭 영상 로드(MP4/MOV/WebM) → WebAudio RMS 분석으로 무음 구간 자동 감지·컷(기준 dB·최소 무음·앞뒤 여유 조절) → 타임라인 분할/삭제/드래그 핸들 트림 → 배속 0.8~2.0x → 9:16·1:1·16:9 + 확대/위치 → 훅 배너·자막(직접 입력/SRT/Web Speech) → 로얄 버건디·딥그린 템플릿(워터마크·진행바·아웃트로) → Canvas + MediaRecorder로 워터마크 없는 MP4/WebM 다운로드.
**Privacy:** 파일은 서버로 전송되지 않고 브라우저 메모리에서만 처리된다. 외부 요청은 Pretendard CDN 하나뿐.
**Facts:** 아웃트로·푸터는 안심번호 `0507-1404-9899`·원데이 30,000원·신논현역 1번 출구 4분·`@gangnamtango`만 사용. 개인 휴대폰 번호 없음.
**Validation:** esprima 파싱 통과, 로컬 정적 서버에서 DOM/이벤트 배선 확인. 프로덕션 검증은 배포 후 `/editor.html` 200·`window.ELTANGO_EDITOR` 존재·콘솔 오류 0으로 확인.
**Follow-ups:** iOS Safari는 MediaRecorder MP4 내보내기가 제한적 — 데스크톱/안드로이드 Chrome 권장 문구를 페이지에 넣어 둠.

---

## 2026-11-19 — Intro page refreshed to the Netlify v7; home 낮반 timetable corrected

**Shipped:** `public/intro.html` replaced with the Netlify drop v7 (`netlify_drop_v7/index.html`, 16:40 KST — the same bytes `https://eltango.netlify.app/` serves). New in v7: the 웰니스 낮반 timetable (월 10:30–11:30, 수 11:30–12:30 60+), a five-question FAQ section with matching `FAQPage` schema, canonical / OG / twitter metadata, the RSS alternate and the 칼럼 footer link. The 11-18 copy also still carried `chrome_annotation` artifacts from the Drive edit; those are gone.
**Host fixes:** this site has no `/oneday` (404) and `/columns/` only 308-redirects to a page that does not exist, so the two links that work as relative paths on Netlify are absolute to `https://eltango.netlify.app` — the FAQ note's 원데이 link and the footer 칼럼 link. No other relative `href`/`src` is left in the file; all seven 원데이 CTAs point at `https://eltango.netlify.app/oneday`.
**Home:** `components/warmwhite-home.tsx` still showed `월 10:30 – 12:00` on the 낮반 row. It now reads `월 10:30 – 11:30` / `수 11:30 – 12:30`, matching `lib/school-info.ts` and the intro page. `CLASSES` took an optional `time2` field rendered as a second line, so the right-aligned `white-space: nowrap` column stays inside the card on mobile.
**Validation:** `npx tsc --noEmit` clean, `npm run build` clean, local `npm start` 200 on `/` and `/intro.html` with no `10:30 – 12:00`.
**Publication:** PR #89 squash-merged as `6c9a266`; `ci`, dependency gate, secret scanning and the Vercel preview all green. Production: `/` 200 and the 낮반 card carries both times; `/intro.html` 200 `text/html`, byte-identical to the repo file (SHA-256 `33af510f0c318b8bcc804ac339455abeca9c1e34bf1bb151987226f50431bdf0`), 0 personal numbers, 10 `0507-1404-9899`, the FAQ visible and the sticky CTA on the netlify `/oneday`.
**Follow-ups:** None. The page's canonical and `og:url` still name `https://eltango.netlify.app/`, so this copy is deliberately not the indexed one — say so before changing it. Branch `feat/update-intro-and-schedule` is still on the remote (the delete was refused by the credential policy).

---

## 2026-11-19 — AEO v5: llms.txt, RSS, per-column OG cards, breadcrumbs and FAQ accordion

**Shipped:** Applied the director's AEO v5 patch on top of `9d7a5b1`. New static routes `/llms.txt`, `/llms-full.txt` and `/rss.xml`; `lib/school-info.ts` as the single source for address, phone, timetable and prices; global entity widened to `DanceSchool` + `LocalBusiness` with `OfferCatalog` (numeric KRW prices), `openingHoursSpecification`, `geo` and `sameAs`; per-column `BreadcrumbList` (3 steps, on screen and in schema), `Blog` schema on the index, `publisher.logo` on `BlogPosting`; `components/blog-markdown.tsx` renders GFM tables, blockquotes, figure captions and rules via `remark-gfm`; the column FAQ became a `<details>` accordion whose visible text is word-for-word the `FAQPage` text; nine 1200×630 cards under `public/og/` with `twitter:card`. Nine files added, four replaced. The next-intl structure and the `StructuredData` export the column pages import were kept, so no message bundle or `layout.tsx` import changed.
**Why the lock file moved:** the patch's `package.json` adds `remark-gfm@^4.0.1` but shipped no matching `package-lock.json`, so `npm ci` (and therefore the `ci` workflow) failed on an out-of-sync lock. Regenerated `package-lock.json` with `npm install` — 20 new packages, no dependency version changed — and committed it with the patch.
**Validation:** `npx tsc --noEmit` clean, `npm run build` succeeded (`/llms.txt`, `/llms-full.txt`, `/rss.xml` generated as static routes), and a local `npm start` smoke test returned 200 for `/`, `/en`, `/blog`, `/en/blog`, both locales of a column and `/sns`. `/llms.txt` → `text/plain` starting `# 엘땅고 강남본점`; `/rss.xml` → `application/rss+xml` with nine items; a column page carries `BlogPosting`, `BreadcrumbList` (3 `ListItem`s), `FAQPage`, `OfferCatalog` (3 offers) and four `OpeningHoursSpecification` entries; the FAQ accordion text matched the schema text; `/og/*.png` 200. No personal mobile number in any route, and the patch keeps `0507-1404-9899` only.
**Publication:** `main` is protected (two required status checks), so a direct push is refused with `GH006`; the patch went through PR #87 on branch `aeo/v5` and was squash-merged as `62126ee`. The merge triggered the Vercel production deployment, which completed. Verified on production: `/`, `/llms.txt` (`text/plain`), `/llms-full.txt`, `/rss.xml` (`application/rss+xml`, nine items), `/og/cover.png`, `/og/tango-vs-salsa-guide.png`, `/sitemap.xml`, `/robots.txt` all 200; the column page serves `BlogPosting` + `BreadcrumbList` + `FAQPage` + `OfferCatalog`, the breadcrumb nav and the `<details>` FAQ; per-column `og:image` is the 1200×630 card with `twitter:card`; the home entity is `[EducationalOrganization, SportsActivityLocation, DanceSchool, LocalBusiness]`; no personal mobile number in any checked route. `/intro.html`, stranded by the earlier rate limit, went live with this same deployment and its served bytes hash to the source SHA-256 above.
**Follow-ups:** Run one column URL through the Google Rich Results test and request re-indexing in Search Console. `npm run lint` still reports two pre-existing errors in `components/warmwhite-nav.tsx` (`<a>` instead of `next/link` for `/`), untouched by this patch.

---

## 2026-11-19 — Standalone intro page pushed; production deployment rate limited

**Delivered to source:** Retrieved the director's `intro.html` from the Drive file linked in her November 18 email and copied it verbatim to `public/intro.html`. Source SHA-256: `6bf06c08136baac87f002b50862f3b5653afdcdfc178146f66a852e3a53d37dc`. The self-contained HTML needs no build or configuration changes. Commit `b2f3454` was pushed to `main`.
**Validation:** Inspected the HTML structure and references; local automated tests were not run, per the user's preference. GitHub's automatic `ci` and secret scanning checks passed after the push. Production `https://eltango.vercel.app/intro.html` still returns 404.
**Deployment blocker:** Vercel marked the commit failed: "Deployment rate limited — retry in 24 hours." Retry after the limit clears and confirm the production response matches the source hash before calling this published.

---

## 2026-11-18 — English mobile CTA dials the safe number

**Shipped:** `components/mobile-cta.tsx:48` now links `tel:+8250714049899` instead of the personal mobile `tel:+821024150563`, so the `/en` mobile bar no longer exposes the personal number. Prompted by the owner after the v4 report; the v4 patch itself left this file untouched.
**Validation:** Repo-wide grep (excluding `node_modules`, `.git`, `.agent`) finds no `010-2415-0563` / `821024150563` left in code. Pushed straight to `main` (`d805e8e`, both required status checks were expected on the push), and `CI`, `Dependency Gate` and `Security Scanning` all finished green on that SHA. Production serves the new bundle: the `/en` JS chunk contains `tel:+8250714049899` and no `821024150563`; `/`, `/en`, `/blog`, `/robots.txt` all 200; `/` and `/en` HTML carry no personal number.
**Follow-ups:** None for the number. The director (이인경 원장님) was told about this change in the v4 completion reply.

---

## 2026-11-18 — Warm-white v4: Korean home renewal, crawler routing, AI bots

**Shipped:** Applied the director's v4 patch (`eltango_warmwhite_v4_code.zip` from mail of 2026-11-18 01:02 KST; full set with photos from Drive `eltango_warmwhite_v4_final.zip`). The Korean home `/` is now the warm-white editorial page (`app/warmwhite.css`, `components/warmwhite-home.tsx`, `warmwhite-nav.tsx`, `warmwhite-cta.tsx`, `app/[locale]/warmwhite-page.tsx`) with ten new photos under `public/images/warmwhite/`, a fixed mobile bar with call/one-day booking, and an `og-cover.jpg` for Korean social cards. `/en` keeps the existing screen. `proxy.ts` now answers cookie-less requests in Korean instead of redirecting non-KR traffic to `/en`, `app/robots.ts` allows thirteen AI/search crawlers, and the phone moved to the safe number `0507-1404-9899` (`+82-507-1404-9899` in JSON-LD) with Instagram `@gangnamtango` in the footer, SNS page and structured data. The v3 deep-green mail was not applied anywhere.
**Why not verbatim:** The patch's `messages/{ko,en}.json` and `components/json-ld.tsx` were authored before the 11/10–11/11 i18n blog/AEO work: those bundles carry no `school` or `blog` namespace (breaking `/blog`, `/blog/[slug]` and the localized JSON-LD at runtime) and the patch's `json-ld.tsx` drops the `StructuredData` export that `app/[locale]/blog/[slug]/page.tsx` imports (type error). Only the patch's intent was ported there — two phone values per bundle, and `telephone` plus the Instagram `sameAs` in the existing localized schema. `nav.tagline` (used by `components/navbar.tsx` on `/en`) was kept. The patch-only `geo`, `openingHoursSpecification` and `DanceSchool` fields were left out: the coordinates are unverified and `DanceSchool` is not a schema.org type. Same handling as v2.1.
**Validation:** PR #76 — `ci` (`npm ci` + `next build`, Node 20), dependency gate, secret scanning and the Vercel preview build all passed. Local `npm ci` again did not finish inside this environment's call cap (slow workspace filesystem), so the workflow build stands as the build check. On production after the squash merge (`40db641`): `/` 200 with the warm-white markup and no `/en` redirect, `/en` 200 on the old screen with the new footer phone, `/ko` 307 to `/`, `/robots.txt` lists the thirteen bots, `/blog` and both checked column URLs 200, and the served JSON-LD carries `+82-507-1404-9899` and `instagram.com/gangnamtango/`. No `010-2415-0563` remains in the served HTML of either locale.
**Follow-ups:** `components/mobile-cta.tsx:48` still points at `tel:+821024150563` (personal mobile) for the English mobile bar — the patch deliberately leaves that file alone, so changing it needs the director's or the owner's decision. The new Korean home is Korean-only; English translation is out of scope in v4.

---

## 2026-11-11 — Blog CTA patch v2.1 and five new columns

**Shipped:** Applied the director's v2.1 patch (mailed `eltango_cta_patch_v2.zip`, 2026-11-11). Each column's bottom CTA now resolves per post: the cruise column links to `https://dulcenaleo.com/eltango`, all other columns link to the current beginner Google Form `https://forms.gle/sCXBTGPkSn7WHQ229`. Added five new columns in both locales (salsa vs tango, learning alone, ballroom vs Argentine tango, academy vs club, milonga cabeceo), bringing the blog to nine columns per locale. Naver Place identifier confirmed as `20526245`.
**Why per-column CTA:** The patch shipped a single-language page with a slug conditional. Rather than overwrite the next-intl version, CTA destinations moved to `lib/site.ts` constants selected by `cta` metadata in `lib/blog-data.ts`, so copy stays in the JSON bundles and links stay in code.
**Editorial:** Existing claim adjustments were preserved (no medical-treatment or discount guarantees); the new columns follow the same standard, including guidance to consult a healthcare professional rather than promising relief.
**Validation:** Both bundles parse, nine slugs match across locales, `ci` (`npm ci` + `next build`, Node 20) and the dependency gate passed on PR #66, and the Vercel preview build completed. The preview URL sits behind Vercel SSO, so rendered checks happen on production.
**Follow-ups:** Confirm the production deployment and rendered links; PR #65 (`feature/aeo-blog-system`) is superseded by `main` and should be closed.

---

## 2026-11-10 — Publish the AEO patch to main

**Shipped:** Feature commit `b90f4e1` (`feat: add localized tango columns and AEO metadata`) was pushed to `main` following the user's explicit commit-and-push request. The push triggers the project's automatic Vercel production deployment.
**Validation:** The previously completed clean installation, lint, production build, HTTP checks, and desktop/mobile browser checks apply to this feature commit. No application changes were made between validation and publication.
**Follow-ups:** Verify deployment and GitHub checks. The separate Google Forms registration migration remains pending.

---

## 2026-11-10 — AEO crawl metadata and localized tango columns

**Delivered locally:** Applied the supplied AEO bundle to the latest application state. Added four columns in both locales, static article pages with rendered Markdown and visible FAQs, school/article/FAQ JSON-LD, crawl rules, and a 14-page bilingual sitemap. Corrected Promise-based route parameters, default-locale canonical URLs, language alternates, and desktop/mobile links back to landing-page sections. All new visible copy is in the translation bundles; `react-markdown` renders article bodies without enabling raw HTML.
**Validation:** Clean dependency installation, lint, and production build passed. Lint reported only two existing unused-directive warnings. HTTP checks covered all sitemap URLs, canonical/alternate metadata, JSON-LD consistency, and invalid-route 404s. Headless desktop/mobile checks covered navigation, both locales, Markdown, scroll restoration, layout overflow, and browser errors.
**Publication:** Changes are local and uncommitted. Production deployment has not been triggered.
**Follow-ups:** Publish when requested. The separate Google Forms registration migration remains pending.

---

## 2026-04-24 — Internationalization (EN/KO) + registration form + Google Sheets backend

**Shipped:** Migrated to `next-intl` with `app/[locale]/` routing and locale-detecting `middleware.ts`. Added `components/language-switcher.tsx`, `messages/{en,ko}.json` translation bundles. New `components/register-form.tsx` submitting to `app/api/register/route.ts`, which proxies to a Google Apps Script endpoint (`GOOGLE_SCRIPT_URL`) backing a Google Sheet. On successful submit, redirects to a Kakao open-chat URL (`NEXT_PUBLIC_KAKAO_OPENCHAT_URL`). Setup instructions in `SETUP_GOOGLE_SHEETS.md`.
**Commits:** 90cbadd (committed as "temp"; actually a major feature)
**Why:** Capture enrollment leads directly from the landing page without building a backend / database.
**Follow-ups:** Placeholders in `.env.example` (`REPLACE_ME` for Kakao URL, `XXXX` for Apps Script URL) must be set in the Vercel production env.
**See:** `decisions/2026-04-24-next-intl-i18n.md`, `decisions/2026-04-24-google-sheets-backend.md`

---

## 2026-03-25 — Interim iteration (undocumented)

**Shipped:** Intermediate work committed as "temp" (`caae195`). Diff spans multiple areas; consolidated into the 2026-04-24 entry for practical purposes.
**Commits:** caae195
**Follow-ups:** none — superseded by 2026-04-24 landing.

---

## 2026-01-29 — v1 landing page

**Shipped:** Initial Buenos Aires tango landing page on Next.js 14 (App Router) + Tailwind + shadcn-style components. Three instructor profiles (fish, taebong, nenia) with photos under `public/images/`. Always-dark theme, responsive mobile layout, directions/map section (오시는길), enrollment link (수강신청). Accordion, card, button, badge UI primitives under `components/ui/`.
**Commits:** 6fdd804, a813789, 97c4285, 8fff0c9, 86a25fc, 8f57831, d4b5994, 4f4e1ec, adf7cd1, 532b9ad, d4a3fb5, 5dc1772
**Why:** Public face of the tango school — promote classes and capture interest.

## 2026-10-15 — Next.js security patch

Upgrade Next.js and its matching lint configuration to16.3.8 to address six Next.js advisories. Strict clean installation, lint and production build passed. No application behavior changed. Unpatched braces in lint tooling remains unresolved; GitHub alert closure is verified after merge.
