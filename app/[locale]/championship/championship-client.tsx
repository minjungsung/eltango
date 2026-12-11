"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

/** 입금 계좌 — 화면·복사 버튼·완료 화면에서 같은 문구를 쓴다. */
const ACCOUNT_TEXT = "국민은행 460-24-0298-930 이인경";
const TEL = "0507-1404-9899";

type Division = {
  id: "jack" | "milonga" | "both";
  title: string;
  sub: string;
  /** 구글 폼 `참가 부문` 선택지와 글자까지 동일해야 응답이 저장된다. */
  formValue: string;
  price: number;
};

const DIVISIONS: Division[] = [
  {
    id: "jack",
    title: "잭앤질 탱고부문",
    sub: "Tango Pista · 1부문",
    formValue: "잭앤질 탱고부문 (1부문 · 25,000원)",
    price: 25000,
  },
  {
    id: "milonga",
    title: "밀롱가부문",
    sub: "Milonga · 1부문",
    formValue: "밀롱가부문 (1부문 · 25,000원)",
    price: 25000,
  },
  {
    id: "both",
    title: "탱고 + 밀롱가",
    sub: "Tango Pista + Milonga · 2부문",
    formValue: "탱고+밀롱가 (2부문 · 40,000원)",
    price: 40000,
  },
];

const POSITIONS = [
  { id: "leader", title: "리더", en: "LEADER", formValue: "리더 (Leader)" },
  { id: "follower", title: "팔로워", en: "FOLLOWER", formValue: "팔로워 (Follower)" },
] as const;

const CONSENT_TEXT = "위 개인정보 수집 및 이용에 동의합니다.";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

function CopyButton({
  text,
  className,
  label = "복사",
}: {
  text: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`champ-copy ${copied ? "is-copied" : ""} ${className ?? ""}`}
      aria-label={`${text} 복사`}
    >
      {copied ? "복사됨" : label}
    </button>
  );
}

export function AccountCopy({ className, label }: { className?: string; label?: string }) {
  return <CopyButton text={ACCOUNT_TEXT} className={className} label={label} />;
}

type Errors = Partial<Record<"name" | "phone" | "division" | "position" | "history" | "depositor" | "consent", string>>;

type Done = {
  name: string;
  division: Division;
  position: string;
  phone: string;
  depositor: string;
};

