/**
 * 엘땅고 강남본점 — 월별 전체 시간표 (단일 출처)
 *
 * 홈 화면(#schedule)과 llms.txt / llms-full.txt 가 같은 값을 씁니다.
 * 학원 공지 시간표(다음카페 [엘땅고])가 바뀌면 이 파일만 고치면 됩니다.
 * 시각은 수업 **시작 시간**입니다.
 */

export type TimetableItem = { t: string; name: string; note?: string };

export type TimetableDay = { day: string; en: string; items: TimetableItem[] };

/** 화면 상단에 노출하는 기준 월 */
export const TIMETABLE_LABEL = "2026년 12월";

export const TIMETABLE: TimetableDay[] = [
  {
    day: "월",
    en: "MON",
    items: [
      { t: "11:30", name: "웰니스탱고 Lv.1" },
      { t: "12:30", name: "웰니스탱고 Lv.2" },
      { t: "13:30", name: "웰니스탱고 Lv.3" },
      { t: "19:10", name: "엘도라도 20기" },
    ],
  },
  {
    day: "화",
    en: "TUE",
    items: [
      { t: "19:30", name: "걷기안기", note: "12/1~12/22" },
      { t: "20:30", name: "Lv.3 아브라소 쎄라도", note: "12/1~12/22" },
    ],
  },
  {
    day: "수",
    en: "WED",
    items: [
      { t: "10:30", name: "크루즈 안무반" },
      { t: "11:30", name: "시니어 탱고 전문가 과정", note: "6개월 150만 원 · 수요일 낮반 Lv.1과 A·B홀 병행 운영(홀 배정은 상황에 따라)" },
      { t: "11:30", name: "수요일 낮반 Lv.1", note: "60분 · 시니어 탱고 전문가 과정과 A·B홀 병행 운영(홀 배정은 상황에 따라)" },
      { t: "13:00", name: "낮밀롱가 Tarde", note: "12/30 · 16:00까지" },
      { t: "19:00", name: "Lv.1 초급 평일반", note: "12/9~12/30" },
      { t: "20:00", name: "Lv.2 기초피구라", note: "12/2~12/23" },
      { t: "20:30", name: "엘도라도 21기" },
    ],
  },
  {
    day: "목",
    en: "THU",
    items: [
      { t: "11:30", name: "웰니스 쁘락", note: "14:30까지" },
      { t: "19:30", name: "땅게라 Lv.2 · 땅게로", note: "12/3~12/24" },
      { t: "20:30", name: "Lv.5 상급 · 고도 위크샵 리뉴", note: "12/3~12/24" },
      { t: "21:30", name: "30분 미니 쁘락", note: "22:00까지" },
    ],
  },
  {
    day: "금",
    en: "FRI",
    items: [
      { t: "19:30", name: "Lv.4 발스 기초", note: "12/4~12/25" },
      { t: "20:40", name: "엘도라도 인텐시브" },
      { t: "20:40", name: "엘프 36기" },
    ],
  },
  {
    day: "토",
    en: "SAT",
    items: [
      { t: "15:00", name: "Lv.2 기초피구라", note: "12/5~12/26" },
      { t: "15:00", name: "엘도라도 22기" },
      { t: "16:30", name: "걷기안기", note: "12/5~12/26" },
      { t: "17:30", name: "Lv.3 아브라소 쎄라도", note: "12/5~12/26" },
      { t: "17:30", name: "Lv.4 사까다 응용", note: "12/5~12/26" },
      { t: "19:00", name: "밀롱가 ON", note: "12/5 첫째 주 · 23:00까지" },
    ],
  },
  {
    day: "일",
    en: "SUN",
    items: [
      { t: "11:00", name: "둘리쁘락", note: "12/6~12/27" },
      { t: "15:00", name: "땅게라 Lv.1", note: "12/6~12/27" },
      { t: "16:00", name: "Lv.4 실전피구라 볼레오&빠다", note: "12/6~12/27" },
      { t: "17:00", name: "Lv.1 초급 주말반", note: "12/6~12/27" },
      { t: "18:00", name: "불꽃쁘락" },
    ],
  },
];

/** llms.txt 용 한 줄 요약 */
export function timetablePlainLines(): string[] {
  return TIMETABLE.map(
    (d) =>
      `- ${d.day}요일: ` +
      d.items
        .map((it) => `${it.t} ${it.name}${it.note ? ` (${it.note})` : ""}`)
        .join(" / "),
  );
}
