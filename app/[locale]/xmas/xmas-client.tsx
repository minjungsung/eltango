"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { readSourceParam, trackGaEvent } from "@/lib/ga4";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { PAY_ACCOUNT, PAY_ACCOUNT_LINE } from "@/lib/payment";

const TEL = "0507-1404-9899";

type Plan = {
  id: "solo" | "duo";
  label: string;
  /** 구글 폼 `신청 유형` 선택지와 글자까지 동일해야 응답이 저장된다. */
  formValue: string;
  price: number;
  note: string;
};

const PLANS: Plan[] = [
  {
    id: "solo",
    label: "혼자 신청",
    formValue: "1인 신청 30,000원",
    price: 30000,
    note: "1인 30,000원",
  },
  {
    id: "duo",
    label: "둘이 신청",
    formValue: "2인 동반 50,000원",
    price: 50000,
    note: "2인 50,000원",
  },
];

const GENDERS = ["남", "여"] as const;

/** 입금 계좌 — 값은 lib/payment.ts 한 곳에 있다(/beginner 입금 안내와 같은 값). */
const ACCOUNT = PAY_ACCOUNT;
const ACCOUNT_TEXT = PAY_ACCOUNT_LINE;

/** https 가 아니거나 클립보드 권한이 막힌 브라우저를 위한 예비 복사. */
function copyFallback(text: string): boolean {
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.top = "-1000px";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

const FIRST_VISITS = [
  { id: "first", label: "처음이에요", formValue: "처음입니다" },
  { id: "again", label: "전에 와봤어요", formValue: "전에 와본 적 있어요" },
] as const;

const CHANNELS = ["인스타그램", "유튜브", "네이버 블로그·카페", "지인 소개", "기타"] as const;

const CONSENT_HELP =
  "수집 항목: 성함·연락처·성별·동반인 정보·방문 이력·유입경로 · 이용 목적: 신청 접수와 안내 연락 · 보유 기간: 클래스 종료 후 3개월 이내 파기";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

type Errors = Partial<
  Record<
    "name" | "phone" | "gender" | "plan" | "companionName" | "companionGender" | "firstVisit" | "consent",
    string
  >
>;

type Done = {
  name: string;
  plan: Plan;
  people: string;
  phone: string;
};

export function XmasForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<(typeof GENDERS)[number] | "">("");
  const [planId, setPlanId] = useState<Plan["id"]>("solo");
  const [companionName, setCompanionName] = useState("");
  const [companionGender, setCompanionGender] = useState<(typeof GENDERS)[number] | "">("");
  const [firstVisit, setFirstVisit] = useState<(typeof FIRST_VISITS)[number]["formValue"] | "">("");
  const [channel, setChannel] = useState<(typeof CHANNELS)[number] | "">("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "number" | "line" | "fail">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyText(text: string, kind: "number" | "line") {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = copyFallback(text);

    // 계좌번호는 숫자만, '금액까지' 는 은행·예금주·금액을 한 줄로 넣는다.
    setCopyState(ok ? kind : "fail");
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  }

  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];
  const isDuo = plan.id === "duo";

  // 광고·링크 주소의 ?source= 값(허용 형식만)은 제출할 때 읽어 신청서에 함께 담는다.

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "성함을 적어주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어주세요.";
    else if (digits.length < 9 || digits.length > 15) next.phone = "연락 가능한 번호를 정확히 적어주세요.";
    if (!gender) next.gender = "성별을 선택해 주세요.";
    if (isDuo) {
      if (!companionName.trim()) next.companionName = "함께 오시는 분 성함을 적어주세요.";
      if (!companionGender) next.companionGender = "함께 오시는 분 성별을 선택해 주세요.";
    }
    if (!firstVisit) next.firstVisit = "첫 방문 여부를 선택해 주세요.";
    if (!consent) next.consent = "개인정보 수집·이용에 동의해 주세요.";
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFail("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }
    if (!firstVisit) return;

    setSending(true);
    try {
      const src = readSourceParam();
      const res = await fetch("/api/xmas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          gender,
          plan: plan.formValue,
          companionName: isDuo ? companionName.trim() : "",
          companionGender: isDuo ? companionGender : "",
          firstVisit,
          channel,
          source: src,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");

      // 신청 완료 = 광고 전환. 픽셀·GA4 가 꺼져 있으면 조용히 아무 일도 하지 않는다.
      const params = {
        content_name: "2026 크리스마스 원데이 클래스",
        content_category: "xmas_form",
        value: plan.price,
        currency: "KRW",
        ...(src ? { source: src } : {}),
      };
      trackMetaEvent("Lead", params);
      trackGaEvent("generate_lead", { ...params, meta_event: "Lead" });

      setDone({
        name: name.trim(),
        plan,
        people: isDuo ? `${gender} · ${companionName.trim()}(${companionGender})` : gender,
        phone: phone.trim(),
      });
      window.setTimeout(() => {
        doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    } catch {
      setFail(
        `신청을 저장하지 못했어요. 잠시 후 다시 시도하시거나 ${TEL}로 연락 주세요.`
      );
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="xmas-card xmas-done" ref={doneRef} role="status" aria-live="polite">
        <div className="xmas-done-mark" aria-hidden>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="16" cy="16" r="14" />
            <path d="m10 16.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="xmas-serif xmas-done-eyebrow">RESERVED</p>
        <h3>신청이 접수되었습니다</h3>
        <p className="xmas-done-sub">
          {done.name} 님, 크리스마스 원데이 자리를 잡아두었어요.
          <br />
          아래 계좌로 참가비를 입금해 주세요.
        </p>

        <dl className="xmas-done-list">
          <div>
            <dt>신청</dt>
            <dd>
              {done.plan.label} · {done.people}
            </dd>
          </div>
          <div>
            <dt>연락처</dt>
            <dd>{done.phone}</dd>
          </div>
        </dl>

        <button
          type="button"
          className={`xmas-pay ${copyState === "number" ? "is-copied" : ""}`}
          onClick={() => copyText(ACCOUNT.number, "number")}
          aria-label={`${ACCOUNT_TEXT} 계좌번호 복사`}
        >
          <span className="xmas-pay-top">
            <span className="xmas-pay-label">입금 계좌</span>
            <span className="xmas-pay-copy" aria-hidden>
              {copyState === "number"
                ? "복사됐어요"
                : copyState === "fail"
                  ? "길게 눌러 복사"
                  : "계좌번호 복사"}
            </span>
          </span>
          <span className="xmas-pay-amount">
            <b>{won(done.plan.price)}</b>
            <span>{done.plan.id === "duo" ? "2인 동반" : "1인 신청"}</span>
          </span>
          <span className="xmas-pay-acct">
            <span className="xmas-pay-bank">{ACCOUNT.bank}</span>
            <strong className="xmas-pay-number">{ACCOUNT.number}</strong>
            <span className="xmas-pay-holder">{ACCOUNT.holder}</span>
          </span>
        </button>
        <button
          type="button"
          className={`xmas-pay-line ${copyState === "line" ? "is-copied" : ""}`}
          onClick={() =>
            copyText(`${ACCOUNT_TEXT} ${won(done.plan.price)} (${done.plan.label})`, "line")
          }
        >
          {copyState === "line"
            ? "금액까지 복사했어요"
            : copyState === "fail"
              ? "길게 눌러 복사"
              : "금액까지 함께 복사"}
        </button>
        <p className="xmas-pay-note">
          입금 확인 후 안내 문자를 보내드립니다. 입금자명을 신청자 성함과 같게 적어주세요.
          <span className="xmas-sr" role="status" aria-live="polite">
            {copyState === "number"
              ? "계좌번호를 복사했어요"
              : copyState === "line"
                ? "금액까지 함께 복사했어요"
                : ""}
          </span>
        </p>

        <p className="xmas-done-note">
          2026년 12월 25일(금) 오후 5:00 – 6:30
          <br />
          <b>서울탱고아카데미 엘땅고 강남본점</b> · 서초구 주흥길 12 2층
        </p>

        <div className="xmas-done-actions">
          <a className="xmas-btn xmas-btn--gold" href="/images/xmas-2026.jpg" download>
            포스터 저장
          </a>
          <Link className="xmas-btn xmas-btn--line" href="/">
            엘땅고 홈으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="xmas-card xmas-form" onSubmit={onSubmit} ref={formRef} noValidate>
      <header className="xmas-form-head">
        <p className="xmas-serif xmas-form-eyebrow">APPLICATION</p>
        <h2>크리스마스 원데이 신청</h2>
        <p>1분이면 끝나요. 확인 후 안내 문자를 드립니다.</p>
      </header>

      <div className={`xmas-field ${errors.name ? "has-error" : ""}`} data-field="name">
        <label htmlFor="xm-name" className="xmas-label">
          성함 <em>*</em>
        </label>
        <input
          id="xm-name"
          className="xmas-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="성함"
          autoComplete="name"
          maxLength={50}
          aria-required="true"
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="xmas-error">{errors.name}</p>}
      </div>

      <div className={`xmas-field ${errors.phone ? "has-error" : ""}`} data-field="phone">
        <label htmlFor="xm-phone" className="xmas-label">
          연락처 <em>*</em>
        </label>
        <input
          id="xm-phone"
          className="xmas-input"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="010-0000-0000"
          autoComplete="tel"
          maxLength={20}
          aria-required="true"
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <p className="xmas-error">{errors.phone}</p>}
      </div>

      <fieldset className={`xmas-field ${errors.gender ? "has-error" : ""}`} data-field="gender">
        <legend className="xmas-label">
          성별 <em>*</em>
          <small>남 10 · 여 10</small>
        </legend>
        <div className="xmas-pills xmas-pills--2">
          {GENDERS.map((g) => (
            <label key={g} className={`xmas-pill ${gender === g ? "is-on" : ""}`}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={gender === g}
                onChange={() => setGender(g)}
                className="xmas-sr"
              />
              <span>{g}</span>
            </label>
          ))}
        </div>
        {errors.gender && <p className="xmas-error">{errors.gender}</p>}
      </fieldset>

      <fieldset className="xmas-field" data-field="plan">
        <legend className="xmas-label">
          신청 유형 <em>*</em>
        </legend>
        <div className="xmas-plans">
          {PLANS.map((p) => (
            <label key={p.id} className={`xmas-plan ${planId === p.id ? "is-on" : ""}`}>
              <input
                type="radio"
                name="plan"
                value={p.id}
                checked={planId === p.id}
                onChange={() => setPlanId(p.id)}
                className="xmas-sr"
              />
              <span className="xmas-plan-main">
                <b>{p.label}</b>
                <small>{p.id === "duo" ? "친구·커플 1만 원 할인" : "혼자 와도 설레는 90분"}</small>
              </span>
              <span className="xmas-plan-price">{p.note}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {isDuo && (
        <div className="xmas-duo">
          <div className={`xmas-field ${errors.companionName ? "has-error" : ""}`} data-field="companionName">
            <label htmlFor="xm-companion" className="xmas-label">
              동반인 성함 <em>*</em>
            </label>
            <input
              id="xm-companion"
              className="xmas-input"
              type="text"
              value={companionName}
              onChange={(e) => setCompanionName(e.target.value)}
              placeholder="함께 오시는 분 성함"
              maxLength={50}
              aria-required="true"
              aria-invalid={!!errors.companionName}
            />
            {errors.companionName && <p className="xmas-error">{errors.companionName}</p>}
          </div>

          <fieldset
            className={`xmas-field ${errors.companionGender ? "has-error" : ""}`}
            data-field="companionGender"
          >
            <legend className="xmas-label">
              동반인 성별 <em>*</em>
            </legend>
            <div className="xmas-pills xmas-pills--2">
              {GENDERS.map((g) => (
                <label key={g} className={`xmas-pill ${companionGender === g ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="companionGender"
                    value={g}
                    checked={companionGender === g}
                    onChange={() => setCompanionGender(g)}
                    className="xmas-sr"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
            {errors.companionGender && <p className="xmas-error">{errors.companionGender}</p>}
          </fieldset>
        </div>
      )}

      <fieldset className={`xmas-field ${errors.firstVisit ? "has-error" : ""}`} data-field="firstVisit">
        <legend className="xmas-label">
          탱고가 처음이신가요? <em>*</em>
        </legend>
        <div className="xmas-pills xmas-pills--2">
          {FIRST_VISITS.map((v) => (
            <label key={v.id} className={`xmas-pill ${firstVisit === v.formValue ? "is-on" : ""}`}>
              <input
                type="radio"
                name="firstVisit"
                value={v.id}
                checked={firstVisit === v.formValue}
                onChange={() => setFirstVisit(v.formValue)}
                className="xmas-sr"
              />
              <span>{v.label}</span>
            </label>
          ))}
        </div>
        {errors.firstVisit && <p className="xmas-error">{errors.firstVisit}</p>}
      </fieldset>

      <fieldset className="xmas-field">
        <legend className="xmas-label">
          어디서 보고 오셨어요? <small>선택</small>
        </legend>
        <div className="xmas-chips">
          {CHANNELS.map((c) => (
            <label key={c} className={`xmas-chip ${channel === c ? "is-on" : ""}`}>
              <input
                type="radio"
                name="channel"
                value={c}
                checked={channel === c}
                onChange={() => setChannel(c)}
                className="xmas-sr"
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={`xmas-field xmas-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
        <label className="xmas-check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-required="true"
          />
          <span className="xmas-check-box" aria-hidden />
          <span>
            개인정보 수집·이용에 동의합니다. <em>*</em>
          </span>
        </label>
        <p className="xmas-help">{CONSENT_HELP}</p>
        {errors.consent && <p className="xmas-error">{errors.consent}</p>}
      </fieldset>

      {fail && (
        <p className="xmas-fail" role="alert">
          {fail}
        </p>
      )}

      <button type="submit" className="xmas-submit" disabled={sending}>
        <span>{sending ? "보내는 중…" : `신청하기 · ${won(plan.price)}`}</span>
        {!sending && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <p className="xmas-form-pay">
        참가비는 신청 직후 화면에 나오는 <b>국민은행</b> 계좌로 입금하시면 됩니다.
      </p>

      <p className="xmas-form-foot">
        정원 남 10 / 여 10 (선착순 20명) · 문의{" "}
        <a href={`tel:${TEL.replace(/-/g, "")}`}>{TEL}</a>
      </p>
    </form>
  );
}

/** 모바일 하단 고정 신청 바 — 신청서가 화면에 들어오면 사라진다. */
export function XmasSticky() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = ["apply", "info", "footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Set<Element>();
    let io: IntersectionObserver | null = null;

    const update = () => {
      setShow(window.scrollY > 320 && visible.size === 0);
    };

    if (targets.length > 0 && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          });
          update();
        },
        { threshold: 0.06 }
      );
      targets.forEach((el) => io?.observe(el));
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div className={`xmas-sticky ${show ? "is-show" : ""}`} aria-hidden={!show}>
      <div className="xmas-sticky-txt">
        <b>크리스마스 원데이</b>
        <span>12. 25 (금) 5PM · 30,000원</span>
      </div>
      <a href="#apply" className="xmas-sticky-btn" tabIndex={show ? 0 : -1}>
        신청하기
      </a>
    </div>
  );
}
