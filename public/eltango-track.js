/* ============================================================================
   엘땅고 강남본점 — 정적 랜딩 페이지(/guide · /link) 유입·전환 집계
   GA4 G-0GSVQHS3YE + Meta Pixel 1755151798087402
   (앱 쪽 기본값 lib/ga4.ts · lib/meta-pixel.ts 와 같은 ID. 환경변수로 바꾼 경우 이 파일도 같이 고친다.)

   쓰는 곳: public/guide.html, public/link.html — <head> 에서
     <script src="/eltango-track.js" defer></script>
   체류·스크롤까지 재려면 그 앞에 <script>window.ELTANGO_ENGAGE = true;</script> 한 줄을 둔다.

   보내는 이벤트
     page_view        메타 픽셀 PageView (?source= 를 함께 싣는다).
                      GA4 page_view 는 gtag.js 가 config 처리 때 문서당 1건 스스로 보낸다
                      (향상된 측정 '페이지 조회'가 잠겨 있어 send_page_view:false 로도 막히지 않는다).
     Lead             무료 PDF 신청 폼 성공 · 구글 폼/외부 신청 링크 클릭
     InitiateCheckout 네이버 예약(원데이·정규반) 클릭
     Contact          전화(tel:) · 카카오톡 · 네이버 톡톡 클릭
     engaged_30s      30초 이상 화면을 봄(탭이 가려진 시간은 빼고)        ← ELTANGO_ENGAGE
     scroll_50/80     페이지 50%·80% 지점을 처음 지날 때 한 번              ← ELTANGO_ENGAGE
   ========================================================================== */
