/**
 * /wellness — 월·수·목 낮수업 전체 체크 신청 페이지의 사실 값.
 *
 * 화면(app/[locale]/wellness)과 저장 API(app/api/wellness)가 같은 값을 보도록 한 곳에 모았다.
 * 수업이 늘거나 시간이 바뀌면 이 파일만 고치면 된다.
 *
 * 기준(2026-12-17 원장님 브리프 + 시간표 이미지 `2026-12-17_월수목_낮수업_시간표_수정.png`):
 *  · 월 5과목 · 수 4과목 · 목 1과목 = 열 과목
 *  · 수강권 1안 가격표 — 1과목 월 10만 · Lv.1+2 15만 · 2과목 18만 · 3과목 24만
 *    · 웰니스 프리패스 월 25만 / 3개월 65만 / 6개월 120만 / 12개월 210만
 *    · 1회 체험(원데이) 3만 원 · 10회권 27만 원
 *
 * 전화(tel:) 유도는 넣지 않는다 — 문의는 카카오톡 채널·네이버 지도로만 연결한다.
 */

export type DayKey = "MON" | "WED" | "THU";

/** 요일 묶음 — 화면의 요일 섹션 순서가 이 배열 순서다. */
export const DAYS: { key: DayKey; label: string; en: string; short: string }[] = [
  { key: "MON", label: "월요일", en: "MON", short: "월" },
  { key: "WED", label: "수요일", en: "WED", short: "수" },
  { key: "THU", label: "목요일", en: "THU", short: "목" },
];

export type WellnessClass = {
  /** API 검증용 키 — 화면·시트 어디에도 그대로 노출되지 않는다. */
  id: string;
  day: DayKey;
  /** 시간표에 찍히는 시간 표기. */
  time: string;
  /** 수업 길이(분) — 시간 옆 배지. */
  minutes: number;
  /** 시간 배지 자리에 대신 들어갈 문구(예: 매달 마지막 주). */
  timeBadge?: string;
  name: string;
  /** 설명 — 배열 한 칸이 화면 한 줄(시간표 이미지의 줄바꿈을 그대로 살린다). */
  hint: string[];
  /** 이름 아래 굵게 강조하는 줄(★수강료·수업 구성). */
  highlight?: string[];
  /** 맨 아래 흐린 한 줄(별도 반 등). */
  note?: string;
};

/**
 * 열 과목 — 순서를 바꾸면 화면 순서와 시트 메모의 수업 나열 순서가 함께 바뀐다.
 * 문구는 시간표 이미지의 표현을 그대로 살렸다(현장에서 그 말로 통하기 때문).
 */
export const CLASSES: WellnessClass[] = [
  {
    id: "mon-well1",
    day: "MON",
    time: "AM 11:30–12:20",
    minutes: 50,
    name: "웰니스 Lv.1",
    hint: ["왕초보 입문", "바른 자세·걷기"],
  },
  {
    id: "mon-training",
    day: "MON",
    time: "AM 11:30–12:20",
    minutes: 50,
    name: "탱고 트레이닝",
    hint: ["코어·밸런스 집중"],
    note: "별도 반",
  },
  {
    id: "mon-well2",
    day: "MON",
    time: "PM 12:30–13:20",
    minutes: 50,
    name: "웰니스 Lv.2",
    hint: ["기초 호흡 맞추기", "자연스러운 연결"],
  },
  {
    id: "mon-well3",
    day: "MON",
    time: "PM 13:30–14:20",
    minutes: 50,
    name: "웰니스 Lv.3",
    hint: ["리듬과 회전", "여유로운 응용 스텝"],
  },
  {
    id: "mon-prac",
    day: "MON",
    time: "PM 12:30–14:30",
    minutes: 120,
    name: "웰니스 자율쁘락",
    hint: ["배운 동작을", "자유롭게 연습하는", "오픈 플로어 시간"],
  },
  {
    id: "wed-choreo",
    day: "WED",
    time: "AM 10:30–11:20",
    minutes: 50,
    name: "크루즈 안무반",
    hint: ["선상 파티·여행을 위한 한 곡 완성"],
  },
  {
    id: "wed-cruise1",
    day: "WED",
    time: "AM 11:30–12:20",
    minutes: 50,
    name: "크루즈 Lv.1",
    hint: ["크루즈 초급 반", "기초 걷기·리듬"],
    note: "별도 반",
  },
  {
    id: "wed-senior",
    day: "WED",
    time: "AM 11:30–12:45",
    minutes: 75,
    name: "시니어 소그룹 클리닉 과정",
    hint: ["걷기·안기·파티 에티켓", "6개월 집중 과정"],
    highlight: ["★ 6개월 150만 원", "★ 낮 프리패스 적용"],
  },
  {
    id: "wed-milonga",
    day: "WED",
    time: "PM 13:00–16:00",
    minutes: 180,
    timeBadge: "매달 마지막 주",
    name: "낮밀롱가 따르데",
    hint: ["오후 햇살 아래 자유롭게 춤추는 살롱"],
  },
  {
    id: "thu-guide",
    day: "THU",
    time: "AM 11:00–14:00",
    minutes: 180,
    name: "웰니스 가이드 쁘락띠까",
    highlight: ["50분 수업 + 130분 가이드 쁘락"],
    hint: ["월·수 배운 동작을 천천히 복습"],
  },
];

