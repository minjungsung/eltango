import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /guide — 《처음 배우는 탱고, 첫 수업 안내서》 리드 폼.
 * 기존 수강신청(/api/register)과 같은 파이프라인(GOOGLE_SCRIPT_URL → Apps Script → 시트)을
 * 그대로 쓰고, 관심 수업·희망 요일은 메모(memo) 한 칸에 합쳐 보낸다.
 * 시트 열 구조([시간, 이름, 연락처, 메모, 출처])를 바꾸지 않기 위해서다.
 */

type GuidePayload = {
  name?: string;
  phone?: string;
  classInterest?: string;
  preferredDay?: string;
  source?: string;
  consent?: boolean;
};

const CLASS_OPTIONS = [
  "원데이 체험 (30,000원)",
  "초급반 일 17:00",
  "초급반 수 19:00",
  "초급반 월 11:30 낮반",
  "시니어 탱고 전문가 과정",
  "아직 정하지 못함",
];

const DAY_OPTIONS = ["", "평일 저녁", "주말 오후", "평일 낮"];

/** 유입 경로 허용 목록 — 시트 `출처` 열은 guide로 두고, 메모에만 남깁니다. */
const SOURCE_OPTIONS = [
  "threads",
  "ig",
  "reel",
  "yt",
  "blog",
  "naver",
  "daangn",
  "link",
];

function sanitizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, "");
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export async function POST(request: Request) {
  let body: GuidePayload;
  try {
    body = (await request.json()) as GuidePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const phone = sanitizePhone(body.phone ?? "");
  const classInterest = (body.classInterest ?? "").trim();
  const preferredDay = (body.preferredDay ?? "").trim();
  const src = (body.source ?? "").trim().toLowerCase();
  const consent = body.consent === true;

  if (!name || name.length > 50) {
    return NextResponse.json(
      { ok: false, error: "INVALID_NAME" },
      { status: 400 }
    );
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json(
      { ok: false, error: "INVALID_PHONE" },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: "CONSENT_REQUIRED" },
      { status: 400 }
    );
  }
  if (classInterest && !CLASS_OPTIONS.includes(classInterest)) {
    return NextResponse.json(
      { ok: false, error: "INVALID_CLASS" },
      { status: 400 }
    );
  }
  if (!DAY_OPTIONS.includes(preferredDay)) {
    return NextResponse.json(
      { ok: false, error: "INVALID_DAY" },
      { status: 400 }
    );
  }
  if (src && !SOURCE_OPTIONS.includes(src)) {
    return NextResponse.json(
      { ok: false, error: "INVALID_SOURCE" },
      { status: 400 }
    );
  }

  const memo = [
    "요청: 첫 수업 안내서 PDF",
    `관심 수업: ${classInterest || "미선택"}`,
    preferredDay ? `희망 요일: ${preferredDay}` : "희망 요일: 상관없음",
    `유입: ${src || "직접"}`,
  ].join(" / ");

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

  if (!scriptUrl) {
    return NextResponse.json(
      { ok: false, error: "SERVER_NOT_CONFIGURED" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, memo, source: "guide" }),
      redirect: "follow",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "UPSTREAM_ERROR", status: res.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, pdf: "/files/eltango-first-tango-guide.pdf" });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "NETWORK_ERROR", message: (err as Error).message },
      { status: 502 }
    );
  }
}
