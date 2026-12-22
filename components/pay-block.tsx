"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PAY_ACCOUNT, won } from "@/lib/payment";
import styles from "./pay-block.module.css";

export type PayAmount = {
  id: string;
  /** 금액 칩에 보이는 이름. 예: "첫 4주" */
  label: string;
  amount: number;
  /** 칩 아래 한 줄. 예: "그날 등록 · 1만 원 할인" */
  note?: string;
  /** 금액을 고르면 바로 아래에 붙는 확인 문장. */
  confirm?: string;
};

type Props = {
  amounts: PayAmount[];
  /** 처음 골라 둘 금액. 없으면 첫 번째. */
  defaultId?: string;
  /** 놓이는 바탕색에 맞춰 글자색을 바꾼다. 진한 초록 바탕이면 dark. */
  tone?: "light" | "dark";
  eyebrow?: string;
  title?: string;
  lead?: string;
  footnote?: string;
  className?: string;
};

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

/**
 * 원터치 입금 안내 — 계좌번호 복사 + 금액별 바로 확인.
 *
 * 1. 금액 칩을 누르면 그 금액의 안내 문장이 바로 아래에 붙는다(금액별 확인).
 * 2. '계좌번호 복사'는 숫자만 넣는다 — 은행 앱 계좌번호 칸에 그대로 붙일 수 있게.
 * 3. '금액까지 함께 복사'는 "국민은행 460240298930 이인경 90,000원 (첫 4주)" 한 줄을
 *    넣는다 — 문자·카톡으로 학원에 확인할 때 쓰는 값이다.
 */
export function PayBlock({
  amounts,
  defaultId,
  tone = "light",
  eyebrow = "DEPOSIT",
  title = "입금 안내",
  lead,
  footnote,
  className,
}: Props) {
  const firstId = defaultId && amounts.some((a) => a.id === defaultId) ? defaultId : amounts[0]?.id;
  const [selectedId, setSelectedId] = useState<string | undefined>(firstId);
  const [copied, setCopied] = useState<"" | "number" | "line" | "fail">("");
  const timer = useRef<number | null>(null);
  const titleId = useId();

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const selected = amounts.find((a) => a.id === selectedId) ?? amounts[0];
  if (!selected) return null;

  const line = `${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder} ${won(
    selected.amount
  )} (${selected.label})`;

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

    // 복사가 막힌 브라우저에서는 버튼 글자로 직접 복사를 안내한다.
    setCopied(ok ? kind : "fail");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(""), 2200);
  }

  return (
    <section
      className={`${styles.wrap} ${tone === "dark" ? styles.dark : styles.light} ${
        className ?? ""
      }`}
      aria-labelledby={titleId}
    >
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h3 className={styles.title} id={titleId}>
        {title}
      </h3>
      {lead && <p className={styles.lead}>{lead}</p>}

      <div className={styles.amounts} role="group" aria-label="입금할 금액 선택">
        {amounts.map((a) => {
          const on = a.id === selected.id;
          return (
            <button
              key={a.id}
              type="button"
              className={on ? `${styles.amount} ${styles.on}` : styles.amount}
              aria-pressed={on}
              onClick={() => setSelectedId(a.id)}
            >
              <span className={styles.amountLabel}>{a.label}</span>
              <b className={styles.amountValue}>{won(a.amount)}</b>
              {a.note && <span className={styles.amountNote}>{a.note}</span>}
            </button>
          );
        })}
      </div>

      <p className={styles.check} aria-live="polite">
        <b>{selected.label}</b> · <b>{won(selected.amount)}</b>
        {selected.confirm ? ` — ${selected.confirm}` : ""}
      </p>

      <div className={styles.acct}>
        <span className={styles.bank}>{PAY_ACCOUNT.bank}</span>
        <strong className={styles.number}>{PAY_ACCOUNT.number}</strong>
        <span className={styles.holder}>{PAY_ACCOUNT.holder}</span>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.copy} onClick={() => copy(PAY_ACCOUNT.number, "number")}>
          {copied === "number" ? "복사됐어요" : copied === "fail" ? "길게 눌러 복사" : "계좌번호 복사"}
        </button>
        <button type="button" className={styles.copyLine} onClick={() => copy(line, "line")}>
          {copied === "line" ? "복사됐어요" : copied === "fail" ? "길게 눌러 복사" : "금액까지 함께 복사"}
        </button>
      </div>

      <p className={styles.foot}>{footnote ?? "입금자명은 신청서에 적으신 성함과 같게 적어 주세요."}</p>

      <span className={styles.sr} role="status" aria-live="polite">
        {copied === "number"
          ? "계좌번호를 복사했어요"
          : copied === "line"
            ? "금액까지 함께 복사했어요"
            : copied === "fail"
              ? "복사가 막혀 있어요. 계좌번호를 길게 눌러 복사해 주세요"
              : ""}
      </span>
    </section>
  );
}
