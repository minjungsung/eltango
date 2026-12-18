/**
 * GA4(구글 애널리틱스 4) 연동 — 측정 ID 하나로 켜지고, 환경변수로 바꿀 수 있다.
 *
 * - `NEXT_PUBLIC_GA_ID` 가 있으면 그 값을, 비어 있으면 기본값 `G-0GSVQHS3YE` 를 쓴다.
 * - 형식(`G-XXXXXXXXXX`)이 어긋나면 조용히 끈다. 잘못 심는 것보다 끄는 편이 안전하다.
 * - 문서를 새로 열 때의 `page_view` 1건은 gtag.js 가 스스로 보낸다(향상된 측정의 '페이지 조회'가
 *   잠겨 있어 `send_page_view:false` 로도 막히지 않는다). 우리가 직접 보내는 것은 앱 라우터
 *   화면 전환뿐이다 — `components/ga4.tsx` 주석 참고.
 *
 * 화면에 스크립트를 붙이는 일은 `components/ga4.tsx` 가 하고,
 * 클릭 전환·체류·스크롤을 한 곳에서 양쪽(Meta Pixel·GA4)으로 보내는 일은
 * `lib/tracking.ts` 가 한다. 이 파일은 "GA4 에 무엇을 어떤 이름으로 보낼지"만 정의한다.
 */

/** GA4 로 넘기는 파라미터(문자열·숫자·불리언만). */
export type GaEventParams = Record<string, string | number | boolean>;

type QueuedGaEvent = { name: string; params?: GaEventParams };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    /** gtag 함수·설정을 한 번만 깔기 위한 표시(컴포넌트가 다시 붙어도 config 가 두 번 처리되지 않게). */
    __eltangoGaInit?: number;
    /** gtag 스크립트가 도착하기 전에 발생한 이벤트를 잠시 쌓아 두는 자리. */
    __eltangoGaQueue?: QueuedGaEvent[];
    /** 위 큐를 한 번만 밀어 보기 위한 타이머 핸들. */
    __eltangoGaFlushTimer?: ReturnType<typeof setTimeout>;
  }
}

/**
 * 엘땅고 강남본점 GA4 속성. Vercel 환경변수 `NEXT_PUBLIC_GA_ID` 가 비어 있을 때 쓰는 값이라
 * 환경변수를 넣지 않아도 추적이 시작된다. 속성을 바꾸려면 환경변수만 갈아 끼우면 된다.
 */
const DEFAULT_GA4_ID = "G-0GSVQHS3YE";

