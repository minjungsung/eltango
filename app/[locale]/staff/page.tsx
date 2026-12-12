import type { Metadata } from "next";
import { StaffView } from "./staff-view";
import "./staff.css";

/**
 * /staff — 강사 통합 포털 (시안 · 심플 v3)
 *
 * 강사가 카톡으로 받은 링크 하나로 세 가지를 바로 오간다.
 *   ① 모바일 출석부(https://eltango.deed.page/) ② 대관 일정표(/rental)
 *   ③ 수강생 관리 — 화면에 남기는 것은 네 가지뿐이다.
 *      1. 4대 항목(축 · 아브라소 · 피구라 · 뮤지컬리티) 3상태 + 한 줄 메모
 *      2. 3갈래 진단(✨ 반짝였던 순간 · 🌿 몸에 스며든 변화 · 🌷 다음 달 함께 기대할 점)
 *         + Before/After 10초 영상 두 편(파일 또는 링크)
 *      3. 수강생 고민 포인트 · 성장일기 · 6개월/1년 후 꿈 (수강생이 직접 적은 것)
 *      4. 유튜브 시연영상 링크
 *      + 정모 추첨 감사카드 모음
 *      + 매달 마지막 주 「다음 달 추천 수업」 — 요일별 시간표에서 눌러 추천하면
 *        수강생 화면 맨 위에 ✨ 강사진 추천으로 뜨고, 수강생이 신청하면 여기에 「다음 달 신청 완료」로 보인다.
 *
 * 기존 화면(/ · /guide · /blog · /rental · /link · /review)과 스타일·문구를 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일·proxy·next.config 는 건드리지 않고
 * 이 폴더 안의 파일로만 완결한다.
 *
 * 시안 단계라 입력값은 브라우저 localStorage 에만 저장한다(서버·시트 전송 없음).
 * 10초 영상 파일만 IndexedDB 에 담는다.
 * 사실 기준(2026-12-12): 엘땅고 강남본점 · 안심번호 0507-1404-9899 ·
 * 수업 플로우(정규 Level 1 초급속성 → Level 2 기초피구라 → Level 3 아브라소 쎄라도 →
 * Level 4 실전피구라 → Level 5 상급 → Level 6 세미나리오 / 트레이닝 클래스 · 특강 · 소그룹 클리닉)
 * + 프리미엄 개인레슨 · 2026년 12월 전체 시간표(program.ts).
 */

export const metadata: Metadata = {
  title: "강사 통합 포털 · 엘땅고",
  description:
    "엘땅고 강사 전용 포털입니다. 모바일 출석부, A·B홀 대관 일정표, 수강생 4대 항목과 월간 10초 영상 기록을 한 링크에서 봅니다.",
  robots: { index: false, follow: false },
};

export default function StaffPage() {
  return <StaffView />;
}
