"use client";

/* ============================================================
   /staff · /student 공용 — 「성장 기록」 데이터 · 저장

   완전 심플 버전(v3). 화면에 남기는 것은 네 가지뿐이다.
     1. 4대 항목 — 축 · 아브라소 · 피구라 · 뮤지컬리티 (편안해요 / 연습 중 / 함께 챙길 점)
     2. 3갈래 진단 — ✨ 반짝였던 순간 · 🌿 몸에 스며든 변화 · 🌷 다음 달 함께 기대할 점
        + Before / After 10초 영상 (파일은 IndexedDB, 링크는 localStorage)
     3. 수강생 고민 포인트 & 성장일기 (수강생이 직접 적는다)
     4. 유튜브 시연영상 링크 (원장님이 한 번 넣으면 모든 수강생 화면에 보인다)

   저장 위치는 지금 쓰는 브라우저뿐이다(시안). 구글 시트 연동 전까지는
   /staff 와 /student 를 같은 기기·같은 브라우저에서 열면 서로의 기록이 보인다.
   ============================================================ */

import { useSyncExternalStore } from "react";

/* ───────────── 3상태 ───────────── */

export type Level = "steady" | "wobbly" | "focus";

export const LEVELS: { key: Level; label: string }[] = [
  { key: "steady", label: "편안해요" },
  { key: "wobbly", label: "연습 중" },
  { key: "focus", label: "함께 챙길 점" },
];

export function levelLabel(level: Level | null): string {
  if (!level) return "미기록";
  return LEVELS.find((l) => l.key === level)?.label ?? "미기록";
}

/* ───────────── 4대 항목 (딱 네 개) ───────────── */

export type Area = { id: string; name: string; base: string };

export const AREAS: Area[] = [
  { id: "axis", name: "축", base: "골반 위에 갈비뼈, 시선은 파트너에게" },
  { id: "abrazo", name: "아브라소", base: "손으로 당기지 않고 등으로, 숨은 같이" },
  { id: "figura", name: "피구라", base: "돌기 전 한 박자, 중심은 한 발에" },
  { id: "musicality", name: "뮤지컬리티", base: "한 마디 네 걸음, 멈춤도 음악" },
];

/* ───────────── 3갈래 진단 (칭찬 · 변화 · 기대) ───────────── */

export type ThreeKey = "shine" | "change" | "ahead";

export const THREE_WAY: {
  key: ThreeKey;
  emoji: string;
  title: string;
  sub: string;
  placeholder: string;
}[] = [
  {
    key: "shine",
    emoji: "✨",
    title: "반짝였던 순간",
    sub: "칭찬 포인트 · 오늘 가장 빛난 순간",
    placeholder: "예: 어깨에 들어간 힘을 스스로 알아채고 한 번 풀었어요. 그 뒤 걸음이 참 가벼웠습니다.",
  },
  {
    key: "change",
    emoji: "🌿",
    title: "몸에 스며든 변화",
    sub: "한 달 사이 달라진 모습 · Before & After와 함께",
    placeholder: "예: 두 주 전엔 발이 먼저 나갔는데, 오늘은 뒤꿈치부터 조용히 닿고 무게가 먼저 실렸어요.",
  },
  {
    key: "ahead",
    emoji: "🌷",
    title: "다음 달 함께 기대할 점",
    sub: "부담 없이 같이 즐겨 볼 한 가지",
    placeholder: "예: 멈출 때 한 발에 무게를 얹는 것만 같이 놀아 봐요. 그날은 한 곡 더 춥니다.",
  },
];

/* ───────────── 저장 모양 ───────────── */

export type ItemMark = { level: Level | null; memo: string };

export type SavedCheckup = {
  /** "2026-12" */
  month: string;
  /** 항목 id → 상태 + 한 줄 메모 */
  items: Record<string, ItemMark>;
  /** ✨ 반짝였던 순간 */
  shine: string;
  /** 🌿 몸에 스며든 변화 */
  change: string;
  /** 🌷 다음 달 함께 기대할 점 */
  ahead: string;
  savedAt: string;
};

export type Diary = { date: string; text: string };
export type SavedConcern = { text: string; savedAt: string };

export type BaSlot = "before" | "after";

/** 업로드한 10초 영상 또는 붙여 넣은 링크 하나 */
export type BaEntry = {
  /** 링크로 넣은 경우의 주소 (파일 업로드면 빈 문자열) */
  url: string;
  /** 올린 파일 이름 (링크면 빈 문자열) */
  name: string;
  size: number;
  at: string;
};

