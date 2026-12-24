/**
 * /oneday — 연령대별 원데이·초급 신청 페이지의 사실 값.
 *
 * 화면(app/[locale]/oneday)과 저장 API(app/api/oneday)가 같은 값을 보도록 한 곳에 모았다.
 * 수업 시간·수강료·예약 주소가 바뀌면 이 파일만 고치면 된다.
 *
 * 기준(2026-12-17 확정 · 2026-12-25 수업 길이 정정):
 * - 20~50대: 수 19:00 평일반(90분) · 일 17:00 주말반(90분)
 *            · 월 11:30 웰니스 낮반(50분, 11:30~12:20) · 수 11:30 웰니스 낮반(60분, 11:30~12:30)
 *            · 원데이 체험(30,000원)
 * - 60대+  : 관절에 무리 없는 월 11:30~12:20(50분) · 수 11:30~12:30(60분) 낮반만
 * - 옛 표기 `월 오전 10:30` 은 쓰지 않는다(모두 11:30).
 * - 월 웰니스 Lv.1 은 50분(11:30–12:20)이다. 2026-12-22 원장님 정정 — 수업 50분 일괄 표기는 폐기.
 */

export const SENIOR_AGE = "60대+" as const;

export const AGE_GROUPS = ["20대", "30대", "40대", "50대", SENIOR_AGE] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export const GENDERS = ["여성", "남성"] as const;
export const EXPERIENCES = ["완전 처음이에요", "춤·탱고 경험 있음"] as const;

/** 유입 경로 — 신청서에 함께 담아 어디서 왔는지 시트에서 바로 보이게 한다. */
export const CHANNELS = [
  "네이버 검색·블로그",
  "인스타·스레드",
  "유튜브",
  "당근",
  "지인 소개",
  "ChatGPT·AI 추천",
  "기타",
] as const;

export type BookingKind = "oneday" | "regular";

/** 네이버 예약 — 원데이는 선결제, 초급반은 승인제. 사이트 다른 곳과 같은 주소. */
export const BOOKING_URLS: Record<BookingKind, string> = {
  oneday: "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234",
  regular: "https://m.booking.naver.com/booking/6/bizes/1663050/items/7711384",
};

export type Lesson = {
  id: string;
  /** 어느 연령대 목록에 나오는 수업인지 */
  group: "general" | "senior";
  day: string;
  time: string;
  name: string;
  desc: string;
  badge?: string;
  /** 카드 오른쪽 작은 가격 표기(원데이만) */
  price?: string;
  booking: BookingKind;
  /** 신청 시트(메모 칸)에 적히는 값 — API 허용 목록과 같은 문자열이어야 한다. */
  formValue: string;
};

export const LESSONS: Lesson[] = [
  {
    id: "wed-eve",
    group: "general",
    day: "수",
    time: "19:00 – 20:30",
    name: "평일 저녁반 · Lv.1",
    desc: "퇴근하고 한 시간 반, 직장인",
    booking: "regular",
    formValue: "수 19:00 평일반",
  },
  {
    id: "sun-pm",
    group: "general",
    day: "일",
    time: "17:00 – 18:30",
    name: "주말반 · Lv.1",
    desc: "주중엔 시간이 없는 분",
    booking: "regular",
    formValue: "일 17:00 주말반",
  },
  {
    id: "mon-day",
    group: "general",
    day: "월",
    time: "11:30 – 12:20",
    name: "웰니스 낮반 · Lv.1",
    desc: "낮이 편한 분, 50분",
    booking: "regular",
    formValue: "월 11:30 웰니스 낮반",
  },
  {
    id: "wed-day",
    group: "general",
    day: "수",
    time: "11:30 – 12:30",
    name: "웰니스 낮반 · Lv.1",
    desc: "낮이 편한 분, 60분",
    booking: "regular",
    formValue: "수 11:30 웰니스 낮반",
  },
  {
    id: "oneday",
    group: "general",
    day: "체험",
    time: "90분",
    name: "원데이 체험 클래스",
    desc: "먼저 한 번 걸어보기",
    price: "30,000원",
    booking: "oneday",
    formValue: "원데이 체험 30,000원",
  },
  {
    id: "mon-senior",
    group: "senior",
    day: "월",
    time: "11:30 – 12:20",
    name: "시니어 웰니스 낮반",
    desc: "관절에 무리 없이, 50분",
    badge: "60대+ 추천",
    booking: "regular",
    formValue: "월 11:30 시니어 낮반",
  },
  {
    id: "wed-senior",
    group: "senior",
    day: "수",
    time: "11:30 – 12:30",
    name: "시니어 웰니스 낮반",
    desc: "관절에 무리 없이, 60분",
    badge: "60대+ 추천",
    booking: "regular",
    formValue: "수 11:30 시니어 낮반",
  },
];

/** 연령대에 맞는 수업 목록 — 60대+ 는 시니어 목록, 나머지는 일반 목록. */
export function lessonsFor(age: AgeGroup): Lesson[] {
  return LESSONS.filter((l) => l.group === (age === SENIOR_AGE ? "senior" : "general"));
}

/** 서버 허용 목록: 연령대와 수업이 어긋나면 저장하지 않는다. */
export function isValidLesson(age: string, formValue: string): boolean {
  if (!AGE_GROUPS.includes(age as AgeGroup)) return false;
  return lessonsFor(age as AgeGroup).some((l) => l.formValue === formValue);
}

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
