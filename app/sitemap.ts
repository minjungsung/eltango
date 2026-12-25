import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { routing } from "@/i18n/routing";
import { SITE_URL, localizedAlternates, localizedUrl } from "@/lib/site";

/** Netlify 칼럼 빌드(elttango-site)에서 넘어온 정적 칼럼 — 로케일 접두사 없이 1개 URL만 존재한다. */
const STATIC_COLUMNS = ["/columns/gangnam-tango-first-month-cost.html"];

/** 로케일 접두사 없이 서비스하는 단일 페이지 — /guide(첫 수업 안내서). */
const STATIC_PAGES = ["/guide"];

/**
 * 로케일 접두사 없이 1개 주소로 서비스하는 랜딩 — 각 페이지 metadata 의 canonical 도
 * `${SITE_URL}/xmas` 처럼 접두사 없는 주소라, 사이트맵도 같은 주소만 넣는다.
 * 2026-12-18: 검색·AI에 "알려지지 않은 URL"이던 광고·행사 랜딩을 추가(전수점검 1순위).
 * 2026-12-25: /beginner 를 색인 허용(index, follow)으로 전환해 추가 — 2027년 1월
 * 정규 초급반 주 전환 랜딩. 남은 noindex 시안(/clinic · /wellness · /salon · /checkup · /home-3q 등)은 넣지 않는다.
 */
const LANDING_PAGES: { pathname: string; changeFrequency: "daily" | "weekly"; priority: number }[] = [
  { pathname: "/xmas", changeFrequency: "daily", priority: 0.9 },
  { pathname: "/beginner", changeFrequency: "weekly", priority: 0.9 },
  { pathname: "/oneday", changeFrequency: "weekly", priority: 0.9 },
  { pathname: "/championship", changeFrequency: "weekly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticColumns: MetadataRoute.Sitemap = STATIC_COLUMNS.map((pathname) => ({
    url: `${SITE_URL}${pathname}`,
    lastModified: new Date("2026-11-24"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const staticPages: MetadataRoute.Sitemap = STATIC_PAGES.map((pathname) => ({
    url: `${SITE_URL}${pathname}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const landingPages: MetadataRoute.Sitemap = LANDING_PAGES.map((page) => ({
    url: `${SITE_URL}${page.pathname}`,
    lastModified: new Date("2026-12-25"),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  return [
    ...staticPages,
    ...landingPages,
    ...staticColumns,
    ...routing.locales.flatMap((locale) => [
    ...["/", "/sns", "/blog", "/privacy"].map((pathname) => ({
      url: localizedUrl(locale, pathname),
      changeFrequency: (pathname === "/privacy" ? "monthly" : "weekly") as "monthly" | "weekly",
      priority:
        pathname === "/" ? 1 : pathname === "/privacy" ? 0.3 : 0.8,
      alternates: { languages: localizedAlternates(pathname) },
    })),
    ...blogPosts.map((post) => ({
      url: localizedUrl(locale, `/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: localizedAlternates(`/blog/${post.slug}`),
      },
    })),
    ]),
    // 프로필 링크 허브 — 로케일 없이 /link 한 주소만 서비스한다(next.config.mjs rewrite → /link.html).
    {
      url: `${SITE_URL}/link`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];
}
