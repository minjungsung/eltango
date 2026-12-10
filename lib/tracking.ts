/**
 * 전환·체류 추적의 단일 출구 — 한 번 부르면 Meta Pixel 과 GA4 로 같이 나간다.
 *
 * 왜 한 곳에 모았나:
 * - 같은 클릭을 두 컴포넌트가 각자 잡으면 이벤트가 두 번 나가고, 한쪽만 고치면 두 리포트가 어긋난다.
 * - 클릭 판정은 `lib/meta-pixel.ts` 의 `metaConversionForLink` 한 함수가 이미 하고 있으므로,
 *   여기서는 그 결과를 GA4 이름으로 바꿔 나란히 보내기만 한다.
 */

import {
  type MetaConversion,
  trackMetaCustomEvent,
  trackMetaEvent,
} from "@/lib/meta-pixel";
import { type GaEventParams, ga4NameFor, trackGaEvent } from "@/lib/ga4";

/** 전환 링크 클릭 하나를 메타·GA4 양쪽에 보낸다. */
export function sendConversion(conversion: MetaConversion, source?: string): void {
  const params = source ? { ...conversion.params, source } : conversion.params;

  trackMetaEvent(conversion.event, params);
  trackGaEvent(ga4NameFor(conversion.event), {
    ...params,
    meta_event: conversion.event,
  });
}

/** 체류·스크롤 이벤트 이름. 메타 표준 목록에 없어 `trackCustom` 으로 나간다. */
export type EngagementEvent = "engaged_30s" | "scroll_50" | "scroll_80";

const ENGAGEMENT_GA_NAME: Record<EngagementEvent, string> = {
  engaged_30s: "engaged_30s",
  scroll_50: "scroll_50",
  scroll_80: "scroll_80",
};

/** 체류·스크롤을 메타(`trackCustom`)·GA4 양쪽에 보낸다. */
export function sendEngagement(
  event: EngagementEvent,
  params?: GaEventParams & { source?: string },
): void {
  const body = { ...(params ?? {}) } as Record<string, string | number | boolean>;

  trackMetaCustomEvent(event, body);
  trackGaEvent(ENGAGEMENT_GA_NAME[event], {
    ...body,
    meta_event: event,
  });
}

/**
 * 화면 전환(앱 라우터) 페이지뷰를 GA4 에 보낸다(메타 PageView 는 `components/meta-pixel.tsx` 가 보낸다).
 *
 * 문서를 새로 여는 첫 화면은 gtag.js 가 스스로 `page_view` 1건을 보내므로 여기서 부르지 않는다
 * (GA4 향상된 측정의 '페이지 조회'가 잠겨 있어 `send_page_view:false` 로도 막히지 않는다).
 * 부르는 곳은 `components/ga4.tsx` 의 화면 전환 효과 한 곳뿐이다.
 */
export function sendGaPageView(path: string, source?: string): void {
  trackGaEvent("page_view", {
    page_path: path,
    page_location:
      typeof window === "undefined" ? path : window.location.href,
    page_title: typeof document === "undefined" ? "" : document.title,
    ...(source ? { source } : {}),
  });
}

/**
 * 수강생 전용 복습실 — 비밀번호로 잠긴 내부 화면이라 광고·분석 집계에서 뺀다.
 * `/review` 는 로케일 없이(/review), 또는 /ko/review·/en/review 로도 열린다.
 */
const REVIEW_PATH = /(^|\/)review(\/|$)/;

/** 이 경로를 집계할지. `/review` 계열이면 false. */
export function isTrackedPath(pathname: string | null | undefined): boolean {
  if (!pathname) return true;
  return !REVIEW_PATH.test(pathname);
}