export type BaState = {
  before: BaEntry;
  after: BaEntry;
  /** 두 영상의 차이를 한 줄로 */
  note: string;
};

export type Demo = { url: string; title: string; caption: string };

export type Dream = { six: string; year: string; savedAt: string };

export type ThankTarget = "선배" | "동기" | "강사";

export type ThankCard = {
  id: string;
  /** 보낸 수강생 이름 */
  from: string;
  target: ThankTarget;
  toName: string;
  message: string;
  at: string;
};

/* ───────────── 샘플 (시안 · 따뜻한 기록 어조) ───────────── */

const BASE_MEMO: Record<string, string> = {
  axis: "허리가 서고 중심선이 반듯해요",
  abrazo: "손에 힘이 없고 등으로 이어져요",
  figura: "돌 때 중심이 한 발에 잘 얹혀요",
  musicality: "한 마디 네 걸음이 몸에 붙었어요",
};

type Preset = {
  marks: Record<string, Level>;
  memos?: Record<string, string>;
  shine: string;
  change: string;
  ahead: string;
  self: Record<string, Level>;
};

const PRESETS: Record<string, Preset> = {
  roni: {
    marks: { axis: "focus", abrazo: "wobbly", figura: "steady", musicality: "steady" },
    memos: {
      axis: "허리가 살짝 꺾여 중심이 뒤로 밀려요",
      abrazo: "음악이 나오면 손끝에 힘이 들어가요",
      figura: "돌 때 중심이 한 발에 잘 얹혀요",
      musicality: "멈추는 자리에서 한 박자 기다려요",
    },
    shine:
      "수업 중반, 어깨에 들어간 힘을 스스로 알아채고 한 번 풀었어요. 그 뒤로는 같은 걸음이 훨씬 가벼웠고, 파트너와 눈이 마주칠 때 활짝 웃으셨죠. 그 웃음이 오늘 제일 반짝였습니다.",
    change:
      "두 주 전엔 발이 먼저 나갔는데, 오늘은 뒤꿈치부터 조용히 닿고 무게가 먼저 실렸어요. 거울 없이도 그 감각을 기억하고 계셨습니다.",
    ahead:
      "다음 달엔 멈출 때 한 발에 무게를 얹는 것만 같이 놀아 봐요. 3분 걷기가 끝까지 흔들리지 않는 날, 같이 한 곡 더 춥니다.",
    self: { axis: "wobbly", abrazo: "steady", figura: "steady", musicality: "steady" },
  },
  byeoldabang: {
    marks: { axis: "steady", abrazo: "wobbly", figura: "focus", musicality: "wobbly" },
    memos: {
      axis: "6개월 내내 중심이 한 번도 안 무너졌어요",
      abrazo: "빠른 곡에서 거리가 조금씩 좁아져요",
      figura: "멈출 때 발이 살짝 미끄러져요",
      musicality: "코너에서 상체가 먼저 기웁니다",
    },
    shine:
      "오늘 처음으로 파트너가 눈으로 신호를 보내기 전에 몸으로 먼저 알아챘어요. 그 순간 두 분 다 소름이 돋았다고 하셨죠. 6개월의 결실입니다.",
    change:
      "수업 끝에 낯선 파트너와 첫 곡을 시작했는데, 손을 잡은 뒤 한 박자 쉬고 나가는 걸 그 자리에서 잡았어요. 예전엔 손 잡자마자 나갔습니다.",
    ahead:
      "다음 달은 밀롱가에서 세 곡을 끊지 않고 이어 걷는 것까지. 엘도라도로 넘어가기 전에, 이 한 가지만 같이 확인해요.",
    self: { axis: "steady", abrazo: "steady", figura: "wobbly", musicality: "wobbly" },
  },
  ruth: {
    marks: { axis: "steady", abrazo: "steady", figura: "wobbly", musicality: "focus" },
    memos: {
      axis: "축이 확실히 잡혔어요. 설명이 필요 없어요",
      abrazo: "어깨 힘은 빠졌고 왼팔이 조금 남았어요",
      figura: "돌 때 상체가 반 박 늦게 따라와요",
      musicality: "악단이 바뀌면 한 박 늦게 들어가요",
    },
    shine:
      "다리엔소 곡에서 박자를 세다가 몸으로 넘어간 순간이 있었어요. 그 뒤로 세 곡 내리 끊기지 않았습니다. 그때 표정, 오늘 정말 좋았어요.",
    change:
      "첫 걸음을 고르는 시간이 확실히 짧아졌어요. 곡을 몰라도 음악이 먼저 들리는 사람이 됐습니다.",
    ahead:
      "다음 달은 악단별 리듬 차이를 몸으로 구분하는 것까지. 대회를 생각한다면, 지금은 한 곡을 끝까지 흔들림 없이 추는 걸 같이 즐겨 봐요.",
    self: { axis: "steady", abrazo: "steady", figura: "wobbly", musicality: "focus" },
  },
  gangjuhyeon: {
    marks: { axis: "steady", abrazo: "wobbly", figura: "steady", musicality: "wobbly" },
    memos: {
      axis: "처음인데 허리를 잘 세웠어요",
      abrazo: "팔에 힘이 잠깐 들어갔다 바로 빠졌어요",
      figura: "중심을 잡으려는 느낌이 좋았어요",
      musicality: "발이 무게보다 먼저 나갔어요",
    },
    shine:
      "첫 90분에 끝까지 집중해서 걸었어요. 음악에 맞춰 멈추는 타이밍을 두 번이나 스스로 잡으셨습니다. 처음인데도 놀라운 집중력이었어요.",
    change:
      "중간에 팔에 힘이 들어갔는데, 말 한마디에 바로 빼고 걸으셨어요. 이 감각을 기억해 두면 4주가 훨씬 편해집니다.",
    ahead:
      "초급 4주를 시작하면, 첫 두 주는 걷기 속도를 일정하게 유지하는 것만 같이 봐요. 나머지는 그때 하나씩 꺼내요.",
    self: { axis: "wobbly", abrazo: "wobbly", figura: "steady", musicality: "steady" },
  },
};

