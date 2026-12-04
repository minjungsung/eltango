"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

const FALLBACK_ERROR = "비밀번호가 맞지 않아요. 이달의 비밀번호를 다시 확인해 주세요.";

/**
 * /review 잠금 화면 — 비밀번호를 서버(/api/review/unlock)로 보내 확인하고,
 * 맞으면 쿠키가 심어진 뒤 서버 화면을 다시 그려 복습실이 열린다.
 * (비밀번호는 브라우저 번들에 들어가지 않는다)
 */
export function ReviewLock() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (!password.trim()) {
      setError("비밀번호를 입력해 주세요.");
      inputRef.current?.focus();
      return;
    }

    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/review/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        // 쿠키가 심어졌으니 서버 컴포넌트를 다시 렌더해 복습실을 연다.
        router.refresh();
        return;
      }

      const data = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;
      setError(data?.message ?? FALLBACK_ERROR);
      setPassword("");
      inputRef.current?.focus();
    } catch {
      setError("연결이 잠시 끊겼어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8">
      <label
        htmlFor="review-password"
        className="block text-[13px] font-semibold tracking-[0.08em] text-[#4E6B5E]"
      >
        이달의 비밀번호
      </label>

      <div className="mt-3 flex items-stretch gap-2">
        <input
          ref={inputRef}
          id="review-password"
          name="password"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="go"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            if (error) setError("");
          }}
          placeholder="비밀번호"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "review-password-error" : undefined}
          className="h-14 min-w-0 flex-1 rounded-xl border border-[#DCE8E0] bg-white px-4 text-center text-[20px] font-semibold tracking-[0.35em] text-[#0F3D31] outline-none transition placeholder:text-[13px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[#A9A69E] focus:border-[#0F3D31] focus:ring-4 focus:ring-[#0F3D31]/10"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-14 shrink-0 rounded-xl bg-[#0F3D31] px-6 text-[15px] font-semibold text-[#FBF9F5] transition hover:bg-[#154B3D] active:translate-y-px disabled:opacity-60"
        >
          {pending ? "확인 중" : "확인"}
        </button>
      </div>

      <p
        id="review-password-error"
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-[22px] text-[13.5px] leading-relaxed text-[#6E1E2B] ${
          error ? "" : "invisible"
        }`}
      >
        {error || "—"}
      </p>
    </form>
  );
}
