"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackMetaEvent } from "@/lib/meta-pixel";
import {
  MessageCircle,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Check,
  Plus,
} from "lucide-react";

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.startsWith("02")) {
    if (digits.length < 6) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length < 10)
      return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length < 11)
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
}

type Status = "idle" | "submitting" | "success" | "error";

// h-12 + text-base keeps the input tappable and stops iOS Safari from
// zooming on focus (which happens below 16px).
const mobileField =
  "h-12 text-base rounded-xl border-border/60 bg-background/60 focus-visible:ring-offset-0";

export function RegisterForm({ source = "web" }: { source?: string }) {
  const t = useTranslations("registerForm");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [memo, setMemo] = useState("");
  const [showMemo, setShowMemo] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    setErrorMsg("");

    if (!name.trim()) {
      setStatus("error");
      setErrorMsg(t("errorName"));
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setStatus("error");
      setErrorMsg(t("errorPhone"));
      return;
    }
    if (!consent) {
      setStatus("error");
      setErrorMsg(t("errorConsent"));
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: digits,
          memo: memo.trim(),
          source,
          consent,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        redirectUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error === "SERVER_NOT_CONFIGURED"
            ? t("errorServer")
            : t("errorGeneric")
        );
        return;
      }

      setStatus("success");

      // 상담 신청 접수 성공 = 광고 전환(Lead). 픽셀 ID 가 없으면 아무 일도 하지 않는다.
      trackMetaEvent("Lead", { content_name: "수강 상담 신청", content_category: "register_form", source });

      const redirectUrl = data.redirectUrl;
      if (redirectUrl) {
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 800);
      }
    } catch {
      setStatus("error");
      setErrorMsg(t("errorNetwork"));
    }
  }

  const disabled = status === "submitting" || status === "success";
  const showConsentError = status === "error" && errorMsg === t("errorConsent");

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium">
          {t("nameLabel")}
        </Label>
        <Input
          id="name"
          type="text"
          placeholder={t("namePlaceholder")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={50}
          autoComplete="name"
          required
          disabled={disabled}
          className={mobileField}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone" className="text-sm font-medium">
          {t("phoneLabel")}
        </Label>
        <Input
          id="phone"
          type="tel"
          inputMode="numeric"
          placeholder={t("phonePlaceholder")}
          value={phone}
          onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
          autoComplete="tel"
          required
          disabled={disabled}
          className={mobileField}
        />
      </div>

      {showMemo ? (
        <div className="space-y-2">
          <Label htmlFor="memo" className="text-sm font-medium">
            {t("memoLabel")}
          </Label>
          <Textarea
            id="memo"
            placeholder={t("memoPlaceholder")}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            maxLength={500}
            rows={3}
            disabled={disabled}
            className="rounded-xl border-border/60 bg-background/60 text-base"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowMemo(true)}
          disabled={disabled}
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Plus className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
          {t("memoAdd")}
        </button>
      )}

      <fieldset
        aria-labelledby="register-consent-title"
        className={`rounded-xl border p-3 transition-colors ${
          consent
            ? "border-primary/50 bg-primary/5"
            : "border-border/60 bg-background/40"
        } ${disabled ? "opacity-60" : ""}`}
      >
        {/* legend 대신 div — 긴 제목이 두 줄이 되면 테두리와 겹쳐 보인다. */}
        <div
          id="register-consent-title"
          className="text-[12.5px] font-semibold leading-relaxed text-foreground"
        >
          {t("consentTitle")}
        </div>
        {/* .fp-section p 규칙이 font-size 를 덮어써서 여기서는 div 를 쓴다. */}
        <div className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          {t("consentPurpose")}
        </div>

        {/* 긴 안내는 접어 둔다 — 영문 홈은 한 화면(슬라이드) 안에 폼이 다 들어와야 제출 버튼이 보인다. */}
        <details className="mt-1.5 rounded-lg bg-background/40 px-2.5 py-1">
          <summary className="cursor-pointer text-[11.5px] font-medium text-muted-foreground">
            {t("consentDetails")}
          </summary>
          <dl className="mt-1.5 space-y-1 text-[13px] leading-relaxed">
            <div>
              <dt className="inline font-semibold text-foreground/80">
                {t("consentItemsLabel")}
              </dt>{" "}
              <dd className="inline text-muted-foreground">{t("consentItems")}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-foreground/80">
                {t("consentRetentionLabel")}
              </dt>{" "}
              <dd className="inline text-muted-foreground">{t("consentRetention")}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-foreground/80">
                {t("consentRefusalLabel")}
              </dt>{" "}
              <dd className="inline text-muted-foreground">{t("consentRefusal")}</dd>
            </div>
          </dl>
        </details>

        <label
          className={`mt-2.5 flex cursor-pointer items-start gap-2.5 rounded-lg border border-border/50 bg-background/60 p-2.5 ${
            disabled ? "pointer-events-none opacity-60" : ""
          }`}
        >
          <span
            aria-hidden
            className={`mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border transition-colors ${
              consent
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background"
            }`}
          >
            {consent ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
          </span>
          <input
            type="checkbox"
            className="sr-only"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            disabled={disabled}
            aria-required="true"
            aria-invalid={showConsentError}
          />
          <span className="text-[12.5px] font-medium leading-relaxed text-foreground">
            {t("consentCheck")}
          </span>
        </label>

        <div className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            {t("consentPolicyLink")}
          </Link>
        </div>
      </fieldset>

      {status === "error" && errorMsg ? (
        <div className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      {status === "success" ? (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-sm text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{t("success")}</span>
        </div>
      ) : null}

      <Button
        type="submit"
        className="h-14 w-full rounded-xl text-base font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-[0.99]"
        disabled={disabled}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            {t("submitting")}
          </>
        ) : status === "success" ? (
          <>
            <CheckCircle2 className="mr-2 h-5 w-5" />
            {t("redirecting")}
          </>
        ) : (
          <>
            <MessageCircle className="mr-2 h-5 w-5" />
            {t("submit")}
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">{t("hint")}</p>
    </form>
  );
}
