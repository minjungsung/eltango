import { getBlogPosts } from "@/lib/blog-data";
import { SCHOOL } from "@/lib/school-info";
import { SITE_URL } from "@/lib/site";

/**
 * /rss.xml — RSS 2.0 피드
 * 네이버·다음 등 국내 수집기와 RSS 리더, AI 검색엔진이 새 글을 빠르게 발견합니다.
 */
export const dynamic = "force-static";

/**
 * public/columns/ 에 정적으로 올린 칼럼 — messages 밖(정적 HTML)에 있어 번역 글 목록에 없다.
 * 칼럼을 새로 올리면 여기 한 줄과 app/sitemap.ts 의 STATIC_COLUMNS 를 함께 늘립니다.
 */
const STATIC_COLUMN_ITEMS = [
  {
    path: "/columns/gangnam-tango-first-month-cost.html",
    title: "강남 탱고 배우기, 첫 달에 실제로 얼마가 들까?",
    description:
      "강남에서 아르헨티나 탱고를 처음 배울 때 첫 달에 실제로 드는 돈을 원장이 직접 계산했습니다. 원데이 30,000원과 정규 4주 100,000원, 신발·옷까지 항목별로 나눠 정리했습니다.",
    category: "칼럼",
    date: "2026-11-24",
  },
];

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getBlogPosts("ko");

  const items = [
    ...posts.map((post) => ({
      title: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      description: post.description,
      category: post.category,
      date: post.date,
    })),
    ...STATIC_COLUMN_ITEMS.map((column) => ({
      title: column.title,
      url: `${SITE_URL}${column.path}`,
      description: column.description,
      category: column.category,
      date: column.date,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const latest = items[0]?.date ?? new Date().toISOString().slice(0, 10);

  const itemXml = items
    .map((item) => {
      const pubDate = new Date(`${item.date}T09:00:00+09:00`).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${item.url}</link>`,
        `      <description>${escapeXml(item.description)}</description>`,
        `      <category>${escapeXml(item.category)}</category>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <guid isPermaLink="true">${item.url}</guid>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SCHOOL.name)} · 칼럼</title>
    <link>${SITE_URL}/blog</link>
    <description>${escapeXml(`${SCHOOL.alternateName} — ${SCHOOL.description}`)}</description>
    <language>ko</language>
    <lastBuildDate>${new Date(`${latest}T09:00:00+09:00`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
