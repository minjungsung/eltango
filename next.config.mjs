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
    ];
  },
};

export default withNextIntl(nextConfig);
