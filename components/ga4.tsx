"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GA4_ENABLED, GA4_ID, flushGaQueue, readSourceParam } from "@/lib/ga4";
import { isTrackedPath, sendGaPageView } from "@/lib/tracking";

/**
 * GA4(구글 애널리틱스 4) — `NEXT_PUBLIC_GA_ID` 우선, 비어 있으면 기본값 `G-0GSVQHS3YE`.
 *
 * 1) gtag.js 로드 + `config` (`send_page_view: false` — 아래에서 직접 보내 중복을 막는다)
 * 2) 앱 라우터 화면 전환마다 `page_view` (첫 진입 포함). `?source=` 가 있으면 함께 싣는다
 * 3) `/review`(수강생 복습실)는 메타 픽셀과 같은 규칙으로 page_view 를 보내지 않는다
 *
 * 클릭 전환·체류·스크롤은 `components/conversion-tracker.tsx` 가 메타 픽셀과 함께 보낸다.
 */
export function Ga4() {
  const pathname = usePathname();
  // 같은 주소를 두 번 세지 않기 위한 마지막 전송 키(경로 + 쿼리). StrictMode 이중 실행도 막힌다.
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    if (!GA4_ENABLED) return;
    if (!isTrackedPath(pathname)) return;

    const path = pathname || "/";
    const key = path + (typeof window === "undefined" ? "" : window.location.search);
    if (lastSent.current === key) return;
    lastSent.current = key;

    sendGaPageView(path, readSourceParam());
  }, [pathname]);

  if (!GA4_ENABLED) return null;

  return (
    <Script id="ga4-gtag" strategy="afterInteractive" onReady={flushGaQueue}>
      {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('js',new Date());
gtag('config','${GA4_ID}',{send_page_view:false});`}
    </Script>
  );
}
