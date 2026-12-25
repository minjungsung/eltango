import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * AI 검색·답변 엔진 봇을 명시적으로 허용한다 (AEO).
 * - 일반 검색봇: Googlebot, Bingbot
 * - AI 크롤러/검색: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
 *   Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended,
 *   Amazonbot, Yeti
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Yeti",
  "Googlebot",
  "Bingbot",
];

/**
 * 검색·AI 크롤러에 열지 않는 비공개 경로.
 * - /api: 신청·조회 API
 * - /review: 수강생 전용(비밀번호) 복습실
 * - /wellness-admin · /staff · /student · /rental · /guide-v6:
 *   강사·수강생에게 링크로만 공유하는 관리·개인 화면(각 페이지에 noindex 도 함께 둠)
 * 공개 콘텐츠(/, /beginner, /oneday, /blog, /guide, /xmas 등)는 모두 허용한다.
 */
const PRIVATE_PATHS = [
  "/api",
  "/review",
  "/wellness-admin",
  "/staff",
  "/student",
  "/rental",
  "/guide-v6",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
