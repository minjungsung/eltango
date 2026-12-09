# /rental 대관일정표 — 시트 백엔드

강사님이 로그인 없이 `/rental`에서 직접 대관·개인레슨을 등록·삭제하고, 그 내용이 원장님
구글 시트에 그대로 쌓이는 구조다. 서버비는 0원(Vercel 함수 + Apps Script 무료 할당량).

```
public/rental.html  ──fetch──▶  app/api/rental/route.ts  ──▶  Apps Script 웹앱  ──▶  구글 시트
   (화면)                        (CORS 가림)                   (겹침 검사)                   「엘땅고 A·B홀 대관일정표 DB」
```

## 구성 요소

| 무엇 | 어디 |
| --- | --- |
| 일정 DB 시트 | 「엘땅고 A·B홀 대관일정표 DB」 `bookings` 탭 — id · date · hall · start · end · instructor · note · created_at |
| 시트 ID | `1PnijnHoYHOPa45bhjpjevI4izCbDTrdo0IIGZZUcUvc` |
| Apps Script 프로젝트 | 「엘땅고 대관일정표 DB」 (원장님 계정 fishlove0419@gmail.com 소유, 시트와 같은 계정) |
| 웹앱 배포 | 실행 주체 `나`, 액세스 `모든 사용자`, URL `https://script.google.com/macros/s/AKfycbxRLUAAeMB5eO8h6NffWnjCwRjn3xzFFaFg1R8YxI9uEdnwAhjBcsbtlUZoTc38UsnYQw/exec` |
| 사이트 라우트 | `app/api/rental/route.ts` — GET(목록) · POST(등록) · DELETE(삭제). 기본 URL은 이 파일에 있고 `RENTAL_SCRIPT_URL` 환경변수로 덮어쓸 수 있다 |
| 화면 | `public/rental.html` (noindex, rewrite `/rental`) |

## 비밀번호

**비밀번호 없음 — 링크를 아는 사람은 등록·삭제 가능.**

- 2026-12-09 원장님 지시(“강력한 암호 필요없어. 사실 아예 비번 필요없어”)로 4자리 비밀번호를
  화면·API·Apps Script 세 곳에서 모두 없앴다. `password`가 본문에 와도 무시한다.
- 그래서 화면에 남은 localStorage는 강사 선택 `rental_instructor` 하나뿐이다(등록 모달 기본 강사).
- 비밀번호를 다시 넣으려면 Apps Script `doPost`에 검증을 되살리고 바로 그 전에 `CONFIG.password`를
  넣은 뒤 **배포 관리 → 수정 → 새 버전 → 배포**(기존 URL 유지), 화면·라우트도 함께 되돌린다.

## 겹침 검사

**정규 수업 겹침 차단은 없다**(2026-12-09 원장님 지시로 `REGULAR_CLASSES` 검사 제거) — 막는 것은
**같은 날·같은 홀**에 이미 등록된 대관·개인레슨과 시간이 겹치는 경우뿐이다(`409 OVERLAP`).

## 달이 바뀔 때

1. `lib/timetable.ts` · `public/images/schedule.png` — 홈·llms (기존 루틴)
2. `public/rental.html`의 `DATA_MONTH` — 대관일정표 화면(정규 수업은 표시하지 않는다)

시트의 `bookings`는 손대지 않는다(지난 달 행은 남겨 두어도 화면은 그 달만 그린다).

## 화면 두 가지 (2026-12-09 추가)

`/rental` 상단 탭으로 `📅 대관 달력`(`/rental`)과 `💰 월별 정산표`(`/rental#settlement`)를 오간다.

- **달력** — 날짜 칸에는 **대관·개인레슨만** 파스텔 칩(`17:00 태봉` · A홀 골드 / B홀 세이지)으로 최대 3개, 넘치면 `+N`.
  정규 수업은 화면 어디에도 그리지 않는다.
- **일별 시간표** — 날짜를 고르면 A홀·B홀 두 칸에 `대관 가능`·등록 일정 블록을 **시간 순서대로 위에서 아래로 쌓는다**.
  2026-12-09 원장님 지시(“시간 칸 길 필요 없는 거 같아”)로 **왼쪽 시간 눈금(10~23)과 시간 비례 높이를 없앴다** —
  블록 안에 시간 범위가 글자로 들어가고, 페이지가 눈에 띄게 짧다.
- **정산표** — 그 달 `GET /api/rental?month=YYYY-MM` 결과로 강사별 건수·총 시간·정산 금액을 계산한다.
  화면 맨 위 `SETTLE_EXCLUDE = ['피쉬','태봉','외부대관']` 한 곳에 적힌 강사는 정산에서 빼고 나머지만 합산한다
  (달력 칩·일별 시간표에는 그대로 표시). **1시간 15,000원**, 분 단위 비례(`Math.round(분/60*15000)`).
  강사 행을 누르면 상세 내역이 펼쳐진다. 화면은 **표가 먼저, 그 아래에 요약 카드** — 맨 마지막이 가장 큰 `총 정산 금액`이다.

화면은 달 단위로 `GET /api/rental?month=` 를 호출해 `MONTHS` 에 캐시한다(달 이동·주간 스트립이 달을 걸칠 때만 추가 호출).

## API 계약

- `GET /api/rental[?month=YYYY-MM]` → `{ ok, items:[{id,date,hall,start,end,instructor,note,created_at}], count }`
- `POST /api/rental` `{ date, hall, start, end, instructor, note }` → `{ ok, item }`
  - 400 `INVALID_*`·`OUT_OF_HOURS`, 409 `OVERLAP`(+`conflict`, `message`)
- `POST /api/rental` `{ action:"addMany", items:[{date,hall,start,end,instructor,note}] }` → `{ ok, added:[...], skipped:[{date,reason,message}], count }`
  - 겹치는 항목만 건너뛰고 사유를 돌려준다(기존 일정과의 겹침, 같은 배치 안 항목끼리의 겹침 모두). 한 번에 60건까지.
- `POST /api/rental` `{ action:"update", id, date, hall, start, end, instructor, note }` → `{ ok, item }`
  - 같은 id 행을 덮어쓴다. 겹침 검사는 자기 자신을 제외. 없는 id면 404 `NOT_FOUND`.
- `DELETE /api/rental` `{ id }` → `{ ok, deleted }` — 404 `NOT_FOUND`
- 502 `TIMEOUT`·`NETWORK_ERROR` — 구글 쪽 응답 없음. 화면은 기본 일정으로 넘어가고 등록을 막는다.

## 주의

- Apps Script 웹앱은 POST에 302 리다이렉트로 답한다. 브라우저에서 직접 부르면 CORS 때문에
  응답을 못 읽으므로 **반드시 서버 라우트를 거친다**.
- 웹앱 응답이 늦어지면(콜드 스타트) 사이트는 12초에서 끊는다(`TIMEOUT_MS`).
- 시트를 새로 만들면 `CONFIG.spreadsheetId`·`SHEET_NAME`과 `app/api/rental/route.ts`의 기본 URL을
  함께 바꾼다(또는 Vercel 환경변수 `RENTAL_SCRIPT_URL`만 바꾼다).
