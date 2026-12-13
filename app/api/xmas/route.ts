import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * /api/xmas — 2026 크리스마스 원데이 클래스 신청 저장.
 *
 * /championship 과 같은 방식이다. 별도 시트·환경변수 없이, 새로 만든 구글 폼
 * `2026 엘땅고 크리스마스 원데이 클래스 신청`
 * (formId 1Hqsxf7kApq297kgTsmNCFlW-3Nj4L6smMQUox5n7WlU)의 formResponse 로
 * 서버에서 대신 제출한다. 응답은 폼의 `응답` 탭에 그대로 쌓인다.
 *
 * entry.XXXX 값은 공개 폼 HTML(FB_PUBLIC_LOAD_DATA_)에서 확인한 실제 필드 ID이며,
 * 선택지는 폼의 선택지 문구와 글자까지 같아야 저장된다.
 */

const FORM_RESPONSE_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScoRwV6NBc5g18xsgc4wYLcRD5LOw25qLX3RF23hL2cC5vxOg/formResponse";

const ENTRY = {
  name: "entry.1548727206",
  phone: "entry.1434179407",
  gender: "entry.124094902",
  plan: "entry.497233159",
  companionName: "entry.1072830471",
  companionGender: "entry.617057249",
  firstVisit: "entry.1992378193",
  channel: "entry.699906379",
  sourceParam: "entry.676511881",
  consent: "entry.754661012",
} as const;

/** 폼 선택지와 반드시 동일한 문자열. */
const PLANS = ["1인 신청 30,000원", "2인 동반 50,000원"];
const GENDERS = ["남", "여"];
const FIRST_VISITS = ["처음입니다", "전에 와본 적 있어요"];
const CHANNELS = ["인스타그램", "유튜브", "네이버 블로그·카페", "지인 소개", "기타"];

const CONSENT_ANSWER = "위 개인정보 수집 및 이용에 동의합니다.";

type Payload = {
  name?: string;
  phone?: string;
  gender?: string;
  plan?: string;
  companionName?: string;
  companionGender?: string;
  firstVisit?: string;
  channel?: string;
  source?: string;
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
  const gender = clean(body.gender, 10);
  const plan = clean(body.plan, 40);
  const companionName = clean(body.companionName, 50);
  const companionGender = clean(body.companionGender, 10);
  const firstVisit = clean(body.firstVisit, 40);
  const channel = clean(body.channel, 30);
  const source = clean(body.source, 24).toLowerCase().replace(/[^a-z0-9_-]/g, "");
  const consent = body.consent === true;

  if (!name) {
    return NextResponse.json({ ok: false, error: "INVALID_NAME" }, { status: 400 });
  }
  if (!isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "INVALID_PHONE" }, { status: 400 });
  }
  if (!GENDERS.includes(gender)) {
    return NextResponse.json({ ok: false, error: "INVALID_GENDER" }, { status: 400 });
  }
  if (!PLANS.includes(plan)) {
    return NextResponse.json({ ok: false, error: "INVALID_PLAN" }, { status: 400 });
  }
  if (!FIRST_VISITS.includes(firstVisit)) {
    return NextResponse.json({ ok: false, error: "INVALID_FIRST_VISIT" }, { status: 400 });
  }
  if (channel && !CHANNELS.includes(channel)) {
    return NextResponse.json({ ok: false, error: "INVALID_CHANNEL" }, { status: 400 });
  }
  // 2인 동반은 함께 오는 분 정보가 있어야 자리(남 10 / 여 10)를 잡을 수 있다.
  if (plan === "2인 동반 50,000원") {
    if (!companionName) {
      return NextResponse.json({ ok: false, error: "INVALID_COMPANION_NAME" }, { status: 400 });
    }
    if (!GENDERS.includes(companionGender)) {
      return NextResponse.json({ ok: false, error: "INVALID_COMPANION_GENDER" }, { status: 400 });
    }
  }
  if (!consent) {
    return NextResponse.json({ ok: false, error: "CONSENT_REQUIRED" }, { status: 400 });
  }

  const form = new URLSearchParams();
  form.set(ENTRY.name, name);
  form.set(ENTRY.phone, phone);
  form.set(ENTRY.gender, gender);
  form.set(ENTRY.plan, plan);
  if (companionName) form.set(ENTRY.companionName, companionName);
  if (companionGender) form.set(ENTRY.companionGender, companionGender);
  form.set(ENTRY.firstVisit, firstVisit);
  if (channel) form.set(ENTRY.channel, channel);
  if (source) form.set(ENTRY.sourceParam, source);
  form.set(ENTRY.consent, CONSENT_ANSWER);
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
