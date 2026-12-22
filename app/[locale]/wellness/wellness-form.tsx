"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { readSourceParam, trackGaEvent } from "@/lib/ga4";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { PAY_ACCOUNT } from "@/lib/payment";
import {
  CLASSES,
  DAYS,
  GENDERS,
  PLANS,
  findPlan,
  type Gender,
  type PlanId,
  type WellnessClass,
  type WellnessPlan,
} from "@/lib/wellness";

const KAKAO_URL = "https://pf.kakao.com/_xkQEIxj";

const CONSENT_HELP =
  "수집 항목: 성함·연락처·성별·신청 수업 · 이용 목적: 신청 접수와 안내 연락 · 보유 기간: 상담 종료 후 3개월 이내 파기";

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
  Record<"classes" | "plan" | "name" | "phone" | "gender" | "consent", string>
>;

type Done = {
  name: string;
  classes: WellnessClass[];
  plan: WellnessPlan;
};

/** 요일별로 수업을 묶어 둔다 — 화면은 DAYS 순서대로 섹션을 그린다. */
const CLASSES_BY_DAY: Record<string, WellnessClass[]> = Object.fromEntries(
  DAYS.map((d) => [d.key, CLASSES.filter((c) => c.day === d.key)]),
);

const dayShort = (day: string) => DAYS.find((d) => d.key === day)?.short ?? "";
const dayLabel = (day: string) => DAYS.find((d) => d.key === day)?.label ?? "";

/**
 * 시간표 보드에서 칸이 놓이는 자리(grid-area) — 시간표 이미지의 정렬을 그대로 옮겼다.
 *  · 월: 위 2칸 나란히 → 아래는 Lv.2·Lv.3을 왼쪽에 쌓고 자율쁘락이 오른쪽 두 줄을 덮는다
 *  · 수: 안무반이 맨 위 한 줄, 가운데 Lv.1·시니어가 나란히, 밀롱가가 맨 아래 한 줄
 *  · 목: 가이드 쁘락띠까 한 칸
 */
const SLOT_AREA: Record<string, string> = {
  "mon-well1": "1 / 1 / 2 / 2",
  "mon-training": "1 / 2 / 2 / 3",
  "mon-well2": "2 / 1 / 3 / 2",
  "mon-prac": "2 / 2 / 4 / 3",
  "mon-well3": "3 / 1 / 4 / 2",
  "wed-choreo": "1 / 1 / 2 / 3",
  "wed-cruise1": "2 / 1 / 3 / 2",
  "wed-senior": "2 / 2 / 3 / 3",
  "wed-milonga": "3 / 1 / 4 / 3",
  "thu-guide": "1 / 1 / 2 / 3",
};

