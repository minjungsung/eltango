import { WarmWhiteHome } from "@/components/warmwhite-home";
import { FaqJsonLd } from "@/components/json-ld";
import { HOME_FAQ } from "@/lib/home-faq";

/** 한국어 홈 — 웜화이트 에디토리얼 리뉴얼 (2026.11 · v4) */
export function WarmWhitePage() {
  return (
    <>
      {/* 신청 전 Q&A — 화면(#faq)과 같은 문장으로 FAQPage 스키마를 넣는다 (AEO) */}
      <FaqJsonLd
        id="https://eltango.vercel.app/#faq"
        locale="ko"
        items={HOME_FAQ.map((f) => ({ question: f.q, answer: f.a }))}
      />
      <WarmWhiteHome />
    </>
  );
}
