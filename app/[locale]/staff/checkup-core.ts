"use client";

/* ============================================================
   /staff · /student 공용 — 「이번 달 성장 검수」 데이터 · 저장 · 미디어

   카스페이스 성남판교점 검수결과지의 구성을 엘땅고 탱고 수업에 옮긴다.
     · 4대 영역 4항목 + 3상태(안정적 / 흔들림 / 집중 교정) — 한눈에 보이게 단순하게
     · 혼자 거울로는 안 보이는 3곳을 따로 모은 카드
     · 3갈래 진단(그대로 유지 / 수업 중 바로 잡힘 / 이번 달 집중 교정)
     · 사진은 브라우저에서 리사이즈해 localStorage 에, 영상 클립은 IndexedDB 에
       (localStorage 5MB 제한을 피하려고 클립만 IndexedDB 로 나눠 담는다)

   저장 위치는 지금 쓰는 브라우저뿐이다(시안). 구글 시트 연동 전까지는
   /staff 와 /student 를 같은 기기·같은 브라우저에서 열면 서로의 기록이 보인다.
   ============================================================ */

import { useSyncExternalStore } from "react";

/* ───────────── 3상태 ───────────── */

export type Level = "steady" | "wobbly" | "focus";

export const LEVELS: { key: Level; label: string; help: string }[] = [
  { key: "steady", label: "안정적", help: "그대로 두어도 됩니다" },
  { key: "wobbly", label: "흔들림", help: "가끔 흔들립니다" },
  { key: "focus", label: "집중 교정", help: "이번 달에 잡습니다" },
];

export function levelLabel(level: Level | null): string {
  if (!level) return "미기록";
  return LEVELS.find((l) => l.key === level)?.label ?? "미기록";
}

/* ───────────── 4대 영역 4항목 ───────────── */

export type Area = {
  id: string;
  mark: string;
  name: string;
  /** 한 줄로 보는 기준 */
  base: string;
  /** 원장이 보는 요령 한 줄 */
  hint: string;
};

export const AREAS: Area[] = [
  {
    id: "axis",
    mark: "①",
    name: "자세 · 축",
    base: "골반 위에 갈비뼈, 시선은 파트너 쪽",
    hint: "허리가 꺾이면 중심선이 뒤로 밀려 걸을 때 무거워집니다.",
  },
  {
    id: "walk",
    mark: "②",
    name: "걷기 · 무게이동",
    base: "뒤꿈치부터 닿고, 무게가 먼저 옮겨지기",
    hint: "발이 먼저 나가면 소리가 나고, 파트너가 먼저 압니다.",
  },
  {
    id: "abrazo",
    mark: "③",
    name: "아브라소 · 호흡",
    base: "손으로 당기지 않고 등으로",
    hint: "손가락에 힘이 들어가면 상대가 먼저 불편해집니다.",
  },
  {
    id: "musicality",
    mark: "④",
    name: "뮤지컬리티",
    base: "한 마디 네 걸음, 곡 끝까지 호흡으로",
    hint: "박자를 소리로 세면 반 박 늦습니다. 멈춤도 음악입니다.",
  },
];

/* ───────────── 혼자 거울로는 안 보이는 3곳 ───────────── */

export type MirrorCase = {
  id: string;
  no: string;
  title: string;
  body: string;
  why: string;
};

