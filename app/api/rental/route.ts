import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/rental — 강사님 대관일정표(`/rental`)의 시트 백엔드 프록시.
 *
 * 실제 저장소는 원장님 구글 계정의 Apps Script 웹앱(「엘땅고 대관일정표 DB」)이고
 * 시트는 「엘땅고 A·B홀 대관일정표 DB」 `bookings` 탭이다. 브라우저에서 그 웹앱을
 * 직접 부르면 CORS·리다이렉트 때문에 응답을 읽을 수 없어, 서버에서 대신 부른다.
 *
 *   GET    /api/rental?month=YYYY-MM   → { ok, items }
 *   POST   /api/rental  { date, hall, start, end, instructor, note, password }
 *   DELETE /api/rental  { id, password }
 *
 * 4자리 비밀번호는 이 저장소(공개)에 두지 않는다 — Apps Script 안에서만 검증한다.
 * 그래서 여기서는 비밀번호를 그대로 넘기기만 하고 판정은 웹앱이 한다.
 *
 * 웹앱 주소는 `RENTAL_SCRIPT_URL` 환경변수로 덮어쓸 수 있다. 시트·웹앱을 새로
 * 만들면 그 값만 바꾸면 되고, 없을 때는 아래 기본 배포 주소를 쓴다.
 */
const SCRIPT_URL =
  process.env.RENTAL_SCRIPT_URL ??
  "https://script.google.com/macros/s/AKfycbxRLUAAeMB5eO8h6NffWnjCwRjn3xzFFaFg1R8YxI9uEdnwAhjBcsbtlUZoTc38UsnYQw/exec";

const TIMEOUT_MS = 12_000;

type ScriptOk<T> = T & { ok: true };
type ScriptFail = { ok: false; error?: string; message?: string; conflict?: unknown };

type RentalItem = {
  id: string;
  date: string;
  hall: string;
  start: string;
  end: string;
  instructor: string;
  note: string;
  created_at: string;
};

/** Apps Script 응답은 302 → googleusercontent 로 넘어간다. fetch 가 GET 으로 따라간다. */
async function callScript(path: string, init?: RequestInit): Promise<ScriptOk<unknown> | ScriptFail | { transport: string }> {
  try {
    const res = await fetch(SCRIPT_URL + path, {
      ...init,
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    });
    if (!res.ok) return { transport: "UPSTREAM_" + res.status };
    const text = await res.text();
    try {
      return JSON.parse(text) as ScriptOk<unknown> | ScriptFail;
    } catch {
      return { transport: "BAD_RESPONSE" };
    }
  } catch (err) {
    return { transport: (err as Error).name === "TimeoutError" ? "TIMEOUT" : "NETWORK_ERROR" };
  }
}

function upstreamFail(transport: string) {
  const message =
    transport === "TIMEOUT"
      ? "구글 시트 응답이 늦습니다. 잠시 뒤 다시 시도해 주세요."
      : "구글 시트에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
  return NextResponse.json({ ok: false, error: transport, message }, { status: 502 });
}

export async function GET(request: Request) {
  const month = new URL(request.url).searchParams.get("month") ?? "";
  const query = /^\d{4}-\d{2}$/.test(month) ? `?action=list&month=${month}` : "?action=list";

  const data = await callScript(query, { method: "GET" });
  if ("transport" in data) return upstreamFail(data.transport);
  if (!data.ok) {
    return NextResponse.json(
      { ok: false, error: data.error ?? "UPSTREAM_ERROR", message: data.message ?? "" },
      { status: 502 }
    );
  }

  const items = ((data as { items?: RentalItem[] }).items ?? []).filter(
    (it) => it && /^\d{4}-\d{2}-\d{2}$/.test(it.date) && ["A", "B"].includes(it.hall)
  );
  return NextResponse.json(
    { ok: true, items, count: items.length },
    { headers: { "Cache-Control": "no-store" } }
  );
}

type BookingPayload = {
  action?: string;
  id?: string;
  items?: ItemPayload[];
  date?: string;
  hall?: string;
  start?: string;
  end?: string;
  instructor?: string;
  note?: string;
  password?: string;
};

type ItemPayload = {
  date?: string;
  hall?: string;
  start?: string;
  end?: string;
  instructor?: string;
  note?: string;
};

const HALLS = ["A", "B"];

/** 한 건을 다듬는다(여러 건 등록·수정 공통). */
function cleanItem(raw: ItemPayload) {
  return {
    date: (raw.date ?? "").trim(),
    hall: (raw.hall ?? "").trim().toUpperCase(),
    start: (raw.start ?? "").trim(),
    end: (raw.end ?? "").trim(),
    instructor: (raw.instructor ?? "").trim(),
    note: (raw.note ?? "").trim().slice(0, 120),
  };
}

