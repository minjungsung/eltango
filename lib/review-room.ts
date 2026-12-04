import { createHash } from "node:crypto";

/**
 * 수강생 전용 복습실(/review) 설정 — 원장님이 직접 고치는 파일
 * ---------------------------------------------------------------
 * · 비밀번호를 바꾸려면 아래 REVIEW_PASSWORD 한 줄만 바꾸면 됩니다.
 *   (쿠키 값이 비밀번호에서 만들어지므로, 바꾸면 이미 잠금을 풀었던 기기들도
 *    자동으로 다시 잠깁니다. 수강생분들께 새 비밀번호를 안내해 주세요.)
 * · 새 복습 영상을 올리려면 REVIEW_VIDEOS 배열 맨 위에 한 칸을 추가하면 됩니다.
 *
 * ⚠️ 이 파일은 서버 컴포넌트(app/[locale]/review/page.tsx)와 API 라우트에서만
 *    읽습니다. 클라이언트 컴포넌트에서 import 하지 마세요 — 비밀번호가 브라우저
 *    번들로 나가면 안 됩니다.
 */

/**
 * 이달의 비밀번호 (2026-12-04 원장님 확정)
 * · Vercel 환경변수 `REVIEW_PASSWORD` 가 있으면 그 값을 먼저 쓴다.
 *   (이 저장소는 공개 저장소라, 나중에 환경변수로 옮기고 아래 기본값을 지우면
 *    소스에서 비밀번호가 사라진다. 둘 다 없으면 잠금이 열리지 않는다.)
 */
const DEFAULT_PASSWORD = "1103";

export function reviewPassword(): string {
  return (process.env.REVIEW_PASSWORD ?? "").trim() || DEFAULT_PASSWORD;
}

/** 로그인 유지 쿠키 (httpOnly — 브라우저 JS 로 읽을 수 없음) */
export const REVIEW_COOKIE_NAME = "eltango_review";
export const REVIEW_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30일

const COOKIE_SALT = "eltango-review-room";

/** 쿠키에 저장하는 값 — 비밀번호 원문 대신 해시를 넣는다. */
export function reviewCookieValue(): string {
  return createHash("sha256")
    .update(`${COOKIE_SALT}:${reviewPassword()}`)
    .digest("hex")
    .slice(0, 32);
}

export function isReviewPassword(input: string): boolean {
  const candidate = input.trim();
  if (!candidate) return false;
  return candidate === reviewPassword();
}

export function isReviewUnlocked(cookieValue: string | undefined): boolean {
  if (!cookieValue) return false;
  return cookieValue === reviewCookieValue();
}

export type ReviewVideo = {
  /** 유튜브 영상 ID (https://www.youtube.com/watch?v=... 의 v 값) */
  youtubeId: string;
  /** 카드 상단 배지 */
  badge: string;
  /** 카드 제목 */
  title: string;
  /** 핵심 포인트 (3줄) */
  points: string[];
};

/** 최신 영상이 위로 오도록 정렬한다. */
export const REVIEW_VIDEOS: ReviewVideo[] = [
  {
    youtubeId: "CDmEBFHDQo0",
    badge: "수강생 전용 복습 · 목요일 PM 7:30",
    title:
      "Fish’s 땅게라클래스 — ♾️ 스파이럴 연결 만들기 & 도르살레스의 쓰임 원리",
    points: [
      "회전은 발이 아니라 상체·등근육(도르살레스)에서 시작돼요",
      "동작이 과해지면 중심이 뒤로 빠져요 / 발이 갈 때 코어도 같이 앞으로",
      "어깨 → 골반 → 다리 순서로 천천히 내 몸을 회전시켜요",
    ],
  },
];

export const REVIEW_NOTICE =
  "본 영상은 엘땅고 수강생 전용 복습 자료입니다. 외부 공유를 삼가 주세요.";
