"use client";

/* ============================================================
   /staff · /student 공용 — 수업 플로우 · 시간표 · 강사 추천 · 수강신청

   원장님이 올려 주신 두 장을 그대로 옮겼다.
     1. 엘땅고 수업 플로우 (Seoul Tango Academy · El Tango Program)
        정규 과정 Level 1~6 + 트레이닝 클래스 · 특강 · 소그룹 클리닉
     2. 2026년 12월 전체 시간표 — 요일별 24개 수업 (수업명 · 시간 · 분 · 강사)

   흐름은 세 단계뿐이다.
     강사: 매달 마지막 주에 /staff 에서 다음 달 수업을 눌러 추천한다.
     수강생: /student 위에 ✨ 다음 달 추천 수업으로 그대로 뜬다. 시간표에서 직접 골라도 된다.
     수강생: 수업을 누르면 그 자리에서 수강신청 → /staff 에 「다음 달 신청 완료」로 보인다.

   저장은 지금 쓰는 브라우저 localStorage 뿐이다(시안 · 서버 전송 없음).
     eltango-schedule-v1:{수강생}:picks — 강사가 추천한 수업 id 목록
     eltango-schedule-v1:{수강생}:apps  — 수강생이 접수한 신청
   ============================================================ */

import { useStored, writeKey, stampTime } from "./checkup-core";

/* ───────────── 수업 플로우 ───────────── */

export type FlowLevel = {
  /** LEVELS 인덱스 */
  no: number;
  /** "Level 1" */
  tag: string;
  name: string;
  period: string;
};

/** 정규 과정 — 매달 첫주 개강 */
export const LEVELS: FlowLevel[] = [
  { no: 0, tag: "Level 1", name: "초급속성", period: "1개월" },
  { no: 1, tag: "Level 2", name: "기초피구라", period: "4개월" },
  { no: 2, tag: "Level 3", name: "아브라소 쎄라도", period: "6개월" },
  { no: 3, tag: "Level 4", name: "실전피구라", period: "1년" },
  { no: 4, tag: "Level 5", name: "상급", period: "경력 3년 이상" },
  { no: 5, tag: "Level 6", name: "세미나리오", period: "경력 5년 이상" },
];

export type FlowTrack = {
  key: string;
  icon: string;
  title: string;
  sub: string;
  /** 메인 흐름과 별개로 열리는 과정들 — 화살표로 이어지는 것은 step */
  items: { name: string; period: string; step?: boolean }[];
};

/** 옆 트랙 — 트레이닝 클래스 · 특강 · 소그룹 클리닉 */
export const TRACKS: FlowTrack[] = [
  {
    key: "training",
    icon: "🎒",
    title: "트레이닝 클래스",
    sub: "수시등록",
    items: [
      { name: "걷기&안기", period: "6개월" },
      { name: "땅게라&로 클래스", period: "3개월" },
    ],
  },
  {
    key: "special",
    icon: "✨",
    title: "특강",
    sub: "2개월마다 교차 개강",
    items: [
      { name: "발스", period: "2개월" },
      { name: "밀롱가", period: "2개월" },
    ],
  },
  {
    key: "clinic",
    icon: "🔍",
    title: "소그룹 클리닉",
    sub: "엘땅고완소 → 전문가과정 → 전문가심화 · 강사반",
    items: [
      { name: "엘땅고완소 프로젝트", period: "6개월", step: true },
      { name: "전문가과정", period: "1년", step: true },
      { name: "전문가심화", period: "6개월" },
      { name: "강사반", period: "6개월" },
    ],
  },
];

/* ───────────── 2026년 12월 전체 시간표 ───────────── */

export const DAYS = ["월", "화", "수", "목", "금", "토", "일"] as const;
export const DAY_FULL = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"] as const;

export const TIMETABLE_STAMP = "2026년 12월";

export type DanceClass = {
  id: string;
  /** 0 = 월 … 6 = 일 */
  day: number;
  /** "19:00" */
  time: string;
  name: string;
  /** 수업 길이 "90분" · "3시간" */
  length: string;
  /** "매달 마지막주" 처럼 붙는 단서 */
  note?: string;
  /** 강사진 (없으면 빈 문자열) */
  teacher: string;
};

const C = (
  id: string,
  day: number,
  time: string,
  name: string,
  length: string,
  teacher: string,
  note?: string,
): DanceClass => ({ id, day, time, name, length, teacher, note });

