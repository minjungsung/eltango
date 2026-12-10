# GA4 `page_view` — 문서 첫 화면은 gtag.js 자동 1건에 맡긴다

**Date:** 2026-12-10
**Status:** accepted

## Context

PR #196 으로 GA4 `G-0GSVQHS3YE` 를 심은 뒤, GA4 실시간 보고서에서 페이지를 한 번 열 때마다
`page_view` 가 **2건**(자동 1 + 사이트가 보낸 1)으로 잡혔다.

원인은 사이트 코드가 아니라 GA4 쪽 설정이었다. 데이터 스트림 `16518774047` 의 향상된 측정
'페이지 조회'가 **잠겨 있어(관리 화면에서 끌 수 없음)** gtag.js 가 `gtag('config', ...)` 를
처리할 때 `page_view` 1건을 스스로 보낸다. 로컬 실측 결과:

- `config` 에 `send_page_view:false` 를 넣어도 자동 1건은 그대로 나간다(현재 코드가 이미 그렇게 하고 있었다).
- `gtag('set', {source})` 같은 config 파라미터도 그 자동 1건에는 실리지 않는다.
- config 를 gtag.js 로드 **뒤**에 보내도 결과는 같다.

즉 태그를 싣는 한 문서당 1건은 막을 수 없다. 막을 수 있는 것은 **우리가 보내는 1건**뿐이다.

## Decision

- **문서 첫 화면의 `page_view` 는 gtag.js 자동 1건만 쓴다.** `components/ga4.tsx` 는 첫 화면에서
  `sendGaPageView` 를 부르지 않고, **앱 라우터 화면 전환에만** 1건 보낸다(향상된 측정의
  '브라우저 방문 기록을 토대로 한 페이지 변경사항'은 꺼져 있어 화면 전환에는 자동 1건이 없다).
- **`/review`(수강생 복습실)는 태그 자체를 싣지 않는다.** 그래야 자동 `page_view` 까지 0건이 된다
  (전에는 수동 전송만 막혀 있어 자동 1건이 남았다).
- **`public/eltango-track.js`**(`/guide`·`/link` 정적 페이지)도 같은 규칙 — GA4 `page_view` 는
  gtag.js 자동 1건, 이 파일은 메타 픽셀 `PageView` 만 보낸다.
- 컴포넌트가 다시 붙을 때 `config` 가 두 번 처리되어 자동 `page_view` 가 늘지 않게
  인라인 스크립트는 `window.__eltangoGaInit` 로 한 번만 실행한다.

## Alternatives considered

- **수동 `page_view` 를 남기고 자동 1건을 끄기** — `send_page_view:false`·config 시점·`gtag('set')`
  어느 것으로도 막히지 않는다(위 실측). 기각.
- **`/review` 에도 태그를 그대로 두기** — 복습실이 집계에 섞이고 `page_view` 가 1건 남는다. 기각.
- **자동 1건에 `source` 를 얹기** — config·`set` 파라미터가 자동 1건에 실리지 않는다. 대신
  `page_location` 에 `?source=threads` 가 그대로 남고, 모든 전환 이벤트에는 `source` 가 실린다.

## Consequences

- 트래픽·유입 분석은 `page_view` 1건 기준으로 다시 맞춰진다(로드 1회 = 1건, 화면 전환 1회 = 1건).
- 첫 화면 `page_view` 에는 `source` **이벤트 파라미터**가 없다. `source` 로 page_view 를 필터링하려면
  GA4 관리 > 맞춤 정의에서 `source` 쿼리 파라미터 차원을 등록한다(코드 변경 아님).
- GA4 향상된 측정 '페이지 조회' 잠금이 풀리면 `send_page_view:false` 가 다시 먹으므로
  그때는 첫 화면 전송을 되살려야 한다 — `components/ga4.tsx` 주석에 조건을 적어 두었다.
