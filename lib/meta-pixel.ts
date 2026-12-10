/**
 * 메타 픽셀(Meta Pixel · 데이터셋) 연동 — 환경변수 하나로 켜고 끈다.
 *
 * - `NEXT_PUBLIC_META_PIXEL_ID` 가 있으면: 그 ID로 픽셀 스크립트를 넣고 PageView + 전환 이벤트를 보낸다.
 * - 값이 비어 있으면(환경변수 미설정): 기본값 `1755151798087402`(엘땅고 데이터셋)를 쓴다.
 * - 값이 있는데 숫자 ID 형식이 아니면: 잘못 심는 것보다 끄는 편이 안전하므로 아무것도 넣지 않는다.
 *   → 아래 함수들은 전부 즉시 반환하고 사이트 동작에 영향을 주지 않는다.
 *
 * 같은 클릭을 GA4 로도 보내는 일은 `lib/tracking.ts` 가 한 곳에서 처리한다.
 *
 * 화면에 붙이는 일은 `components/meta-pixel.tsx` 가 하고, 이 파일은
 * "무엇을 어떤 이름으로 보낼지"만 정의한다(테스트·교체가 쉬운 자리).
 */

/** 메타 표준 이벤트 이름. 임의 이름을 쏘고 싶으면 `trackMetaEvent("CustomName")`. */
export type MetaStandardEvent =
  | "PageView"
  | "ViewContent"
  | "Search"
  | "AddToCart"
  | "AddToWishlist"
  | "InitiateCheckout"
  | "AddPaymentInfo"
  | "Purchase"
  | "Lead"
  | "CompleteRegistration"
  | "Contact"
  | "CustomizeProduct"
  | "Donate"
  | "FindLocation"
  | "Schedule"
  | "StartTrial"
  | "SubmitApplication"
  | "Subscribe";

/** fbq 로 넘기는 파라미터(문자열·숫자·불리언만). */
export type MetaEventParams = Record<string, string | number | boolean>;

type QueuedMetaEvent = { event: string; params?: MetaEventParams; custom?: boolean };

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
    /** 픽셀 스크립트가 도착하기 전에 발생한 이벤트를 잠시 쌓아 두는 자리. */
    __eltangoMetaQueue?: QueuedMetaEvent[];
    /** 위 큐를 한 번만 밀어 보기 위한 타이머 핸들. */
    __eltangoMetaFlushTimer?: ReturnType<typeof setTimeout>;
  }
}

/**
 * 엘땅고 데이터셋(픽셀) ID. Vercel 환경변수 `NEXT_PUBLIC_META_PIXEL_ID` 가 비어 있을 때 쓰는 값이라
 * 환경변수를 넣지 않아도 픽셀이 켜진다. 다른 데이터셋으로 옮기려면 환경변수만 갈아 끼우면 된다.
 */
const DEFAULT_META_PIXEL_ID = "1755151798087402";

