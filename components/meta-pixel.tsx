"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  META_PIXEL_ENABLED,
  META_PIXEL_ID,
  flushMetaQueue,
  trackMetaEvent,
} from "@/lib/meta-pixel";
import { isTrackedPath } from "@/lib/tracking";

/**
 * 메타 픽셀 (Meta Pixel · 데이터셋) — `NEXT_PUBLIC_META_PIXEL_ID` 우선, 비어 있으면 기본값 사용.
 *
 * 1) 픽셀 스크립트 로드 + `PageView`: `next/script` afterInteractive, `<noscript>` 이미지 태그 동봉
 * 2) 앱 라우터 화면 전환마다 `PageView` 재전송 (init 의 첫 PageView 는 건너뛴다)
 * 3) `/review`(수강생 복습실)는 PageView 를 보내지 않는다
 *
 * CTA 클릭(`Lead`·`InitiateCheckout`·`Contact`)과 체류·스크롤은
 * `components/conversion-tracker.tsx` 가 GA4 와 함께 한 번에 보낸다(이벤트가 두 번 나가지 않게).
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