(function () {
  "use strict";

  var GA_ID = "G-0GSVQHS3YE";
  var PIXEL_ID = "1755151798087402";

  /* GA4 는 자기 권장 이름으로 받아야 '전환(키 이벤트)'로 잡기 쉽다. */
  var GA_NAME = {
    page_view: "page_view",
    Lead: "generate_lead",
    InitiateCheckout: "begin_checkout",
    Contact: "contact",
    engaged_30s: "engaged_30s",
    scroll_50: "scroll_50",
    scroll_80: "scroll_80",
  };
  /* 메타 표준 이벤트만 track, 나머지(체류·스크롤)는 trackCustom. */
  var META_STANDARD = { page_view: "PageView", Lead: "Lead", InitiateCheckout: "InitiateCheckout", Contact: "Contact" };
  var META_NAME = { page_view: "PageView" };

  /* ?source= 유입 구분자 — 시트·광고에서 쓰는 짧은 값만 받는다. */
  var SOURCE_OK = ["threads", "ig", "reel", "yt", "blog", "naver", "daangn", "link"];

  var source = "";
  try {
    var raw = (new URLSearchParams(window.location.search).get("source") || "").trim().toLowerCase();
    if (SOURCE_OK.indexOf(raw) >= 0) source = raw;
  } catch (e) {
    /* 구형 브라우저에서 URLSearchParams 가 없어도 집계만 빠지고 화면은 그대로다. */
  }

  /* ── 스크립트 로더 (공식 스니펫과 같은 방식: 큐에 쌓았다가 로드되면 순서대로 처리) ── */
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false }); // 페이지뷰는 아래에서 직접 한 번만

  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", PIXEL_ID);

  /* GA4 스크립트는 직접 붙인다(비동기, 화면 렌더를 막지 않는다). */
  (function () {
    var t = document.createElement("script");
    t.async = true;
    t.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(t);
  })();

  function withSource(params) {
    var out = {};
    var src = params || {};
    for (var k in src) {
      if (Object.prototype.hasOwnProperty.call(src, k)) out[k] = src[k];
    }
    if (source) out.source = source;
    return out;
  }

  /** 이벤트 하나를 메타 픽셀과 GA4 양쪽으로 보낸다. 실패해도 화면 동작은 막지 않는다. */
  function track(event, params) {
    var body = withSource(params);
    var metaEvent = META_NAME[event] || event;
    try {
      if (typeof window.fbq === "function") {
        window.fbq(META_STANDARD[event] ? "track" : "trackCustom", metaEvent, body);
      }
    } catch (e) {}

    try {
      if (typeof window.gtag === "function") {
        var gaBody = withSource(params);
        gaBody.meta_event = metaEvent;
        window.gtag("event", GA_NAME[event] || event, gaBody);
      }
    } catch (e) {}
  }

  /** 링크 하나를 전환으로 볼지 — 앱(lib/meta-pixel.ts metaConversionForLink)과 같은 기준. */
  function conversionFor(href) {
    var low = href.toLowerCase();
    if (low.indexOf("tel:") === 0) {
      return {
        event: "Contact",
        params: { content_name: "전화 상담", content_category: "contact", contact_method: "phone" },
      };
    }

    var url;
    try {
      url = new URL(href, "https://eltango.vercel.app");
    } catch (e) {
      return null;
    }

    var host = url.hostname.toLowerCase().replace(/^www\./, "");
    var site = host.replace(/^m\./, "");
    var path = url.pathname;

    if (site === "booking.naver.com") {
      var itemId = (path.match(/\/items\/(\d+)/) || [])[1] || "";
      var label =
        itemId === "8200234"
          ? "원데이 체험 클래스"
          : itemId === "7711384"
            ? "초급 정규반"
            : "네이버 예약";
      var p = { content_name: label, content_category: "naver_booking" };
      if (itemId) p.content_ids = itemId;
      return { event: "InitiateCheckout", params: p };
    }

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

    if (host === "forms.gle" || (host === "docs.google.com" && path.indexOf("/forms") === 0)) {
      return {
        event: "Lead",
        params: { content_name: "수강 신청서", content_category: "application_form", form_host: host },
      };
    }

    return null;
  }

  /* ── 페이지뷰 ──
     GA4 page_view 는 gtag.js 가 config 를 처리하며 문서당 1건 스스로 보낸다
     (GA4 향상된 측정 '페이지 조회'가 잠겨 있어 send_page_view:false 로도 막히지 않는다).
     여기서 한 번 더 보내면 로드 1회에 2건이 되므로, 이 파일은 메타 픽셀 PageView 만 보낸다. */
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView", {
        page_path: window.location.pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  } catch (e) {}

  /* ── 버튼 클릭 전환 (문서 한 곳에서 모든 <a href> 를 본다) ── */
  document.addEventListener(
    "click",
    function (ev) {
      var el = ev.target;
      while (el && el.tagName !== "A") el = el.parentElement;
      if (!el) return;
      var href = el.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      var conv = conversionFor(href);
      if (!conv) return;
      track(conv.event, conv.params);
    },
    true,
  );

  /* ── 체류·스크롤 (필요한 페이지에서만: window.ELTANGO_ENGAGE = true) ── */
  function engage() {
    var visibleMs = 0;
    var lastTick = Date.now();
    var sent30 = false;

    var timer = setInterval(function () {
      var now = Date.now();
      if (document.visibilityState === "visible") visibleMs += now - lastTick;
      lastTick = now;
      if (!sent30 && visibleMs >= 30000) {
        sent30 = true;
        clearInterval(timer);
        track("engaged_30s", { seconds: 30 });
      }
    }, 1000);

    document.addEventListener("visibilitychange", function () {
      lastTick = Date.now();
    });

    var sent = {};
    var queued = false;

    function check() {
      queued = false;
      var doc = document.documentElement;
      var scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return; // 한 화면에 다 들어오는 페이지는 스크롤 지점이 없다
      var pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      [50, 80].forEach(function (mark) {
        if (pct >= mark && !sent[mark]) {
          sent[mark] = true;
          track("scroll_" + mark, { percent: mark });
        }
      });
      if (sent[50] && sent[80]) window.removeEventListener("scroll", onScroll);
    }

    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(check);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.requestAnimationFrame(check);
  }

  window.eltangoTrack = track;
  window.eltangoEngage = engage;
  if (window.ELTANGO_ENGAGE) engage();
})();
