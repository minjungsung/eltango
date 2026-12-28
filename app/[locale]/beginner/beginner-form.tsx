"use client";

/* /guide 는 next.config rewrite 로 public/guide.html 을 받는 주소라 typedRoutes 의 <Link> 대신 <a> 로 건다. */
/* eslint-disable @next/next/no-html-link-for-pages */

import { useEffect, useRef, useState } from "react";
import { readSourceParam, trackGaEvent } from "@/lib/ga4";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { PAY_ACCOUNT } from "@/lib/payment";
import { CLASSES, type BeginnerClass } from "./classes";

/**
 * /beginner — 반 선택 카드 · 4주 수강료 · 인라인 신청서(#apply) 한 덩어리.
 *
 * · 화면마다 따로 있던 `월·수·일 네 반` 카드와 `TIME TABLE · TUITION` 시간표를
 *   이 신청서의 1단계(반 선택 카드) 하나로 합쳤다(2026-12-22 원장님 "하나로 합치기").
 *   네 반은 이 화면 전체에서 여기 한 번만 나온다 — 카드를 누르면 그 반이 골라진다.
 * · 구글 신청서(forms.gle) 링크 대신 이 화면 안에서 바로 신청한다(/oneday·/wellness 와 같은 결).
 * · 제출 → POST /api/beginner → Apps Script → 수강신청 시트.
 * · 접수되면 완료 화면 + 입금 계좌 카드(계좌번호 복사)를 보여 준다.
 * · 전화 유도(tel: 링크) 없음. 안심번호는 글자로만 둔다.
 * · 2026-12-25 Phase 1: 반 카드에 3040 / 5060 트랙 태그와 반별 앵커 id
 *   (#sun-1700 · #wed-1900 · #wed-1130 · #mon-1130), 선택 항목 `어디서 알게 됐나요?`
 *   유입경로(channel) 추가. channel 은 메모에만 `유입: ...` 로 붙고 기존 source 태그·
 *   payload 필드(classId·name·phone·gender·memo·source·consent)는 그대로 둔다.
 * · 2026-12-28 가치 중심 재배치: 히어로에 있던 정규 4주 100,000원 · 할인 · 1년 무료
 *   재수강 혜택을 이 신청 섹션의 반 카드 4장 바로 위(`.bn-tuition`)로 옮겼다.
 */

const GUIDE = "/guide?source=beginner";
const SAFETY_NUMBER = "0507-1404-9899";
const GENDERS = ["여성", "남성"] as const;

/** 유입경로 선택지 — /oneday(lib/oneday.ts)와 같은 문구, app/api/beginner/route.ts 허용 목록과 한 쌍. */
const CHANNELS = [
  "네이버 검색·블로그",
  "인스타·스레드",
  "유튜브",
  "당근",
  "지인 소개",
  "ChatGPT·AI 추천",
  "기타",
] as const;

const CONSENT_HELP =
  "수집 항목: 성함·연락처·성별·신청 반·유입경로 · 이용 목적: 신청 접수와 안내 연락 · 보유 기간: 상담 종료 후 3개월 이내 파기";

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

type Errors = Partial<Record<"classId" | "name" | "phone" | "gender" | "consent", string>>;

type Done = {
  name: string;
  cls: BeginnerClass;
  gender: string;
};