/** 단건과 같은 기준으로 미리 걸러 준다(세부 판정은 웹앱이 한다). */
function itemError(item: ReturnType<typeof cleanItem>) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return { error: "INVALID_DATE", message: "날짜를 다시 골라 주세요." };
  if (!HALLS.includes(item.hall)) return { error: "INVALID_HALL", message: "홀은 A홀 또는 B홀만 고를 수 있습니다." };
  if (!/^\d{2}:\d{2}$/.test(item.start) || !/^\d{2}:\d{2}$/.test(item.end)) return { error: "INVALID_TIME", message: "시작·종료 시각을 다시 골라 주세요." };
  if (!item.instructor || item.instructor.length > 20) return { error: "INVALID_INSTRUCTOR", message: "강사명을 골라 주세요." };
  return null;
}

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const action = (body.action ?? "").trim();

  /* 반복 등록 — 한 번의 호출로 여러 건 */
  if (action === "addMany") {
    const password = (body.password ?? "").trim();
    if (!/^\d{4}$/.test(password)) {
      return NextResponse.json({ ok: false, error: "WRONG_PASSWORD", message: "비밀번호 4자리를 넣어 주세요." }, { status: 401 });
    }
    const raw = Array.isArray(body.items) ? body.items : [];
    if (raw.length === 0) {
      return NextResponse.json({ ok: false, error: "INVALID_ITEMS", message: "등록할 일정이 없습니다." }, { status: 400 });
    }
    if (raw.length > 60) {
      return NextResponse.json({ ok: false, error: "INVALID_ITEMS", message: "한 번에 60건까지 등록할 수 있습니다." }, { status: 400 });
    }
    const items = raw.map(cleanItem);
    for (const item of items) {
      const bad = itemError(item);
      if (bad) return NextResponse.json({ ok: false, ...bad }, { status: 400 });
    }

    const data = await callScript("", { method: "POST", body: JSON.stringify({ action: "addMany", password, items }) });
    if ("transport" in data) return upstreamFail(data.transport);
    if (!data.ok) return scriptError(data);
    const added = (data as { added?: RentalItem[] }).added ?? [];
    const skipped = (data as { skipped?: unknown[] }).skipped ?? [];
    return NextResponse.json(
      { ok: true, added, skipped, count: (data as { count?: number }).count ?? added.length },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  /* 수정 — 같은 id 행을 덮어쓴다 */
  if (action === "update") {
    const password = (body.password ?? "").trim();
    const id = (body.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ ok: false, error: "INVALID_ID", message: "수정할 일정을 다시 골라 주세요." }, { status: 400 });
    }
    if (!/^\d{4}$/.test(password)) {
      return NextResponse.json({ ok: false, error: "WRONG_PASSWORD", message: "비밀번호 4자리를 넣어 주세요." }, { status: 401 });
    }
    const item = cleanItem(body);
    const bad = itemError(item);
    if (bad) return NextResponse.json({ ok: false, ...bad }, { status: 400 });

    const data = await callScript("", { method: "POST", body: JSON.stringify({ action: "update", password, id, ...item }) });
    if ("transport" in data) return upstreamFail(data.transport);
    if (!data.ok) return scriptError(data);
    return NextResponse.json({ ok: true, item: (data as { item?: RentalItem }).item }, { headers: { "Cache-Control": "no-store" } });
  }

  const date = (body.date ?? "").trim();
  const hall = (body.hall ?? "").trim().toUpperCase();
  const start = (body.start ?? "").trim();
  const end = (body.end ?? "").trim();
  const instructor = (body.instructor ?? "").trim();
  const note = (body.note ?? "").trim().slice(0, 120);
  const password = (body.password ?? "").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ ok: false, error: "INVALID_DATE", message: "날짜를 다시 골라 주세요." }, { status: 400 });
  }
  if (!HALLS.includes(hall)) {
    return NextResponse.json({ ok: false, error: "INVALID_HALL", message: "홀은 A홀 또는 B홀만 고를 수 있습니다." }, { status: 400 });
  }
  if (!/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end)) {
    return NextResponse.json({ ok: false, error: "INVALID_TIME", message: "시작·종료 시각을 다시 골라 주세요." }, { status: 400 });
  }
  if (!instructor || instructor.length > 20) {
    return NextResponse.json({ ok: false, error: "INVALID_INSTRUCTOR", message: "강사명을 골라 주세요." }, { status: 400 });
  }
  if (!/^\d{4}$/.test(password)) {
    return NextResponse.json({ ok: false, error: "WRONG_PASSWORD", message: "비밀번호 4자리를 넣어 주세요." }, { status: 401 });
  }

  const data = await callScript("", {
    method: "POST",
    body: JSON.stringify({ action: "add", password, date, hall, start, end, instructor, note }),
  });
  if ("transport" in data) return upstreamFail(data.transport);
  if (!data.ok) return scriptError(data);
  return NextResponse.json({ ok: true, item: (data as { item?: RentalItem }).item }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: Request) {
  let body: { id?: string; password?: string };
  try {
    body = (await request.json()) as { id?: string; password?: string };
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const id = (body.id ?? "").trim();
  const password = (body.password ?? "").trim();
  if (!id) {
    return NextResponse.json({ ok: false, error: "INVALID_ID", message: "삭제할 일정을 다시 골라 주세요." }, { status: 400 });
  }
  if (!/^\d{4}$/.test(password)) {
    return NextResponse.json({ ok: false, error: "WRONG_PASSWORD", message: "비밀번호 4자리를 넣어 주세요." }, { status: 401 });
  }

  const data = await callScript("", { method: "POST", body: JSON.stringify({ action: "delete", password, id }) });
  if ("transport" in data) return upstreamFail(data.transport);
  if (!data.ok) return scriptError(data);
  return NextResponse.json({ ok: true, deleted: (data as { deleted?: unknown }).deleted }, { headers: { "Cache-Control": "no-store" } });
}

/** 웹앱이 준 오류 코드를 화면이 다루기 좋은 상태 코드로 옮긴다. */
function scriptError(data: ScriptFail) {
  const error = data.error ?? "UPSTREAM_ERROR";
  const status =
    error === "WRONG_PASSWORD" ? 401 : error === "OVERLAP" ? 409 : error === "NOT_FOUND" ? 404 : error.startsWith("INVALID_") || error === "OUT_OF_HOURS" ? 400 : 502;
  return NextResponse.json(
    { ok: false, error, message: data.message ?? "등록하지 못했습니다. 잠시 뒤 다시 시도해 주세요.", conflict: data.conflict },
    { status }
  );
}
