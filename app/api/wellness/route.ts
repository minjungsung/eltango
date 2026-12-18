import { NextResponse } from "next/server";
import { CLASSES, GENDERS, findPlan, memoLabel, type DayKey } from "@/lib/wellness";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/wellness — 월·수·목 낮수업 다중 체크 신청 저장.
 *
 * /api/clinic · /api/oneday 와 같은 파이프라인을 그대로 쓴다
 * (GOOGLE_SCRIPT_URL → Apps Script → 첫 수업 PDF 접수 시트 [시간, 이름, 연락처, 메모, 출처]).
 * 시트 열 구조를 바꾸지 않기 위해 체크한 수업·수강권·성별·남기실 말은 메모(memo) 한 칸에 합쳐 보낸다.
 * 출처는 `wellness (직접)` / `wellness (instagram)` 처럼 남겨 다른 신청서와 시트에서 바로 구분된다.
 *
 * 수업과 수강권은 화면이 보낸 이름을 그대로 믿지 않고 lib/wellness.ts 의 id 로만 받는다
 * (오타·장난으로 시트에 엉뚱한 수업이 쌓이지 않게). 검증을 통과하지 못한 요청은
 * Apps Script 를 부르지 않으므로 시트에 테스트 행이 남지 않는다.
 */

type WellnessPayload = {
  classes?: unknown;
  plan?: string;
  name?: string;
  phone?: string;
  gender?: string;
  memo?: string;
  source?: string;
  consent?: boolean;
};

/** 유입 태그는 채널이 늘어도 막히지 않도록 형식만 검사한다(소문자 영숫자·하이픈·밑줄, 64자 — `blog-<slug>` 포함). */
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

/** 화면이 보낸 체크 목록을 아는 수업 id 만 남기고, 시간표 순서로 되돌린다. */
function normalizeClasses(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const picked = new Set(
    raw.filter((v): v is string => typeof v === "string").map((v) => v.trim()),
  );
  return CLASSES.filter((c) => picked.has(c.id)).map((c) => c.id);
}

const DAY_ORDER: DayKey[] = ["MON", "WED", "THU"];

export async function POST(request: Request) {
  let body: WellnessPayload;
  try {
    const parsed: unknown = await request.json();
    // `null`·배열·문자열처럼 객체가 아닌 JSON 은 필드 이름을 읽을 수 없다.
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
    }
    body = parsed as WellnessPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 50);
  const phone = sanitizePhone(body.phone ?? "");
  const gender = (body.gender ?? "").trim();
  const note = (body.memo ?? "").trim().slice(0, 300);
  const src = normalizeSource(body.source ?? "");
  const consent = body.consent === true;
  const classIds = normalizeClasses(body.classes);
  const plan = findPlan((body.plan ?? "").trim());

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (classIds.length === 0) {
    return NextResponse.json({ ok: false, error: "NO_CLASS" }, { status: 400 });
  }
  if (!plan) {
    return NextResponse.json({ ok: false, error: "INVALID_PLAN" }, { status: 400 });
  }
  if (!GENDERS.includes(gender as (typeof GENDERS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_GENDER" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  // 메모는 요일 순서로 정리해 남긴다 — 시트에서 눈으로 훑을 때 시간표와 같은 순서가 되도록.
  const picked = [...CLASSES]
    .filter((c) => classIds.includes(c.id))
    .sort((a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day));
  const classText = picked.map((c) => memoLabel(c)).join(", ");

  const memo = [
    `수업(${picked.length}): ${classText}`,
    `수강권: ${plan.memo}`,
    `성별: ${gender}`,
    note ? `메모: ${note}` : "",
  ]
    .filter(Boolean)
    .join(" / ")
    .slice(0, 900);

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

  if (!scriptUrl) {
    return NextResponse.json({ ok: false, error: "SERVER_NOT_CONFIGURED" }, { status: 500 });
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        memo,
        source: src ? `wellness (${src})` : "wellness (직접)",
      }),
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "UPSTREAM_ERROR", status: res.status },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "NETWORK_ERROR", message: (err as Error).message },
      { status: 502 },
    );
  }
}
