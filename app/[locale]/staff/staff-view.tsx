"use client";

import { useState } from "react";
import { AreaChecks, BeforeAfter, DemoVideo, ThanksBoard, ThreeWay } from "./checkup-sheet";
import { stamp, useConcern, useDiary, useDream } from "./checkup-core";
import {
  DAYS,
  LEVELS,
  TIMETABLE_STAMP,
  classById,
  classesOfDay,
  todayDay,
  useApps,
  usePicks,
  type DanceClass,
} from "./program";
import "./checkup-sheet.css";

/* ============================================================
   /staff — 강사 통합 포털 (시안 · 심플 v3)

   강사가 카톡으로 받은 링크 하나로 세 가지를 바로 오간다.
     ① 모바일 출석부  ② 대관 일정표
     ③ 수강생 관리 — 4대 항목 · 3갈래 기록 + Before/After 10초 영상(한 카드) ·
        수강생 고민 포인트 · 유튜브 시연영상 · 정모 추첨 감사카드

   화면에 남기는 것은 위 네 가지(+감사카드)뿐이다.
   입력값은 브라우저 localStorage 에만 저장한다(서버·시트 전송 없음).
   ============================================================ */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";

const ATTENDANCE_URL = "https://eltango.deed.page/";
const RENTAL_URL = "/rental";

/* ───────────── 수업 플로우 (정규 과정 Level 1~6) ───────────── */

type Stage = { key: string; name: string; period: string };

const STAGES: Stage[] = LEVELS.map((l) => ({
  key: `lv${l.no + 1}`,
  name: `${l.tag} ${l.name}`,
  period: l.period,
}));

const PREMIUM = { name: "프리미엄 개인레슨", period: "상시" };

/* ───────────── 샘플 수강생 ───────────── */

type Student = {
  id: string;
  name: string;
  initial: string;
  /** STAGES 인덱스 · 0 = 원데이 체험 */
  stage: number;
  since: string;
  progress: { done: number; total: number; unit: string } | null;
};

const STUDENTS: Student[] = [
  {
    id: "roni",
    name: "로니",
    initial: "로",
    stage: 0,
    since: "2026.11.12",
    progress: { done: 2, total: 4, unit: "주" },
  },
  {
    id: "byeoldabang",
    name: "별다방",
    initial: "별",
    stage: 2,
    since: "2026.06.02",
    progress: { done: 6, total: 6, unit: "개월" },
  },
  {
    id: "ruth",
    name: "루쓰",
    initial: "루",
    stage: 3,
    since: "2026.03.09",
    progress: { done: 8, total: 12, unit: "개월" },
  },
  {
    id: "gangjuhyeon",
    name: "강주현",
    initial: "강",
    stage: 0,
    since: "2026.12.08",
    progress: null,
  },
];

/* ───────────── 탭 ───────────── */

type TabKey = "attendance" | "rental" | "students";

const TABS: { key: TabKey; icon: string; label: string; sub: string }[] = [
  { key: "attendance", icon: "📋", label: "모바일 출석부", sub: "새 창 없이 바로" },
  { key: "rental", icon: "📅", label: "대관 일정표", sub: "A·B홀 · 개인레슨" },
  { key: "students", icon: "💃", label: "수강생 관리", sub: "4대 항목 · 월 10초 영상" },
];

/* ───────────── 화면 ───────────── */

/* ───────────── 다음 달 추천 수업 (매달 마지막 주) ───────────── */

