import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { WellnessAdminClient } from "./wellness-admin-client";
import "./wellness-admin.css";

/**
 * /wellness-admin — 강사용 웰니스 신청자 명단 · 출석부 (2026-12-22 신설).
 *
 *  · 링크를 가진 강사가 바로 여는 숨은 관리 화면 — 비밀번호 없음(원장님 지시 2026-12-22).
 *  · 검색엔진에는 절대 올리지 않는다: robots noindex, nofollow (사이트맵·메뉴·내부링크 없음).
 *  · 기존 /wellness · /staff 등 다른 페이지는 건드리지 않고 새 파일 4개로만 만든다.
 *  · 실제 데이터는 브라우저 → /api/wellness-admin → Apps Script → 구글 시트.
 */

export const metadata: Metadata = {
  title: "웰니스 강사용 관리 · 엘땅고 강남본점",
  description: "엘땅고 웰니스 강사용 신청자 명단과 출석부입니다.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function WellnessAdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <WellnessAdminClient />;
}
