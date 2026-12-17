"use client";

import { useEffect, useRef, useState } from "react";
import { readSourceParam, trackGaEvent } from "@/lib/ga4";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { PAY_ACCOUNT } from "@/lib/payment";
import {
  CLINIC,
  FEE_TEXT,
  GENDERS,
  STARTS,
  START_HINTS,
  type Gender,
  type StartChoice,
} from "@/lib/clinic";

const KAKAO_URL = "https://pf.kakao.com/_xkQEIxj";

const CONSENT_HELP =
  "수집 항목: 성함·연락처·성별·희망 시작 · 이용 목적: 신청 접수와 안내 연락 · 보유 기간: 상담 종료 후 3개월 이내 파기";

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

type Errors = Partial<Record<"name" | "phone" | "gender" | "start" | "consent", string>>;

type Done = {
  name: string;
  gender: Gender;
  start: StartChoice;
};

export function ClinicForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<Gender | "">("");
  const [start, setStart] = useState<StartChoice | "">("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!done) return;
    window.setTimeout(() => {
      doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }, [done]);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "성함을 적어 주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어 주세요.";
    else if (digits.length < 9 || digits.length > 15)
      next.phone = "연락 받으실 번호를 정확히 적어 주세요.";
    if (!gender) next.gender = "성별을 골라 주세요.";
    if (!start) next.start = "어떻게 시작하실지 하나만 골라 주세요.";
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
    if (!gender || !start) return;

    setSending(true);
    try {
      const src = readSourceParam();
      const res = await fetch("/api/clinic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          gender,
          start,
          memo: note.trim(),
          source: src,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");

      // 신청 완료 = 광고 전환. 픽셀·GA4 가 꺼져 있으면 조용히 아무 일도 하지 않는다.
      const params = {
        content_name: "시니어 소그룹 클리닉 신청",
        content_category: "clinic_form",
        value: CLINIC.fee,
        currency: "KRW",
        ...(src ? { source: src } : {}),
      };
      trackMetaEvent("Lead", params);
      trackGaEvent("generate_lead", { ...params, meta_event: "Lead" });

      setDone({ name: name.trim(), gender, start });
    } catch {
      setFail(
        "신청을 저장하지 못했어요. 잠시 후 다시 보내 주시거나, 카카오톡 채널로 알려 주세요.",
      );
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="cl-done" ref={doneRef} role="status" aria-live="polite">
        <div className="cl-done-mark" aria-hidden>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="16" cy="16" r="14" />
            <path d="m10 16.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="cl-label">RECEIVED</p>
        <h3 className="cl-done-title">신청이 접수되었습니다</h3>
        <p className="cl-done-sub">
          {done.name} 님, ‘{done.start}’로 적어 주셨습니다.
          <br />
          확인하고 연락드리겠습니다.
        </p>

        <dl className="cl-done-list">
          <div>
            <dt>과정</dt>
            <dd>
              {CLINIC.name} · {CLINIC.day} {CLINIC.time}
            </dd>
          </div>
          <div>
            <dt>성별</dt>
            <dd>{done.gender}</dd>
          </div>
          <div>
            <dt>희망 시작</dt>
            <dd>{done.start}</dd>
          </div>
        </dl>

        <AccountCopy />

        <p className="cl-done-note">
          수강료는 6개월 {FEE_TEXT}이고, 낮 프리패스가 적용됩니다. 입금은 확인 연락을
          받으신 뒤에 하셔도 됩니다.
        </p>
        <p className="cl-done-note">
          급하시면{" "}
          <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
            카카오톡 채널
          </a>
          로 알려 주세요.
        </p>
      </div>
    );
  }

  return (
    <form className="cl-form" onSubmit={onSubmit} ref={formRef} noValidate>
      {/* 1. 성함 · 연락처 */}
      <fieldset className="cl-step">
        <legend className="cl-step-legend">
          <span className="cl-step-no">1</span>
          <span className="cl-step-title">
            성함과 연락처<em>*</em>
          </span>
          <span className="cl-step-help">연락은 문자로 드립니다</span>
        </legend>

        <div className={`cl-field ${errors.name ? "has-error" : ""}`} data-field="name">
          <label htmlFor="cl-name" className="cl-field-label">
            성함
          </label>
          <input
            id="cl-name"
            className="cl-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="성함"
            autoComplete="name"
            maxLength={50}
            aria-required="true"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="cl-error">{errors.name}</p>}
        </div>

        <div className={`cl-field ${errors.phone ? "has-error" : ""}`} data-field="phone">
          <label htmlFor="cl-phone" className="cl-field-label">
            연락처
          </label>
          <input
            id="cl-phone"
            className="cl-input"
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
          {errors.phone && <p className="cl-error">{errors.phone}</p>}
        </div>
      </fieldset>

      {/* 2. 성별 */}
      <fieldset className={`cl-step ${errors.gender ? "has-error" : ""}`} data-field="gender">
        <legend className="cl-step-legend">
          <span className="cl-step-no">2</span>
          <span className="cl-step-title">
            성별<em>*</em>
          </span>
          <span className="cl-step-help">짝을 맞추는 데만 씁니다</span>
        </legend>

        <div className="cl-chips">
          {GENDERS.map((g) => (
            <label key={g} className={`cl-chip ${gender === g ? "is-on" : ""}`}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={gender === g}
                onChange={() => setGender(g)}
                className="cl-sr"
              />
              <span>{g}</span>
            </label>
          ))}
        </div>
        {errors.gender && <p className="cl-error">{errors.gender}</p>}
      </fieldset>

      {/* 3. 희망 시작 */}
      <fieldset className={`cl-step ${errors.start ? "has-error" : ""}`} data-field="start">
        <legend className="cl-step-legend">
          <span className="cl-step-no">3</span>
          <span className="cl-step-title">
            어떻게 시작하실지<em>*</em>
          </span>
          <span className="cl-step-help">하나만 골라 주세요</span>
        </legend>

        <div className="cl-options">
          {STARTS.map((s) => (
            <label key={s} className={`cl-option ${start === s ? "is-on" : ""}`}>
              <input
                type="radio"
                name="start"
                value={s}
                checked={start === s}
                onChange={() => setStart(s)}
                className="cl-sr"
              />
              <span className="cl-option-mark" aria-hidden>
                ✓
              </span>
              <span className="cl-option-body">
                <span className="cl-option-name">{s}</span>
                <span className="cl-option-hint">{START_HINTS[s]}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.start && <p className="cl-error">{errors.start}</p>}
      </fieldset>

      {/* 4. 남기실 말 */}
      <fieldset className="cl-step">
        <legend className="cl-step-legend">
          <span className="cl-step-no">4</span>
          <span className="cl-step-title">남기실 말</span>
          <span className="cl-step-help">선택 · 안 쓰셔도 됩니다</span>
        </legend>

        <div className="cl-field">
          <label htmlFor="cl-note" className="cl-field-label">
            궁금한 점이나 몸 상태를 적어 주시면 미리 준비합니다
          </label>
          <textarea
            id="cl-note"
            className="cl-input cl-textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="예: 무릎이 안 좋아서 앉아서 하는 동작부터 하고 싶어요"
            rows={4}
            maxLength={300}
          />
        </div>
      </fieldset>

      <div className={`cl-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
        <label className="cl-check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-required="true"
          />
          <span className="cl-check-box" aria-hidden />
          <span>
            개인정보 수집·이용에 동의합니다.<em>*</em>
          </span>
        </label>
        <p className="cl-help">{CONSENT_HELP}</p>
        {errors.consent && <p className="cl-error">{errors.consent}</p>}
      </div>

      {fail && (
        <p className="cl-fail" role="alert">
          {fail}
        </p>
      )}

      <button type="submit" className="cl-submit" disabled={sending}>
        <span>{sending ? "보내는 중…" : "이대로 신청하기"}</span>
        {!sending && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <p className="cl-form-foot">
        보내주시면 확인하고 연락드립니다.
        <br />
        문의는{" "}
        <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
          카카오톡 채널
        </a>
        로 남겨 주세요.
      </p>
    </form>
  );
}

/** 입금 계좌 — 누르면 계좌번호 숫자만 복사된다(은행 앱 계좌번호 칸에 그대로). */
export function AccountCopy() {
  const [state, setState] = useState<"idle" | "copied" | "fail">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PAY_ACCOUNT.number);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = copyFallback(PAY_ACCOUNT.number);

    setState(ok ? "copied" : "fail");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button
      type="button"
      className={`cl-copy ${state === "copied" ? "is-copied" : ""}`}
      onClick={copy}
      aria-label={`${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} 계좌번호 복사`}
    >
      <span className="cl-copy-top">
        <span>입금 계좌</span>
        <span aria-hidden>
          {state === "copied" ? "복사했어요" : state === "fail" ? "길게 눌러 복사" : "계좌번호 복사"}
        </span>
      </span>
      <span className="cl-copy-acct">
        <b>{PAY_ACCOUNT.bank}</b> {PAY_ACCOUNT.number}
        <em>{PAY_ACCOUNT.holder}</em>
      </span>
    </button>
  );
}
