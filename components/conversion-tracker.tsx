"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { metaConversionForLink } from "@/lib/meta-pixel";
import { readSourceParam } from "@/lib/ga4";
import { isTrackedPath, sendConversion, sendEngagement } from "@/lib/tracking";

/**
 * 전환 퍼널 추적 — 클릭 · 체류 · 스크롤을 **한 곳에서** Meta Pixel 과 GA4 로 함께 보낸다.
 *
 * 1) 클릭: 문서 클릭 위임(capture)으로 모든 `<a href>` 를 `metaConversionForLink` 한 함수가 판정한다
 *    — 전화(tel:)·카톡·톡톡·네이버 예약·구글 폼 → `Contact` / `InitiateCheckout` / `Lead`
 *    (target=_blank 이동·전화 앱 호출도 클릭 시점에 보내므로 유실되지 않는다)
 * 2) 스크롤: 페이지의 50%·80%를 처음 지날 때 한 번씩 `scroll_50`·`scroll_80`
 * 3) 체류: 30초 이상 화면을 보고 있으면 한 번 `engaged_30s` (탭이 가려진 시간은 세지 않는다)
 *
 * `/review`(수강생 복습실)에서는 아무것도 보내지 않는다. 화면을 옮기면 스크롤·체류 기준을 다시 잡는다.
 */
export function ConversionTracker() {
  const pathname = usePathname();

  // 1) 클릭 전환 — 경로와 무관하게 문서 한 곳에서 잡는다.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!isTrackedPath(window.location.pathname)) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!anchor) return;
      const conversion = metaConversionForLink(anchor.getAttribute("href"));
      if (!conversion) return;
      sendConversion(conversion, readSourceParam() || undefined);
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  // 2)·3) 스크롤·체류 — 화면이 바뀔 때마다 새로 센다.
  useEffect(() => {
    if (!isTrackedPath(pathname)) return;

    const source = readSourceParam() || undefined;

    // 체류 30초 — 창이 가려진 동안은 흐르지 않게 누적해서 잰다.
    let visibleMs = 0;
    let lastTick = Date.now();
    let engagedTimer: ReturnType<typeof setInterval> | undefined;
    let engagedSent = false;

    function stopEngaged() {
      if (engagedTimer) clearInterval(engagedTimer);
      engagedTimer = undefined;
    }

    function flushTick() {
      const now = Date.now();
      if (document.visibilityState === "visible") visibleMs += now - lastTick;
      lastTick = now;
      if (!engagedSent && visibleMs >= 30_000) {
        engagedSent = true;
        sendEngagement("engaged_30s", { seconds: 30, ...(source ? { source } : {}) });
        stopEngaged();
      }
    }

    engagedTimer = setInterval(flushTick, 1000);
    // 탭을 다시 열었을 때 가려진 시간이 한 번에 더해지지 않도록 경계마다 한 번 정산한다.
    document.addEventListener("visibilitychange", flushTick);

    // 스크롤 50%·80% — 문서 높이가 바뀌어도 다시 재고, 각 지점은 한 번만 센다.
    const sent = new Set<number>();
    let queued = false;

    function checkScroll() {
      queued = false;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return; // 한 화면에 다 들어오는 페이지는 스크롤 이벤트가 없다.
      const percent = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      for (const mark of [50, 80]) {
        if (percent >= mark && !sent.has(mark)) {
          sent.add(mark);
          sendEngagement(`scroll_${mark}` as "scroll_50" | "scroll_80", {
            percent: mark,
            ...(source ? { source } : {}),
          });
        }
      }
      if (sent.size === 2) {
        window.removeEventListener("scroll", onScroll);
      }
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(checkScroll);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    // 화면을 열자마자 이미 50% 아래에 있는 경우(짧은 페이지·앵커 이동)도 한 번 재 본다.
    window.requestAnimationFrame(checkScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", flushTick);
      stopEngaged();
    };
  }, [pathname]);

  return null;
}