const SAMPLE_CONCERN: Record<string, string> = {
  roni: "회전할 때 뒤꿈치가 자꾸 들려요.",
  byeoldabang: "빠른 곡에서 파트너와 거리가 자꾸 좁아져요.",
  ruth: "곡을 모르고 추면 첫 걸음이 늦어요.",
  gangjuhyeon: "발이 자꾸 먼저 나가는 것 같아요.",
};

const SAMPLE_DIARY: Record<string, Diary[]> = {
  roni: [
    { date: "2026.12.04", text: "뒤로 걸을 때 무게가 발끝으로 가는 걸 처음 느꼈다. 아직 어색한데, 이상하게 기분이 좋다." },
    { date: "2026.11.27", text: "‘멈추는 것도 춤’이라는 말이 아직 잘 이해되지 않는다. 다음 주에 한 번 더 여쭤보기." },
  ],
  byeoldabang: [
    { date: "2026.12.01", text: "파트너가 눈으로 신호를 보내기 전에 몸으로 먼저 알아챘다. 소름 돋았다." },
    { date: "2026.11.17", text: "리드만 하려고 하면 어깨에 힘이 들어간다. 오늘은 힘을 빼고 걸어 보는 것까지." },
  ],
  ruth: [
    { date: "2026.12.06", text: "다리엔소만 모아서 들어 봐야겠다. 오늘은 박자보다 숨이 먼저 들렸다." },
  ],
  gangjuhyeon: [
    { date: "2026.12.08", text: "생각보다 어렵지 않았다. 운동화만 있으면 된다는 말이 진짜였다." },
  ],
};

export function sampleCheckup(id: string): SavedCheckup {
  const preset = PRESETS[id] ?? PRESETS.roni;
  const items: Record<string, ItemMark> = {};
  for (const area of AREAS) {
    const level = preset.marks[area.id];
    if (!level) continue;
    items[area.id] = { level, memo: preset.memos?.[area.id] ?? BASE_MEMO[area.id] ?? "" };
  }
  return {
    month: monthStamp(),
    items,
    shine: preset.shine,
    change: preset.change,
    ahead: preset.ahead,
    savedAt: "",
  };
}

export function sampleSelfCheck(id: string): Record<string, Level> {
  const preset = PRESETS[id] ?? PRESETS.roni;
  return { ...preset.self };
}