/** 측정 ID는 `G-` + 영문 대문자·숫자 10자리 형식. 어긋나면 빈 문자열(추적 끔). */
function normalizeGaId(raw: string): string {
  const value = raw.trim();
  if (!value) return "";
  if (!/^G-[A-Z0-9]{6,20}$/i.test(value)) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[ga4] NEXT_PUBLIC_GA_ID 가 GA4 측정 ID 형식이 아니라 추적을 끕니다: "${value}"`,
      );
    }
    return "";
  }
  return value.toUpperCase();
}

// NEXT_PUBLIC_ 값은 빌드 때 문자열로 치환되므로 반드시 이 형태로 읽는다.
const ENV_GA_ID = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();

/** 이 값이 환경변수에서 왔는지 기본값인지 — 디버깅·보고용. */
export const GA4_ID_SOURCE: "env" | "default" = ENV_GA_ID ? "env" : "default";

export const GA4_ID = normalizeGaId(ENV_GA_ID || DEFAULT_GA4_ID);

/** GA4 를 실제로 심을지 여부. false 면 스크립트·이벤트가 전부 없다. */
export const GA4_ENABLED = GA4_ID.length > 0;

/**
 * 유입 구분자 — 시트 E열(`guide (blog-<slug>)`)·광고에서 쓰는 짧은 값만 받는다.
 * 서버(`normalizeSource`)·public/guide.html 과 같은 규칙(소문자 영숫자·하이픈·밑줄, 64자)으로
 * 맞춰, 한쪽에서만 버려져 `(직접)`으로 떨어지는 일을 막는다. 글 슬러그가 붙은 `blog-<slug>` 도 담는다.
 */
const SOURCE_OK = /^[a-z0-9_-]{1,64}$/;
/** 같은 탭에서 화면을 옮겨 다녀도 처음 들어온 유입을 잃지 않게 보관하는 자리. */
const SOURCE_STORAGE_KEY = "eltango_source_v1";

function cleanSource(raw: string | null | undefined): string {
  const value = (raw ?? "").trim().toLowerCase();
  return SOURCE_OK.test(value) ? value : "";
}

/** `?source=` 우선, 없거나 형식 밖이면 `?utm_source=` 로 폴백. */
function pickSource(params: URLSearchParams): string {
  return cleanSource(params.get("source")) || cleanSource(params.get("utm_source"));
}

function rememberSource(value: string): void {
  try {
    window.sessionStorage.setItem(SOURCE_STORAGE_KEY, value);
  } catch {
    /* 시크릿 모드 등 저장이 막혀 있어도 이번 화면의 값은 그대로 돌려준다. */
  }
}

function storedSource(): string {
  try {
    return cleanSource(window.sessionStorage.getItem(SOURCE_STORAGE_KEY));
  } catch {
    return "";
  }
}

/**
 * 지금 주소의 유입 구분자를 읽는다(`source` → `utm_source`).
 * 주소에 값이 있으면 이 탭에 기억해 두고, 내부 이동 뒤 주소가 비어 있으면 그 값을 돌려준다.
 * 허용 형식이 아니면 빈 문자열.
 */
export function readSourceParam(search?: string): string {
  if (typeof window === "undefined") return "";
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search ?? window.location.search);
  } catch {
    return storedSource();
  }
  const fromUrl = pickSource(params);
  if (fromUrl) {
    rememberSource(fromUrl);
    return fromUrl;
  }
  return storedSource();
}

/**
 * GA4 이벤트 전송. 추적이 꺼져 있거나 브라우저가 아니면 조용히 반환한다.
 * gtag 가 아직 없으면 이벤트를 버리지 않고 모아 두었다가 `flushGaQueue()` 로 보낸다.
 */
export function trackGaEvent(name: string, params?: GaEventParams): void {
  if (typeof window === "undefined" || !GA4_ENABLED) return;

  const { gtag } = window;
  if (typeof gtag === "function") {
    try {
      gtag("event", name, params ?? {});
    } catch {
      // 분석 쪽 오류가 페이지 동작(클릭·이동)을 막지 않게 삼킨다.
    }
    return;
  }

  (window.__eltangoGaQueue ??= []).push({ name, params });

  // 스크립트가 늦게 도착하는 경우를 대비해 한 번만 다시 밀어 본다(반복 폴링하지 않는다).
  window.__eltangoGaFlushTimer ??= setTimeout(() => {
    window.__eltangoGaFlushTimer = undefined;
    flushGaQueue();
  }, 1500);
}

/** gtag 가 준비된 뒤 밀린 이벤트를 순서대로 보낸다. 아직이면 큐를 그대로 둔다. */
export function flushGaQueue(): void {
  if (typeof window === "undefined") return;
  const { gtag } = window;
  if (typeof gtag !== "function") return;

  const queued = window.__eltangoGaQueue?.splice(0) ?? [];
  for (const item of queued) {
    try {
      gtag("event", item.name, item.params ?? {});
    } catch {
      // 분석 쪽 오류가 페이지 동작을 막지 않게 삼킨다.
    }
  }
}

/**
 * 메타 표준 이벤트 이름 → GA4 이벤트 이름.
 *
 * GA4 는 자기 권장 이름(`generate_lead`·`begin_checkout`·`contact`)으로 받아야
 * '전환(키 이벤트)'로 표시하고 광고에 연결하기 쉽다. 그래서 같은 클릭을
 * 메타에는 표준 이름으로, GA4 에는 권장 이름으로 나눠 보낸다.
 * `meta_event` 파라미터를 함께 실어 두 리포트에서 같은 클릭을 맞춰 볼 수 있게 했다.
 */
const GA4_NAME_FOR_META: Record<string, string> = {
  Lead: "generate_lead",
  InitiateCheckout: "begin_checkout",
  Contact: "contact",
  ViewContent: "view_content",
  PageView: "page_view",
};

/** 메타 이벤트 이름을 GA4 이름으로 바꾼다. 표에 없으면 소문자 스네이크로 그대로 보낸다. */
export function ga4NameFor(metaEvent: string): string {
  return GA4_NAME_FOR_META[metaEvent] ?? metaEvent.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
}
