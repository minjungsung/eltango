# 대관일정표 저장소: Apps Script 웹앱 + 구글 시트 (2026-12-09)

## 상황

`/rental` 대관일정표를 보기만 하는 표에서, 강사님이 빈 시간을 눌러 4자리 비밀번호로 직접
등록·삭제하고 원장님 구글 시트에 실시간으로 쌓이는 표로 바꾼다. 서버비는 0원이어야 한다.

## 선택한 것

**Apps Script 웹앱(시트에 붙은 프로젝트) + `app/api/rental` 서버 프록시.**

- 저장소는 이미 등록 폼(`app/api/register`·`guide`)을 `GOOGLE_SCRIPT_URL`(Apps Script)로 보내고
  있고 서비스 계정 키는 Vercel 환경변수에 없다. 1순위(서비스 계정 직접 호출)는 그 자격증명이
  없어 불가능했다.
- Apps Script는 `SpreadsheetApp`으로 시트를 직접 읽고 쓴다. 비밀번호 검증·겹침 검사·행 추가/삭제를
  한 곳에서 처리하고 `LockService`로 동시 등록을 직렬화한다.
- 브라우저가 웹앱을 직접 부르면 CORS·302 리다이렉트 때문에 응답을 읽을 수 없어, Next 라우트가
  서버에서 대신 호출하고 오류 코드만 4xx로 옮긴다.

## 검토했지만 버린 것

1. **Vercel에 서비스 계정 키 추가** — Vercel 프로젝트 접근 권한이 없고, 공개 저장소에 키를 둘 수 없다.
2. **기존 등록용 Apps Script에 분기 추가** — 배포 한 번 잘못되면 실제 수강신청이 멈춘다.
3. **브라우저에서 Apps Script 직접 호출(JSONP·no-cors)** — 삭제·겹침 오류를 화면에 보여 줄 수 없다.

## 결과·비용

- 시트: 「엘땅고 A·B홀 대관일정표 DB」(`bookings` 탭). 원장님이 열어 강사 등록 현황을 직접 본다.
- 비밀번호(4자리)는 Apps Script `CONFIG.password`에만 둔다 — 공개 저장소·화면·시트에 값이 없다.
- 정규 수업 겹침 검사는 `REGULAR_CLASSES`(Apps Script)와 화면의 `WEEK` 두 곳을 같은 값으로 유지한다.
  달이 바뀌면 `lib/timetable.ts`·`WEEK`·`REGULAR_CLASSES` 셋을 함께 고친다(`.agent/RENTAL-BACKEND.md`).
- 무료 할당량: Apps Script 하루 실행 시간(90분)·URL Fetch 2만 회, Vercel 함수 호출 — 강사 10명 규모에서
  문제되지 않는다.

## 되돌리기

`public/rental.html`의 fetch와 등록 UI를 빼고 이전 고정 배열로 돌리면 화면은 예전과 같아진다.
시트·웹앱은 그대로 남고 사이트만 읽지 않는다(데이터 손실 없음).
