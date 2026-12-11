"use client";

import { useState, useSyncExternalStore } from "react";

/* ============================================================
   /staff — 강사 통합 포털 (시안 · 샘플 데이터)
   · 입력값은 브라우저 localStorage 에만 저장한다(서버·구글 시트 전송 없음).
   · 수강생이 /student 화면에서 남긴 목표 선언·성장일기는 같은 브라우저의
     localStorage 를 읽어 와서 여기에서도 보인다(연동 시연).
   · localStorage·주소 파라미터는 useSyncExternalStore 로 읽는다. 효과(effect) 안에서
     setState 를 부르지 않아 첫 화면(서버 렌더)과 하이드레이션이 어긋나지 않는다.
   ============================================================ */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";

const ATTENDANCE_URL = "https://eltango.deed.page/";
const RENTAL_URL = "/rental";

/* ───────────── 7단계 로드맵 (원장님 확정 순서·기간) ───────────── */

type Stage = { key: string; name: string; period: string; sub?: string };

const STAGES: Stage[] = [
  { key: "oneday", name: "원데이 체험", period: "90분" },
  { key: "lv1", name: "초급 레벨1", period: "4주" },
  { key: "lv2", name: "초중급 레벨2", period: "4개월" },
  { key: "lv3", name: "중급 레벨3", period: "6개월" },
  { key: "elf", name: "소그룹 엘프", period: "6개월", sub: "엘땅고 완소 프로젝트" },
  { key: "eldorado", name: "엘도라도 전문과정", period: "1년" },
  { key: "intensive", name: "엘도라도 인텐시브", period: "1년+" },
];

const PREMIUM = { name: "프리미엄 개인레슨", period: "상시" };

/* ───────────── 샘플 수강생 ───────────── */

type Diary = { date: string; text: string };
type Feedback = { good: string; next: string; video: string; savedAt: string };
type SavedGoal = { text: string; savedAt: string };

type Student = {
  id: string;
  name: string;
  initial: string;
  /** STAGES 인덱스 · 0 = 원데이 체험 */
  stage: number;
  since: string;
  progress: { done: number; total: number; unit: string } | null;
  goal: string;
  diaries: Diary[];
  sample: Feedback;
};

