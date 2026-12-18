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

/**
 * 유입 경로 태그 — 채널이 늘어도 신청이 막히지 않도록 허용 목록 대신 형식만 검사한다.
 * 소문자 영숫자·하이픈·언더스코어 1~64자만 통과시키고, 비었거나 형식 밖이면 "직접"으로 폴백.
 */
const SOURCE_PATTERN = /^[a-z0-9_-]{1,64}$/;

function normalizeSource(raw: string): string {
  const value = raw.trim().toLowerCase();
  return SOURCE_PATTERN.test(value) ? value : "";
}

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
  const src = normalizeSource(body.source ?? "");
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
      body: JSON.stringify({
        name,
        phone,
        memo,
        source: src ? `guide (${src})` : "guide (직접)",
      }),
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
