import { getTranslations } from "next-intl/server";

export type BlogCta = "cruise" | "form";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  content: string;
  faq: { question: string; answer: string }[];
  cta: BlogCta;
  /** 관련 글 슬러그 — 상세 페이지 하단에 카드로 노출. 없으면 빈 배열. */
  related: string[];
}

/** 슬러그·발행일·CTA·관련 글. 본문은 messages/{locale}.json 의 blog.posts[slug] 에 있습니다. */
const blogPostSeeds = [
  { slug: "cruise-2027-tango-preparation", date: "2026-11-10", cta: "cruise", related: [] },
  { slug: "latin-shoes-vs-jazz-sneakers", date: "2026-11-10", cta: "form", related: [] },
  { slug: "tango-lesson-cost-duration-guide", date: "2026-11-06", cta: "form", related: [] },
  { slug: "office-workers-posture-tango-wellness", date: "2026-11-09", cta: "form", related: [] },
  { slug: "tango-vs-salsa-guide", date: "2026-11-11", cta: "form", related: [] },
  { slug: "tango-beginner-alone-guide", date: "2026-11-11", cta: "form", related: [] },
  { slug: "ballroom-vs-argentine-tango", date: "2026-11-11", cta: "form", related: [] },
  {
    slug: "tango-academy-vs-club-choice",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-beginner-5things-before-start",
      "tango-terms-for-beginners-top15",
      "tango-lesson-cost-duration-guide",
    ],
  },
  { slug: "milonga-cabeceo-etiquette", date: "2026-11-11", cta: "form", related: [] },
  {
    slug: "eltango-17years-rome-champion-couple-milonga",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-academy-vs-club-choice",
      "milonga-cabeceo-etiquette",
      "senior-tango-knee-back-wellness",
    ],
  },
  {
    slug: "senior-tango-knee-back-wellness",
    date: "2026-12-08",
    cta: "form",
    related: [
      "office-workers-posture-tango-wellness",
      "tango-lesson-cost-duration-guide",
      "eltango-17years-rome-champion-couple-milonga",
    ],
  },
  {
    slug: "40s-hobby-dance-digital-detox-tango",
    date: "2026-12-08",
    cta: "form",
    related: [
      "office-workers-posture-tango-wellness",
      "tango-beginner-5things-before-start",
      "tango-academy-vs-club-choice",
    ],
  },
  {
    slug: "tango-beginner-5things-before-start",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-beginner-alone-guide",
      "tango-terms-for-beginners-top15",
      "tango-lesson-cost-duration-guide",
    ],
  },
  {
    slug: "tango-terms-for-beginners-top15",
    date: "2026-12-08",
    cta: "form",
    related: [
      "milonga-cabeceo-etiquette",
      "tango-beginner-5things-before-start",
      "tango-academy-vs-club-choice",
    ],
  },
] as const;

export const blogPosts = blogPostSeeds;

export async function getBlogPosts(locale: string): Promise<BlogPost[]> {
  const t = await getTranslations({ locale, namespace: "blog.posts" });
  return blogPostSeeds
    .map((post) => ({
      ...post,
      related: [...post.related],
      ...(t.raw(post.slug) as Omit<BlogPost, "slug" | "date" | "cta" | "related">),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
