"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** 복습실 잠금 다시 걸기 — 쿠키만 지우고 잠금 화면으로 돌아간다. */
export function ReviewRelock() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleClick() {
    if (pending) return;
    setPending(true);
    try {
      await fetch("/api/review/unlock", { method: "DELETE" });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      className="rv-relock"
      type="button"
      onClick={handleClick}
      disabled={pending}
    >
      {pending ? "잠그는 중…" : "기기에서 다시 잠그기"}
    </button>
  );
}