/** 시간표 한 칸 — 카드 전체가 누르는 면이라 체크박스를 정확히 겨냥하지 않아도 된다. */
function Slot({ c, on, onToggle }: { c: WellnessClass; on: boolean; onToggle: () => void }) {
  return (
    <label className={`wl-slot ${on ? "is-on" : ""}`} style={{ gridArea: SLOT_AREA[c.id] }}>
      <input
        type="checkbox"
        className="wl-sr"
        checked={on}
        onChange={onToggle}
        aria-label={`${dayLabel(c.day)} ${c.time} ${c.name} 선택`}
      />
      <span className="wl-slot-top">
        <span className="wl-slot-clock">{c.time}</span>
        <span className="wl-slot-check" aria-hidden>
          ✓
        </span>
        <span className="wl-slot-min">{c.timeBadge ?? `${c.minutes}분`}</span>
      </span>
      <span className="wl-slot-name">{c.name}</span>
      {c.highlight && (
        <span className="wl-slot-strong">
          {c.highlight.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      )}
      <span className="wl-slot-hint">
        {c.hint.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      {c.note && <span className="wl-slot-note">({c.note})</span>}
    </label>
  );
}

export function WellnessForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [plan, setPlan] = useState<PlanId | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<Gender | "">("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  /** 체크한 수업을 시간표 순서(요일 → 시간) 그대로 돌려준다. */
  const selected = useMemo(() => CLASSES.filter((c) => picked.includes(c.id)), [picked]);
  const planObj = plan ? findPlan(plan) : undefined;
  const allPicked = picked.length === CLASSES.length;

  useEffect(() => {
    if (!done) return;
    window.setTimeout(() => {
      doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }, [done]);

  function toggleClass(id: string) {
    setPicked((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
    // 수업을 하나라도 고르면 '수업을 골라 주세요' 경고는 지운다.
    setErrors((prev) => (prev.classes ? { ...prev, classes: undefined } : prev));
  }

  function toggleAll() {
    if (allPicked) {
      setPicked([]);
      return;
    }
    setPicked(CLASSES.map((c) => c.id));
    setErrors((prev) => (prev.classes ? { ...prev, classes: undefined } : prev));
  }

  function scrollToField(field: string) {
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${field}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus({ preventScroll: true });
  }

  function validate(): Errors {
    const next: Errors = {};
    if (picked.length === 0) next.classes = "수업을 하나 이상 체크해 주세요.";
    if (!plan) next.plan = "수강권을 하나 골라 주세요.";
    if (!name.trim()) next.name = "성함을 적어 주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어 주세요.";
    else if (digits.length < 9 || digits.length > 15)
      next.phone = "연락 받으실 번호를 정확히 적어 주세요.";
    if (!gender) next.gender = "성별을 골라 주세요.";
    if (!consent) next.consent = "개인정보 수집·이용에 동의해 주세요.";
    return next;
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
    if (!planObj || !gender) return;

    setSending(true);
    try {
      const src = readSourceParam();
      const res = await fetch("/api/wellness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classes: picked,
          plan,
          name: name.trim(),
          phone: phone.trim(),
          gender,
          memo: note.trim(),
          source: src,
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");

      // 신청 완료 = 광고 전환. 픽셀·GA4 가 꺼져 있으면 조용히 아무 일도 하지 않는다.
      const params = {
        content_name: "월·수·목 낮수업 신청",
        content_category: "wellness_form",
        value: planObj.value,
        currency: "KRW",
        ...(src ? { source: src } : {}),
      };
      trackMetaEvent("Lead", params);
      trackGaEvent("generate_lead", { ...params, meta_event: "Lead" });

      setDone({ name: name.trim(), classes: selected, plan: planObj });
    } catch {
      setFail(
        "신청을 저장하지 못했어요. 잠시 후 다시 보내 주시거나, 카카오톡 채널로 알려 주세요.",
      );
    } finally {
      setSending(false);
    }
  }

  /* ─────────── 접수 완료 ─────────── */
  if (done) {
    return (
      <div className="wl-wrap">
        <div className="wl-done" ref={doneRef} role="status" aria-live="polite">
          <div className="wl-done-mark" aria-hidden>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="16" cy="16" r="14" />
              <path d="m10 16.5 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="wl-label">RECEIVED</p>
          <h3 className="wl-done-title">신청이 접수되었습니다</h3>
          <p className="wl-done-sub">
            {done.name} 님, 수업 {done.classes.length}개로 적어 주셨습니다.
            <br />
            확인하고 연락드리겠습니다.
          </p>

          <dl className="wl-done-list">
            <div>
              <dt>수업</dt>
              <dd>
                {done.classes.map((c) => (
                  <span className="wl-done-class" key={c.id}>
                    <b>
                      {dayShort(c.day)} {c.time}
                    </b>
                    <em>{c.name}</em>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>수강권</dt>
              <dd>{done.plan.name}</dd>
            </div>
          </dl>

          <AccountCopy plan={done.plan} />

          <p className="wl-done-note">
            입금 확인 후 안내 문자를 보내드립니다. 입금자명을 신청자 성함과 같게 적어주세요.
          </p>
          <p className="wl-done-note">
            문의는 안심번호 <b className="wl-done-tel">0507-1404-9899</b>로 해주세요.
          </p>
        </div>
      </div>
    );
  }

  /* ─────────── 신청서 ─────────── */
  return (
    <form className="wl-form" onSubmit={onSubmit} ref={formRef} noValidate>
      {/* 1. 수업 고르기 — 원하는 수업 바로 신청하기 (3열 시간표 보드) */}
      <section className="wl-pick" id="pick" aria-labelledby="wl-pick-title">
        <div className="wl-wrap wl-wrap--board">
          <p className="wl-label">SCHEDULE</p>
          <h2 className="wl-h2" id="wl-pick-title">
            원하는 수업
            <br />
            바로 신청하기
          </h2>
          <p className="wl-pick-sub">
            듣고 싶은 칸을 그대로 누르세요. 여러 개를 한 번에 고르셔도 되고, 하나만 고르셔도
            됩니다.
          </p>

          <div className={`wl-pick-bar ${errors.classes ? "has-error" : ""}`} data-field="classes">
            <div className="wl-pick-row">
              <span className="wl-pick-count" aria-live="polite">
                선택한 수업 <b>{picked.length}</b>개
                <em>/ 전체 {CLASSES.length}개</em>
              </span>
              <button type="button" className="wl-pick-all" onClick={toggleAll}>
                {allPicked ? "전체 해제" : "전체 선택"}
              </button>
            </div>
            {errors.classes && <p className="wl-error">{errors.classes}</p>}
          </div>

          <div className="wl-board">
            {DAYS.map((day) => {
              const list = CLASSES_BY_DAY[day.key] ?? [];
              return (
                <section
                  className={`wl-col wl-col--${day.key.toLowerCase()}`}
                  key={day.key}
                  aria-labelledby={`wl-col-${day.key}`}
                >
                  <h3 className="wl-col-head" id={`wl-col-${day.key}`}>
                    <span className="wl-col-name">{day.label}</span>
                    <span className="wl-col-en">{day.en}</span>
                  </h3>

                  <div className="wl-col-body">
                    {list.map((c) => (
                      <Slot
                        key={c.id}
                        c={c}
                        on={picked.includes(c.id)}
                        onToggle={() => toggleClass(c.id)}
                      />
                    ))}
                  </div>

                  {day.key === "MON" && (
                    <p className="wl-col-foot">
                      1개월 10만 · 1회 3만
                      <br />
                      <b>웰니스 프리패스 월 25만 원</b>
                    </p>
                  )}

                  {day.key === "THU" && (
                    <div className="wl-col-notes">
                      <div className="wl-col-info">
                        <p className="wl-col-info-title">처음 오셔도 괜찮습니다</p>
                        <ul className="wl-col-info-list">
                          <li>편한 운동화 · 굽 낮은 신발로 시작</li>
                          <li>17년 전통 엘땅고 직영 스튜디오</li>
                          <li>원데이 3만 원</li>
                          <li>50·60대 눈높이 맞춤 지도</li>
                        </ul>
                      </div>

                      <div className="wl-col-info wl-col-info--price">
                        <p className="wl-col-info-title">웰니스 수강료 · 프리패스 (1안)</p>
                        <dl className="wl-col-price">
                          <div>
                            <dt>1회 / 1개월 / 10회권</dt>
                            <dd>3만 / 10만 / 27만 원</dd>
                          </div>
                          <div>
                            <dt>Lv.1+2 / 2과목 / 3과목</dt>
                            <dd>15만 / 18만 / 24만 원</dd>
                          </div>
                          <div>
                            <dt>웰니스 프리패스 (월)</dt>
                            <dd>25만 원</dd>
                          </div>
                        </dl>
                        <p className="wl-col-price-foot">
                          프리패스 장기권 (1안)
                          <br />
                          3개월 65만 · 6개월 120만 · 12개월 210만 원
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 수강권 */}
      <section className="wl-plan-sec" id="plan" aria-labelledby="wl-plan-title">
        <div className="wl-wrap">
          <p className="wl-label">TUITION</p>
          <h2 className="wl-h2" id="wl-plan-title">
            수강권은 하나만
            <br />
            골라 주세요.
          </h2>
          <p className="wl-pick-sub">
            한 달만 해 보셔도 되고, 프리패스로 낮 전체를 들으셔도 됩니다.
          </p>

          <fieldset className={`wl-plans ${errors.plan ? "has-error" : ""}`} data-field="plan">
            <legend className="wl-sr">수강권 선택</legend>
            {PLANS.map((p) => (
              <label className={`wl-plan ${plan === p.id ? "is-on" : ""}`} key={p.id}>
                <input
                  type="radio"
                  name="plan"
                  className="wl-sr"
                  checked={plan === p.id}
                  onChange={() => {
                    setPlan(p.id);
                    setErrors((prev) => (prev.plan ? { ...prev, plan: undefined } : prev));
                  }}
                />
                <span className="wl-plan-mark" aria-hidden>
                  ✓
                </span>
                <span className="wl-plan-body">
                  <span className="wl-plan-top">
                    <span className="wl-plan-name">{p.name}</span>
                    <span className="wl-plan-price">{p.price}</span>
                  </span>
                  <span className="wl-plan-hint">{p.hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {errors.plan && <p className="wl-error">{errors.plan}</p>}
        </div>
      </section>

      {/* 3. 신청서 */}
      <section className="wl-apply" id="apply" aria-labelledby="wl-apply-title">
        <div className="wl-wrap">
          <p className="wl-label">APPLICATION</p>
          <h2 className="wl-h2" id="wl-apply-title">
            이제 세 가지만
            <br />
            적어 주시면 됩니다.
          </h2>
          <p className="wl-apply-sub">
            성함, 연락처, 성별. 확인하고 연락드립니다.
          </p>

          <div className="wl-summary">
            <p className="wl-summary-label">지금 고르신 것</p>
            {selected.length > 0 ? (
              <ul className="wl-summary-list">
                {selected.map((c) => (
                  <li key={c.id}>
                    <b>
                      {dayShort(c.day)} {c.time}
                    </b>
                    {c.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="wl-summary-empty">아직 고른 수업이 없습니다. 위에서 체크해 주세요.</p>
            )}
            <p className="wl-summary-plan">
              <span>수강권</span>
              {planObj ? (
                <b>
                  {planObj.name} · {planObj.price}
                </b>
              ) : (
                <em>아직 고르지 않으셨습니다</em>
              )}
            </p>
          </div>

          <fieldset className="wl-step">
            <legend className="wl-step-legend">
              <span className="wl-step-no">1</span>
              <span className="wl-step-title">
                성함과 연락처<em>*</em>
              </span>
              <span className="wl-step-help">연락은 문자로 드립니다</span>
            </legend>

            <div className={`wl-field ${errors.name ? "has-error" : ""}`} data-field="name">
              <label htmlFor="wl-name" className="wl-field-label">
                성함
              </label>
              <input
                id="wl-name"
                className="wl-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => (prev.name ? { ...prev, name: undefined } : prev));
                }}
                placeholder="성함"
                autoComplete="name"
                maxLength={50}
                aria-required="true"
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="wl-error">{errors.name}</p>}
            </div>

            <div className={`wl-field ${errors.phone ? "has-error" : ""}`} data-field="phone">
              <label htmlFor="wl-phone" className="wl-field-label">
                연락처
              </label>
              <input
                id="wl-phone"
                className="wl-input"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => (prev.phone ? { ...prev, phone: undefined } : prev));
                }}
                placeholder="010-0000-0000"
                autoComplete="tel"
                maxLength={20}
                aria-required="true"
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <p className="wl-error">{errors.phone}</p>}
            </div>
          </fieldset>

          <fieldset className={`wl-step ${errors.gender ? "has-error" : ""}`} data-field="gender">
            <legend className="wl-step-legend">
              <span className="wl-step-no">2</span>
              <span className="wl-step-title">
                성별<em>*</em>
              </span>
              <span className="wl-step-help">짝을 맞추는 데만 씁니다</span>
            </legend>

            <div className="wl-chips">
              {GENDERS.map((g) => (
                <label key={g} className={`wl-chip ${gender === g ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={gender === g}
                    onChange={() => {
                      setGender(g);
                      setErrors((prev) => (prev.gender ? { ...prev, gender: undefined } : prev));
                    }}
                    className="wl-sr"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
            {errors.gender && <p className="wl-error">{errors.gender}</p>}
          </fieldset>

          <fieldset className="wl-step">
            <legend className="wl-step-legend">
              <span className="wl-step-no">3</span>
              <span className="wl-step-title">남기실 말</span>
              <span className="wl-step-help">선택 · 안 쓰셔도 됩니다</span>
            </legend>

            <div className="wl-field">
              <label htmlFor="wl-note" className="wl-field-label">
                궁금한 점이나 몸 상태를 적어 주시면 미리 준비합니다
              </label>
              <textarea
                id="wl-note"
                className="wl-input wl-textarea"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="예: 무릎이 안 좋아서 앉아서 하는 동작부터 하고 싶어요"
                rows={4}
                maxLength={300}
              />
            </div>
          </fieldset>

          <div className={`wl-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
            <label className="wl-check">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setErrors((prev) => (prev.consent ? { ...prev, consent: undefined } : prev));
                }}
                aria-required="true"
              />
              <span className="wl-check-box" aria-hidden />
              <span>
                개인정보 수집·이용에 동의합니다.<em>*</em>
              </span>
            </label>
            <p className="wl-help">{CONSENT_HELP}</p>
            {errors.consent && <p className="wl-error">{errors.consent}</p>}
          </div>

          {fail && (
            <p className="wl-fail" role="alert">
              {fail}
            </p>
          )}

          <button type="submit" className="wl-submit" disabled={sending}>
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

          <p className="wl-form-foot">
            보내주시면 확인하고 연락드립니다.
            <br />
            문의는{" "}
            <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
              카카오톡 채널
            </a>
            로 남겨 주세요.
          </p>
        </div>
      </section>
    </form>
  );
}

/**
 * 입금 계좌 카드 — 누르면 계좌번호 숫자만 복사된다(은행 앱 계좌번호 칸에 그대로).
 * /xmas 완료 화면과 같은 방식: 카드 전체가 복사 버튼, '금액까지 함께 복사'는
 * 은행·계좌번호·예금주·수강권 금액을 한 줄로 넣는다(문자·카톡으로 확인할 때 쓰는 값).
 */
export function AccountCopy({ plan }: { plan: WellnessPlan }) {
  const [state, setState] = useState<"idle" | "number" | "line" | "fail">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  async function copy(text: string, kind: "number" | "line") {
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

    setState(ok ? kind : "fail");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  }

  const line = `${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} ${plan.price} (${plan.name})`;

  return (
    <div className="wl-paybox">
      <button
        type="button"
        className={`wl-copy ${state === "number" ? "is-copied" : ""}`}
        onClick={() => copy(PAY_ACCOUNT.number, "number")}
        aria-label={`${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} 계좌번호 복사`}
      >
        <span className="wl-copy-top">
          <span>입금 계좌</span>
          <span aria-hidden>
            {state === "number"
              ? "복사됐어요"
              : state === "fail"
                ? "길게 눌러 복사"
                : "계좌번호 복사"}
          </span>
        </span>
        <span className="wl-copy-amount">
          <b>{plan.price}</b>
          <em>{plan.name}</em>
        </span>
        <span className="wl-copy-acct">
          <b>{PAY_ACCOUNT.bank}</b> {PAY_ACCOUNT.number}
          <em>{PAY_ACCOUNT.holder}</em>
        </span>
      </button>

      <button
        type="button"
        className={`wl-copy-line ${state === "line" ? "is-copied" : ""}`}
        onClick={() => copy(line, "line")}
      >
        {state === "line"
          ? "복사됐어요"
          : state === "fail"
            ? "길게 눌러 복사"
            : "금액까지 함께 복사"}
      </button>

      <span className="wl-sr" role="status" aria-live="polite">
        {state === "number"
          ? "계좌번호를 복사했어요"
          : state === "line"
            ? "금액까지 함께 복사했어요"
            : state === "fail"
              ? "복사가 막혀 있어요. 계좌번호를 길게 눌러 복사해 주세요"
              : ""}
      </span>
    </div>
  );
}