export const MIRROR_CASES: MirrorCase[] = [
  {
    id: "heel",
    no: "01",
    title: "뒤꿈치 들림 · 축 쏠림",
    body: "서 있을 때 발뒤꿈치가 들리는지, 무게가 한쪽으로 쏠리는지는 정면에서 봐야 보입니다. 거울은 발끝만 비춥니다.",
    why: "혼자서는 체크 불가 · 정면 시선이 있어야 보입니다",
  },
  {
    id: "arm",
    no: "02",
    title: "왼팔 · 등 긴장",
    body: "팔로우의 왼팔과 등이 굳는 순간은 본인이 제일 늦게 압니다. 파트너 쪽에서 만져지는 긴장이라 옆에서 본 사람만 알 수 있습니다.",
    why: "혼자서는 체크 불가 · 파트너 쪽에서 느껴지는 곳",
  },
  {
    id: "timing",
    no: "03",
    title: "첫 박자 무게 싣기 타이밍",
    body: "첫 박에 발은 나가는데 무게가 늦게 따라오는지, 앞서는지는 소리 없이는 알기 어렵습니다. 한 박자 차이가 걸음을 무겁게 만듭니다.",
    why: "혼자서는 체크 불가 · 소리와 무게를 같이 봐야 합니다",
  },
];

/* ───────────── 저장 모양 ───────────── */

export type ItemMark = { level: Level | null; memo: string };

export type SavedCheckup = {
  /** "2026-12" */
  month: string;
  /** 영역 id → 상태 */
  items: Record<string, ItemMark>;
  mirror: Record<string, ItemMark>;
  /** ① 그대로 유지할 강점 */
  keep: string;
  /** ② 수업 중 바로 잡힌 점 */
  fixed: string;
  /** ② 의 Before/After 메모 */
  fixNote: string;
  /** ③ 이번 달 집중 교정할 점 */
  focusNext: string;
  /** 검수한 원장 */
  by: string;
  savedAt: string;
};

export type PhotoTag = "feedback" | "before" | "after" | "diary";

export type Photo = {
  id: string;
  /** 리사이즈된 JPEG dataURL (약 60~120KB) */
  src: string;
  tag: PhotoTag;
  note: string;
  at: string;
};

export type VideoLink = { id: string; url: string; title: string; at: string };

export type ClipMeta = { id: string; name: string; size: number; at: string };

/* ───────────── 샘플 (시안) ───────────── */

const BASE_MEMO: Record<string, string> = {
  axis: "허리가 서 있고 중심선이 흔들리지 않습니다.",
  walk: "뒤꿈치부터 조용히 닿고 무게가 먼저 실립니다.",
  abrazo: "손에 힘이 없고 등으로 이어집니다.",
  musicality: "한 마디 네 걸음이 몸에 붙었습니다.",
};

type Preset = {
  marks: Record<string, Level>;
  memos?: Record<string, string>;
  mirror: Record<string, Level>;
  mirrorMemos?: Record<string, string>;
  keep: string;
  fixed: string;
  fixNote: string;
  focusNext: string;
  self: Record<string, Level>;
};

