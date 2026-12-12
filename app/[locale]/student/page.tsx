import type { Metadata } from "next";
import { StudentView } from "./student-view";
import "./student.css";

/**
 * /student — 수강생 성장 리포트 (시안 · 심플 v3)
 *
 * 강사가 /staff 에서 복사해 보낸 개인 링크(`/student?student=...`)로 여는 화면.
 *   ① 이달의 탱고 성장 기록 — 4대 항목 · 3갈래 진단 · Before/After 10초 영상
 *   ② 다음 달 수업 시간표 & 바로 신청 — ✨ 다음 달 추천 수업(강사진 추천) → 요일별 시간표 →
 *      수업을 톡 누르면 그 자리에서 신청 (원장님 화면에 「다음 달 신청 완료」로 보인다)
 *   ③ 나의 고민 포인트 & 성장일기 (직접 적고 저장)
 *   ④ 유튜브 시연영상
 *   ⑤ 감사카드 (정모 추첨)
 *   + 엘땅고 수업 플로우 — Level 1~6 + 트레이닝 클래스 · 특강 · 소그룹 클리닉
 *     (단계를 누르면 6개월 후 · 1년 후 꿈이 그 자리에 열린다)
 *
 * 기존 화면(/ · /guide · /blog · /rental · /link · /review)과 스타일·문구를 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일·proxy·next.config 는 건드리지 않고
 * 이 폴더 안의 파일로만 완결한다.
 *
 * 사실 기준(2026-12-12): 엘땅고 강남본점 · 안심번호 0507-1404-9899 ·
 * 수업 플로우 기간(1개월 / 4개월 / 6개월 / 1년 / 경력 3년 이상 / 경력 5년 이상) ·
 * 2026년 12월 전체 시간표(program.ts).
 */

export const metadata: Metadata = {
  title: "나의 탱고 성장 리포트 · 엘땅고",
  description:
    "엘땅고 수강생 개인 성장 리포트입니다. 4대 항목, 월간 10초 영상, 나의 고민과 성장일기, 유튜브 시연영상을 봅니다.",
  robots: { index: false, follow: false },
};

export default function StudentPage() {
  return <StudentView />;
}
