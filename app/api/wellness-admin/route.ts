import { NextResponse } from "next/server";

/**
 * /api/wellness-admin — 강사용 /wellness-admin 화면의 시트 백엔드 프록시.
 *
 * 브라우저는 이 사이트의 /api/wellness-admin 만 부르고, 서버가 Apps Script 웹앱
 * (「엘땅고 상담신청」 — /api/wellness 와 같은 GOOGLE_SCRIPT_URL)을 대신 호출한다.
 *   GET  /api/wellness-admin
 *        → { ok, applicants[], attendance[], fetchedAt }
 *   POST /api/wellness-admin { action: "updateStatus", row, status }
 *        → { ok, applicants[] }
 *   POST /api/wellness-admin { action: "updateMemo", row, memo }
 *        → { ok, applicants[] }
 *   POST /api/wellness-admin { action: "saveAttendance", date, className, name, phone, status }
 *        → { ok, attendance[] }
 *
 * 2026-12-22 원장님 지시로 비밀번호(PIN)는 없앴다 — /wellness-admin 링크를 가진
 * 사람은 누구든 바로 명단·출석부를 볼 수 있다(화면은 noindex, nofollow).
 * 시트 ID·웹앱 주소·개인정보는 저장소에 하드코딩하지 않고, 이 서버 라우트가
 * 런타임에 환경변수 GOOGLE_SCRIPT_URL 로 불러온다.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TIMEOUT_MS = 15_000;
const ADMIN_ACTIONS = new Set(["list", "updateStatus", "updateMemo", "saveAttendance"]);

type Applicant = {
  row: number;
  appliedAt: string;
  name: string;
  phone: string;
  gender: string;
  classes: string;
  plan: string;
  source: string;
  status: string;
  memo: string;
};

type Attendance = {
  row: number;
  date: string;
  className: string;
  name: string;
  phone: string;
  status: string;
  recordedAt: string;
  memo: string;
};

type ScriptResponse = {
  ok?: boolean;
  error?: string;
  message?: string;
  applicants?: Applicant[];
  attendance?: Attendance[];
  fetchedAt?: string;
};

type CallResult = { transport: string } | ScriptResponse;

async function callScript(url: string, init: RequestInit): Promise<CallResult> {
  try {
    const res = await fetch(url, {
      ...init,
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
    if (!res.ok) return { transport: "UPSTREAM_" + res.status };
    const text = await res.text();
    try {
      return JSON.parse(text) as ScriptResponse;
    } catch {
      return { transport: "BAD_RESPONSE" };
    }
  } catch (err) {
    const name = (err as Error).name;
    return { transport: name === "TimeoutError" ? "TIMEOUT" : "NETWORK_ERROR" };
  }
}

function isTransport(data: CallResult): data is { transport: string } {
  return typeof (data as { transport?: unknown }).transport === "string";
}

function upstreamFail(transport: string) {
  const message =
    transport === "TIMEOUT"
      ? "구글 시트 응답이 늦습니다. 잠시 뒤 다시 시도해 주세요."
      : "구글 시트에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
  return NextResponse.json({ ok: false, error: transport, message }, { status: 502 });
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asRow(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n >= 2 ? Math.floor(n) : 0;
}

export async function GET() {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    return NextResponse.json({ ok: false, error: "SERVER_NOT_CONFIGURED" }, { status: 500 });
  }

  const data = await callScript(`${scriptUrl}?action=list&_t=${Date.now()}`, { method: "GET" });
  if (isTransport(data)) return upstreamFail(data.transport);
  if (!data.ok) {
    return NextResponse.json(
      { ok: false, error: data.error ?? "UPSTREAM_ERROR", message: data.message ?? "" },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      applicants: data.applicants ?? [],
      attendance: data.attendance ?? [],
      fetchedAt: data.fetchedAt ?? "",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const action = asString(body.action);
  if (!ADMIN_ACTIONS.has(action) || action === "list") {
    return NextResponse.json({ ok: false, error: "INVALID_ACTION" }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  if (action === "updateStatus") {
    const row = asRow(body.row);
    const status = asString(body.status);
    if (!row || (status !== "대기" && status !== "입금확인")) {
      return NextResponse.json({ ok: false, error: "INVALID_REQUEST" }, { status: 400 });
    }
    payload = { action, row, status };
  } else if (action === "updateMemo") {
    const row = asRow(body.row);
    if (!row) {
      return NextResponse.json({ ok: false, error: "INVALID_REQUEST" }, { status: 400 });
    }
    payload = { action, row, memo: asString(body.memo).slice(0, 300) };
  } else {
    const date = asString(body.date);
    const numberOf = asString(body.name);
    const status = asString(body.status);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !asString(body.className) ||
      !numberOf ||
      !["출석", "결석", "지각", ""].includes(status)
    ) {
      return NextResponse.json({ ok: false, error: "INVALID_REQUEST" }, { status: 400 });
    }
    payload = {
      action,
      date,
      className: asString(body.className),
      name: numberOf,
      phone: asString(body.phone),
      status,
    };
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    return NextResponse.json({ ok: false, error: "SERVER_NOT_CONFIGURED" }, { status: 500 });
  }

  const data = await callScript(scriptUrl, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (isTransport(data)) return upstreamFail(data.transport);
  if (!data.ok) {
    return NextResponse.json(
      { ok: false, error: data.error ?? "UPSTREAM_ERROR", message: data.message ?? "" },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      applicants: data.applicants ?? null,
      attendance: data.attendance ?? null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