export function BeginnerApplySection() {
  const [picked, setPicked] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<(typeof GENDERS)[number] | "">("");
  const [channel, setChannel] = useState("");
  const [note, setNote] = useState("");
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

  useEffect(() => {
    if (!done) return;
    window.setTimeout(() => {
      doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }, [done]);

  const pickedClass = CLASSES.find((c) => c.id === picked);

  function clearError(key: keyof Errors) {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  function scrollToField(field: string) {
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${field}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus({ preventScroll: true });
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!pickedClass) next.classId = "신청하실 반을 골라 주세요.";
    if (!name.trim()) next.name = "이름을 적어 주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어 주세요.";
    else if (digits.length < 9 || digits.length > 15)
      next.phone = "연락 받으실 번호를 정확히 적어 주세요.";
    if (!gender) next.gender = "성별을 골라 주세요.";
    if (!consent) next.consent = "개인정보 수집·이용에 동의해 주세요.";
    return next;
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

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFail("");
    const next = validate();
    setErrors(next);
    const keys = Object.keys(next);
    if (keys.length > 0) {
      scrollToField(keys[0]);
      return;
    }
    if (!pickedClass || !gender) return;

    setSending(true);
    try {
      const src = readSourceParam();
      const res = await fetch("/api/beginner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: pickedClass.id,
          name: name.trim(),
          phone: phone.trim(),
          gender,
          channel,
          memo: note.trim(),
          source: src,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");

      // 신청 완료 = 광고 전환. 픽셀·GA4 가 꺼져 있으면 조용히 아무 일도 하지 않는다.
      const params = {
        content_name: "정규 초급반 4주 신청",
        content_category: "beginner_form",
        value: 100000,
        currency: "KRW",
        ...(src ? { source: src } : {}),
      };
      trackMetaEvent("Lead", params);
      trackGaEvent("generate_lead", { ...params, meta_event: "Lead" });

      setDone({ name: name.trim(), cls: pickedClass, gender });
    } catch {
      setFail("신청을 저장하지 못했어요. 잠시 후 다시 보내 주세요.");
    } finally {
      setSending(false);
    }
  }

  /* ─────────── 접수 완료 + 입금 계좌 ─────────── */
  if (done) {
    return (
      <section className="bn-sec bn-sec--green" id="apply" aria-label="정규 초급반 신청 완료">
        <div className="bn-wrap">
          <div className="bn-done" ref={doneRef} role="status" aria-live="polite">
            <div className="bn-done-mark" aria-hidden>
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="16" cy="16" r="14" />
                <path d="m10 16.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="bn-done-label">RECEIVED</p>
            <h3 className="bn-done-title">신청이 접수되었습니다</h3>
            <p className="bn-done-sub">
              {done.name} 님, {done.cls.time} {done.cls.name} 수업으로 적어 주셨습니다.
              <br />
              확인하고 연락드리겠습니다.
            </p>

            <dl className="bn-done-list">
              <div>
                <dt>신청 반</dt>
                <dd>
                  {done.cls.day} {done.cls.time} · {done.cls.name}
                </dd>
              </div>
              <div>
                <dt>수업</dt>
                <dd>
                  {done.cls.minutes} · {done.cls.first}
                </dd>
              </div>
              <div>
                <dt>수강료</dt>
                <dd>정규 초급반 4주 100,000원</dd>
              </div>
              <div>
                <dt>성별</dt>
                <dd>{done.gender}</dd>
              </div>
            </dl>

            <button
              type="button"
              className={`bn-copy ${copyState === "number" ? "is-copied" : ""}`}
              onClick={copyAccount}
              aria-label={`${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} 계좌번호 복사`}
            >
              <span className="bn-copy-top">
                <span>입금 계좌</span>
                <span aria-hidden>
                  {copyState === "number"
                    ? "복사됐어요"
                    : copyState === "fail"
                      ? "길게 눌러 복사"
                      : "계좌번호 복사"}
                </span>
              </span>
              <span className="bn-copy-acct">
                <b>{PAY_ACCOUNT.bank}</b> {PAY_ACCOUNT.number}
                <em>{PAY_ACCOUNT.holder}</em>
              </span>
            </button>
            <span className="bn-sr" role="status" aria-live="polite">
              {copyState === "number"
                ? "계좌번호를 복사했어요"
                : copyState === "fail"
                  ? "복사가 막혀 있어요. 계좌번호를 길게 눌러 복사해 주세요"
                  : ""}
            </span>

            <p className="bn-done-note">입금자명을 신청자 성함과 같게 적어주세요.</p>
            <p className="bn-done-note">
              입금 확인 후 안내 문자를 보내드립니다. 문의는 안심번호{" "}
              <b className="bn-done-tel">{SAFETY_NUMBER}</b>로 해주세요.
            </p>
          </div>

          <p className="bn-prep">
            준비물은 <b>바닥이 매끄러운 실내용 운동화</b>와 <b>움직임이 편한 복장</b>이면
            충분합니다. 2층에 드레스룸과 사물함이 있어 갈아입고 들어가시면 됩니다.
          </p>

          <p className="bn-guide">
            수업이 어떻게 진행되는지 먼저 읽어보시겠어요?{" "}
            <a href={GUIDE}>첫 수업 안내서 보기 →</a>
          </p>
        </div>
      </section>
    );
  }

  /* ─────────── 반 선택 + 신청서 ─────────── */
  return (
    <section className="bn-sec bn-sec--green" id="apply" aria-labelledby="bn-apply-title">
      <div className="bn-wrap">
        <p className="bn-label bn-label--light">CLASSES · APPLICATION</p>
        <h2 className="bn-h2 bn-h2--light" id="bn-apply-title">
          편한 날을 고르시면 됩니다.
        </h2>
        <p className="bn-lead bn-lead--light">
          반을 고르고 아래에 이름·연락처만 적어 주시면 바로 신청됩니다.
        </p>

        <form className="bn-form" onSubmit={onSubmit} ref={formRef} noValidate>
          <div className="bn-form-head">
            <p className="bn-form-label">APPLICATION · 신청서</p>
            <h3 className="bn-form-title">네 반 모두 Lv.1, 같은 순서 · 4주 100,000원</h3>
            <p className="bn-form-sub">
              주 1회 4주 과정입니다. 수업 길이는 일 주말·수 저녁반 90분, 수 낮반 60분, 월 낮반
              50분입니다. 수 11:30–12:30 수요일 낮반은 시니어 탱고 전문가 과정과 A·B홀 병행 운영(홀
              배정은 상황에 따라)으로 진행합니다. 확인하고 연락드립니다.
            </p>
          </div>

          {/* 정규 4주 수강료 · 할인 · 1년 무료 재수강 — 2026-12-28 가치 중심 재배치로 히어로에서 이동 */}
          <div className="bn-tuition" aria-label="정규 4주 수강료와 등록 혜택">
            <p className="bn-tuition-base">
              <span className="bn-tuition-kicker">수강료</span>
              <strong className="bn-tuition-main">정규 4주 100,000원</strong>
              <span className="bn-tuition-sub">주 1회 · 교재비·입회비 없음</span>
            </p>
            <ul className="bn-perks">
              <li className="bn-perk">
                <span className="bn-perk-kicker">할인</span>
                <strong className="bn-perk-main">
                  원데이 후 당일 등록 1만 원 할인(90,000원) · 리뷰 작성 시 1만 원 추가 할인(최저
                  80,000원)
                </strong>
              </li>
              <li className="bn-perk">
                <span className="bn-perk-kicker">재수강</span>
                <strong className="bn-perk-main">
                  등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시)
                </strong>
              </li>
            </ul>
          </div>

          {/* 1. 신청 반 — 네 반 카드(표시 순서는 일 → 수 저녁 → 수 낮 → 월) */}
          <fieldset className={`bn-step ${errors.classId ? "has-error" : ""}`} data-field="classId">
            <legend className="bn-step-legend">
              <span className="bn-step-no">1</span>
              <span className="bn-step-title">
                신청하실 반<em>*</em>
              </span>
              <span className="bn-step-help">한 반만 골라 주세요</span>
            </legend>
            <div className="bn-picks">
              {CLASSES.map((c) => (
                <label
                  key={c.id}
                  id={c.anchor}
                  className={`bn-pick ${picked === c.id ? "is-on" : ""}`}
                >
                  <input
                    type="radio"
                    name="classId"
                    value={c.id}
                    checked={picked === c.id}
                    onChange={() => {
                      setPicked(c.id);
                      clearError("classId");
                    }}
                    className="bn-sr"
                    aria-label={`${c.track} ${c.day}요일 ${c.time} ${c.name} ${c.minutes} ${c.first} 4주 100,000원`}
                  />
                  <span className="bn-pick-top">
                    <span className="bn-pick-day" aria-hidden>
                      {c.day}
                    </span>
                    <span className="bn-pick-track">{c.track}</span>
                    <span className="bn-pick-open">{c.first}</span>
                    <span className="bn-pick-check" aria-hidden>
                      ✓
                    </span>
                  </span>
                  <span className="bn-pick-body">
                    <span className="bn-pick-time">
                      {c.time}
                      <em> · {c.minutes}</em>
                    </span>
                    <span className="bn-pick-name">{c.name}</span>
                    <span className="bn-pick-who">{c.who}</span>
                    <span className="bn-pick-price">4주 100,000원</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.classId && <p className="bn-error">{errors.classId}</p>}
          </fieldset>

          {/* 2. 이름 · 연락처 */}
          <fieldset className="bn-step">
            <legend className="bn-step-legend">
              <span className="bn-step-no">2</span>
              <span className="bn-step-title">
                이름과 연락처<em>*</em>
              </span>
              <span className="bn-step-help">연락은 문자로 드립니다</span>
            </legend>

            <div className="bn-grid2">
              <div className={`bn-field ${errors.name ? "has-error" : ""}`} data-field="name">
                <label htmlFor="bn-name" className="bn-field-label">
                  이름
                </label>
                <input
                  id="bn-name"
                  className="bn-input"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError("name");
                  }}
                  placeholder="성함"
                  autoComplete="name"
                  maxLength={50}
                  aria-required="true"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="bn-error">{errors.name}</p>}
              </div>

              <div className={`bn-field ${errors.phone ? "has-error" : ""}`} data-field="phone">
                <label htmlFor="bn-phone" className="bn-field-label">
                  연락처
                </label>
                <input
                  id="bn-phone"
                  className="bn-input"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  placeholder="010-0000-0000"
                  autoComplete="tel"
                  maxLength={20}
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="bn-error">{errors.phone}</p>}
              </div>
            </div>
          </fieldset>

          {/* 3. 성별 */}
          <fieldset className={`bn-step ${errors.gender ? "has-error" : ""}`} data-field="gender">
            <legend className="bn-step-legend">
              <span className="bn-step-no">3</span>
              <span className="bn-step-title">
                성별<em>*</em>
              </span>
              <span className="bn-step-help">짝을 맞추는 데만 씁니다</span>
            </legend>
            <div className="bn-chips">
              {GENDERS.map((g) => (
                <label key={g} className={`bn-chip ${gender === g ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={gender === g}
                    onChange={() => {
                      setGender(g);
                      clearError("gender");
                    }}
                    className="bn-sr"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
            {errors.gender && <p className="bn-error">{errors.gender}</p>}
          </fieldset>

          {/* 4. 유입경로 (선택) — 2026-12-25 Phase 1 */}
          <fieldset className="bn-step">
            <legend className="bn-step-legend">
              <span className="bn-step-no">4</span>
              <span className="bn-step-title">어디서 알게 됐나요?</span>
              <span className="bn-step-help">선택 · 안 골라도 됩니다</span>
            </legend>
            <div className="bn-chips bn-chips--channel">
              {CHANNELS.map((c) => (
                <label key={c} className={`bn-chip bn-chip--sm ${channel === c ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="channel"
                    value={c}
                    checked={channel === c}
                    onChange={() => setChannel(channel === c ? "" : c)}
                    className="bn-sr"
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 5. 메모 (선택) */}
          <fieldset className="bn-step">
            <legend className="bn-step-legend">
              <span className="bn-step-no">5</span>
              <span className="bn-step-title">메모</span>
              <span className="bn-step-help">선택 · 안 쓰셔도 됩니다</span>
            </legend>
            <div className="bn-field">
              <label htmlFor="bn-note" className="bn-field-label">
                궁금한 점이나 몸 상태를 적어 주시면 미리 준비합니다
              </label>
              <textarea
                id="bn-note"
                className="bn-input bn-textarea"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="예: 무릎이 안 좋아서 무리 없는 동작부터 하고 싶어요"
                rows={3}
                maxLength={300}
              />
            </div>
          </fieldset>

          <div className={`bn-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
            <label className="bn-check">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  clearError("consent");
                }}
                aria-required="true"
              />
              <span className="bn-check-box" aria-hidden />
              <span>
                개인정보 수집·이용에 동의합니다.<em>*</em>
              </span>
            </label>
            <p className="bn-help">{CONSENT_HELP}</p>
            {errors.consent && <p className="bn-error">{errors.consent}</p>}
          </div>

          {fail && (
            <p className="bn-fail" role="alert">
              {fail}
            </p>
          )}

          <button type="submit" className="bn-submit" disabled={sending}>
            <span>{sending ? "보내는 중…" : "이대로 신청하기"}</span>
            {!sending && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden
              >
                <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>

          <p className="bn-form-foot">
            보내주시면 확인하고 연락드립니다. 입금 계좌는 신청 후 바로 안내드립니다.
          </p>
        </form>

        <p className="bn-prep">
          준비물은 <b>바닥이 매끄러운 실내용 운동화</b>와 <b>움직임이 편한 복장</b>이면
          충분합니다. 2층에 드레스룸과 사물함이 있어 갈아입고 들어가시면 됩니다.
        </p>

        <p className="bn-guide">
          수업이 어떻게 진행되는지 먼저 읽어보시겠어요?{" "}
          {/* /guide 는 next.config rewrite 로 public/guide.html 을 받는 주소라 Link(typedRoutes) 대신 a 로 건다. */}
          <a href={GUIDE}>첫 수업 안내서 보기 →</a>
        </p>
      </div>
    </section>
  );
}
