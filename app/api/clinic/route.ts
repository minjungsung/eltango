import { NextResponse } from "next/server";
import { GENDERS, STARTS } from "@/lib/clinic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/clinic — 시니어 소그룹 클리닉 과정 신청 저장.
 *
 * /api/register · /api/guide · /api/oneday 와 같은 파이프라인을 그대로 쓴다
 * (GOOGLE_SCRIPT_URL → Apps Script → 수강신청 시트 [시간, 이름, 연락처, 메모, 출처]).
 * 시트 열 구조를 바꾸지 않기 위해 과정·성별·희망 시작·남기실 말은 메모(memo) 한 칸에 합쳐 보낸다.
 * 출처는 `clinic (kakao)` 처럼 남겨 /guide 리드·/oneday 신청과 시트에서 바로 구분된다.
 *
 * /api/guide 를 그대로 재사용하지 않은 이유: 그 라우트는 관심 수업을 고정 목록에서만 받고
 * 메모를 서버에서 만든다(자유 메모 칸이 없다). 성별·희망 시작·남기실 말을 잃지 않으려면
 * 필드를 받는 라우트가 하나 필요해서, 기존 라우트를 고치지 않고 이 파일 하나만 새로 둔다.
 * 시트(첫 수업 PDF 접수 시트)는 GOOGLE_SCRIPT_URL 로 같다.
 *
 * 검증을 통과하지 못한 요청은 Apps Script 를 부르지 않는다(시트에 테스트 행이 쌓이지 않게).
 */

type ClinicPayload = {
  name?: string;
  phone?: string;
  gender?: string;
  start?: string;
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

export async function POST(request: Request) {
  let body: ClinicPayload;
  try {
    const parsed: unknown = await request.json();
    // `null`·배열·문자열처럼 객체가 아닌 JSON 은 필드 이름을 읽을 수 없다.
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
    }
    body = parsed as ClinicPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 50);
  const phone = sanitizePhone(body.phone ?? "");
  const gender = (body.gender ?? "").trim();
  const start = (body.start ?? "").trim();
  const note = (body.memo ?? "").trim().slice(0, 300);
  const src = normalizeSource(body.source ?? "");
  const consent = body.consent === true;

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!phone || !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (!GENDERS.includes(gender as (typeof GENDERS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_GENDER" }, { status: 400 });
  }
  if (!STARTS.includes(start as (typeof STARTS)[number])) {
    return NextResponse.json({ ok: false, error: "INVALID_START" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const memo = [
    "과정: 시니어 소그룹 클리닉 (수 11:30)",
    `성별: ${gender}`,
    `희망 시작: ${start}`,
    note ? `메모: ${note}` : "",
  ]
    .filter(Boolean)
    .join(" / ");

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
        source: src ? `clinic (${src})` : "clinic (직접)",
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
