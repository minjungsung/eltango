"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  META_PIXEL_ENABLED,
  META_PIXEL_ID,
  flushMetaQueue,
  metaConversionForLink,
  trackMetaEvent,
} from "@/lib/meta-pixel";

/**
 * 수강생 전용 복습실 — 비밀번호로 잠긴 내부 화면이라 광고 픽셀 집계에서 뺀다.
 * `/review` 는 로케일 없이(/review), 또는 /ko/review·/en/review 로도 열린다.
 * (스크립트는 레이아웃에 한 번만 실리므로, 여기서는 PageView 만 건너뛴다)
 */
const REVIEW_PATH = /(^|\/)review(\/|$)/;

function isTrackedPath(pathname: string | null): boolean {
  if (!pathname) return true;
  return !REVIEW_PATH.test(pathname);
}

/**
 * 메타 픽셀 (Meta Pixel · 데이터셋) — `NEXT_PUBLIC_META_PIXEL_ID` 가 있을 때만 동작한다.
 *
 * 1) 픽셀 스크립트 로드 + `PageView`: `next/script` afterInteractive, `<noscript>` 이미지 태그 동봉
 * 2) 앱 라우터 화면 전환마다 `PageView` 재전송 (init 의 첫 PageView 는 건너뛴다)
 * 3) 신청·예약·문의 CTA 클릭 → `Lead` / `InitiateCheckout` / `Contact`
 *    (문서 클릭 위임이라 홈·블로그·영문·새 페이지 어디에 CTA 를 추가해도 자동으로 잡힌다)
 *
 * 픽셀 ID 가 비어 있으면 이 컴포넌트는 아무것도 렌더하지 않고, 각 훅도 즉시 반환한다.
 */
export function MetaPixel() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // 앱 라우터는 화면을 바꿔도 문서를 새로 받지 않으므로, 경로가 바뀔 때 PageView 를 직접 쏜다.
  useEffect(() => {
    if (!META_PIXEL_ENABLED) return;
    if (isFirstRender.current) {
      // 최초 진입은 픽셀 스크립트의 fbq('track','PageView') 가 이미 보냈다.
      isFirstRender.current = false;
      return;
    }
    if (!isTrackedPath(pathname)) return;
    trackMetaEvent("PageView");
  }, [pathname]);

  // CTA 클릭 추적: 캡처 단계에서 문서 한 곳이 모든 링크를 판정한다.
  // (target=_blank 이동·tel: 앱 호출도 클릭 시점에 전송되므로 유실되지 않는다)
  useEffect(() => {
    if (!META_PIXEL_ENABLED) return;

    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!anchor) return;
      const conversion = metaConversionForLink(anchor.getAttribute("href"));
      if (!conversion) return;
      trackMetaEvent(conversion.event, conversion.params);
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  if (!META_PIXEL_ENABLED) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive" onReady={flushMetaQueue}>
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
if(location.pathname.split('/').indexOf('review')===-1){fbq('track','PageView');}`}
      </Script>
      <noscript>
        {/* 자바스크립트가 꺼진 방문자의 PageView 1회 (메타 공식 안내 방식) */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
