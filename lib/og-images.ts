import { SITE_URL } from "@/lib/site";

/**
 * 글별 OG 이미지 경로.
 *
 * v5는 빌드 리스크를 0으로 두기 위해 **발행 시 1200×630 PNG를 미리 만들어**
 * `public/og/{slug}.png`로 커밋하는 방식을 씁니다(동적 라우트·폰트 로딩 없음).
 * 새 글을 쓰면 그 슬러그 이름으로 PNG 한 장을 추가하고 아래 목록에 슬러그를 더하세요.
 */
const OG_SLUGS: readonly string[] = [
  "seoul-tango-academy-criteria-2027-01",
  "jigumabul-tango-basic-step-seoul-2027",
  "2027-new-year-bucket-list-tango-oneday-90min",
  "men-solo-tango-winter-indoor-hobby-2027",
  "tango-first-class-4050-three-checks",
  "office-worker-hobby-after-work-alone",
  "50s-cardio-joint-friendly-tango-walking",
  "tango-four-great-orchestras-beginner-guide",
  "seoul-tango-beginner-where-to-start",
  "4050-dance-comparison-salsa-swing-ballroom-latin-vs-tango",
  "40s-hobby-dance-why-tango-picked",
  "no-rhythm-beginner-tango-walking-first-90",
  "text-neck-rounded-shoulder-tango-walking",
  "male-leader-tango-guide-4050",
  "couple-hobby-tango-married-couple",
  "tango-shoes-when-to-buy",
  "tango-level-2-4-after-beginner",
  "tanguera-oneday-35000-vs-30000",
  "yearend-indoor-experience-tango-oneday",
  "cruise-2027-tango-preparation",
  "latin-shoes-vs-jazz-sneakers",
  "tango-lesson-cost-duration-guide",
  "office-workers-posture-tango-wellness",
  "tango-vs-salsa-guide",
  "tango-beginner-alone-guide",
  "ballroom-vs-argentine-tango",
  "tango-academy-vs-club-choice",
  "milonga-cabeceo-etiquette",
  "senior-tango-knee-back-wellness",
  "40s-hobby-dance-digital-detox-tango",
  "tango-beginner-5things-before-start",
  "tango-terms-for-beginners-top15",
  "eltango-17years-rome-champion-couple-milonga",
  "tango-alone-partner-not-needed",
  "50s-hobby-dance-comparison-joint-friendly-tango",
  "seocho-tango-1209-beginner-class-schedule",
  "sinnonhyeon-4min-parking-1min-guide",
  "gangnam-tango-oneday-30000-90-minutes",
  "oneday-30000-register-refund-real-cost",
  "tango-vs-vals-34-waltz",
  "tango-vs-milonga-24-candombe",
  "thursday-wellness-pracica-sunday-guide-pracica",
  "gangnam-tango-faq-top10-registration",
];

export const OG_DEFAULT = `${SITE_URL}/og/cover.png`;

/** 슬러그 전용 카드가 있으면 그것을, 없으면 기본 커버를 돌려줍니다(404 방지). */
export function ogImageFor(slug: string) {
  return OG_SLUGS.includes(slug) ? `${SITE_URL}/og/${slug}.png` : OG_DEFAULT;
}

export const OG_SIZE = { width: 1200, height: 630 } as const;
