import { NextResponse } from "next/server";
import {
  REVIEW_COOKIE_MAX_AGE,
  REVIEW_COOKIE_NAME,
  isReviewPassword,
  reviewCookieValue,
} from "@/lib/review-room";

/**
 * /review 수강생 전용 복습실 잠금 해제
 * POST   { password }  → 맞으면 httpOnly 쿠키를 심고 ok
 * DELETE               → 쿠키를 지워 다시 잠근다
 *
 * 비밀번호는 이 라우트(서버)에서만 비교하므로 브라우저 번들에 노출되지 않는다.
 */

export const runtime = "nodejs";

const WRONG_PASSWORD_MESSAGE =
  "비밀번호가 맞지 않아요. 이달의 비밀번호를 다시 확인해 주세요.";

export async function POST(request: Request) {
  let password = "";
  try {
    const body: unknown = await request.json();
    if (body && typeof body === "object" && "password" in body) {
      const value = (body as { password?: unknown }).password;
      if (typeof value === "string") password = value;
    }
  } catch {
    // 본문이 비었거나 JSON 이 아니면 빈 비밀번호로 처리한다.
  }

  if (!isReviewPassword(password)) {
    return NextResponse.json(
      { ok: false, message: WRONG_PASSWORD_MESSAGE },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: REVIEW_COOKIE_NAME,
    value: reviewCookieValue(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: REVIEW_COOKIE_MAX_AGE,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: REVIEW_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