export function ChampionshipForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [divisionId, setDivisionId] = useState<Division["id"] | "">("");
  const [positionId, setPositionId] = useState<(typeof POSITIONS)[number]["id"] | "">("");
  const [history, setHistory] = useState("");
  const [depositor, setDepositor] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const division = DIVISIONS.find((d) => d.id === divisionId);
  const position = POSITIONS.find((p) => p.id === positionId);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "닉네임 또는 성함을 적어주세요.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) next.phone = "연락처를 적어주세요.";
    else if (digits.length < 9 || digits.length > 15) next.phone = "연락 가능한 번호를 정확히 적어주세요.";
    if (!divisionId) next.division = "참가할 부문을 선택해 주세요.";
    if (!positionId) next.position = "참가 포지션을 선택해 주세요.";
    if (!history.trim()) next.history = "2026년 수강 이력이나 현재 수강 반을 적어주세요.";
    if (!depositor.trim()) next.depositor = "입금하실 때 쓰는 이름을 적어주세요.";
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
    if (!division || !position) return;

    setSending(true);
    try {
      const res = await fetch("/api/championship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          division: division.formValue,
          position: position.formValue,
          history: history.trim(),
          depositor: depositor.trim(),
          message: message.trim(),
          consent,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("FAILED");
      setDone({
        name: name.trim(),
        division,
        position: position.formValue,
        phone: phone.trim(),
        depositor: depositor.trim(),
      });
      window.setTimeout(() => {
        doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    } catch {
      setFail(`신청을 저장하지 못했어요. 잠시 후 다시 시도하시거나 ${TEL}로 연락 주세요.`);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="champ-done" ref={doneRef} role="status" aria-live="polite">
        <div className="champ-done-badge" aria-hidden>
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M16 8h16v10a8 8 0 0 1-16 0V8Z" strokeLinejoin="round" />
            <path d="M16 10h-4a4 4 0 0 0 4 4M32 10h4a4 4 0 0 1-4 4" strokeLinecap="round" />
            <path d="M24 26v6M17 38h14M20 32h8l1 6h-10l1-6Z" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
        <p className="champ-done-eyebrow">APPLICATION RECEIVED</p>
        <h3>신청이 접수되었습니다</h3>
        <p className="champ-done-sub">
          {done.name} 님, 참가 신청이 정상적으로 접수되었습니다.
          <br />
          아래 계좌로 참가비를 입금해 주세요.
        </p>

        <dl className="champ-done-list">
          <div>
            <dt>참가 부문</dt>
            <dd>{done.division.title}</dd>
          </div>
          <div>
            <dt>포지션</dt>
            <dd>{done.position}</dd>
          </div>
          <div>
            <dt>연락처</dt>
            <dd>{done.phone}</dd>
          </div>
          <div>
            <dt>입금자명</dt>
            <dd>{done.depositor}</dd>
          </div>
          <div className="is-amount">
            <dt>참가비</dt>
            <dd>{won(done.division.price)}</dd>
          </div>
        </dl>

        <div className="champ-account-card">
          <div>
            <p className="champ-account-label">입금 계좌</p>
            <p className="champ-account-number">국민은행 460-24-0298-930</p>
            <p className="champ-account-holder">예금주 이인경</p>
          </div>
          <AccountCopy />
        </div>

        <p className="champ-done-note">
          <strong className="champ-deadline">
            12월 24일(목) 자정까지 입금 완료 시 참가가 최종 확정됩니다.
          </strong>
          <br />
          12월 26일(토) 오후 7시, 강남 엘땅고에서 뵙겠습니다.
        </p>

        <div className="champ-done-actions">
          <a className="champ-btn champ-btn--dark" href="/images/championship-2026.jpg" download>
            포스터 저장
          </a>
          <Link className="champ-btn champ-btn--line" href="/">
            엘땅고 홈으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="champ-form" onSubmit={onSubmit} ref={formRef} noValidate>
      <div className={`champ-field ${errors.name ? "has-error" : ""}`}>
        <label htmlFor="cm-name" className="champ-label">
          <span className="champ-num">01</span>
          닉네임 / 성함 <em>*</em>
        </label>
        <input
          id="cm-name"
          data-field="name"
          className="champ-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="대회 진행과 호명에 사용됩니다"
          autoComplete="name"
          maxLength={50}
          aria-required="true"
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="champ-error">{errors.name}</p>}
      </div>

      <div className={`champ-field ${errors.phone ? "has-error" : ""}`}>
        <label htmlFor="cm-phone" className="champ-label">
          <span className="champ-num">02</span>
          연락처 <em>*</em>
        </label>
        <input
          id="cm-phone"
          data-field="phone"
          className="champ-input"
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
        {errors.phone && <p className="champ-error">{errors.phone}</p>}
      </div>

      <fieldset className={`champ-field ${errors.division ? "has-error" : ""}`} data-field="division">
        <legend className="champ-label">
          <span className="champ-num">03</span>
          참가 부문 <em>*</em>
        </legend>
        <div className="champ-choices">
          {DIVISIONS.map((d) => (
            <label key={d.id} className={`champ-choice ${divisionId === d.id ? "is-on" : ""}`}>
              <input
                type="radio"
                name="division"
                value={d.id}
                checked={divisionId === d.id}
                onChange={() => setDivisionId(d.id)}
                className="champ-sr"
              />
              <span className="champ-choice-main">
                <span className="champ-dot" aria-hidden />
                <span className="champ-choice-txt">
                  <b>{d.title}</b>
                  <small>{d.sub}</small>
                </span>
              </span>
              <span className="champ-choice-price">{won(d.price)}</span>
            </label>
          ))}
        </div>
        {errors.division && <p className="champ-error">{errors.division}</p>}
      </fieldset>

      <fieldset className={`champ-field ${errors.position ? "has-error" : ""}`} data-field="position">
        <legend className="champ-label">
          <span className="champ-num">04</span>
          참가 포지션 <em>*</em>
        </legend>
        <div className="champ-positions">
          {POSITIONS.map((p) => (
            <label key={p.id} className={`champ-position ${positionId === p.id ? "is-on" : ""}`}>
              <input
                type="radio"
                name="position"
                value={p.id}
                checked={positionId === p.id}
                onChange={() => setPositionId(p.id)}
                className="champ-sr"
              />
              <b>{p.title}</b>
              <small>{p.en}</small>
            </label>
          ))}
        </div>
        {errors.position && <p className="champ-error">{errors.position}</p>}
      </fieldset>

      <div className={`champ-field ${errors.history ? "has-error" : ""}`}>
        <label htmlFor="cm-history" className="champ-label">
          <span className="champ-num">05</span>
          2026년 수강 이력 / 현재 수강 반 <em>*</em>
        </label>
        <input
          id="cm-history"
          data-field="history"
          className="champ-input"
          type="text"
          value={history}
          onChange={(e) => setHistory(e.target.value)}
          placeholder="예: Lv.2 평일반 / 엘프"
          maxLength={100}
          aria-required="true"
          aria-invalid={!!errors.history}
        />
        {errors.history && <p className="champ-error">{errors.history}</p>}
      </div>

      <div className={`champ-field ${errors.depositor ? "has-error" : ""}`}>
        <label htmlFor="cm-depositor" className="champ-label">
          <span className="champ-num">06</span>
          입금자명 <em>*</em>
        </label>
        <input
          id="cm-depositor"
          data-field="depositor"
          className="champ-input"
          type="text"
          value={depositor}
          onChange={(e) => setDepositor(e.target.value)}
          placeholder="입금하실 때 쓰는 이름"
          maxLength={50}
          aria-required="true"
          aria-invalid={!!errors.depositor}
        />
        <p className="champ-help">
          국민은행 460-24-0298-930 이인경 · <AccountCopy label="계좌 복사" className="champ-copy--inline" />
        </p>
        {errors.depositor && <p className="champ-error">{errors.depositor}</p>}
      </div>

      <fieldset className={`champ-field champ-consent ${errors.consent ? "has-error" : ""}`} data-field="consent">
        <legend className="champ-label">
          <span className="champ-num">07</span>
          개인정보 수집·이용 동의 <em>*</em>
        </legend>
        <label className="champ-check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-required="true"
          />
          <span className="champ-check-box" aria-hidden />
          <span>{CONSENT_TEXT}</span>
        </label>
        <p className="champ-help champ-help--consent">
          수집 항목: 닉네임·성함, 연락처, 참가 부문·포지션 / 이용 목적: 대회 운영 및 안내 연락 /
          보유 기간: 대회 종료 후 3개월 이내 파기. 동의를 거부하실 수 있으나 참가 신청이 제한될 수
          있습니다.
        </p>
        {errors.consent && <p className="champ-error">{errors.consent}</p>}
      </fieldset>

      <div className="champ-field">
        <label htmlFor="cm-message" className="champ-label">
          <span className="champ-num">08</span>
          남기실 말씀 <small>(선택)</small>
        </label>
        <textarea
          id="cm-message"
          className="champ-input champ-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="파트너 신청, 음악 신청 등 자유롭게 적어주세요"
          maxLength={500}
          rows={3}
        />
      </div>

      {fail && (
        <p className="champ-fail" role="alert">
          {fail}
        </p>
      )}

      <button type="submit" className="champ-submit" disabled={sending}>
        <span>{sending ? "보내는 중…" : `참가 신청 보내기${division ? ` · ${won(division.price)}` : ""}`}</span>
        {!sending && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <p className="champ-form-foot">
        신청 마감 12월 24일(목) 자정 · 입금 완료 기준 · 문의{" "}
        <span className="champ-nowrap">{TEL}</span>
      </p>
    </form>
  );
}

/** 모바일 하단 고정 신청 바 — 신청서가 화면에 들어오면 사라진다. */
export function StickyApply() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = ["apply", "account", "footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Set<Element>();
    let io: IntersectionObserver | null = null;

    const update = () => {
      setShow(window.scrollY > 340 && visible.size === 0);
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
    <div className={`champ-sticky ${show ? "is-show" : ""}`} aria-hidden={!show}>
      <div className="champ-sticky-txt">
        <b>2026 Eltango Championship</b>
        <span>12. 26 (토) 7PM · 강남 엘땅고</span>
      </div>
      <a href="#apply" className="champ-sticky-btn" tabIndex={show ? 0 : -1}>
        참가 신청
      </a>
    </div>
  );
}