const SAMPLE_DREAM: Record<string, { six: string; year: string }> = {
  roni: {
    six: "낯선 파트너와도 웃으면서 첫 곡을 자연스럽게 걷는 나",
    year: "밀롱가 밤에 좋아하는 음악이 나오면 망설임 없이 플로어로 나가는 나",
  },
  byeoldabang: {
    six: "밀롱가에서 세 곡을 끊지 않고 이어 걷는 나",
    year: "엘도라도 무대에 한 번 서 보고, 그날의 나를 영상으로 남기는 나",
  },
  ruth: {
    six: "악단이 바뀌어도 한 박 늦지 않고 첫 걸음을 떼는 나",
    year: "대회 플로어에서 한 곡을 끝까지 흔들림 없이 추는 나",
  },
  gangjuhyeon: {
    six: "4주를 끝까지 채우고, 수업 끝나고도 혼자 한 곡 더 걷는 나",
    year: "운동화 대신 구두를 신고 밀롱가에 처음 나가는 나",
  },
};

export function sampleDream(id: string): Dream {
  const preset = SAMPLE_DREAM[id] ?? SAMPLE_DREAM.roni;
  return { six: preset.six, year: preset.year, savedAt: "" };
}

export function sampleConcern(id: string): string {
  return SAMPLE_CONCERN[id] ?? SAMPLE_CONCERN.roni;
}

export function sampleDiary(id: string): Diary[] {
  return SAMPLE_DIARY[id] ?? SAMPLE_DIARY.roni;
}

/* ───────────── 시각 ───────────── */

export function stamp(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}

