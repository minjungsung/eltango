**Status:** **`/rental` 강사 직접 등록·삭제 + 구글 시트 연동 라이브** (2026-12-09). 강사님이 `https://eltango.vercel.app/rental`에서 **빈 시간(대관 가능)이나 `＋ 대관 등록` 버튼을 눌러 4자리 비밀번호로 대관·개인레슨을 직접 등록·취소**하고, 그 내용이 원장님 구글 시트 「엘땅고 A·B홀 대관일정표 DB」(`bookings` 탭, 12월 13건 시드)에 바로 쌓인다. 저장소는 원장님 계정의 Apps Script 웹앱(모든 사용자 액세스), 사이트는 `app/api/rental/route.ts`가 서버에서 대신 호출한다(CORS·302 때문). 화면: 상단 `시트 연결됨 · N건` 배지, 등록 모달(날짜·홀·강사명·시작~종료·메모·비밀번호), 등록된 블록 클릭 → 상세 + 삭제, 겹침·비밀번호 오류는 모달 안 빨간 안내, 실패하면 기본 일정 배너. 4자리 비밀번호는 **Apps Script `CONFIG.password`에만** 둔다(공개 저장소·화면·시트에 값 없음). 정규 수업 겹침 검사는 Apps Script `REGULAR_CLASSES` + 화면 `WEEK` 두 곳을 같은 값으로 유지. 문서 `.agent/RENTAL-BACKEND.md`.
**Working on:** 강사 카톡방 공지 전 원장님 확인 3건 — ① 강사 공용 비밀번호 전달 방법 ② 정규 수업 홀 배정(A/B) ③ 1월 시간표. 셋이 정해지면 `lib/timetable.ts`·`WEEK`·`REGULAR_CLASSES`·`DATA_MONTH`를 함께 고친다.
**이전 Status (2026-12-09):** **/guide 이전 판 비교용 임시 페이지 `/guide-v6` 라이브** (2026-12-09). 원장님이 폰에서 현재 `/guide`(v7 다바코단식)와 이전 판(v6 큰 글씨 3파트)을 번갈아 눌러보고 고르실 수 있게 `https://eltango.vercel.app/guide-v6` 를 띄웠다. 커밋 `f92e4c0` 의 `public/guide.html` 을 그대로 꺼내 `public/guide-v6.html` 로 두고, `<head>` 에 `noindex, nofollow, noarchive`(+`googlebot`) 메타만 더했다. 라우팅은 `/link`·`/guide`·`/rental` 과 같은 방식 — `next.config.mjs` rewrite `/guide-v6 → /guide-v6.html` + `proxy.ts` `LOCALE_FREE_PATHS` 에 `/guide-v6`·`/guide-v6/`. **이 판에서만 신청 없이 본문이 펼쳐지게** `unlock()` 을 로드 시 호출했다(로컬스토리지 미사용 → 라이브 `/guide` 잠금 상태 영향 없음). 라이브 `/guide`(v7)는 무변경, 사이트맵·llms·robots 무변경(색인 안 됨).
**Working on:** 원장님이 두 화면을 눌러보고 고르시면 ① v7 유지 → `/guide-v6` 파일·rewrite·proxy 항목 삭제 ② v6 로 되돌리기 → `f92e4c0` 판을 `public/guide.html` 로 복원 후 `/guide-v6` 정리. 어느 쪽이든 한 PR 로 처리하고 JOURNAL·CURRENT 를 다시 쓴다.
**이전 Status (2026-12-09):** **강사 공유용 숨은 대관일정표 `/rental` 라이브** (2026-12-09, PR #170·#172 / `3a42533`). 피클을 안 쓰는 강사님이 **로그인 없이 카톡 링크로 바로 보는** A·B홀 대관일정표 — `https://eltango.vercel.app/rental`. `public/rental.html` 단일 파일: 월 달력(A홀 딥그린·B홀 버건디 점) + 선택일 **A·B홀 2열 타임테이블**(10:00~23:00, 빈 시간 `대관 가능 13:00~19:00` 점선 블록 · 정규 수업 빗금 블록 · 예약은 강사 색) + **정규 수업 시간표 고정 블록**(`lib/timetable.ts` 12월 값, 월 11:30 …) + 안심번호 `0507-1404-9899` 안내. **숨은 페이지** — `noindex, nofollow, noarchive` 메타만 두고 사이트맵·llms·robots 는 무변경, `/ko/rental` 307·`/rental/` 308 로 `/rental` 수렴. 라우팅은 `/link`·`/guide` 방식(rewrite + `proxy.ts` `LOCALE_FREE_PATHS`). 정규 수업은 홀 배정 정보가 없어 **양 홀에 '정규 수업'으로 보수적 표시**(페이지에 이유 명시), `DATA_MONTH = "2026-12"` 밖은 '일정 없음'. 라이브 실측 390px `scrollWidth 390 = clientWidth 390`·넘침 0·JS 오류 0(본문 16px), 1440px `1440/1440`(본문 17px), 320·360·430·820px 넘침 0.
**Working on:** 원장님이 강사 카톡방에 올리기 전 확인할 값 — ① 정규 수업 A/B 홀 배정 ② 1월 이후 일정 ③ 12/25 등 휴강·개강일. `BOOKINGS`(예약)·`WEEK`(정규 수업) 배열만 고치면 표 전체가 따라온다.

**이전 Status (2026-12-09):** **`/guide` 다바코단 화면구성 리뉴얼 라이브** (2026-12-09, PR #171). 원장님이 보낸 레퍼런스 `https://dabakodan-aibot.vercel.app/` 의 화면 구성을 기준으로 `public/guide.html` 한 파일을 다시 지었다. 문구·수치·게이트 로직은 그대로, 구조와 시각 언어만 바꿨다. ① **상단 고정 헤더** — 왼쪽 `EL TANGO GUIDE` 워드마크, 가운데 앵커(목차 / PART 1~3 / 신청하기), 오른쪽 필 버튼(`안내서 받기` → 신청 후 `원데이 예약` = 네이버 원데이 링크). 모바일은 2줄(워드마크·버튼 + 가로 스크롤 앵커). ② **화이트/오프화이트 + 1px 실선 + 넓은 여백** — 웜화이트 `#F8F7F3` 바탕, 흰 카드 16px 라운드, 구역마다 가로 실선, 데스크톱은 본문 폭 양옆 세로 안내선. ③ **아이브로우 + 굵은 제목(한 단어 포인트 컬러)** — `_목차 · CONTENTS_`·`PART 1 · 방문 전 준비` 같은 라벨 아래 27~46px 제목, 핵심 단어만 버건디, 본문은 회색 톤. ④ **카드 그리드 + 아코디언** — 자세 테스트 3 / 에티켓 5 / 용어 3 / 4곡 / 4주 / 실부담 3을 카드 그리드로, 90분 타임라인은 가로 5노드, Q&A 5문항은 `Q1`~`Q5` 아코디언(첫 항목 열림). 히어로 오른쪽에 홀 실사(`/images/warmwhite/hero-hall.jpg`)를 넣어 다바코단의 '글 왼쪽·그림 오른쪽' 구성을 따랐다.
**Working on:** 원장님이 실제 폰에서 보고 손볼 곳(헤더 높이·워드마크 크기, 카드 여백, 버건디 포인트 강도) 지시 주시면 반영. 후속 후보: 같은 구성(고정 헤더 + 카드 그리드)을 `/link`·`/rental`·칼럼 페이지에 적용, `/intro.html` 은 분량이 커서 별도 판단.

**이전 Status (2026-12-09):** **`/guide` 글씨 2배 확대 + 3묶음 분류 개편 라이브** (2026-12-09). 원장님 `"글씨 2배로 키우고 더 분류 명확히 보기 좋게"` 요청으로 `public/guide.html` 만 손봤다(문구·수치 무변경). ① **글씨** 본문 12~12.5px → **20px(390px)·21~22px(데스크톱)**, 소제목 16.5 → **27~33px**, 대제목 25 → **31~46px**, 캡션 10~11.5 → **15.5~17px**, 줄간격 1.75~1.8 (`--fs-body`/`--fs-h1~h3` clamp). ② **목차** `PART 1 방문 전 준비`(01~02)·`PART 2 첫날 90분 & 기초`(03~05)·`PART 3 밀롱가·비용·Q&A`(06~09) 세 카드 — 색 배지·왼쪽 색 띠·카드 배경 톤을 달리하고 항목마다 번호·제목·한 줄 티저·PDF 페이지 유지. ③ **본문** 9챕터 머리를 `큰 번호 배지(60px) + PART 라벨 + 2px 구분선`으로 통일(`header.ch.p1/p2/p3`), 챕터 안 소제목은 h3 로 낮춤. ④ **타임라인** 40px 막대 → **세로 5단계 목록**(20/25/15/20/10분 그대로). 게이트(`#guide-body` hidden·localStorage·PDF 언락)·하단 `네이버 원데이 예약 바로가기` CTA·안심번호 `0507-1404-9899` 유지. 라이브 실측 — 390px `scrollWidth 390 = clientWidth 390`(가로 스크롤 0·넘침 0), 본문 19.5~20px·챕터 제목 27px·h1 31px·CTA 24.3px, 데스크톱 1920px 본문 21px·h1 46px.
**Working on:** 원장님이 실제 폰에서 보고 손볼 곳(본문 20px가 큰지 작은지, PART 이름·색, 챕터 배지 크기) 지시 주시면 반영. 후속 후보: 같은 큰글씨 규격을 `/link`·`/intro.html`·칼럼 페이지에 적용, PDF(`public/files/eltango-first-tango-guide.pdf`)도 10페이지 활자 키우기.

**이전 Status (2026-12-08):** **`/guide` 하단 주 CTA = 네이버 원데이 예약 바로가기 라이브** (2026-12-08). 안내서 맨 아래 가장 큰 버튼을 `전화 문의 0507-1404-9899` 에서 **`네이버 원데이 예약 바로가기`** 로 교체했다(`public/guide.html`). 새 `.book-cta` — 캡션 `원데이 90분 · 30,000원`, 본문 `네이버 원데이 예약 바로가기 →`, 보조 `리뷰를 쓰면 10,000원 환급 · 네이버 예약 화면으로 이동합니다`. 링크는 홈·`/link` 와 같은 원데이 상품 `https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234`(`target="_blank" rel="noopener noreferrer"`). 전화는 지우지 않고 버튼 아래 `.phone-line` 보조 줄(`전화가 편하시면 0507-1404-9899 (안심번호) / 누르면 바로 연결됩니다`)로 남겨 위계만 낮췄다. 데스크톱 미디어쿼리(`.phone` → `.book-cta`·`.phone-line`)도 같이 정리.
**Working on:** 원장님이 실제 폰에서 `/guide` 하단을 보시고 버튼 문구·크기에서 손볼 곳 지시 주시면 반영. 후속 후보: 같은 원데이 주 CTA를 `/guide` 중간(4주 로드맵 끝)에도 둘지, `/link` 카드와 문구를 "예약" 동사로 통일할지.

**이전 Status (2026-12-08):** **개인정보 수집·이용 동의 + `/privacy` 개인정보처리방침 라이브** (2026-12-08). 영문 홈 상담 폼과 한국어 홈 예약 밴드 아래에 기준 동의 문구(수집 항목 `성명(닉네임)·연락처·성별·연령대`, 보유 `수강 종료 및 안내 완료 후 1년, 요청 시 즉시 삭제`)를 넣고, 사이트에 없던 `/privacy`(ko/en)를 새로 만들어 푸터의 죽은 `개인정보처리방침` 글자를 링크로 바꿨다. 영문 폼은 동의 없이 제출되지 않고(`/api/register` 서버 검사 유지), 한국어 홈은 구글 폼 접수라 "동의는 신청서에서 받습니다" 문장으로 안내한다. `/privacy` 본문은 `lib/privacy-policy.ts`, 화면은 `app/[locale]/privacy/page.tsx`.
**Working on:** 원장님 확인이 필요한 곳 — ① `/privacy` 문구(수집 항목·위탁 업체·보유 기간) ② 한국어 홈 안내 블록 위치(예약 밴드 아래)와 접이식 여부 ③ 등록 폼에 성별·연령대 입력칸을 실제로 둘지(현재는 이름·연락처·메모만 받는다). 후속 후보: 푸터 `이용약관` 링크(현재 글자만), 안내서 폼(`/guide`) 동의 문구도 같은 기준으로 통일.

**이전 Status (2026-12-08):** **`/guide` 안내서 v4 라이브** (2026-12-08). 원장님 수정 원문 #56290·#56304 반영 — ① 걷기 설명 `2박에 한 걸음이 탱고의 정박…`(3원리 2번) + 걷기 박스(`한 곡에 맞춰 걷기, 걷다 멈추기, 앞·옆·뒤로 걸어보기…`) ② 첫날 90분 타임라인 **20 인사 & 탱고 히스토리 / 25 몸풀기 걷기 / 15 Salida 탱고 기본스텝 / 20 아브라소 / 10 한 곡에 맞춰(마무리 1곡)** ③ 실내 운동화 `밑창이 미끄러워 턴이 잘되는 운동화나 재즈화…` ④ `양말 여분` 항목 삭제(OX 6→5). 8:2 설명은 `앞뒤 20분` → `앞 20분`. PDF(`public/files/eltango-first-tango-guide.pdf`)와 `public/guide.html` 동시 반영, p.3 행 간격 재배치. 원장님 수정용 워드 원고 `downloads/eltango/엘땅고_첫탱고_안내서_원고_수정용.docx`(`_work/guide/make_docx.py`, PDF와 같은 상수에서 생성).
**Working on:** 블로그·FAQ에 남은 양말 문구(`tango-beginner-5things-before-start` 준비물 표, `tango-shoes-when-to-buy`·`latin-shoes-vs-jazz-sneakers` FAQ ko/en, `public/columns/gangnam-tango-first-month-cost.html`)는 확인만 하고 두었다 — 원장님이 “하나씩 더 고치겠다”고 하셔서 워드 원고를 받아 다음 라운드에 함께 정리하는 편이 안전.

**Status (이전):** **`/guide` 10페이지 개편 라이브** (2026-12-08). 원장님 요청 5항목(딱 초급 용어 3=아브라소·살리다·론다 / 지켜야 할 에티켓 / 산책용 탱고 4곡 / 나이 걱정=3040·60+ / 준비물 슈즈·의상·매너) + 부록 3종(4곡 QR 바로 듣기 / 4주 로드맵 / 첫 밀롱가 치트키)을 PDF(`public/files/eltango-first-tango-guide.pdf`)와 `public/guide.html` 양쪽에 반영. 커리큘럼은 Lv.2 4개월·응용동작 16개 / Lv.3 6개월·클로즈 임브레이스(아브라소 세라도) / Lv.4 1년·2개월마다 심화동작. 오타 `올레오→볼레오`·`뗀다→딴다`·`라운다→론다` 전수 정리. 생성기 `_work/guide/build_v3.py`.
**Working on:** ① `60+ 시니어반`을 `월 11:30 낮반`으로 적었는데 시간표에는 `수 11:30 시니어 탱고 전문가 과정`도 있다 — 원장님 확인 후 표기 통일. ② 블로그·홈 FAQ의 레벨 문구는 구 기준(걷기 조합)이라 새 커리큘럼과 불일치 — 다음 콘텐츠 배치에서 교체 후보.

**Status:** **네이버 서치어드바이저 소유확인 메타태그 라이브** (2026-12-08). `app/[locale]/layout.tsx` 의 `generateMetadata` 에 `verification.other["naver-site-verification"] = 48420c693acf07c275031a32261d60e5bd8946d3` 를 넣어 루트 레이아웃 한 곳에서 모든 페이지(홈 포함) `<head>` 로 나가게 했다. 네이버 서치어드바이저에 `https://eltango.vercel.app` 등록·소유확인용.
**Working on:** 서치어드바이저 소유확인이 통과하면 사이트맵(`/sitemap.xml`)·RSS(`/rss.xml`) 제출과 수집 요청은 원장님 계정 화면에서 진행.

**Status:** **`/guide` 리드마그넷 업그레이드 라이브** (2026-12-08). 4 → **6페이지 PDF**(`public/files/eltango-first-tango-guide.pdf`)와 `public/guide.html` 전면 보강: ① 1분 자세 테스트 + 8:2 법칙 ② 복장·신발 OX 6 + 에티켓 5 + 혼자 80% ③ 최대 할인 실부담 계산표(2만/9만/10만) + 온누리 10% ④ 초보 Q&A 5 + 용어 6 ⑤ 뿌락(목 11:30~14:30·일 11:00/18:00)·토 밀롱가 ON 활용 팁. 제목 `첫 수업 가기 전, 90%가 몰라서 손해 보는 4050 첫 탱고 가이드 (무료 PDF)`. `/link` 카드 문구도 6페이지 기준으로 교체. 생성기 `_work/guide/build_v2.py`.
**Working on:** 뿌락·밀롱가 참가비가 아직 미확인 — 숫자가 정해지면 `/guide` PDF·페이지의 "전화 확인" 문구를 실제 금액으로 교체.

**Status:** **`/blog` 2차 10편 라이브 → 칼럼 34편** (2026-12-08). AI 브리핑 공략 목록 2차로 필수 25호 `4050-dance-comparison-salsa-swing-ballroom-latin-vs-tango`(살사·스윙·댄스스포츠·라틴 vs 탱고 5열 비교) 와 9편(`40s-hobby-dance-why-tango-picked`·`no-rhythm-beginner-tango-walking-first-90`·`text-neck-rounded-shoulder-tango-walking`·`male-leader-tango-guide-4050`·`couple-hobby-tango-married-couple`·`tango-shoes-when-to-buy`·`tango-level-2-4-after-beginner`·`tanguera-oneday-35000-vs-30000`·`yearend-indoor-experience-tango-oneday`) 를 ko/en 으로 발행(비교표·FAQ 4·관련 글 3개·OG 카드 10장). 기존 24편과 겹치는 주제(시니어 관절·밀롱가 에티켓·초급 5가지·17년 원칙·50대 셔플)는 다른 번호로 대체해 중복 슬러그 0건. `추미추` 오타는 저장소·전 브랜치 grep 결과 0건이라 고칠 것이 없었다.
**Working on:** 3차 10편 후보는 공략 목록에서 아직 안 쓴 번호 — 남은 큰 주제는 ① 뿌락 3종·참가비(원장님 확인 필요) ② 1:1 개인레슨 vs 그룹 ③ 기업 워크샵 출강·대관 패키지(가격 미확정) ④ 보강·교차 수강 규정(현재 "같은 레벨 다른 요일 1회"로만 표기) ⑤ 4대 악단·부에노스아이레스 유학 실화. ①·③·④는 확인된 값이 없어 숫자를 쓰지 않았으니 원장님 기준이 정해지면 먼저 교체.

**이전 Status (2026-12-08):** **`/blog` 1차 신규 10편 + 홈 FAQ 15문항 라이브** (PR #152 / #153). AI 브리핑 공략 목록 #1·#10·#19·#20·#22·#23·#46·#47·#48·#30 을 ko/en 으로 발행(비교표·FAQ·관련 글 3개·OG 카드 10장), 홈 `#faq` 를 `lib/home-faq.ts` 한 파일로 5 → 15문항 확장(주차·원데이 비용·정규 수강료·12월 개강·보강·남자 리더·5060 관절·뿌락 참석·밀롱가·레벨), `llms-full.txt` FAQ 4건 보강. 이어 #153 에서 본문 범위 표기가 취소선으로 렌더되던 `remark-gfm` `singleTilde` 문제를 고쳤다(전 글 적용). 칼럼은 24편이 됐고 `sitemap`·`rss`·`llms.txt` 는 `blogPosts` 에서 자동으로 따라온다.
**Working on (이전 배치 기준, 남은 숙제):** ① `tango-beginner-alone-guide` 와 `tango-alone-partner-not-needed` 중복 정리 여부 ② 환불 기준 숫자(원장님 확인 필요) ③ 뿌락 참가비 — 세 가지가 정해지면 문장 교체.

**이전 Status (2026-12-08):** **첫 수업 안내서 리드 자산 `/guide` 라이브** (2026-12-08, PR #130). 4페이지 PDF(`public/files/eltango-first-tango-guide.pdf`)·신청 페이지(`public/guide.html` + `app/api/guide/route.ts`, `source=guide`)·`/link` 「첫 수업 안내서 무료로 받기」 카드. 라우팅은 `/link` 와 같은 방식(rewrite + `LOCALE_FREE_PATHS`). main 병합하며 `월 10:30` 낮반 표기 3곳(HTML 옵션·라벨, API 옵션, PDF 4페이지)을 최신 `월 11:30` 으로 맞췄다.

**이전 Status (2026-12-08):** **/blog 칼럼 6편 라이브** (2026-12-08, PR #149). 기존 `tango-academy-vs-club-choice` 최신화(5행 비교표·동호회/학원 순서 문장·토 밀롱가·일 뿌락티카·12/9 개강) + 신규 5편: `senior-tango-knee-back-wellness`(50대 취미 3종 비교·오전 시간표)·`40s-hobby-dance-digital-detox-tango`(헬스·필라테스 비교·견갑 자세)·`tango-beginner-5things-before-start`(복장·신발·혼자·수강료·첫 수업·90분 타임테이블)·`tango-terms-for-beginners-top15`(용어 15행)·`eltango-17years-rome-champion-couple-milonga`(17년·부부원장·누적 1만 명·토 밀롱가). 상세 페이지에 **관련 글 카드** 섹션과 글별 OG 카드 5장을 새로 넣었고, `sitemap`·`rss`·`llms.txt` 는 `blogPosts` 에서 자동으로 따라온다.

**이전 Status (2026-12-08):** **목 웰니스 쁘락 11:30~14:30 복귀 + 12월 시간표 이미지 2칸 교정 라이브** (2026-12-08). 원장님 확정 3건: ① 목 웰니스 쁘락 `11:30~14:30`(`lib/timetable.ts`, 이미지 `AM 11:30/180분`) ② 수 `Lv.1_초급 평일` 기간 `12/9~12/30`(이미지 오타 `(12/2~12/23)` 교정) ③ 수 `크루즈_인텐시브` 오전(AM)(이미지 오타 `PM` 교정). 이미지는 리사이즈 없이 이전 배포본 픽셀 두 칸만 교체.
**Working on:** 사이트는 수 11:30 을 `시니어 탱고 전문가 과정`(6개월 150만 원), 새 이미지는 `크루즈_인텐시브`(60분)로 적고 있어 이름·길이 표기가 갈린다 — 원장님 확인 후 통일 필요. 목 영업시간(`businessHours` 11:00)은 매장 오픈 시간이라 그대로 뒀다.

**이전 Status (2026-12-01):** **목요일 웰니스 쁘락 11:00 라이브** (2026-12-01, PR #129). 원장님 지시로 목요일 웰니스 쁘락을 **11:30 → 11:00**(180분, 14:00 종료)으로 옮겼다. `lib/timetable.ts` 목 11:00 `(14:00까지)`, `public/images/schedule.png` THU 칸 `AM 11:00/180분`.
**Working on:** 시간표 이미지·`/link`·`/intro.html` 에서 원장님이 실제 폰으로 보고 손볼 곳 지시 주시면 반영. 다음 달 전환 때 `lib/timetable.ts` + `public/images/schedule.png` 두 곳만 갈아 끼우면 홈·llms 가 같이 따라온다.

**이전 Status (2026-12-01):** **수요일 초급반 개강일 12/9 라이브** (2026-12-01, PR #128). 수 19:00 Lv.1 초급 평일반을 **12/9~12/30**으로 밀었다(홈 CLASSES·`lib/timetable.ts`·`lib/school-info.ts`·`/link`·`/intro.html`·칼럼 1편·`/images/schedule.png`). 원장님 확정으로 **수 20:00 Lv.2 기초피구라는 12/2~12/23 유지**, 일 17:00 주말반(12/6~12/27)·월 10:30 낮반 무변경.
**Working on:** 원장님이 실제 폰에서 보고 손볼 곳 — 시간표 이미지 문구·시니어 카드·`/link` 버튼 문구 — 지시 주시면 반영. 다음 달로 넘어갈 때 `lib/timetable.ts` + `public/images/schedule.png` 두 곳만 갈아 끼우면 홈·llms 가 같이 따라온다.

**이전 Status (2026-12-01, 오전):** **기준값 통일 라이브**. 누적 수강생 **1만 명**, 월 낮수업 **10:30 Lv.1 / 11:30 Lv.2 / 12:30 Lv.3**, 수 11:30 **시니어 탱고 전문가 과정**, 12월 시간표 이미지(`/images/schedule.png`) 최종 보정본(수 11:30 칸 이름·AM, 헤더 안심번호). `lib/timetable.ts`·`lib/school-info.ts`·홈·`link.html`·`intro.html`·`messages/{ko,en}.json`·`llms-*.txt`·칼럼 1편까지 같은 값으로 맞췄다.

**이전 Status (2026-12-01):** **홈 전환 구조 개편 라이브** (2026-12-01, PR #125 / `01db889`). 한국어 홈(`/`)을 **훅 → 가치 환산 → 사회적 증거 → 신청 전 Q&A + CTA** 순서로 재배치했다. ① 히어로 첫 줄 `혼자 와도 괜찮은 강남 탱고 · 2009년부터 17년` + H1 `40대 자세교정, 세계 챔피언에게 배우는 첫 90분` ② 새 `#value` — 4주에 남는 것(자세·균형과 체형·활력·취미와 사람) + `4주 10만 원 = 회당 2만 5천 원 = 하루 3,600원쯤` ③ 새 `#reviews` — 네이버 플레이스 방문자 리뷰 4건을 **문장 그대로** 발췌 + 실적 4개(2009 17년·9,000명+·2023 로마·24년차) ④ 새 `#faq` — 예약 밴드 바로 위 5문항 `<details>` 아코디언. FAQ 문장은 `lib/home-faq.ts` 한 파일을 화면과 `FAQPage` JSON-LD 가 같이 읽어 글자 단위로 같다. 헤더 nav 에 `후기`, 메타 title/description 은 `40대 자세교정, 혼자 와도 되는 성인 취미 탱고` 로(도보 3분→4분 정정).
**Working on:** 원장님이 실제 폰에서 보고 손볼 곳 — 훅 문장·H1·가치 4행·후기 카드 선택(현재 t4·t5·t2·t1)·FAQ 5문항 — 지시 주시면 반영. 새 후기·수치는 만들지 않았고, 후기를 늘리려면 `messages/ko.json` testimonials 에 실제 리뷰를 먼저 추가한다. 후속 후보: 같은 4단 구조를 `/oneday`·시니어 상담 페이지에 적용, 강사 페이지에 공동 원장(태봉) proof 보강, GA/유입경로별 전환 비교.

**이전 Status (2026-11-30):** **2026년 12월 시간표 + 시니어 탱고 전문가 과정 라이브** (2026-11-30). 수 11:30 을 **시니어 탱고 전문가 과정(6개월 150만 원 · 크루즈 인텐시브 포함)** 으로 바꾸고, 12월 전체 시간표(요일별 30여 개 반)를 홈 `#schedule`, `/intro.html`, `/llms.txt`, `/llms-full.txt` 에 반영했다. 시간표는 이제 `lib/timetable.ts` 한 곳에서 나온다(홈·llms 공용). 홈에는 `#senior` 섹션을 새로 넣었다. **`/images/schedule.png` 가 10월 표였고 우상단에 개인번호 `010. 2415. 0563` 이 찍힌 채 라이브(`/en` 화면)에 노출되고 있었다** — 원장님 12월 표(안심번호 보정본)로 교체하며 함께 정리됐다.
**Working on:** 원장님이 실제 화면(모바일)에서 보고 손볼 곳 — 시니어 카드 문구·7열 시간표 가독성·12월 개강일 표기 — 지시 주시면 반영. 후속 후보: 스마트플레이스·구글 비즈니스 프로필·티스토리에 같은 12월 표와 시니어 과정 반영(별도 작업으로 진행 중), 월이 바뀔 때 `lib/timetable.ts` + `public/images/schedule.png` 두 곳만 갈아 끼우는 월간 루틴 문서화.

**이전 Status (2026-11-29):** **프로필 링크 페이지 `/link` 라이브** (2026-11-29, PR #122 / `b8f7490`). 인스타·유튜브·스레드 프로필에 한 주소만 꽂아 쓰는 모바일 링크 모음 — `https://eltango.vercel.app/link`. `public/link.html` 단일 파일(JS 0)이고 라우팅만 두 곳 손댔다: `next.config.mjs` rewrites `/link` → `/link.html`, `proxy.ts` 의 `LOCALE_FREE_PATHS` 로 `/link` 를 로케일 미들웨어에서 비켜 준다(그냥 두면 next-intl 이 `/ko/link` 로 rewrite 해 404). 디자인은 웜화이트 `#FBF9F5` + 연한 세이지 `#F2F7F4` + 딥그린 `#0F3D31` + 골드 포인트, 원장님 실사(`/images/fish.jpg`) 92px 원형 크롭, 버튼 9개(원데이·정규·시니어·톡톡·오시는 길·유튜브·카페·홈페이지·여행 채널) + 안심번호 `0507-1404-9899` 전화 버튼.
**Working on:** 다음은 원장님이 실제 폰에서 `/link` 를 보시고 손볼 곳(사진 크롭·버튼 순서·문구) 지시 주시면 반영. 프로필(인스타·유튜브·스레드)에 주소를 넣는 건 원장님 몫 — 넣으실 때 `https://eltango.vercel.app/link` 하나만. 후속 후보: `/link` 를 홈·SNS 페이지에서도 링크, 카페·톡톡 유입경로에 `?from=link` 같은 구분자.

**이전 Status (2026-11-29):** 릴스 편집기(`/editor.html`)의 **웹 UI 팔레트를 연한 그린톤(라이트 세이지)으로 개편**(2026-11-29, PR #118 · #119 · #120 / `264421c`·`4f909e1`·`8ebb1c6`, 라이브). 진한 `#0F3D31` 다크 배경이 눈에 피곤하다는 원장님 피드백으로, 바탕 `#F3F8F5`/`#EDF4F0`, 카드 `#FFFFFF`, 보더 `#D4E4DC`, 잉크 `#153328`, 보조 `#4E6B5E` 로 바꾸고 연한 바탕용 골드 글자 `#8A6620` 을 추가했다. 타임라인 3트랙·프리셋 칩·1줄 생성기 카드·모달/토스트·세그먼트 선택 상태를 전수 점검했고, **영상 캔버스와 자막 테마(deepgreen 등)는 결과물이라 그대로** 뒀다(CSS 만 수정, `public/editor.html` 단일 파일). 증빙 `downloads/eltango-editor/editor_light_green_live.png`.
**Working on:** 프로덕션에서 영상 로드 → 1줄 생성기("5분 탱고 홈트") → 자막 6블록·효과음 7개·재생·모션 탭까지 확인, `window.__errors` 0. 다음은 원장님이 실제 화면을 보시고 색감·대비에서 손볼 곳(카드 톤·골드 강조 강도) 지시 주시면 반영. 남은 후속 후보: 모바일 420px 헤더 겹침(개편 전부터 있던 레이아웃 문제).

**이전 Status (2026-11-29):** 릴스 편집기(`/editor.html`) 타임라인 위에 **⚡ 엘땅고·여행 쇼츠 1줄 생성기**를 넣었다(2026-11-29, PR #116 / `ceb04ef`, 라이브). 주제나 링크 한 줄을 넣고 [1줄로 만들기]를 누르면 **3초 훅 · 0~30초 자막 6컷 · 썸네일 문구 · 태그·해시태그 5개 · 설명란 CTA**가 한 번에 채워지고 `💃 엘땅고 쇼츠` / `✈️ 여행 쇼츠` 프리셋(테마·모션·전환·효과음)이 함께 적용된다. 채널은 두 갈래만 둔다 — 💃 엘땅고(탱고·5분 홈트·탱고화/복장·원데이)와 ✈️ 여행(tangotraveler · 부에노스·지리산·숙소·맛집·준비물). 부업·일반 상품 리뷰 갈래는 원장님 지시로 넣지 않았다.
**Working on:** 프로덕션에서 두 갈래 모두 실제 영상으로 생성·타임라인 반영 확인 완료(`downloads/eltango-editor/editor_shopping_shorts_live.png`, `..._travel.png`). 다음은 원장님이 실제 촬영본으로 문안을 다듬을 때 나오는 피드백(문장 길이·훅 강도) 반영.

## 릴스 편집기 (2026-11-25)

- `public/editor.html` — 의존성 없는 단일 파일 릴스 편집기. 정적 파일이라 `app/`·메시지 번들·`proxy.ts` matcher 는 건드리지 않았다(파일명에 점이 있어 미들웨어를 타지 않음).
- 무음 자동 감지(WebAudio RMS) → 컷, 타임라인 분할/삭제/트림, 0.8~2.0x 배속, 9:16·1:1·16:9, 훅 배너·자막(SRT/직접/음성인식), 버건디·딥그린 템플릿, Canvas+MediaRecorder 내보내기.
- 영상은 업로드되지 않는다. 아웃트로는 안심번호·원데이 30,000원·`@gangnamtango`만 표기.
- 후속: 내보내기 캔버스 매 프레임 리페인트, 균형 줄바꿈, 내보낸 파일의 H.264 유무 확인(VP9 MP4에는 SNS 업로드 주의 토스트).

## AEO v5 patch (2026-11-19, live)

- `main` is protected (two required checks); a direct push is refused, so the patch went through PR #87 (`aeo/v5`) and was squash-merged as `62126ee`.
- Added `/llms.txt`, `/llms-full.txt`, `/rss.xml` (static routes, generated at build), `lib/school-info.ts` (single source for address, phone, timetable, prices), `lib/og-images.ts`, `components/blog-markdown.tsx`, `components/blog-faq.tsx`, `components/breadcrumbs.tsx` and nine 1200×630 cards under `public/og/`.
- Replaced `components/json-ld.tsx`, both blog pages and `package.json`: `DanceSchool` + `LocalBusiness` + `OfferCatalog`, breadcrumbs on screen and in schema, GFM tables, `<details>` FAQ whose visible text equals the `FAQPage` text, per-column OG and `twitter:card`.
- `package-lock.json` was regenerated because the patch added `remark-gfm` without it; `npm ci` failed before that and passes now.
- Local checks: `npx tsc --noEmit` clean, `npm run build` clean, `/llms.txt` `text/plain`, `/rss.xml` `application/rss+xml` with nine items, column page carries `BlogPosting` + `BreadcrumbList` + `FAQPage` + `OfferCatalog`, no personal mobile number in any route.
- Production checks after the deployment: the same five AEO files plus `/og/*`, `/sitemap.xml` and `/robots.txt` all 200 with the expected content types; the home entity is `[EducationalOrganization, SportsActivityLocation, DanceSchool, LocalBusiness]`; per-column `og:image` is the 1200×630 card with `twitter:card`.
- Facts published in `lib/school-info.ts` (timetable 월 10:30 / 수 11:30 / 수 19:00 / 일 17:00, 원데이 30,000원, 정규 4주 100,000원, 당일 등록 70,000원, 좌표 37.5044284 / 127.0206468) match the director's current 소개페이지 자료; change them there only.

## Intro page delivery

- `public/intro.html` is now the Netlify drop v7 page (2026-11-19 16:40 KST), byte-identical to what `https://eltango.netlify.app/` serves. SHA-256: `33af510f0c318b8bcc804ac339455abeca9c1e34bf1bb151987226f50431bdf0`.
- v7 carries the 웰니스 낮반 timetable (월 10:30–11:30, 수 11:30–12:30 60+), the five-question FAQ with matching `FAQPage` schema, canonical / OG / twitter metadata, the RSS alternate and the 칼럼 footer link; the `chrome_annotation` artifacts of the 11-18 Drive edit are gone.
- Two links that work as relative paths on Netlify are absolute to `https://eltango.netlify.app` because this host has no such routes (`/oneday` 404, `/columns/` 308 to a missing page): the FAQ note's 원데이 link and the footer 칼럼 link. All seven 원데이 CTAs point at `https://eltango.netlify.app/oneday`.
- The file is self-contained. Its non-embedded references are external booking, place, café, Instagram, YouTube and 칼럼 links. No application configuration changed.
- The page's canonical and `og:url` name `https://eltango.netlify.app/`, so this copy is deliberately not the indexed one — decide with the director before changing that.
- Production `/intro.html` answers 200 `text/html` and its served bytes hash to the SHA-256 above; no personal mobile number in it.

## Delivered

- Korean home `/` is the warm-white editorial page: `app/warmwhite.css`, `components/warmwhite-home.tsx`, `warmwhite-nav.tsx`, `warmwhite-cta.tsx` (fixed mobile call/one-day bar), `app/[locale]/warmwhite-page.tsx`, and ten photos in `public/images/warmwhite/` including a Korean `og-cover.jpg`. Its 낮반 timetable row reads `월 10:30 – 11:30` on one line and `수 11:30 – 12:30` on the next (optional `time2` in `CLASSES`), matching `lib/school-info.ts`.
- `/en` keeps the existing screen and its `Navbar` / `MobileCTA`; only its footer contact phone changed.
- `proxy.ts`: cookie-less requests are rendered in Korean instead of being redirected to `/en` by country; `/en` is still English and `/ko` still redirects to `/`. Paths containing a dot (`/llms.txt`, `/rss.xml`) bypass the locale middleware, so no matcher change was needed.
- `app/robots.ts`: thirteen AI/search crawlers explicitly allowed.
- Phone is the safe number `0507-1404-9899` (`+82-507-1404-9899` in JSON-LD) and Instagram is `@gangnamtango` in the footer, the SNS page and structured data. No personal mobile number remains in the code.

**Patch handling:** Earlier patches shipped translation bundles and a `json-ld.tsx` that predated the i18n blog/AEO work; those were ported rather than copied. The v5 patch was authored against the current `main`, so its files applied as-is — the only repo-side change was regenerating `package-lock.json` for `remark-gfm`.

**Next step:** Run `search.google.com/test/rich-results` on one column URL (expect `Article`, `Breadcrumb`, `FAQ`) and request re-indexing of the column URLs in Search Console.

## Existing follow-ups

- `npm run lint` reports two pre-existing errors in `components/warmwhite-nav.tsx` (`<a href="/">` instead of `next/link`); fix on the next design pass rather than inside a content patch.
- English translation of the Korean home is out of scope; `/en` intentionally serves the previous page.
- The Google Forms registration migration remains pending. The current tracked registration endpoint still uses Google Apps Script; confirm the desired backend and production configuration before resuming that separate task.
