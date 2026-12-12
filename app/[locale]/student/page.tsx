import type { Metadata } from "next";
import { StudentView } from "./student-view";
import "./student.css";

/**
 * /student — 수강생 성장 리포트 & 일기 (시안)
 *
 * 강사가 /staff 에서 복사해 보낸 개인 링크(`/student?student=...`)로 여는 화면.
 *   맨 위 — 이번 달 집중 포인트 N개(강사가 흔들림·집중 교정으로 표시한 영역만 자동 집계)
 *   ① 나의 7단계 탱고 여정 — 지금 단계까지 열리고, 다음 단계는 목표·기간만 잠금 미리보기
 *   ② 이번 달 성장 검수 결과지 — 4대 영역 3상태 + 내 셀프 체크 + 거울로 안 보이는 3곳
 *      + 3갈래 진단 · Before/After
 *   ③ 이달의 강사 피드백 & 영상 리포트 — 부부 원장(피쉬·태봉) 코멘트 + 사진·영상
 *   ④ 나의 목표 선언 & 성장일기 — 직접 쓰고 저장(localStorage), 사진 첨부
 *
 * 기존 화면(/ · /guide · /blog · /rental · /link · /review)과 스타일·문구를 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일·proxy·next.config 는 건드리지 않고
 * 이 폴더 안의 page.tsx · student-view.tsx · student.css 세 파일로만 완결한다.
 *
 * 사실 기준(2026-12-11): 엘땅고 강남본점 · 안심번호 0507-1404-9899 ·
 * 7단계 로드맵 기간(4주 / 4개월 / 6개월 / 6개월 / 1년 / 1년+).
 */

export const metadata: Metadata = {
  title: "나의 탱고 성장 리포트 · 엘땅고",
  description:
    "엘땅고 수강생 개인 성장 리포트입니다. 7단계 탱고 여정, 이달의 강사 피드백과 수업 영상, 나의 목표와 성장일기를 봅니다.",
  robots: { index: false, follow: false },
};

export default function StudentPage() {
  return <StudentView />;
}
