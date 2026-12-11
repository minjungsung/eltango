import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/championship — 2026 Eltango Championship 참가 신청 저장.
 *
 * 별도 시트·환경변수 없이, 원장님이 만든 구글 폼
 * `2026 Eltango Championship 참가 신청서`
 * (formId 1x87-IVWMxD-CXi5nlWtmIKs0Uk7B2DEDeOy8XTuHfMU)의 formResponse 로
 * 서버에서 대신 제출한다. 응답은 폼의 `응답` 탭에 그대로 쌓인다.
 *
 * entry.XXXX 값은 공개 폼 HTML(FB_PUBLIC_LOAD_DATA_)에서 확인한 실제 필드 ID이며,
 * 선택지는 폼의 선택지 문구와 글자까지 같아야 저장된다.
 */

const FORM_RESPONSE_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfANs1m9CR7vHsKI2RjOQ9BAzA3HkkCQIyvMVsKrXGjWVAATg/formResponse";

const ENTRY = {
  name: "entry.1087121871",
  phone: "entry.1797286853",
  division: "entry.111069729",
  position: "entry.1381410291",
  history: "entry.501733488",
  depositor: "entry.1605275239",
  consent: "entry.647249145",
  message: "entry.482209199",
} as const;

/** 폼 선택지와 반드시 동일한 문자열. */
const DIVISIONS = [
  "잭앤질 탱고부문 (1부문 · 25,000원)",
  "밀롱가부문 (1부문 · 25,000원)",
  "탱고+밀롱가 (2부문 · 40,000원)",
];

const POSITIONS = ["리더 (Leader)", "팔로워 (Follower)"];

const CONSENT_ANSWER = "위 개인정보 수집 및 이용에 동의합니다.";

type Payload = {
  name?: string;
  phone?: string;
  division?: string;
  position?: string;
  history?: string;
  depositor?: string;
  message?: string;
  consent?: boolean;
};

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });
  }

  const name = clean(body.name, 50);
  const phone = clean(body.phone, 20).replace(/[^\d+\-()\s]/g, "");
  const division = clean(body.division, 60);
  const position = clean(body.position, 30);
  const history = clean(body.history, 100);
  const depositor = clean(body.depositor, 50);
  const message = clean(body.message, 500);
  const consent = body.consent === true;

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (!DIVISIONS.includes(division)) {
    return NextResponse.json({ ok: false, error: "INVALID_DIVISION" }, { status: 400 });
  }
  if (!POSITIONS.includes(position)) {
    return NextResponse.json({ ok: false, error: "INVALID_POSITION" }, { status: 400 });
  }
  if (!history) {
    return NextResponse.json({ ok: false, error: "INVALID_HISTORY" }, { status: 400 });
  }
  if (!depositor) {
    return NextResponse.json({ ok: false, error: "INVALID_DEPOSITOR" }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const form = new URLSearchParams();
  form.set(ENTRY.name, name);
  form.set(ENTRY.phone, phone);
  form.set(ENTRY.division, division);
  form.set(ENTRY.position, position);
  form.set(ENTRY.history, history);
  form.set(ENTRY.depositor, depositor);
  form.set(ENTRY.consent, CONSENT_ANSWER);
  if (message) form.set(ENTRY.message, message);
  form.set("fvv", "1");
  form.set("pageHistory", "0");

  try {
    const res = await fetch(FORM_RESPONSE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        // 구글 폼이 서버 요청을 봇으로 보고 막지 않도록 일반 브라우저 UA를 쓴다.
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        Accept: "text/html,application/xhtml+xml",
      },
      body: form.toString(),
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: "UPSTREAM_ERROR", status: res.status },
        { status: 502 }
      );
    }

    // 접수 성공 페이지에만 나오는 문구로 실제 저장 여부를 확인한다.
    const html = await res.text();
    const recorded =
      /response has been recorded/i.test(html) || /응답이 기록되었습니다/.test(html);
    if (!recorded) {
      return NextResponse.json({ ok: false, error: "NOT_RECORDED" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "NETWORK_ERROR", message: (error as Error).message },
      { status: 502 }
    );
  }
}
