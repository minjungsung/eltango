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
  {
    slug: "seoul-tango-academy-criteria-2027-01",
    date: "2026-12-25",
    cta: "form",
    related: [
      "tango-academy-vs-club-choice",
      "seoul-tango-beginner-where-to-start",
      "tango-first-class-4050-three-checks",
    ],
  },
  {
    slug: "jigumabul-tango-basic-step-seoul-2027",
    date: "2026-12-25",
    cta: "form",
    related: [
      "gangnam-tango-oneday-30000-90-minutes",
      "no-rhythm-beginner-tango-walking-first-90",
      "seoul-tango-beginner-where-to-start",
    ],
  },
  {
    slug: "2027-new-year-bucket-list-tango-oneday-90min",
    date: "2026-12-25",
    cta: "form",
    related: [
      "gangnam-tango-oneday-30000-90-minutes",
      "oneday-30000-register-refund-real-cost",
      "tango-first-class-4050-three-checks",
    ],
  },
  {
    slug: "men-solo-tango-winter-indoor-hobby-2027",
    date: "2026-12-25",
    cta: "form",
    related: [
      "male-leader-tango-guide-4050",
      "tango-alone-partner-not-needed",
      "tango-beginner-alone-guide",
    ],
  },
  {
    slug: "tango-first-class-4050-three-checks",
    date: "2026-12-15",
    cta: "form",
    related: [
      "office-worker-hobby-after-work-alone",
      "tango-beginner-5things-before-start",
      "sinnonhyeon-4min-parking-1min-guide",
    ],
  },
  {
    slug: "office-worker-hobby-after-work-alone",
    date: "2026-12-15",
    cta: "form",
    related: [
      "50s-cardio-joint-friendly-tango-walking",
      "tango-alone-partner-not-needed",
      "gangnam-tango-oneday-30000-90-minutes",
    ],
  },
  {
    slug: "50s-cardio-joint-friendly-tango-walking",
    date: "2026-12-15",
    cta: "form",
    related: [
      "tango-first-class-4050-three-checks",
      "senior-tango-knee-back-wellness",
      "text-neck-rounded-shoulder-tango-walking",
    ],
  },
  {
    slug: "tango-four-great-orchestras-beginner-guide",
    date: "2026-12-11",
    cta: "form",
    related: [
      "tango-vs-milonga-24-candombe",
      "tango-vs-vals-34-waltz",
      "milonga-cabeceo-etiquette",
    ],
  },
  {
    slug: "seoul-tango-beginner-where-to-start",
    date: "2026-12-10",
    cta: "form",
    related: [
      "sinnonhyeon-4min-parking-1min-guide",
      "gangnam-tango-oneday-30000-90-minutes",
      "tango-beginner-5things-before-start",
    ],
  },
  {
    slug: "4050-dance-comparison-salsa-swing-ballroom-latin-vs-tango",
    date: "2026-12-08",
    cta: "form",
    related: [
      "50s-hobby-dance-comparison-joint-friendly-tango",
      "tango-vs-salsa-guide",
      "tango-beginner-5things-before-start",
    ],
  },
  {
    slug: "40s-hobby-dance-why-tango-picked",
    date: "2026-12-08",
    cta: "form",
    related: [
      "40s-hobby-dance-digital-detox-tango",
      "office-workers-posture-tango-wellness",
      "4050-dance-comparison-salsa-swing-ballroom-latin-vs-tango",
    ],
  },
  {
    slug: "no-rhythm-beginner-tango-walking-first-90",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-beginner-5things-before-start",
      "gangnam-tango-oneday-30000-90-minutes",
      "tango-terms-for-beginners-top15",
    ],
  },
  {
    slug: "text-neck-rounded-shoulder-tango-walking",
    date: "2026-12-08",
    cta: "form",
    related: [
      "office-workers-posture-tango-wellness",
      "40s-hobby-dance-digital-detox-tango",
      "senior-tango-knee-back-wellness",
    ],
  },
  {
    slug: "male-leader-tango-guide-4050",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-beginner-alone-guide",
      "tango-alone-partner-not-needed",
      "tango-beginner-5things-before-start",
    ],
  },
  {
    slug: "couple-hobby-tango-married-couple",
    date: "2026-12-08",
    cta: "form",
    related: [
      "eltango-17years-rome-champion-couple-milonga",
      "tango-alone-partner-not-needed",
      "50s-hobby-dance-comparison-joint-friendly-tango",
    ],
  },
  {
    slug: "tango-shoes-when-to-buy",
    date: "2026-12-08",
    cta: "form",
    related: [
      "latin-shoes-vs-jazz-sneakers",
      "tango-beginner-5things-before-start",
      "tango-beginner-alone-guide",
    ],
  },
  {
    slug: "tango-level-2-4-after-beginner",
    date: "2026-12-08",
    cta: "form",
    related: [
      "seocho-tango-1209-beginner-class-schedule",
      "tango-beginner-5things-before-start",
      "tanguera-oneday-35000-vs-30000",
    ],
  },
  {
    slug: "tanguera-oneday-35000-vs-30000",
    date: "2026-12-08",
    cta: "form",
    related: [
      "gangnam-tango-oneday-30000-90-minutes",
      "oneday-30000-register-refund-real-cost",
      "tango-level-2-4-after-beginner",
    ],
  },
  {
    slug: "yearend-indoor-experience-tango-oneday",
    date: "2026-12-08",
    cta: "form",
    related: [
      "gangnam-tango-oneday-30000-90-minutes",
      "oneday-30000-register-refund-real-cost",
      "seocho-tango-1209-beginner-class-schedule",
    ],
  },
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
  {
    slug: "tango-alone-partner-not-needed",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-beginner-alone-guide",
      "gangnam-tango-faq-top10-registration",
      "seocho-tango-1209-beginner-class-schedule",
    ],
  },
  {
    slug: "50s-hobby-dance-comparison-joint-friendly-tango",
    date: "2026-12-08",
    cta: "form",
    related: [
      "senior-tango-knee-back-wellness",
      "thursday-wellness-pracica-sunday-guide-pracica",
      "tango-beginner-5things-before-start",
    ],
  },
  {
    slug: "seocho-tango-1209-beginner-class-schedule",
    date: "2026-12-08",
    cta: "form",
    related: [
      "sinnonhyeon-4min-parking-1min-guide",
      "gangnam-tango-faq-top10-registration",
      "oneday-30000-register-refund-real-cost",
    ],
  },
  {
    slug: "sinnonhyeon-4min-parking-1min-guide",
    date: "2026-12-08",
    cta: "form",
    related: [
      "seocho-tango-1209-beginner-class-schedule",
      "tango-beginner-5things-before-start",
      "gangnam-tango-oneday-30000-90-minutes",
    ],
  },
  {
    slug: "gangnam-tango-oneday-30000-90-minutes",
    date: "2026-12-08",
    cta: "form",
    related: [
      "oneday-30000-register-refund-real-cost",
      "seocho-tango-1209-beginner-class-schedule",
      "tango-terms-for-beginners-top15",
    ],
  },
  {
    slug: "oneday-30000-register-refund-real-cost",
    date: "2026-12-08",
    cta: "form",
    related: [
      "gangnam-tango-oneday-30000-90-minutes",
      "tango-lesson-cost-duration-guide",
      "gangnam-tango-faq-top10-registration",
    ],
  },
  {
    slug: "tango-vs-vals-34-waltz",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-vs-milonga-24-candombe",
      "ballroom-vs-argentine-tango",
      "tango-terms-for-beginners-top15",
    ],
  },
  {
    slug: "tango-vs-milonga-24-candombe",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-vs-vals-34-waltz",
      "milonga-cabeceo-etiquette",
      "thursday-wellness-pracica-sunday-guide-pracica",
    ],
  },
  {
    slug: "thursday-wellness-pracica-sunday-guide-pracica",
    date: "2026-12-08",
    cta: "form",
    related: [
      "milonga-cabeceo-etiquette",
      "senior-tango-knee-back-wellness",
      "tango-vs-milonga-24-candombe",
    ],
  },
  {
    slug: "gangnam-tango-faq-top10-registration",
    date: "2026-12-08",
    cta: "form",
    related: [
      "tango-alone-partner-not-needed",
      "seocho-tango-1209-beginner-class-schedule",
      "tango-lesson-cost-duration-guide",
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
