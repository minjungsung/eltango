# 수강생 전용 복습실 `/review` — 비밀번호 게이트

**Date:** 2026-12-04
**Status:** accepted

## Context

수강생 복습 영상(4분 05초 풀버전, `CDmEBFHDQo0`)을 일반인용 릴스와 분리해
**수강생에게만** 보여줄 곳이 필요했다. 유튜브에는 비밀번호 기능이 없고, '비공개'는
수강생마다 구글 계정을 초대해야 해서 운영이 무겁다. 원장님은 공식 홈페이지에
**비밀번호를 넣어야 열리는 페이지**를 원했고, 비밀번호는 `1103`(2026-12)으로 정했다.

## Decision

`/review` 를 Next.js App Router 페이지(`app/[locale]/review/page.tsx`)로 만들고,
잠금 판정은 **서버**에서 한다.

- `lib/review-room.ts` — 비밀번호(`REVIEW_PASSWORD`)·영상 목록(`REVIEW_VIDEOS`)·안내 문구를
  담은 단일 설정 파일. **서버에서만 import 한다.**
- `app/api/review/unlock/route.ts` — `POST {password}` 로 비밀번호를 비교해 맞으면
  `httpOnly` 쿠키(`eltango_review`, 30일)를 심고, `DELETE` 로 다시 잠근다.
  쿠키 값은 비밀번호 원문이 아니라 `sha256(salt:비밀번호)` 앞 32자다.
- `app/[locale]/review/page.tsx` — `cookies()` 로 잠금 여부를 읽어 잠금 화면 또는 복습실을
  서버에서 그린다(`force-dynamic`). 잠금 전에는 영상 ID가 HTML·JS 어디에도 없다.
- `components/review-lock.tsx` (클라이언트) — 입력·오류 표시 후 `router.refresh()`.
- `components/hide-on-review.tsx` — `/review` 에서만 공통 헤더·하단 원데이 바를 감춘다.
- `app/robots.ts` — 모든 봇에 `/review` disallow. 페이지 메타는 `noindex, nofollow`.
  사이트맵·네비게이션에는 넣지 않는다(주소와 비밀번호를 아는 수강생만 접속).

## Alternatives considered

- **클라이언트에서 비밀번호 비교**: 번들이 공개되므로 비밀번호와 영상 ID가 같이 새어 나간다. 기각.
- **`public/review.html` 정적 페이지 + rewrite**(`/guide`·`/link` 방식): 서버 판정이 불가능해
  잠금 전에도 영상 주소가 소스에 남는다. 기각.
- **유튜브 '일부 공개' + 재생목록 링크만**: 링크를 받은 사람이 다시 공유하면 끝. 원장님이
  비밀번호를 원해서 기각(대신 나중에 같이 쓰는 것은 가능).

## Consequences

- **비밀번호 교체** = `lib/review-room.ts` 의 `REVIEW_PASSWORD` 한 줄 수정 후 배포.
  쿠키 값이 비밀번호에서 파생되므로, 바꾸면 이미 풀었던 기기도 자동으로 다시 잠긴다.
- **영상 추가** = `REVIEW_VIDEOS` 배열 맨 위에 한 칸 추가(유튜브 ID·배지·제목·포인트 3줄).
- 4자리 비밀번호는 추측 가능하다. 다만 이 화면의 목적은 '링크가 밖으로 도는 것'을 막는
  것이고, 영상은 여전히 유튜브 '일부 공개'로 호스팅된다. 유출이 의심되면 비밀번호를
  바꾸고 유튜브 영상 ID를 새로 올려 교체한다.
- `/en/review` 도 같은 한국어 화면을 보여 준다(수강생은 한국어 사용자). 공개 페이지가
  아니므로 `messages/*.json` 번역 번들은 건드리지 않았다.
