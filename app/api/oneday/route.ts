import { NextResponse } from "next/server";
import { AGE_GROUPS, CHANNELS, EXPERIENCES, GENDERS, isValidLesson } from "@/lib/oneday";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/oneday — 연령대별 원데이·초급 신청 저장.
 *
 * /api/register · /api/guide 와 같은 파이프라인을 그대로 쓴다
 * (GOOGLE_SCRIPT_URL → Apps Script → 수강신청 시트 [시간, 이름, 연락처, 메모, 출처]).
 * 시트 열 구조를 바꾸지 않기 위해 연령대·수업·성별·경험·유입은 메모(memo) 한 칸에 합쳐 보낸다.
 * 출처는 `oneday (threads)` 처럼 남겨 /guide 리드와 구분한다.
 *
 * 화면(public 이 아닌 React 폼)은 이 라우트로 JSON 을 보내고, 여기서만 시트에 쓴다.
 * 검증을 통과하지 못한 요청은 Apps Script 를 부르지 않는다(테스트 데이터가 쌓이지 않게).
 */

type OnedayPayload = {
  name?: string;
  phone?: string;
  age?: string;
  lesson?: string;
  gender?: string;
  experience?: string;
  channel?: string;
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

export async function POST(request: Request) {
  let body: OnedayPayload;
  try {
    const parsed: unknown = await request.json();
    // `null`·배열·문자열처럼 객체가 아닌 JSON 은 필드 이름을 읽을 수 없다.
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
    }
    body = parsed as OnedayPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 50);
  const phone = sanitizePhone(body.phone ?? "");
  const age = (body.age ?? "").trim();
  const lesson = (body.lesson ?? "").trim();
  const gender = (body.gender ?? "").trim();
  const experience = (body.experience ?? "").trim();
  const channel = (body.channel ?? "").trim();
  const src = normalizeSource(body.source ?? "");
  const consent = body.consent === true;

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (!AGE_GROUPS.includes(age as (typeof AGE_GROUPS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_AGE" }, { status: 400 });
  }
  if (!isValidLesson(age, lesson)) {
    return NextResponse.json({ ok: false, error: "INVALID_LESSON" }, { status: 400 });
  }
  if (!GENDERS.includes(gender as (typeof GENDERS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_GENDER" }, { status: 400 });
  }
  if (!EXPERIENCES.includes(experience as (typeof EXPERIENCES)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_EXPERIENCE" }, { status: 400 });
  }
  if (channel && !CHANNELS.includes(channel as (typeof CHANNELS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_CHANNEL" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const memo = [
    `연령대: ${age}`,
    `희망 수업: ${lesson}`,
    `성별: ${gender}`,
    `경험: ${experience}`,
    `유입: ${channel || "미선택"}`,
  ].join(" / ");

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
        source: src ? `oneday (${src})` : "oneday (직접)",
      }),
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "UPSTREAM_ERROR", status: res.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "NETWORK_ERROR", message: (err as Error).message },
      { status: 502 }
    );
  }
}