/** id 로 수업을 찾는다(화면·API 공용). */
export function findClass(id: string): WellnessClass | undefined {
  return CLASSES.find((c) => c.id === id);
}

/** "AM 11:30 – 12:20" → "11:30" — 시트 메모에 짧게 남길 시작 시각. */
function startClock(time: string): string {
  const [head] = time.split("–");
  return head.replace(/AM|PM/g, "").trim();
}

/** 시트 메모 한 줄에 들어가는 짧은 이름 — 예: `월 11:30 웰니스 Lv.1`. */
export function memoLabel(c: WellnessClass): string {
  const day = DAYS.find((d) => d.key === c.day)?.short ?? "";
  return `${day} ${startClock(c.time)} ${c.name}`;
}

export type PlanId = "regular" | "pass" | "trial" | "ten";

export type WellnessPlan = {
  id: PlanId;
  name: string;
  /** 화면에서 큰 글씨로 보이는 가격 한 줄. */
  price: string;
  hint: string;
  /** 신청 완료 화면·시트 메모에 남는 요약. */
  memo: string;
  /** 전환 추적(GA4·메타)에 쓰는 기준 금액. */
  value: number;
};

/** 수강권 — 라디오 한 개만 고른다. */
export const PLANS: WellnessPlan[] = [
  {
    id: "regular",
    name: "선택 과목 정규 등록",
    price: "1과목 월 10만 · Lv.1+2 15만",
    hint: "2과목 18만 · 3과목 24만 — 체크한 수업만 등록합니다",
    memo: "정규 등록 (1과목 10만·Lv.1+2 15만·2과목 18만·3과목 24만)",
    value: 100000,
  },
  {
    id: "pass",
    name: "웰니스 프리패스",
    price: "월 25만 · 3개월 65만",
    hint: "6개월 120만 · 12개월 210만 — 평일 낮 전 과목 + 시니어 클리닉 포함",
    memo: "웰니스 프리패스 (월 25만·3개월 65만·6개월 120만·12개월 210만)",
    value: 250000,
  },
  {
    id: "trial",
    name: "1회 체험 먼저",
    price: "원데이 3만 원",
    hint: "당일 리뷰 등록 후 정규 등록하시면 전액 차감됩니다",
    memo: "1회 체험 (원데이 3만·당일 리뷰 등록 후 정규 등록 시 전액 차감)",
    value: 30000,
  },
  {
    id: "ten",
    name: "10회권 / 상담 후 결정",
    price: "27만 원",
    hint: "10회권으로 시작하거나, 상담 후에 정하셔도 됩니다",
    memo: "10회권 27만 또는 상담 후 안내",
    value: 270000,
  },
];

export function findPlan(id: string): WellnessPlan | undefined {
  return PLANS.find((p) => p.id === id);
}

/** 신청서 성별 — 짝을 맞추는 데만 쓴다. */
export const GENDERS = ["여성", "남성"] as const;
export type Gender = (typeof GENDERS)[number];
