import type { Metadata } from "next";
import { StaffView } from "./staff-view";
import "./staff.css";

/**
 * /staff — 강사 통합 포털 (시안)
 *
 * 강사가 카톡으로 받은 링크 하나로 세 가지를 바로 오간다.
 *   ① 모바일 출석부(https://eltango.deed.page/) ② 대관 일정표(/rental)
 *   ③ 수강생 관리(7단계 성장 위치 · 이번 달 성장 검수 4영역 3상태 · 거울로 안 보이는 3곳 ·
 *      3갈래 진단 + Before/After · 사진·영상 기록 · 월 1회 피드백 · 수강생 목표/성장일기/셀프 체크)
 *
 * 기존 화면(/ · /guide · /blog · /rental · /link · /review)과 스타일·문구를 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일·proxy·next.config 는 건드리지 않고
 * 이 폴더 안의 page.tsx · staff-view.tsx · staff.css 세 파일로만 완결한다.
 *
 * 시안 단계라 입력값은 브라우저 localStorage 에만 저장한다(서버·시트 전송 없음).
 * 사진은 브라우저에서 1000px·JPEG 0.78로 줄여 담고, 영상 클립만 IndexedDB 에 담는다.
 * 사실 기준(2026-12-11): 엘땅고 강남본점 · 안심번호 0507-1404-9899 ·
 * 7단계 로드맵(원데이 → 초급 레벨1 → 초중급 레벨2 → 중급 레벨3 → 소그룹 엘프 → 엘도라도 전문과정 → 엘도라도 인텐시브).
 */

export const metadata: Metadata = {
  title: "강사 통합 포털 · 엘땅고",
  description:
    "엘땅고 강사 전용 포털입니다. 모바일 출석부, A·B홀 대관 일정표, 수강생 7단계 성장과 월간 피드백을 한 링크에서 봅니다.",
  robots: { index: false, follow: false },
};

export default function StaffPage() {
  return <StaffView />;
}
