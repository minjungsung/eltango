"use client";

import { useEffect, useRef, useState } from "react";
import { readSourceParam, trackGaEvent } from "@/lib/ga4";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { PAY_ACCOUNT, won } from "@/lib/payment";
import {
  AGE_GROUPS,
  BOOKING_URLS,
  CHANNELS,
  EXPERIENCES,
  GENDERS,
  SENIOR_AGE,
  lessonsFor,
  type AgeGroup,
  type Lesson,
} from "@/lib/oneday";

const KAKAO_URL = "https://open.kakao.com/o/sVeY3gPi";

const CONSENT_HELP =
  "수집 항목: 성함·연락처·성별·연령대·탱고 경험·유입 경로 · 이용 목적: 신청 접수와 안내 연락 · 보유 기간: 상담 종료 후 3개월 이내 파기";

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

type Errors = Partial<
  Record<"name" | "phone" | "gender" | "experience" | "consent", string>
>;

type Done = {
  name: string;
  age: AgeGroup;
  lesson: Lesson;
  gender: string;
};

export function OnedayForm() {
  const [age, setAge] = useState<AgeGroup>("30대");
  const [lessonId, setLessonId] = useState<string>(lessonsFor("30대")[0].id);
  const [gender, setGender] = useState<(typeof GENDERS)[number] | "">("");
  const [experience, setExperience] = useState<(typeof EXPERIENCES)[number] | "">("");
  const [channel, setChannel] = useState<(typeof CHANNELS)[number] | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "number" | "fail">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const lessons = lessonsFor(age);
  const lesson = lessons.find((l) => l.id === lessonId) ?? lessons[0];
  const isSenior = age === SENIOR_AGE;

  function pickAge(next: AgeGroup) {
    setAge(next);
    // 연령대가 바뀌면 수업 목록도 바뀐다 — 같은 순번의 첫 수업을 골라 둔다.
    setLessonId(lessonsFor(next)[0].id);
  }

  async function copyAccount() {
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

    setCopyState(ok ? "number" : "fail");
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "성함을 적어주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어주세요.";
    else if (digits.length < 9 || digits.length > 15) next.phone = "연락 가능한 번호를 정확히 적어주세요.";
    if (!gender) next.gender = "성별을 선택해 주세요.";
    if (!experience) next.experience = "탱고 경험을 선택해 주세요.";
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
    if (!gender || !experience) return;

    setSending(true);
    try {
      const src = readSourceParam();
      const res = await fetch("/api/oneday", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          age,
          lesson: lesson.formValue,
          gender,
          experience,
          channel,
          source: src,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");

      // 신청 완료 = 광고 전환. 픽셀·GA4 가 꺼져 있으면 조용히 아무 일도 하지 않는다.
      const params = {
        content_name: "원데이·초급 신청",
        content_category: "oneday_form",
        value: lesson.booking === "oneday" ? 30000 : 100000,
        currency: "KRW",
        ...(src ? { source: src } : {}),
      };
      trackMetaEvent("Lead", params);
      trackGaEvent("generate_lead", { ...params, meta_event: "Lead" });

      setDone({ name: name.trim(), age, lesson, gender });
      window.setTimeout(() => {
        doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    } catch {
      setFail("신청을 저장하지 못했어요. 잠시 후 다시 시도하시거나 카톡 1:1 문의로 알려 주세요.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="od-done" ref={doneRef} role="status" aria-live="polite">
        <div className="od-done-mark" aria-hidden>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="16" cy="16" r="14" />
            <path d="m10 16.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="od-label od-label--light">RECEIVED</p>
        <h3 className="od-done-title">신청이 접수되었습니다</h3>
        <p className="od-done-sub">
          {done.name} 님, {done.lesson.name} 자리를 확인하고 있습니다.
          <br />
          남은 한 가지는 네이버 예약에서 날짜를 고르는 일이에요.
        </p>

        <dl className="od-done-list">
          <div>
            <dt>연령대</dt>
            <dd>{done.age}</dd>
          </div>
          <div>
            <dt>희망 수업</dt>
            <dd>
              {done.lesson.day} {done.lesson.time} · {done.lesson.name}
            </dd>
          </div>
          <div>
            <dt>성별</dt>
            <dd>{done.gender}</dd>
          </div>
        </dl>

        <a
          className="od-btn od-btn--gold od-done-book"
          href={BOOKING_URLS[done.lesson.booking]}
          target="_blank"
          rel="noopener noreferrer"
        >
          네이버 예약에서 날짜 고르기
        </a>

        <button
          type="button"
          className={`od-pay-copy ${copyState === "number" ? "is-copied" : ""}`}
          onClick={copyAccount}
          aria-label={`${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} 계좌번호 복사`}
        >
          <span className="od-pay-copy-top">
            <span>입금 계좌</span>
            <span aria-hidden>
              {copyState === "number"
                ? "복사됐어요"
                : copyState === "fail"
                  ? "길게 눌러 복사"
                  : "계좌번호 복사"}
            </span>
          </span>
          <span className="od-pay-copy-acct">
            <b>{PAY_ACCOUNT.bank}</b> {PAY_ACCOUNT.number}
            <em>{PAY_ACCOUNT.holder}</em>
          </span>
        </button>

        <p className="od-done-note">
          원데이는 {won(30000)}, 정규 초급반 4주는 {won(100000)}입니다. 원데이 후 당일
          정규반에 등록하시면 1만 원 할인으로 첫 4주 {won(90000)}, 리뷰를 남기면 1만 원 추가{" "}
          할인으로 {won(80000)}이 됩니다. 등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시)도
          가능합니다.
        </p>
        <p className="od-done-note">
          확인 후 안내 문자를 드립니다. 급하시면{" "}
          <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
            카톡 1:1 문의
          </a>
        </p>
      </div>
    );
  }

  return (
    <form className="od-form" onSubmit={onSubmit} ref={formRef} noValidate>
      {/* 1. 연령대 */}
      <fieldset className="od-step">
        <legend className="od-step-legend">
          <span className="od-step-no">1</span>
          <span className="od-step-title">
            연령대<em>*</em>
          </span>
          <span className="od-step-help">맞는 반을 자동으로 골라 드려요</span>
        </legend>

        <div className="od-chips od-chips--age">
          {AGE_GROUPS.map((a) => (
            <label key={a} className={`od-chip ${age === a ? "is-on" : ""}`}>
              <input
                type="radio"
                name="age"
                value={a}
                checked={age === a}
                onChange={() => pickAge(a)}
                className="od-sr"
              />
              <span>{a}</span>
            </label>
          ))}
        </div>

        {isSenior && (
          <p className="od-notice">
            <b>60대 이상은 월·수 오전 11:30 낮반으로 안내드립니다.</b>
            <br />
            관절에 무리가 가지 않게 앉아서 하는 동작부터 시작하고, 50~60분 동안 천천히
            걸어봅니다. 두 반 중 편한 날을 골라 주세요.
          </p>
        )}
      </fieldset>

      {/* 2. 희망 수업 */}
      <fieldset className="od-step">
        <legend className="od-step-legend">
          <span className="od-step-no">2</span>
          <span className="od-step-title">
            희망 수업<em>*</em>
          </span>
          <span className="od-step-help">{isSenior ? "시니어 낮반만 보여드려요" : "지금 열려 있는 수업"}</span>
        </legend>

        <div className="od-lessons">
          {lessons.map((l) => (
            <label key={l.id} className={`od-lesson ${lesson.id === l.id ? "is-on" : ""}`}>
              <input
                type="radio"
                name="lesson"
                value={l.id}
                checked={lesson.id === l.id}
                onChange={() => setLessonId(l.id)}
                className="od-sr"
              />
              <span className="od-lesson-day">{l.day}</span>
              <span className="od-lesson-body">
                <span className="od-lesson-name">
                  {l.name}
                  {l.badge && <i className="od-lesson-badge">{l.badge}</i>}
                </span>
                <span className="od-lesson-meta">
                  {l.time} · {l.desc}
                </span>
              </span>
              <span className="od-lesson-side">
                {l.price && <b>{l.price}</b>}
                <span className="od-lesson-check" aria-hidden>
                  ✓
                </span>
              </span>
            </label>
          ))}
        </div>

        {isSenior ? (
          <p className="od-help">
            시간이 맞지 않으시면 1:1 개인레슨도 가능합니다 —{" "}
            <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
              카톡 1:1로 문의
            </a>
          </p>
        ) : (
          <p className="od-help">
            &lsquo;체험&rsquo;을 고르면 네이버 예약에서 원데이 30,000원을 바로 결제하실 수 있어요.
          </p>
        )}
      </fieldset>

      {/* 3. 성별 */}
      <fieldset className={`od-step ${errors.gender ? "has-error" : ""}`} data-field="gender">
        <legend className="od-step-legend">
          <span className="od-step-no">3</span>
          <span className="od-step-title">
            성별<em>*</em>
          </span>
          <span className="od-step-help">짝을 맞추는 데만 씁니다</span>
        </legend>

        <div className="od-chips od-chips--2">
          {GENDERS.map((g) => (
            <label key={g} className={`od-chip od-chip--big ${gender === g ? "is-on" : ""}`}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={gender === g}
                onChange={() => setGender(g)}
                className="od-sr"
              />
              <span>{g}</span>
            </label>
          ))}
        </div>
        {errors.gender && <p className="od-error">{errors.gender}</p>}
      </fieldset>

      {/* 4. 탱고 경험 */}
      <fieldset className={`od-step ${errors.experience ? "has-error" : ""}`} data-field="experience">
        <legend className="od-step-legend">
          <span className="od-step-no">4</span>
          <span className="od-step-title">
            탱고 경험<em>*</em>
          </span>
        </legend>

        <div className="od-chips od-chips--2">
          {EXPERIENCES.map((x) => (
            <label key={x} className={`od-chip od-chip--big ${experience === x ? "is-on" : ""}`}>
              <input
                type="radio"
                name="experience"
                value={x}
                checked={experience === x}
                onChange={() => setExperience(x)}
                className="od-sr"
              />
              <span>{x}</span>
            </label>
          ))}
        </div>
        {errors.experience && <p className="od-error">{errors.experience}</p>}
      </fieldset>

      {/* 5. 유입 경로 */}
      <fieldset className="od-step">
        <legend className="od-step-legend">
          <span className="od-step-no">5</span>
          <span className="od-step-title">어떻게 알게 되셨나요?</span>
          <span className="od-step-help">선택 · 안 골라도 돼요</span>
        </legend>

        <div className="od-chips od-chips--3">
          {CHANNELS.map((c) => (
            <label key={c} className={`od-chip od-chip--small ${channel === c ? "is-on" : ""}`}>
              <input
                type="radio"
                name="channel"
                value={c}
                checked={channel === c}
                onChange={() => setChannel(channel === c ? "" : c)}
                className="od-sr"
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* 6. 성함 · 연락처 */}
      <fieldset className="od-step">
        <legend className="od-step-legend">
          <span className="od-step-no">6</span>
          <span className="od-step-title">
            성함과 연락처<em>*</em>
          </span>
        </legend>

        <div className={`od-field ${errors.name ? "has-error" : ""}`} data-field="name">
          <label htmlFor="od-name" className="od-field-label">
            성함 (또는 닉네임)
          </label>
          <input
            id="od-name"
            className="od-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="성함"
            autoComplete="name"
            maxLength={50}
            aria-required="true"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="od-error">{errors.name}</p>}
        </div>

        <div className={`od-field ${errors.phone ? "has-error" : ""}`} data-field="phone">
          <label htmlFor="od-phone" className="od-field-label">
            연락처
          </label>
          <input
            id="od-phone"
            className="od-input"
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
          {errors.phone && <p className="od-error">{errors.phone}</p>}
        </div>

        <div className={`od-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
          <label className="od-check">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-required="true"
            />
            <span className="od-check-box" aria-hidden />
            <span>
              개인정보 수집·이용에 동의합니다.<em>*</em>
            </span>
          </label>
          <p className="od-help">{CONSENT_HELP}</p>
          {errors.consent && <p className="od-error">{errors.consent}</p>}
        </div>
      </fieldset>

      {fail && (
        <p className="od-fail" role="alert">
          {fail}
        </p>
      )}

      <button type="submit" className="od-submit" disabled={sending}>
        <span>{sending ? "보내는 중…" : "이대로 신청하기"}</span>
        {!sending && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <p className="od-form-foot">
        보내주시면 다음 화면에서 네이버 예약과 입금 안내를 드립니다.
        <br />
        문의는{" "}
        <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
          카톡 1:1
        </a>
        {"로 남겨 주세요."}
      </p>
    </form>
  );
}

/** 수강료 절에서 쓰는 계좌 복사 블록 — 숫자만 복사한다(은행 앱 계좌번호 칸에 그대로). */
export function OnedayAccount() {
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
      className={`od-account-copy ${state === "copied" ? "is-copied" : ""}`}
      onClick={copy}
      aria-label={`${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} 계좌번호 복사`}
    >
      <span>
        {state === "copied" ? "복사했어요" : state === "fail" ? "길게 눌러 복사" : "계좌번호 복사"}
      </span>
    </button>
  );
}
