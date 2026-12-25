/**
 * /beginner — 정규 4주 초급반(Lv.1) 네 반 사실 값.
 *
 * 화면(page.tsx · beginner-form.tsx)이 같은 값을 쓰도록 이 폴더 안에 따로 둔다.
 * 순서는 원장님 지시(2026-12-22 16:22 "순서 거꾸로")대로
 *   일 17:00 → 수 19:00 → 수 11:30 → 월 11:30.
 * 반이 늘거나 시간이 바뀌면 이 파일과 app/api/beginner/route.ts 의 CLASS_LABELS 를 함께 고친다.
 */

export type BeginnerClass = {
  /** API 검증용 키 — 화면·시트에는 이름과 시간으로만 보인다. */
  id: string;
  /** 외부(danceinfo.net 등)에서 반별로 바로 링크하는 앵커 id — #sun-1700 · #wed-1900 · #wed-1130 · #mon-1130 */
  anchor: string;
  /** 2027년 1월 개강 3040 / 5060 트랙 태그 */
  track: "3040 추천" | "5060 추천";
  day: string;
  name: string;
  time: string;
  minutes: string;
  first: string;
  who: string;
  note: string;
};

export const CLASSES: BeginnerClass[] = [
  {
    id: "sun",
    anchor: "sun-1700",
    track: "3040 추천",
    day: "일",
    name: "주말반 · Lv.1",
    time: "17:00 – 18:30",
    minutes: "90분",
    first: "1월 3일(일) 개강",
    who: "주중엔 시간이 없는 분, 주말에 몰아서",
    note: "일요일 늦은 오후, 한 주를 마무리하기에 좋습니다.",
  },
  {
    id: "wed-eve",
    anchor: "wed-1900",
    track: "3040 추천",
    day: "수",
    name: "평일 저녁반 · Lv.1",
    time: "19:00 – 20:30",
    minutes: "90분",
    first: "1월 6일(수) 개강",
    who: "퇴근길에 잠깐 들르는 직장인",
    note: "신논현역 1번 출구 도보 4분. 일 끝나고 한 시간 반이면 충분합니다.",
  },
  {
    id: "wed-day",
    anchor: "wed-1130",
    track: "5060 추천",
    day: "수",
    name: "수요일 낮반 · Lv.1",
    time: "11:30 – 12:30",
    minutes: "60분",
    first: "1월 6일(수) 개강",
    who: "수요일 낮이 편한 분, 월요일 대신 주중 낮에 시작하고 싶은 분",
    note: "월요일이 어려우신 분은 수요일 낮으로 편하게 시작하시면 됩니다. 시니어 탱고 전문가 과정과 A·B홀 병행 운영(홀 배정은 상황에 따라)으로 함께 진행합니다.",
  },
  {
    id: "mon",
    anchor: "mon-1130",
    track: "5060 추천",
    day: "월",
    name: "낮반 · 웰니스 Lv.1",
    time: "11:30 – 12:20",
    minutes: "50분",
    first: "1월 4일(월) 개강",
    who: "낮 시간이 편한 분, 은퇴 후 시작하고 싶은 분",
    note: "햇살 드는 낮 시간에 천천히. 몸을 풀고 걷기부터 시작합니다.",
  },
];