const PRESETS: Record<string, Preset> = {
  roni: {
    marks: { axis: "focus", walk: "focus", abrazo: "wobbly", musicality: "steady" },
    memos: {
      axis: "허리가 살짝 꺾여 중심선이 뒤로 밀립니다. 이번 달 첫 번째.",
      walk: "발이 먼저 나가고 무게가 반 박 늦게 따라옵니다.",
      abrazo: "음악이 나오면 손에 힘이 들어갑니다. 알아채고 풀면 바로 가벼워집니다.",
    },
    mirror: { heel: "focus", arm: "steady", timing: "wobbly" },
    mirrorMemos: {
      heel: "설 때 오른쪽 뒤꿈치가 계속 들려 있습니다. 30초 서기로 잡습니다.",
      timing: "첫 박에 발과 무게가 같이 나갑니다. 한 박자만 늦추면 됩니다.",
    },
    keep:
      "무게를 한 발에 싣는 감각이 벌써 잡혔습니다. 걸을 때 시선이 흔들리지 않는 것도 처음인데 놀라운 부분입니다.",
    fixed:
      "수업 중반에 어깨에 들어간 힘을 스스로 알아채고 한 번 풀었습니다. 그 뒤로는 같은 걸음이 훨씬 가벼웠습니다.",
    fixNote: "Before는 어깨가 올라간 상태, After는 힘을 뺀 같은 걸음입니다.",
    focusNext:
      "이번 달은 두 영역만 봅니다. 자세·축, 그리고 걷기에서 무게 싣기. 나머지는 지금처럼 두면 됩니다.",
    self: { axis: "wobbly", walk: "wobbly", abrazo: "steady", musicality: "steady" },
  },
  byeoldabang: {
    marks: { axis: "steady", walk: "focus", abrazo: "wobbly", musicality: "wobbly" },
    memos: {
      walk: "멈출 때 발이 살짝 미끄러집니다. 서 있는 힘이 붙으면 사라집니다.",
      abrazo: "빠른 곡에서 거리가 조금씩 좁아집니다.",
      musicality: "코너에서 상체가 먼저 기웁니다. 한 박자 쉬는 것만 붙이면 됩니다.",
    },
    mirror: { heel: "steady", arm: "focus", timing: "steady" },
    mirrorMemos: {
      arm: "왼팔이 굳어 파트너가 먼저 압니다. 본인은 잘 모르는 자리입니다.",
    },
    keep:
      "6개월 동안 출석을 한 번도 놓치지 않았습니다. 같은 곡을 함께 걸어도 훨씬 편안해졌고, 리드의 방향을 몸으로 먼저 읽습니다.",
    fixed:
      "수업 끝에 낯선 파트너와 첫 곡을 시작했는데, 손을 잡은 뒤 한 박자 쉬고 나가는 것을 그 자리에서 잡았습니다.",
    fixNote: "손을 잡자마자 나가던 Before, 한 박자 쉬고 나가는 After.",
    focusNext:
      "이번 달은 멈춤 하나입니다. 멈춘 뒤 한 박자 더 서 있기. 엘도라도로 넘어가기 전에 이거 하나만 확인합니다.",
    self: { axis: "steady", walk: "wobbly", abrazo: "steady", musicality: "wobbly" },
  },
  ruth: {
    marks: { axis: "steady", walk: "steady", abrazo: "steady", musicality: "focus" },
    memos: {
      musicality: "코너에서 발이 먼저 돌아 상체가 늦게 따라옵니다. 악단이 바뀌면 한 박 늦게 들어갑니다.",
    },
    mirror: { heel: "steady", arm: "wobbly", timing: "focus" },
    mirrorMemos: {
      arm: "전문과정 들어와서 어깨 힘은 빠졌는데, 왼팔이 아직 남아 있습니다.",
      timing: "첫 박 무게가 반 박 빠릅니다. 곡을 모르고 출 때 특히 그렇습니다.",
    },
    keep:
      "전문과정 8개월 차, 음악을 듣고 첫 걸음을 고르는 시간이 확실히 짧아졌습니다. 스스로 판단해서 시작하는 횟수가 늘었습니다.",
    fixed:
      "다리엔소 곡에서 박자를 세다가 몸으로 넘어간 순간이 있었습니다. 그 뒤로 세 곡 내리 끊기지 않았습니다.",
    fixNote: "박자를 세던 Before, 몸으로 넘어간 After.",
    focusNext:
      "이번 달은 뮤지컬리티 하나입니다. 돌기 전에 한 박자 쉬기. 대회를 생각한다면 이게 먼저입니다.",
    self: { axis: "steady", walk: "steady", abrazo: "steady", musicality: "focus" },
  },
  gangjuhyeon: {
    marks: { axis: "steady", walk: "wobbly" },
    memos: {
      walk: "처음인데 뒤꿈치부터 닿으려고 하십니다. 운동화라 잘 보입니다.",
    },
    mirror: { heel: "steady", arm: "steady", timing: "wobbly" },
    mirrorMemos: {
      timing: "첫 곡에서 무게보다 발이 먼저 나갔습니다. 한 번만 짚으면 됩니다.",
    },
    keep:
      "첫 90분에 끝까지 집중해서 걸었습니다. 처음인데도 음악에 맞춰 멈추는 타이밍을 두 번이나 스스로 잡았습니다.",
    fixed:
      "중간에 팔에 힘이 들어갔는데, 말 한마디에 바로 빼고 걸었습니다. 이 감각을 기억해 두면 4주가 편합니다.",
    fixNote: "팔에 힘이 들어간 첫 곡, 힘을 뺀 마지막 곡.",
    focusNext:
      "초급 4주를 시작하면 첫 두 주는 걷기 속도 일정하게 유지하는 것만 봅니다. 나머지 영역은 그때 하나씩 봅니다.",
    self: { axis: "wobbly", walk: "wobbly" },
  },
};

