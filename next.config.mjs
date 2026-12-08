import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  typedRoutes: true,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    qualities: [75, 95],
    unoptimized: true,
  },
  /**
   * /link — 인스타·유튜브·스레드 프로필용 링크 모음 페이지.
   * 확장자 없는 주소로 받으면서 파일은 public/link.html 하나로 유지한다.
   * (proxy.ts 가 /link 를 로케일 미들웨어에서 비켜 주고 이 리라이트로 넘긴다)
   */
  async rewrites() {
    return [
      { source: "/link", destination: "/link.html" },
      /**
       * /guide — 《처음 배우는 탱고, 첫 수업 안내서》 리드 페이지.
       * /link 와 같은 방식(확장자 없는 주소 + public/guide.html 단일 파일).
       */
      { source: "/guide", destination: "/guide.html" },
      /**
       * /rental — 강사님 공유용 A·B홀 대관일정표(숨은 페이지).
       * 로그인 없이 카톡 링크로만 도는 화면이라 사이트맵·llms 에 넣지 않고
       * public/rental.html 에 noindex 메타를 둔다. 라우팅 방식은 /link·/guide 와 같다.
       */
      { source: "/rental", destination: "/rental.html" },
      /**
       * /guide-v6 — 원장님이 현재 /guide(v7)와 직접 눌러보고 비교하는 임시 페이지.
       * v6 판(커밋 f92e4c0)을 public/guide-v6.html 로 그대로 두고 확장자 없이 받는다.
       * 검색엔진 중복 노출을 막기 위해 파일 안에 noindex 메타를 두었고, 비교가 끝나면
       * 이 rewrite·proxy.ts 의 LOCALE_FREE_PATHS 항목·파일을 함께 지운다.
       */
      { source: "/guide-v6", destination: "/guide-v6.html" },
    ];
  },
};

export default withNextIntl(nextConfig);