function RecoSection({ studentId, studentName }: { studentId: string; studentName: string }) {
  const picks = usePicks(studentId);
  const apps = useApps(studentId);
  const [day, setDay] = useState(() => todayDay());

  const list = classesOfDay(day);
  const picked = picks.value
    .map((id) => classById(id))
    .filter((c): c is DanceClass => Boolean(c));
  const appliedIds = apps.value.map((a) => a.classId);
  const appliedClasses = appliedIds
    .map((id) => classById(id))
    .filter((c): c is DanceClass => Boolean(c));

  return (
    <section className="st-reco" aria-labelledby="st-reco-h">
      <div className="st-reco-head">
        <div>
          <h4 id="st-reco-h">🗓️ 다음 달 추천 수업</h4>
          <p className="st-reco-sub">
            매달 마지막 주 · 다음 달 수강 가능한 수업을 눌러 추천해 주세요. 한 번 더 누르면
            해제됩니다.
          </p>
        </div>
        <span className="st-reco-count">추천 {picked.length}개</span>
      </div>

      {/* 요일 칩 — 월~일 */}
      <div className="st-days" role="tablist" aria-label="요일별 시간표">
        {DAYS.map((d, i) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={day === i}
            className={`st-day${day === i ? " is-on" : ""}`}
            onClick={() => setDay(i)}
          >
            {d}
            <small>{classesOfDay(i).length}</small>
          </button>
        ))}
      </div>

      {/* 그 요일 수업 — 누르면 추천 / 해제 */}
      <ul className="st-cls">
        {list.map((c) => {
          const on = picks.value.includes(c.id);
          const applied = appliedIds.includes(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                className={`st-cls-btn${on ? " is-on" : ""}`}
                aria-pressed={on}
                onClick={() => picks.toggle(c.id)}
              >
                <span className="st-cls-time">{c.time}</span>
                <span className="st-cls-name">
                  {c.name}
                  <small>
                    {c.length}
                    {c.note && ` · ${c.note}`}
                    {c.teacher && ` · ${c.teacher}`}
                  </small>
                </span>
                <span className={`st-cls-flag${applied ? " is-applied" : ""}`}>
                  {applied ? "신청 완료" : on ? "추천 ✓" : "＋ 추천"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="st-reco-base">{TIMETABLE_STAMP} 시간표 기준 · 강사가 없는 칸은 상담 후 확정합니다.</p>

      {picked.length > 0 && (
        <div className="st-reco-picked">
          <b>추천한 수업</b>
          <ul>
            {picked.map((c) => (
              <li key={c.id}>
                <span>
                  {DAYS[c.day]} {c.time} · {c.name}
                </span>
                <button type="button" onClick={() => picks.toggle(c.id)} aria-label={`${c.name} 추천 해제`}>
                  해제
                </button>
              </li>
            ))}
          </ul>
          <p className="st-reco-note">
            {studentName} 님 화면 맨 위에 <b>✨ 다음 달 추천 수업(강사진 추천)</b>으로 바로 뜹니다.
          </p>
        </div>
      )}

      {appliedClasses.length > 0 && (
        <div className="st-apps">
          <b>📥 다음 달 신청 완료 {appliedClasses.length}건</b>
          <ul>
            {apps.value.map((a) => {
              const c = classById(a.classId);
              if (!c) return null;
              return (
                <li key={a.classId}>
                  <span className="st-apps-cls">
                    {DAYS[c.day]} {c.time} · {c.name}
                  </span>
                  <small>
                    {a.name}
                    {a.phone ? ` · ${a.phone}` : ""} · {a.at} 접수
                  </small>
                  <button type="button" onClick={() => apps.remove(a.classId)}>
                    지우기
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

export function StaffView() {
  const [tab, setTab] = useState<TabKey>("attendance");
  const [activeId, setActiveId] = useState(STUDENTS[0].id);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  const student = STUDENTS.find((s) => s.id === activeId) ?? STUDENTS[0];
  const stage = STAGES[student.stage];

  const concern = useConcern(activeId);
  const diary = useDiary(activeId);
  const dream = useDream(activeId);

  const copyLink = async () => {
    const path = `/student?student=${activeId}`;
    const url = typeof window === "undefined" ? path : `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  };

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
              <a className="st-open" href={ATTENDANCE_URL} target="_blank" rel="noopener noreferrer">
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
              출석부는 별도 주소에서 열리는 페이지입니다. 폰에서는 위의{" "}
              <b>새 창으로 크게 열기</b>로 여는 편이 편합니다.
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
                <p>A·B홀 대관과 개인레슨 일정, 강사별 월 정산표를 봅니다.</p>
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
                  수강생의 지금을 네 항목으로 함께 보고, 이달에 빛난 순간과 10초 영상을 한 카드에
                  남깁니다. 수강생이 직접 적은 고민·성장일기·꿈도 여기에서 같이 봅니다.
                </p>
              </div>
            </div>

            <div className="st-admin">
              {/* 수강생 목록 */}
              <div className="st-list" role="tablist" aria-label="수강생 목록" aria-orientation="vertical">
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
                      onClick={() => {
                        setActiveId(s.id);
                        setCopied(null);
                      }}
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
                        {s.stage + 1}/6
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
                      {copied === "ok" ? "복사됨 ✓" : "수강생 링크 복사"}
                    </button>
                    {copied === "fail" && (
                      <small className="st-copy-note">복사가 막혔습니다. 주소를 길게 눌러 복사해 주세요.</small>
                    )}
                  </div>
                </div>

                {/* 7단계 현재 위치 (간단히) */}
                <div className="st-rail-wrap">
                  <div className="st-rail-head">
                    <b>수업 플로우 위치</b>
                    <span>
                      지금 Level {student.stage + 1} · {LEVELS[student.stage].name}
                    </span>
                  </div>
                  <ol className="st-rail">
                    {STAGES.map((s, i) => {
                      const state = i < student.stage ? "done" : i === student.stage ? "now" : "next";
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
                    옆으로 밀면 Level 1~6이 모두 보입니다 →
                  </p>
                  <p className="st-premium">
                    <span aria-hidden="true">＋</span> {PREMIUM.name} — 단계와 상관없이 언제든
                    추가할 수 있습니다.
                  </p>
                </div>

                {/* 2 · 다음 달 추천 수업 — 매달 마지막 주에 강사가 눌러 둔다 */}
                <RecoSection studentId={student.id} studentName={student.name} />

                {/* 1 · 이달의 기록 — 4대 항목 · 3갈래 기록 · Before/After 를 한 카드로 */}
                <div className="ck-card ck-merged">
                  <AreaChecks id={student.id} variant="staff" />
                  <ThreeWay id={student.id} variant="staff" />
                  <BeforeAfter id={student.id} variant="staff" />
                </div>

                {/* 3 · 수강생 고민 포인트 & 성장일기 */}
                <section className="st-side">
                  <div className="st-side-block">
                    <div className="st-side-head">
                      <b>🌟 6개월 후 · 1년 후 꿈</b>
                      <span>{dream.isSample ? "샘플" : dream.value.savedAt ? `${dream.value.savedAt} 저장` : ""}</span>
                    </div>
                    <dl className="st-dream">
                      <div>
                        <dt>6개월 후</dt>
                        <dd>{dream.value.six}</dd>
                      </div>
                      <div>
                        <dt>1년 후</dt>
                        <dd>{dream.value.year}</dd>
                      </div>
                    </dl>
                    <p className="st-side-note">수강생 화면에서 직접 적고 저장한 꿈입니다.</p>
                  </div>

                  <div className="st-side-block">
                    <div className="st-side-head">
                      <b>수강생 고민 포인트</b>
                      <span>{concern.isSample ? "샘플" : concern.value.savedAt ? `${concern.value.savedAt} 저장` : ""}</span>
                    </div>
                    <p className={concern.isSample ? "st-quote is-sample" : "st-quote"}>{concern.value.text}</p>
                    <p className="st-side-note">수강생 화면에서 직접 적고 저장한 내용입니다.</p>
                  </div>

                  <div className="st-side-block">
                    <div className="st-side-head">
                      <b>성장일기</b>
                      <span>
                        {diary.value.length}개 · {diary.isSample ? "샘플" : "수강생 화면에서 남긴 것"}
                      </span>
                    </div>
                    <ul className="st-diaries">
                      {diary.value.map((d, i) => (
                        <li key={`${d.date}-${i}`}>
                          <span className="st-diary-date">{d.date}</span>
                          <span>{d.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* 4 · 유튜브 시연영상 */}
                <DemoVideo variant="staff" />
              </div>
            </div>

            {/* 감사카드 · 정모 추첨 명단 */}
            <ThanksBoard />
          </section>
        )}

        <footer className="st-foot">
          <p>
            엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층 · <a href={TEL}>{TEL_TEXT}</a>
          </p>
          <p className="st-foot-copy">
            강사 전용 화면입니다. 검색에는 노출되지 않습니다. · 심플 v3 ({stamp()})
          </p>
        </footer>
      </div>
    </main>
  );
}
