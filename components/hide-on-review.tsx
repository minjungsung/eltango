"use client";

import { usePathname } from "next/navigation";

/**
 * 수강생 전용 페이지(/review)에서는 사이트 공통 헤더·하단 고정바를 감춘다.
 * (복습실은 링크와 비밀번호를 아는 수강생만 들어오는 화면이라
 *  원데이 예약·상담 바가 같이 뜨면 어색하다)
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

  if (isReview) return null;
  return <>{children}</>;
}
