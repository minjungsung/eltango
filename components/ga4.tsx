"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA4_ENABLED, GA4_ID, flushGaQueue, readSourceParam } from "@/lib/ga4";
import { isTrackedPath, sendGaPageView } from "@/lib/tracking";

/**
 * GA4(구글 애널리틱스 4) — `NEXT_PUBLIC_GA_ID` 우선, 비어 있으면 기본값 `G-0GSVQHS3YE`.
 *
 * 1) gtag.js 로드 + `config`
 * 2) 문서를 새로 열 때의 `page_view` 1건은 gtag.js 가 스스로 보낸다.
 *    GA4 데이터 스트림(16518774047)의 향상된 측정 '페이지 조회'가 잠겨 있어(끌 수 없음)
 *    `send_page_view:false` 로도 그 자동 1건은 막히지 않는다 — 2026-12-10 로컬 실측.
 *    → 그래서 태그를 처음 싣는 화면에는 우리가 page_view 를 보내지 않는다(보내면 한 번에 2건).
 * 3) 앱 라우터 화면 전환은 문서를 새로 받지 않으므로 그때만 우리가 `page_view` 1건을 보낸다
 *    (향상된 측정의 '브라우저 방문 기록을 토대로 한 페이지 변경사항'은 꺼져 있어 겹치지 않는다).
 * 4) `/review`(수강생 복습실)는 태그 자체를 싣지 않는다 — 자동 page_view 까지 0건으로 둔다.
 *
 * 클릭 전환·체류·스크롤은 `components/conversion-tracker.tsx` 가 메타 픽셀과 함께 보낸다.
 */
export function Ga4() {
  const pathname = usePathname();
  // 같은 화면을 두 번 세지 않기 위한 마지막 집계 키(경로 + 쿼리). StrictMode 이중 실행도 막힌다.
  const countedRef = useRef<string | null>(null);
  // 태그를 화면에 실은 적이 있는지 — 처음 싣는 화면은 gtag.js 의 자동 page_view 가 센다.
  const tagMountedRef = useRef(false);
  const tracked = isTrackedPath(pathname);

  useEffect(() => {
    if (!GA4_ENABLED) return;

    const path = pathname || "/";
    const key = path + (typeof window === "undefined" ? "" : window.location.search);
    if (countedRef.current === key) return;
    countedRef.current = key;

    // 이 화면에서 태그를 처음 싣는다면, gtag.js 가 config 를 처리하며 page_view 1건을 이미 보낸다.
    const coveredByTag = !tagMountedRef.current;
    if (tracked) tagMountedRef.current = true;
    if (coveredByTag || !tracked) return;

    sendGaPageView(path, readSourceParam());
  }, [pathname, tracked]);

  if (!GA4_ENABLED) return null;
  // 복습실(/review)은 집계 대상이 아니라 태그를 싣지 않는다(자동 page_view 도 나가지 않는다).
  if (!tracked) return null;

  return (
    <>
      {/* 1) gtag 함수·설정을 먼저 깔아 둔다(이후 이벤트는 dataLayer 에 쌓였다가 gtag.js 가 읽는다).
          이 컴포넌트가 다시 붙어도 config 가 두 번 처리되어 page_view 가 늘지 않게 한 번만 실행한다. */}
      <Script id="ga4-gtag" strategy="afterInteractive">
        {`if(!window.__eltangoGaInit){window.__eltangoGaInit=1;
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
window.gtag('js',new Date());
window.gtag('config','${GA4_ID}',{send_page_view:false});}`}
      </Script>
      {/* 2) gtag.js 본체 — dataLayer 에 쌓인 명령을 실제로 구글에 보낸다. */}
      <Script
        id="ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
        onReady={flushGaQueue}
      />
    </>
  );
}
