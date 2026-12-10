import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { routing } from "@/i18n/routing";
import { SITE_URL, localizedAlternates, localizedUrl } from "@/lib/site";

/** Netlify 칼럼 빌드(elttango-site)에서 넘어온 정적 칼럼 — 로케일 접두사 없이 1개 URL만 존재한다. */
const STATIC_COLUMNS = ["/columns/gangnam-tango-first-month-cost.html"];

/** 로케일 접두사 없이 서비스하는 단일 페이지 — /guide(첫 수업 안내서). */
const STATIC_PAGES = ["/guide"];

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

  return [
    ...staticPages,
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