export const CLASSES: DanceClass[] = [
  /* 월 — 웰니스탱고 */
  C("mon-well1", 0, "11:30", "웰니스탱고 Lv.1", "50분", "LEO y 둘쎄"),
  C("mon-well2", 0, "12:30", "웰니스탱고 Lv.2", "50분", "LEO y 둘쎄"),
  C("mon-well3", 0, "13:30", "웰니스탱고 Lv.3", "50분", "LEO y 둘쎄"),

  /* 화 */
  C("tue-eldorado20", 1, "19:10", "엘도라도 20기", "80분", "태봉"),
  C("tue-walk", 1, "19:30", "걷기안기", "55분", "MK"),
  C("tue-lv3", 1, "20:30", "Lv.3 아브라소 쎄라도", "55분", "MK y 조"),

  /* 수 */
  C("wed-cruise-choreo", 2, "10:30", "크루즈 안무반", "60분", "LEO y 유미"),
  C("wed-cruise-intensive", 2, "11:30", "크루즈 인텐시브", "60분", "유미"),
  C("wed-tarde", 2, "13:00", "낮밀롱가 Tarde", "3시간", "유미", "매달 마지막주"),
  C("wed-lv1", 2, "19:00", "Lv.1 초급 평일", "90분", "Fish"),
  C("wed-lv2", 2, "20:00", "Lv.2 기초피구라", "90분", "헬렌 y 곤"),
  C("wed-eldorado21", 2, "20:30", "엘도라도 21기", "80분", "Fish"),

  /* 목 */
  C("thu-wellness-prac", 3, "11:30", "웰니스 쁘락(1월)", "180분", "둘쎄 y LEO"),
  C("thu-tangera2", 3, "19:30", "땅게라 Lv.2 땅게로", "55분", "Fish/태봉"),
  C("thu-lv5", 3, "20:30", "Lv.5 상급 고도이 워크샵 리뷰", "60분", "Fish y 태봉"),
  C("thu-mini", 3, "21:30", "30분 미니 쁘락", "30분", "", "21:30~22:00"),

  /* 금 */
  C("fri-lv4-vals", 4, "19:30", "Lv.4 발스 기초", "60분", "Fish y 태봉"),
  C("fri-eldorado-intensive", 4, "20:40", "엘도라도 인텐시브", "80분", "Fish"),
  C("fri-elf36", 4, "20:40", "엘프 36기", "80분", "태봉"),

  /* 토 */
  C("sat-lv2", 5, "15:00", "Lv.2 기초피구라", "55분", "라파엘 y 네니아"),
  C("sat-eldorado22", 5, "15:00", "엘도라도 22기", "80분", "Fish"),
  C("sat-walk", 5, "16:30", "걷기안기", "55분", "태봉"),
  C("sat-lv3", 5, "17:30", "Lv.3 아브라소 쎄라도", "55분", "Fish"),
  C("sat-lv4-sacada", 5, "17:30", "Lv.4 비워주고 채우는 사까다 응용", "55분", "태봉 y 네니아"),
  C("sat-milonga", 5, "19:00", "MILONGA ON / UNA VEZ", "4시간", "", "매달 첫째주"),

  /* 일 */
  C("sun-dulce-prac", 6, "11:00", "둘리쁘락 <둘쎄 나 리오>", "180분", "둘쎄 y LEO"),
  C("sun-tangera1", 6, "15:00", "땅게라 Lv.1", "55분", "둘쎄"),
  C("sun-lv4-boleo", 6, "16:00", "Lv.4 실전피구라 볼레오&빠따다", "60분", "태봉 y 둘쎄"),
  C("sun-lv1", 6, "17:00", "Lv.1 초급 주말", "90분", "태봉"),
  C("sun-fire", 6, "18:00", "불꽃쁘락", "2시간", "후안 y 조&MK", "18:00~20:00"),
];

const MINUTES = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** 요일별 시간순 */
export function classesOfDay(day: number): DanceClass[] {
  return CLASSES.filter((c) => c.day === day).sort((a, b) => MINUTES(a.time) - MINUTES(b.time));
}

export function classById(id: string): DanceClass | undefined {
  return CLASSES.find((c) => c.id === id);
}

/** "19:00 Lv.1 초급 평일 · 90분 · Fish" */
export function classTitle(c: DanceClass): string {
  return `${c.time} ${c.name} · ${c.length}${c.teacher ? ` · ${c.teacher}` : ""}`;
}

export function classWhen(c: DanceClass): string {
  return `${DAYS[c.day]}요일 ${c.time} · ${c.length}${c.note ? ` (${c.note})` : ""}`;
}

/** 정규 과정 정렬에 맞춘 오늘 기준 요일 (월=0) */
export function todayDay(): number {
  return (new Date().getDay() + 6) % 7;
}

/* ───────────── 저장 — 강사 추천 · 수강신청 ───────────── */

export const picksKey = (id: string) => `eltango-schedule-v1:${id}:picks`;
export const appsKey = (id: string) => `eltango-schedule-v1:${id}:apps`;

export type Apply = {
  classId: string;
  name: string;
  phone: string;
  at: string;
};

const EMPTY_PICKS: string[] = [];
const EMPTY_APPS: Apply[] = [];

/** 강사가 /staff 에서 누른 「다음 달 추천 수업」 */
export function usePicks(id: string): {
  value: string[];
  toggle: (classId: string) => void;
  clear: () => void;
} {
  const value = useStored<string[]>(picksKey(id), EMPTY_PICKS);
  return {
    value,
    toggle: (classId) => {
      const has = value.includes(classId);
      writeKey(picksKey(id), has ? value.filter((v) => v !== classId) : [...value, classId]);
    },
    clear: () => writeKey(picksKey(id), []),
  };
}

/** 수강생이 /student 에서 접수한 「다음 달 신청」 */
export function useApps(id: string): {
  value: Apply[];
  add: (apply: Omit<Apply, "at">) => void;
  remove: (classId: string) => void;
} {
  const value = useStored<Apply[]>(appsKey(id), EMPTY_APPS);
  return {
    value,
    add: (apply) => {
      const rest = value.filter((a) => a.classId !== apply.classId);
      writeKey(appsKey(id), [{ ...apply, at: stampTime() }, ...rest]);
    },
    remove: (classId) => writeKey(appsKey(id), value.filter((a) => a.classId !== classId)),
  };
}