export function sampleCheckup(id: string): SavedCheckup {
  const preset = PRESETS[id] ?? PRESETS.roni;
  const items: Record<string, ItemMark> = {};
  for (const area of AREAS) {
    const level = preset.marks[area.id];
    if (!level) continue;
    items[area.id] = { level, memo: preset.memos?.[area.id] ?? BASE_MEMO[area.id] ?? "" };
  }
  const mirror: Record<string, ItemMark> = {};
  for (const c of MIRROR_CASES) {
    const level = preset.mirror[c.id];
    if (!level) continue;
    mirror[c.id] = { level, memo: preset.mirrorMemos?.[c.id] ?? "" };
  }
  return {
    month: monthStamp(),
    items,
    mirror,
    keep: preset.keep,
    fixed: preset.fixed,
    fixNote: preset.fixNote,
    focusNext: preset.focusNext,
    by: "피쉬 · 태봉 부부 원장",
    savedAt: "",
  };
}

export function sampleSelfCheck(id: string): Record<string, Level> {
  const preset = PRESETS[id] ?? PRESETS.roni;
  return { ...preset.self };
}

/* ───────────── 집계 ───────────── */

export type MarkedArea = { area: Area; mark: ItemMark };

/** 집중 교정 → 흔들림 순서로 모은다 (카스페이스의 ‘내가 표시한 곳’) */
export function markedAreas(checkup: SavedCheckup): MarkedArea[] {
  const found: MarkedArea[] = [];
  for (const area of AREAS) {
    const mark = checkup.items[area.id];
    if (mark && (mark.level === "focus" || mark.level === "wobbly")) found.push({ area, mark });
  }
  return found.sort((a, b) => (a.mark.level === b.mark.level ? 0 : a.mark.level === "focus" ? -1 : 1));
}

export function countLevel(checkup: SavedCheckup, level: Level): number {
  return AREAS.filter((a) => checkup.items[a.id]?.level === level).length;
}