export function stampTime(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function monthStamp(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}`;
}

export function monthLabel(month: string): string {
  const [y, m] = month.split("-");
  if (!y || !m) return month;
  return `${y}년 ${Number(m)}월`;
}

export function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/* ───────────── 저장 키 ───────────── */

export const checkupKey = (id: string) => `eltango-simple-v3:${id}:checkup`;
export const selfKey = (id: string) => `eltango-simple-v3:${id}:self`;
export const baKey = (id: string) => `eltango-simple-v3:${id}:ba`;
export const concernKey = (id: string) => `eltango-simple-v3:${id}:concern`;
export const dreamKey = (id: string) => `eltango-simple-v3:${id}:dream`;
export const diaryKey = (id: string) => `eltango-simple-v3:${id}:diary`;
export const demoKey = "eltango-simple-v3:demo";
export const thanksKey = "eltango-simple-v3:thanks";

/* ───────────── localStorage 구독 ───────────── */

const listeners = new Set<() => void>();
const keyCache = new Map<string, { raw: string | null; value: unknown }>();

export function subscribeStore(cb: () => void) {
  listeners.add(cb);
  if (typeof window !== "undefined") window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") window.removeEventListener("storage", cb);
  };
}

export function readKey<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }
  const cached = keyCache.get(key);
  if (cached && cached.raw === raw) return cached.value as T;

  let value: T = fallback;
  if (raw) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  keyCache.set(key, { raw, value });
  return value;
}

export function writeKey(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 저장 공간이 막힌 브라우저(사파리 프라이빗 등)에서는 조용히 넘어간다. */
  }
  keyCache.delete(key);
  listeners.forEach((cb) => cb());
}

export function useStored<T>(key: string, fallback: T): T {
  return useSyncExternalStore(
    subscribeStore,
    () => readKey(key, fallback),
    () => fallback,
  );
}

/* ───────────── 기록 값 읽기·쓰기 ───────────── */

export function useCheckup(id: string): {
  value: SavedCheckup;
  isSample: boolean;
  save: (next: SavedCheckup) => void;
} {
  const stored = useStored<SavedCheckup | null>(checkupKey(id), null);
  const sample = sampleCheckup(id);
  return {
    value: stored ?? sample,
    isSample: !stored,
    save: (next) => writeKey(checkupKey(id), { ...next, savedAt: stampTime() }),
  };
}

export function useSelfCheck(id: string): {
  value: Record<string, Level>;
  isSample: boolean;
  toggle: (areaId: string, level: Level) => void;
} {
  const stored = useStored<Record<string, Level> | null>(selfKey(id), null);
  const value = stored ?? sampleSelfCheck(id);
  return {
    value,
    isSample: !stored,
    toggle: (areaId, level) => {
      const next = { ...value };
      if (next[areaId] === level) delete next[areaId];
      else next[areaId] = level;
      writeKey(selfKey(id), next);
    },
  };
}

const EMPTY_BA: BaState = {
  before: { url: "", name: "", size: 0, at: "" },
  after: { url: "", name: "", size: 0, at: "" },
  note: "",
};

export function useBa(id: string): {
  value: BaState;
  save: (next: BaState) => void;
} {
  const stored = useStored<BaState | null>(baKey(id), null);
  return { value: stored ?? EMPTY_BA, save: (next) => writeKey(baKey(id), next) };
}

export function useDemo(): { value: Demo; save: (next: Demo) => void } {
  const stored = useStored<Demo | null>(demoKey, null);
  return {
    value: stored ?? { url: "", title: "", caption: "" },
    save: (next) => writeKey(demoKey, next),
  };
}

const EMPTY_THANKS: ThankCard[] = [];

export function useThanks(): {
  value: ThankCard[];
  add: (card: Omit<ThankCard, "id" | "at">) => void;
  remove: (id: string) => void;
} {
  const value = useStored<ThankCard[]>(thanksKey, EMPTY_THANKS);
  return {
    value,
    add: (card) =>
      writeKey(thanksKey, [{ ...card, id: newId(), at: stamp() }, ...value]),
    remove: (id) => writeKey(thanksKey, value.filter((c) => c.id !== id)),
  };
}

export function useDream(id: string): {
  value: Dream;
  isSample: boolean;
  save: (next: { six: string; year: string }) => void;
} {
  const stored = useStored<Dream | null>(dreamKey(id), null);
  return {
    value: stored ?? sampleDream(id),
    isSample: !stored,
    save: ({ six, year }) => writeKey(dreamKey(id), { six, year, savedAt: stamp() }),
  };
}

export function useConcern(id: string): {
  value: SavedConcern;
  isSample: boolean;
  save: (text: string) => void;
} {
  const stored = useStored<SavedConcern | null>(concernKey(id), null);
  return {
    value: stored ?? { text: sampleConcern(id), savedAt: "" },
    isSample: !stored,
    save: (text) => writeKey(concernKey(id), { text, savedAt: stamp() }),
  };
}

export function useDiary(id: string): {
  value: Diary[];
  isSample: boolean;
  add: (text: string) => void;
  remove: (index: number) => void;
} {
  const stored = useStored<Diary[] | null>(diaryKey(id), null);
  const value = stored ?? sampleDiary(id);
  return {
    value,
    isSample: !stored,
    add: (text) => writeKey(diaryKey(id), [{ date: stamp(), text }, ...value]),
    remove: (index) =>
      writeKey(
        diaryKey(id),
        value.filter((_, i) => i !== index),
      ),
  };
}

/* ───────────── Before / After 10초 영상 (IndexedDB) ───────────── */

const DB_NAME = "eltango_ba_v3";
const DB_STORE = "clips";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("indexeddb"));
  });
}

const clipDbKey = (studentId: string, slot: BaSlot) => `${studentId}:${slot}`;

export async function putBaClip(studentId: string, slot: BaSlot, blob: Blob): Promise<void> {
  const db = await openDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(blob, clipDbKey(studentId, slot));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("put"));
    });
  } finally {
    db.close();
  }
}

export async function getBaClip(studentId: string, slot: BaSlot): Promise<Blob | null> {
  const db = await openDb();
  try {
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(clipDbKey(studentId, slot));
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error("get"));
    });
  } finally {
    db.close();
  }
}

export async function removeBaClip(studentId: string, slot: BaSlot): Promise<void> {
  const db = await openDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(clipDbKey(studentId, slot));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("delete"));
    });
  } finally {
    db.close();
  }
}

export function fileSize(size: number): string {
  if (size <= 0) return "";
  const mb = size / (1024 * 1024);
  return mb < 1 ? `${Math.round(size / 1024)}KB` : `${mb.toFixed(1)}MB`;
}

/* ───────────── 영상 링크 ───────────── */

export function youtubeId(raw: string): string | null {
  const url = raw.trim();
  if (!url) return null;
  const patterns = [
    /youtu\.be\/([\w-]{6,20})/,
    /youtube(?:-nocookie)?\.com\/shorts\/([\w-]{6,20})/,
    /youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,20})/,
    /youtube(?:-nocookie)?\.com\/live\/([\w-]{6,20})/,
    /youtube\.com\/watch\?(?:[^#\s]*&)?v=([\w-]{6,20})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

export function normalizeLink(raw: string): string {
  const url = raw.trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (/^(www\.|youtu\.be\/|youtube\.com\/|vimeo\.com\/|instagram\.com\/)/i.test(url)) return `https://${url}`;
  return "";
}