const STUDENTS: Student[] = [
  {
    id: "roni",
    name: "로니",
    initial: "로",
    stage: 1,
    since: "2026.11.12",
    progress: { done: 2, total: 4, unit: "주" },
    goal: "12월 안에 3분 걷기에서 상체가 흔들리지 않게.",
    diaries: [
      {
        date: "2026.12.04",
        text: "뒤로 걸을 때 무게가 발끝으로 가는 걸 처음 느꼈다. 아직 어색하지만 재미있다.",
      },
      {
        date: "2026.11.27",
        text: "‘멈추는 것도 춤’이라는 말이 아직 잘 이해되지 않는다. 다음 주에 한 번 더 여쭤보기.",
      },
    ],
    sample: {
      good: "두 주 만에 걷는 속도가 눈에 띄게 안정됐습니다. 파트너와 마주 볼 때 시선을 피하지 않고 끝까지 걸어 주는 점이 좋았어요.",
      next: "다음 달은 멈출 때 무게를 한 발에 확실히 싣는 것 하나만 잡습니다. 3분 걷기 끝까지 흔들리지 않는 게 목표입니다.",
      video: "https://www.youtube.com/watch?v=KkIRyNhdwt0",
      savedAt: "2026.12.02 · 샘플",
    },
  },
  {
    id: "byeoldabang",
    name: "별다방",
    initial: "별",
    stage: 4,
    since: "2026.06.02",
    progress: { done: 6, total: 6, unit: "개월" },
    goal: "엘프 6개월이 끝날 때 밀롱가에서 세 곡을 끊지 않고 이어 걷기.",
    diaries: [
      {
        date: "2026.12.01",
        text: "오늘 처음으로 파트너가 눈으로 신호를 보내기 전에 몸으로 먼저 알아챘다. 소름 돋았다.",
      },
      {
        date: "2026.11.17",
        text: "리드만 하려고 하면 어깨에 힘이 들어간다. 오늘은 힘을 빼고 걸어 보는 것까지.",
      },
    ],
    sample: {
      good: "6개월 동안 출석을 한 번도 놓치지 않았습니다. 요즘은 리드의 방향을 몸으로 먼저 읽어 내서, 같은 곡을 함께 걸어도 훨씬 편안합니다.",
      next: "엘도라도 전문과정으로 넘어가기 전에, 낯선 파트너와도 첫 곡을 무리 없이 시작하는 것까지 확인하고 싶습니다.",
      video: "https://www.youtube.com/watch?v=KkIRyNhdwt0",
      savedAt: "2026.12.01 · 샘플",
    },
  },
  {
    id: "ruth",
    name: "루쓰",
    initial: "루",
    stage: 5,
    since: "2026.03.09",
    progress: { done: 8, total: 12, unit: "개월" },
    goal: "1년 과정 안에 대회 한 번 나가 보고, 그 전에 밀롱가에서 열 곡을 혼자 판단해서 추기.",
    diaries: [
      {
        date: "2026.12.06",
        text: "악단별로 박자를 세는 게 아직 헷갈린다. 다리엔소만 따로 모아서 들어 봐야겠다.",
      },
    ],
    sample: {
      good: "전문과정 8개월 차, 음악을 듣고 첫 걸음을 고르는 시간이 확실히 짧아졌습니다. 스스로 판단해서 시작하는 횟수가 늘었어요.",
      next: "다음 달은 악단별 리듬 차이를 몸으로 구분하는 것까지. 곡을 미리 알고 추는 것과 모르고 추는 것의 차이를 없애 봅니다.",
      video: "https://www.youtube.com/watch?v=KkIRyNhdwt0",
      savedAt: "2026.12.06 · 샘플",
    },
  },
  {
    id: "gangjuhyeon",
    name: "강주현",
    initial: "강",
    stage: 0,
    since: "2026.12.08",
    progress: null,
    goal: "12월 안에 초급 레벨1 등록해서 4주를 끝까지 채우기.",
    diaries: [
      {
        date: "2026.12.08",
        text: "생각보다 어렵지 않았다. 운동화만 있으면 된다는 말이 진짜였다.",
      },
    ],
    sample: {
      good: "첫 90분에 끝까지 집중해서 걸었습니다. 처음인데도 음악에 맞춰 멈추는 타이밍을 두 번이나 스스로 잡았어요.",
      next: "초급 레벨1 4주를 시작하면, 첫 두 주는 걷기 속도를 일정하게 유지하는 것만 봅니다.",
      video: "https://www.youtube.com/watch?v=KkIRyNhdwt0",
      savedAt: "2026.12.09 · 샘플",
    },
  },
];

/* ───────────── 브라우저 저장소 (시안) ───────────── */

const LS_FEEDBACK = "eltango-staff-feedback-v1";
const STUDENT_KEY = (id: string, kind: "goal" | "diary") => `eltango-student-v1:${id}:${kind}`;

type FeedbackMap = Record<string, Feedback>;

const EMPTY_MAP: FeedbackMap = {};

const listeners = new Set<() => void>();
const keyCache = new Map<string, { raw: string | null; value: unknown }>();

function subscribeStore(cb: () => void) {
  listeners.add(cb);
  if (typeof window !== "undefined") window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") window.removeEventListener("storage", cb);
  };
}

function readKey<T>(key: string, fallback: T): T {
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

function writeKey(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 저장 공간이 막힌 브라우저(사파리 프라이빗 등)에서는 조용히 넘어간다. */
  }
  listeners.forEach((cb) => cb());
}

function useStored<T>(key: string, fallback: T): T {
  return useSyncExternalStore(
    subscribeStore,
    () => readKey(key, fallback),
    () => fallback,
  );
}

function stamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}

/* ───────────── 탭 ───────────── */

type TabKey = "attendance" | "rental" | "students";

