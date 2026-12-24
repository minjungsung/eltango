import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/beginner — /beginner 인라인 신청서(정규 4주 초급반 네 반) 저장.
 *
 * /api/wellness · /api/oneday 와 같은 파이프라인을 그대로 쓴다
 * (GOOGLE_SCRIPT_URL → Apps Script → 수강신청 시트 [시간, 이름, 연락처, 메모, 출처]).
 * 시트 열 구조를 바꾸지 않기 위해 신청 반·성별·메모는 메모(memo) 한 칸에 합쳐 보낸다.
 * 출처는 `beginner (직접)` / `beginner (instagram)` 처럼 남겨 다른 신청서와 시트에서 구분된다.
 *
 * 반 id 목록은 app/[locale]/beginner/classes.ts 와 같은 순서·같은 키다
 * (일 → 수 저녁 → 수 낮 → 월, 2026-12-22 원장님 "순서 거꾸로").
 * 검증을 통과하지 못한 요청은 Apps Script 를 부르지 않으므로 시트에 테스트 행이 남지 않는다.
 *
 * 2026-12-25 Phase 1: 신청서의 선택 항목 `어디서 알게 됐나요?(channel)` 를 나머지 항목과 같이
 * 메모 한 칸에 `유입: ...` 로 합쳐 보낸다(시트 열 구조·Apps Script 전달 필드는 그대로).
 * channel 은 허용 목록(아래 CHANNELS)에 있는 값만 받고, 잘못된 값은 400 INVALID_CHANNEL.
 */

type BeginnerPayload = {
  classId?: string;
  name?: string;
  phone?: string;
  gender?: string;
  channel?: string;
  memo?: string;
  source?: string;
  consent?: boolean;
};

/** 신청 반 id → 시트 메모에 적을 이름. classes.ts 의 CLASSES 와 한 짝이다. */
const CLASS_LABELS: Record<string, string> = {
  sun: "일 17:00–18:30 주말반 Lv.1 (90분 · 1/3 개강)",
  "wed-eve": "수 19:00–20:30 평일 저녁반 Lv.1 (90분 · 1/6 개강)",
  "wed-day": "수 11:30–12:30 수요일 낮반 Lv.1 (60분 · 1/6 개강)",
  mon: "월 11:30–12:20 낮반 웰니스 Lv.1 (50분 · 1/4 개강)",
};

const GENDERS = ["여성", "남성"];

/** 유입경로 허용 목록 — beginner-form.tsx · lib/oneday.ts 와 같은 문구. */
const CHANNELS = [
  "네이버 검색·블로그",
  "인스타·스레드",
  "유튜브",
  "당근",
  "지인 소개",
  "ChatGPT·AI 추천",
  "기타",
];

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
  let body: BeginnerPayload;
  try {
    const parsed: unknown = await request.json();
    // `null`·배열·문자열처럼 객체가 아닌 JSON 은 필드 이름을 읽을 수 없다.
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
    }
    body = parsed as BeginnerPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 50);
  const phone = sanitizePhone(body.phone ?? "");
  const gender = (body.gender ?? "").trim();
  const channel = (body.channel ?? "").trim();
  const note = (body.memo ?? "").trim().slice(0, 300);
  const classId = (body.classId ?? "").trim();
  const src = normalizeSource(body.source ?? "");
  const consent = body.consent === true;

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (!Object.prototype.hasOwnProperty.call(CLASS_LABELS, classId)) {
    return NextResponse.json({ ok: false, error: "INVALID_CLASS" }, { status: 400 });
  }
  if (!GENDERS.includes(gender)) {
    return NextResponse.json({ ok: false, error: "INVALID_GENDER" }, { status: 400 });
  }
  if (channel && !CHANNELS.includes(channel)) {
    return NextResponse.json({ ok: false, error: "INVALID_CHANNEL" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const memo = [
    `수업: ${CLASS_LABELS[classId]}`,
    `성별: ${gender}`,
    `유입: ${channel || "미선택"}`,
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
        source: src ? `beginner (${src})` : "beginner (직접)",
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
