"use client";

import { usePathname } from "next/navigation";

/**
 * 사이트 공통 헤더·하단 고정바를 렌더하지 않는 화면.
 * · /review — 링크와 비밀번호를 아는 수강생만 들어오는 복습실이라 원데이 예약·상담 바가 어색하다.
 * · /beginner — 자체 헤더(.bn-head)·하단 바(.bn-bar: 첫 수업 안내서·초급반 신청하기)를 쓰는 화면.
 *   공통 하단 바의 `전화 상담 (tel:)` 버튼을 HTML에서도 없애 tel: 전화 유도가 남지 않게 한다(2026-12-25).
 */
export function HideOnReview({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isReview =
    pathname === "/review" ||
    pathname === "/review/" ||
    pathname === "/ko/review" ||
    pathname === "/en/review" ||
    pathname.startsWith("/review/") ||
    pathname.startsWith("/ko/review/") ||
    pathname.startsWith("/en/review/");
  const isBeginner =
    pathname === "/beginner" ||
    pathname === "/beginner/" ||
    pathname === "/ko/beginner" ||
    pathname === "/en/beginner" ||
    pathname.startsWith("/beginner/") ||
    pathname.startsWith("/ko/beginner/") ||
    pathname.startsWith("/en/beginner/");

  if (isReview || isBeginner) return null;
  return <>{children}</>;
}