export function checkedCount(checkup: SavedCheckup): number {
  return AREAS.filter((a) => checkup.items[a.id]?.level).length;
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

export const checkupKey = (id: string) => `eltango-checkup-v2:${id}`;
export const selfKey = (id: string) => `eltango-selfcheck-v2:${id}`;
export const photoKey = (id: string) => `eltango-media-v2:${id}:photo`;
export const linkKey = (id: string) => `eltango-media-v2:${id}:link`;
export const clipKey = (id: string) => `eltango-media-v2:${id}:clip`;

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

/* ───────────── 검수 값 읽기·쓰기 ───────────── */

export function useCheckup(id: string): {
  value: SavedCheckup;
  isSample: boolean;
  save: (next: SavedCheckup) => void;
} {
  const stored = useStored<SavedCheckup | null>(checkupKey(id), null);
  const sample = sampleCheckup(id);
  const value = stored ?? sample;
  return {
    value,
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

export function usePhotos(id: string): [Photo[], (next: Photo[]) => void] {
  const list = useStored<Photo[]>(photoKey(id), []);
  return [list, (next) => writeKey(photoKey(id), next)];
}

export function useLinks(id: string): [VideoLink[], (next: VideoLink[]) => void] {
  const list = useStored<VideoLink[]>(linkKey(id), []);
  return [list, (next) => writeKey(linkKey(id), next)];
}

export function useClips(id: string): [ClipMeta[], (next: ClipMeta[]) => void] {
  const list = useStored<ClipMeta[]>(clipKey(id), []);
  return [list, (next) => writeKey(clipKey(id), next)];
}

/* ───────────── 사진 리사이즈 ───────────── */

const MAX_EDGE = 1000;
const JPEG_QUALITY = 0.78;

async function loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* 사파리 구버전 등 — 아래 img 경로로 넘어간다. */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("image"));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** 폰 앨범 사진을 최대 변 1000px · JPEG 0.78 로 줄여 dataURL 로 돌려준다 */
export async function shrinkImage(file: File): Promise<string> {
  const bitmap = await loadBitmap(file);
  const w0 = "width" in bitmap ? bitmap.width : 0;
  const h0 = "height" in bitmap ? bitmap.height : 0;
  const scale = Math.min(1, MAX_EDGE / Math.max(w0 || 1, h0 || 1));
  const w = Math.max(1, Math.round((w0 || MAX_EDGE) * scale));
  const h = Math.max(1, Math.round((h0 || MAX_EDGE) * scale));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap as CanvasImageSource, 0, 0, w, h);
  if ("close" in bitmap && typeof bitmap.close === "function") bitmap.close();
  return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
}

/** 파일 여러 장 → Photo[] (실패한 장은 건너뛴다) */
export async function photosFromFiles(files: FileList | File[], tag: PhotoTag, note = ""): Promise<Photo[]> {
  const out: Photo[] = [];
  for (const file of Array.from(files)) {
    if (!file.type.startsWith("image/")) continue;
    try {
      const src = await shrinkImage(file);
      out.push({ id: newId(), src, tag, note, at: stamp() });
    } catch {
      /* 열 수 없는 파일은 건너뛴다. */
    }
  }
  return out;
}

/* ───────────── 영상 클립 (IndexedDB) ───────────── */

const DB_NAME = "eltango_media_v1";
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

const clipDbKey = (studentId: string, clipId: string) => `${studentId}:${clipId}`;

export async function putClip(studentId: string, clipId: string, blob: Blob): Promise<void> {
  const db = await openDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(blob, clipDbKey(studentId, clipId));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("put"));
    });
  } finally {
    db.close();
  }
}

export async function getClip(studentId: string, clipId: string): Promise<Blob | null> {
  const db = await openDb();
  try {
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const req = tx.objectStore(DB_STORE).get(clipDbKey(studentId, clipId));
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error("get"));
    });
  } finally {
    db.close();
  }
}

export async function removeClip(studentId: string, clipId: string): Promise<void> {
  const db = await openDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(clipDbKey(studentId, clipId));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("delete"));
    });
  } finally {
    db.close();
  }
}

export function fileSize(size: number): string {
  if (size <= 0) return "0MB";
  const mb = size / (1024 * 1024);
  return mb < 1 ? `${Math.round(size / 1024)}KB` : `${mb.toFixed(1)}MB`;
}

/* ───────────── 영상 링크 ───────────── */

export function youtubeId(raw: string): string | null {
  const url = raw.trim();
  if (!url) return null;
  const patterns = [
    /youtube\.com\/watch\?[^#\s]*[?&]v=([\w-]{6,20})/,
    /youtu\.be\/([\w-]{6,20})/,
    /youtube\.com\/shorts\/([\w-]{6,20})/,
    /youtube\.com\/embed\/([\w-]{6,20})/,
    /youtube\.com\/live\/([\w-]{6,20})/,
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
  if (/^(www\.|youtu\.be\/|youtube\.com\/|instagram\.com\/|vimeo\.com\/)/i.test(url)) return `https://${url}`;
  return "";
}

export function linkLabel(raw: string): string {
  const yt = youtubeId(raw);
  if (yt) return "유튜브 영상";
  try {
    return new URL(raw).hostname.replace(/^www\./, "");
  } catch {
    return "영상 링크";
  }
}
