import type { Metadata } from "next";
import { StudentView } from "./student-view";
import "./student.css";

/**
 * /student — 수강생 성장 리포트 (시안 · 심플 v3)
 *
 * 강사가 /staff 에서 복사해 보낸 개인 링크(`/student?student=...`)로 여는 화면.
 *   ① 4대 항목 — 축 · 아브라소 · 피구라 · 뮤지컬리티 (원장님 기록 + 내가 느끼기엔)
 *   ② 3갈래 진단 — ✨ 반짝였던 순간 · 🌿 몸에 스며든 변화 · 🌷 다음 달 함께 기대할 점
 *      + Before / After 10초 영상
 *   ③ 나의 고민 포인트 & 성장일기 (직접 적고 저장)
 *   ④ 6개월 후 · 1년 후 꿈꾸는 나의 모습
 *   ⑤ 유튜브 시연영상
 *   ⑥ 감사카드 (정모 추첨)
 *   + 나의 7단계 탱고 여정
 *
 * 기존 화면(/ · /guide · /blog · /rental · /link · /review)과 스타일·문구를 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일·proxy·next.config 는 건드리지 않고
 * 이 폴더 안의 파일로만 완결한다.
 *
 * 사실 기준(2026-12-12): 엘땅고 강남본점 · 안심번호 0507-1404-9899 ·
 * 7단계 로드맵 기간(4주 / 4개월 / 6개월 / 6개월 / 1년 / 1년+).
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