const TABS: { key: TabKey; icon: string; label: string; sub: string }[] = [
  { key: "attendance", icon: "📋", label: "모바일 출석부", sub: "새 창 없이 바로" },
  { key: "rental", icon: "📅", label: "대관 일정표", sub: "A·B홀 · 개인레슨" },
  { key: "students", icon: "💃", label: "수강생 관리", sub: "7단계 성장 · 월간 피드백" },
];

/* ───────────── 화면 ───────────── */

export function StaffView() {
  const [tab, setTab] = useState<TabKey>("attendance");
  const [activeId, setActiveId] = useState(STUDENTS[0].id);
  const [editing, setEditing] = useState<{
    id: string;
    good: string;
    next: string;
    video: string;
  } | null>(null);
  const [copied, setCopied] = useState<{ id: string; state: "ok" | "fail" } | null>(null);

  const saved = useStored<FeedbackMap>(LS_FEEDBACK, EMPTY_MAP);
  const studentGoal = useStored<SavedGoal | null>(STUDENT_KEY(activeId, "goal"), null);
  const studentDiaries = useStored<Diary[] | null>(STUDENT_KEY(activeId, "diary"), null);

  const student = STUDENTS.find((s) => s.id === activeId) ?? STUDENTS[0];
  const stage = STAGES[student.stage];

  const stored = saved[activeId];
  const base = stored ?? student.sample;
  const form =
    editing && editing.id === activeId
      ? editing
      : { id: activeId, good: base.good, next: base.next, video: base.video };

  const setField = (patch: Partial<Pick<Feedback, "good" | "next" | "video">>) =>
    setEditing({ ...form, ...patch });

  const saveFeedback = () => {
    writeKey(LS_FEEDBACK, {
      ...saved,
      [activeId]: { good: form.good, next: form.next, video: form.video, savedAt: `${stamp()} 저장됨` },
    });
    setEditing(null);
  };

  const copyLink = async () => {
    const path = `/student?student=${activeId}`;
    const url = typeof window === "undefined" ? path : `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied({ id: activeId, state: "ok" });
    } catch {
      setCopied({ id: activeId, state: "fail" });
    }
  };

  const copyState = copied && copied.id === activeId ? copied.state : null;
  const goalText = studentGoal?.text ?? null;
  const diaryList = studentDiaries ?? student.diaries;

  return (
    <main className="st">
      <div className="st-wrap">
        {/* ───────── 머리말 ───────── */}
        <header className="st-head">
          <p className="st-eyebrow">EL TANGO · STAFF · 강남본점</p>
          <h1>강사 통합 포털</h1>
          <p className="st-lede">
            출석부 · 대관표 · 수강생 관리를 링크 하나로 엽니다.
            <br />
            강사님은 카톡에 받은 이 주소만 저장해 두면 됩니다.
          </p>
          <div className="st-badges">
            <span className="st-badge st-badge-sample">시안 모드 · 추후 구글 시트 연동 예정</span>
            <a className="st-badge st-badge-tel" href={TEL}>
              ☎ {TEL_TEXT}
            </a>
          </div>
        </header>

        {/* ───────── 탭 ───────── */}
        <div className="st-tabs" role="tablist" aria-label="강사 포털 메뉴">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`st-tab-${t.key}`}
              aria-selected={tab === t.key}
              aria-controls={`st-panel-${t.key}`}
              className={`st-tab${tab === t.key ? " is-on" : ""}`}
              onClick={() => setTab(t.key)}
            >
              <span className="st-tab-icon" aria-hidden="true">
                {t.icon}
              </span>
              <span className="st-tab-text">
                <b>{t.label}</b>
                <small>{t.sub}</small>
              </span>
            </button>
          ))}
        </div>

        {/* ───────── 1 · 모바일 출석부 ───────── */}
        {tab === "attendance" && (
          <section
            className="st-panel"
            id="st-panel-attendance"
            role="tabpanel"
            aria-labelledby="st-tab-attendance"
          >
            <div className="st-frame-head">
              <div>
                <h2>📋 모바일 출석부</h2>
                <p>수업 전후로 출석을 찍는 화면입니다. 아래에 그대로 열려 있어요.</p>
              </div>
              <a
                className="st-open"
                href={ATTENDANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                새 창으로 크게 열기 ↗
              </a>
            </div>
            <div className="st-frame">
              <iframe
                src={ATTENDANCE_URL}
                title="엘땅고 모바일 출석부"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="st-hint">
              출석부는 별도 주소에서 열리는 페이지입니다. 폰에서는 아래 미리보기가 작게 보일 수
              있으니, 수업 현장에서는 위의 <b>새 창으로 크게 열기</b>로 여는 편이 편합니다.
            </p>
          </section>
        )}

        {/* ───────── 2 · 대관 일정표 ───────── */}
        {tab === "rental" && (
          <section
            className="st-panel"
            id="st-panel-rental"
            role="tabpanel"
            aria-labelledby="st-tab-rental"
          >
            <div className="st-frame-head">
              <div>
                <h2>📅 대관 일정표</h2>
                <p>
                  A·B홀 대관과 개인레슨 일정, 강사별 월 정산표를 봅니다. 빈 시간을 눌러 바로
                  등록할 수도 있습니다.
                </p>
              </div>
              <a className="st-open" href={RENTAL_URL} target="_blank" rel="noopener noreferrer">
                새 창으로 크게 열기 ↗
              </a>
            </div>
            <div className="st-frame">
              <iframe src={RENTAL_URL} title="엘땅고 A·B홀 대관 일정표" loading="lazy" />
            </div>
            <p className="st-hint">
              일정표에서 저장한 내용은 그대로 반영됩니다. 정산 기준은 1시간 15,000원, 분 단위
              비례입니다.
            </p>
          </section>
        )}

        {/* ───────── 3 · 수강생 관리 ───────── */}
        {tab === "students" && (
          <section
            className="st-panel"
            id="st-panel-students"
            role="tabpanel"
            aria-labelledby="st-tab-students"
          >
            <div className="st-frame-head">
              <div>
                <h2>💃 수강생 관리</h2>
                <p>
                  7단계에서 지금 어디에 있는지 보고, 이번 달 피드백과 수업 영상을 남깁니다.
                  수강생이 직접 쓴 목표와 성장일기도 여기에서 같이 봅니다.
                </p>
              </div>
            </div>

            <div className="st-admin">
              {/* 수강생 목록 */}
              <div
                className="st-list"
                role="tablist"
                aria-label="수강생 목록"
                aria-orientation="vertical"
              >
                <p className="st-list-title">샘플 수강생 {STUDENTS.length}명</p>
                {STUDENTS.map((s) => {
                  const on = s.id === activeId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      className={`st-person${on ? " is-on" : ""}`}
                      onClick={() => setActiveId(s.id)}
                    >
                      <span className="st-avatar" aria-hidden="true">
                        {s.initial}
                      </span>
                      <span className="st-person-text">
                        <b>{s.name}</b>
                        <small>
                          {STAGES[s.stage].name} · {STAGES[s.stage].period}
                        </small>
                      </span>
                      <span className="st-person-step" aria-hidden="true">
                        {s.stage + 1}/7
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 선택한 수강생 */}
              <div className="st-detail">
                <div className="st-detail-head">
                  <div>
                    <h3>
                      {student.name} 님
                      <span className="st-chip">
                        {stage.name} · {stage.period}
                      </span>
                    </h3>
                    <p className="st-detail-meta">
                      시작 {student.since}
                      {student.progress && (
                        <>
                          {" · "}
                          {student.progress.done}/{student.progress.total}
                          {student.progress.unit} 진행
                        </>
                      )}
                    </p>
                  </div>
                  <div className="st-linkbox">
                    <code>/student?student={student.id}</code>
                    <button type="button" className="st-copy" onClick={copyLink}>
                      {copyState === "ok" ? "복사됨 ✓" : "수강생 링크 복사"}
                    </button>
                    {copyState === "fail" && (
                      <small className="st-copy-note">
                        복사가 막혔습니다. 주소를 길게 눌러 복사해 주세요.
                      </small>
                    )}
                  </div>
                </div>

                {/* 7단계 현재 위치 */}
                <div className="st-rail-wrap">
                  <div className="st-rail-head">
                    <b>7단계 성장 위치</b>
                    <span>
                      현재 {student.stage + 1}단계 · {stage.name}
                    </span>
                  </div>
                  <ol className="st-rail">
                    {STAGES.map((s, i) => {
                      const state =
                        i < student.stage ? "done" : i === student.stage ? "now" : "next";
                      return (
                        <li key={s.key} className={`st-rail-item is-${state}`}>
                          <span className="st-rail-dot" aria-hidden="true">
                            {state === "done" ? "✓" : i + 1}
                          </span>
                          <span className="st-rail-name">{s.name}</span>
                          <span className="st-rail-period">{s.period}</span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="st-rail-scroll" aria-hidden="true">
                    옆으로 밀면 7단계가 모두 보입니다 →
                  </p>
                  <p className="st-premium">
                    <span aria-hidden="true">＋</span> 상시 · {PREMIUM.name} — 단계와 상관없이
                    언제든 추가할 수 있습니다.
                  </p>
                </div>

                {/* 월간 피드백 */}
                <div className="st-form">
                  <div className="st-form-head">
                    <b>이번 달 피드백</b>
                    <span>수강생 화면의 ‘이달의 강사 피드백’에 그대로 보입니다.</span>
                  </div>

                  <label className="st-field">
                    <span>이번 달 잘한 점</span>
                    <textarea
                      rows={3}
                      value={form.good}
                      onChange={(e) => setField({ good: e.target.value })}
                      placeholder="예: 두 주 만에 걷는 속도가 안정됐습니다."
                    />
                  </label>

                  <label className="st-field">
                    <span>다음 달 포인트</span>
                    <textarea
                      rows={3}
                      value={form.next}
                      onChange={(e) => setField({ next: e.target.value })}
                      placeholder="예: 멈출 때 무게를 한 발에 확실히 싣기."
                    />
                  </label>

                  <label className="st-field">
                    <span>수업 영상 링크</span>
                    <input
                      type="url"
                      inputMode="url"
                      value={form.video}
                      onChange={(e) => setField({ video: e.target.value })}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                  </label>

                  <div className="st-form-foot">
                    <button type="button" className="st-save" onClick={saveFeedback}>
                      이번 달 피드백 저장
                    </button>
                    <span className="st-save-note">
                      {stored ? stored.savedAt : "아직 저장 전 · 샘플 값"}
                    </span>
                  </div>
                  <p className="st-hint">
                    시안이라 저장한 내용은 이 브라우저에만 남습니다. 구글 시트 연동 뒤에는 학원
                    계정에 쌓입니다.
                  </p>
                </div>

                {/* 수강생이 남긴 것 */}
                <div className="st-student-side">
                  <div className="st-student-block">
                    <b>수강생이 남긴 목표 선언</b>
                    {goalText ? (
                      <p className="st-quote">
                        {goalText}
                        <small> · {studentGoal?.savedAt} 저장</small>
                      </p>
                    ) : (
                      <p className="st-quote is-sample">
                        {student.goal}
                        <small> · 샘플</small>
                      </p>
                    )}
                  </div>

                  <div className="st-student-block">
                    <b>
                      성장일기{" "}
                      <small>
                        {diaryList.length}개
                        {studentDiaries ? " · 수강생 화면에서 남긴 것" : " · 샘플"}
                      </small>
                    </b>
                    <ul className="st-diaries">
                      {diaryList.map((d, i) => (
                        <li key={`${d.date}-${i}`}>
                          <span className="st-diary-date">{d.date}</span>
                          <span>{d.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <footer className="st-foot">
          <p>
            엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층 · <a href={TEL}>{TEL_TEXT}</a>
          </p>
          <p className="st-foot-copy">
            강사 전용 화면입니다. 검색에는 노출되지 않습니다. · 시안 v1 (2026-12-11)
          </p>
        </footer>
      </div>
    </main>
  );
}