/** 메타 픽셀 ID는 숫자 15~16자리. 형식이 어긋나면 잘못 심는 것보다 끄는 편이 안전하다. */
function normalizePixelId(raw: string | undefined): string {
  const value = (raw ?? "").trim();
  if (!value) return "";
  if (!/^\d{6,20}$/.test(value)) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[meta-pixel] NEXT_PUBLIC_META_PIXEL_ID 가 숫자 ID 형식이 아니라 픽셀을 끕니다: "${value}"`,
      );
    }
    return "";
  }
  return value;
}

// NEXT_PUBLIC_ 값은 빌드 때 문자열로 치환되므로 반드시 이 형태로 읽는다.
const ENV_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();

/** 이 값이 환경변수에서 왔는지 기본값인지 — 디버깅·보고용. */
export const META_PIXEL_ID_SOURCE: "env" | "default" = ENV_PIXEL_ID ? "env" : "default";

export const META_PIXEL_ID = normalizePixelId(ENV_PIXEL_ID || DEFAULT_META_PIXEL_ID);

/** 픽셀을 실제로 심을지 여부. 이 값이 false 면 스크립트·이벤트가 전부 없다. */
export const META_PIXEL_ENABLED = META_PIXEL_ID.length > 0;

/**
 * 표준 이벤트 전송. 픽셀이 꺼져 있거나(환경변수 없음) 브라우저가 아니면 조용히 반환한다.
 * 스크립트가 아직 로드되지 않았으면 이벤트를 버리지 않고 모아 두었다가 `flushMetaQueue()` 로 보낸다.
 */
export function trackMetaEvent(event: MetaStandardEvent | string, params?: MetaEventParams): void {
  if (typeof window === "undefined" || !META_PIXEL_ENABLED) return;

  const { fbq } = window;
  if (typeof fbq === "function") {
    try {
      fbq("track", event, params ?? {});
    } catch {
      // 픽셀 쪽 오류가 페이지 동작(클릭·이동)을 막지 않게 삼킨다.
    }
    return;
  }

  (window.__eltangoMetaQueue ??= []).push({ event, params });

  // 스크립트가 늦게 도착하는 경우를 대비해 한 번만 다시 밀어 본다(반복 폴링하지 않는다).
  window.__eltangoMetaFlushTimer ??= setTimeout(() => {
    window.__eltangoMetaFlushTimer = undefined;
    flushMetaQueue();
  }, 1500);
}

/**
 * 임의(사용자 지정) 이벤트 전송 — `fbq('trackCustom', …)`.
 * 메타 표준 목록에 없는 체류·스크롤(`engaged_30s`·`scroll_50`·`scroll_80`)에 쓴다.
 */
export function trackMetaCustomEvent(event: string, params?: MetaEventParams): void {
  if (typeof window === "undefined" || !META_PIXEL_ENABLED) return;

  const { fbq } = window;
  if (typeof fbq === "function") {
    try {
      fbq("trackCustom", event, params ?? {});
    } catch {
      // 픽셀 쪽 오류가 페이지 동작(클릭·이동)을 막지 않게 삼킨다.
    }
    return;
  }

  (window.__eltangoMetaQueue ??= []).push({ event, params, custom: true });

  window.__eltangoMetaFlushTimer ??= setTimeout(() => {
    window.__eltangoMetaFlushTimer = undefined;
    flushMetaQueue();
  }, 1500);
}

/** 픽셀 스크립트가 준비된 뒤 밀린 이벤트를 순서대로 보낸다. 아직이면 큐를 그대로 둔다. */
export function flushMetaQueue(): void {
  if (typeof window === "undefined") return;
  const { fbq } = window;
  if (typeof fbq !== "function") return;

  const queued = window.__eltangoMetaQueue?.splice(0) ?? [];
  for (const item of queued) {
    try {
      fbq(item.custom ? "trackCustom" : "track", item.event, item.params ?? {});
    } catch {
      // 픽셀 쪽 오류가 페이지 동작을 막지 않게 삼킨다.
    }
  }
}

export type MetaConversion = { event: MetaStandardEvent; params: MetaEventParams };

/** 네이버 예약 상품 ID → 화면에 보이는 이름. 새 상품이 생기면 여기에만 추가한다. */
const BOOKING_ITEM_LABELS: Record<string, string> = {
  "8200234": "원데이 체험 클래스", // warmwhite-cta / warmwhite-home / warmwhite-nav
  "7711384": "초급 정규반", // warmwhite-home 수강료 안내의 네이버 예약
};

/**
 * CTA 링크 하나를 메타 표준 이벤트로 바꾼다. 해당 없으면 null(전송 안 함).
 *
 * 화면마다 onClick 을 붙이지 않고 `components/meta-pixel.tsx` 가 문서 클릭 한 곳에서
 * 모든 `<a href>` 를 이 함수로 판정한다 → 홈·블로그·영문·새 페이지까지 자동으로 덮인다.
 */
export function metaConversionForLink(rawHref: string | null | undefined): MetaConversion | null {
  const href = (rawHref ?? "").trim();
  if (!href || href.startsWith("#")) return null;

  // 전화 상담 (tel:0507-1404-9899)
  if (href.toLowerCase().startsWith("tel:")) {
    return {
      event: "Contact",
      params: { content_name: "전화 상담", content_category: "contact", contact_method: "phone" },
    };
  }

  let url: URL;
  try {
    // 상대 경로(/guide 등)는 자사 도메인 기준으로 해석한다. 외부가 아니면 아래 어디에도 안 걸린다.
    url = new URL(href, "https://eltango.vercel.app");
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  // 모바일 도메인(m.booking.naver.com)도 같은 사이트로 본다.
  const site = host.replace(/^m\./, "");
  const path = url.pathname;

  // 네이버 예약 — 원데이 / 정규반 신청(결제 페이지로 넘어가는 클릭)
  if (site === "booking.naver.com") {
    const itemId = path.match(/\/items\/(\d+)/)?.[1] ?? "";
    const params: MetaEventParams = {
      content_name: BOOKING_ITEM_LABELS[itemId] ?? "네이버 예약",
      content_category: "naver_booking",
    };
    if (itemId) params.content_ids = itemId;
    return { event: "InitiateCheckout", params };
  }

  // 네이버 톡톡 빠른 문의
  if (host === "talk.naver.com") {
    return {
      event: "Contact",
      params: {
        content_name: "네이버 톡톡 상담",
        content_category: "contact",
        contact_method: "naver_talktalk",
      },
    };
  }

  // 카카오톡 오픈채팅 상담
  if (host === "open.kakao.com") {
    return {
      event: "Contact",
      params: {
        content_name: "카카오톡 상담",
        content_category: "contact",
        contact_method: "kakao_openchat",
      },
    };
  }

  // 신청서(구글 폼) — 시니어 상담 신청 · 초급반 수강 신청
  if (host === "forms.gle" || (host === "docs.google.com" && path.startsWith("/forms"))) {
    return {
      event: "Lead",
      params: { content_name: "수강 신청서", content_category: "application_form", form_host: host },
    };
  }

  // 크루즈 인텐시브 등록 페이지(외부)
  if (host === "dulcenaleo.com") {
    return {
      event: "Lead",
      params: {
        content_name: "크루즈 인텐시브 신청",
        content_category: "application_form",
        form_host: host,
      },
    };
  }

  // 지도·플레이스·SNS 링크는 광고 전환 신호로 쓰지 않는다.
  return null;
}
