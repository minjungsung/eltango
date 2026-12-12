"use client";

import { Fragment, useState, useSyncExternalStore } from "react";
import { AreaChecks, BeforeAfter, DemoVideo, ThanksBox, ThreeWay } from "../staff/checkup-sheet";
import { useConcern, useDiary, useDream } from "../staff/checkup-core";
import {
  DAYS,
  LEVELS,
  TIMETABLE_STAMP,
  TRACKS,
  classById,
  classesOfDay,
  todayDay,
  useApps,
  usePicks,
  type DanceClass,
} from "../staff/program";
import "../staff/checkup-sheet.css";

/* ============================================================
   /student — 수강생 성장 리포트 (시안 · 심플 v4)

   강사가 /staff 에서 복사해 보낸 링크(`/student?student=아이디`)로 열린다.
     ① 이달의 탱고 성장 기록 — 4대 항목 + 3갈래 기록 + Before / After 10초 영상(한 카드)
     ② 다음 달 수업 시간표 & 바로 신청 —
        ✨ 다음 달 추천 수업(강사진 추천) → 요일별 시간표 → 수업을 톡 누르면 그 자리에서 신청
     ③ 나의 고민 포인트 & 성장일기 (직접 적고 저장)
     ④ 유튜브 시연영상
     ⑤ 감사카드 (정모 추첨)
     + 엘땅고 수업 플로우 — Level 1~6 정규 과정 + 트레이닝 클래스 · 특강 · 소그룹 클리닉
       (단계를 누르면 「6개월 후 · 1년 후 꿈」이 그 자리에서 열린다)

   저장은 이 브라우저뿐(시안). 같은 브라우저에서 /staff 를 열면 원장님이 그대로 본다.
   ============================================================ */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
/** 현행 초급 수강신청 구글폼 (lib/site.ts BEGINNER_FORM_URL 과 같은 주소) */
const APPLY_FORM_URL = "https://forms.gle/sCXBTGPkSn7WHQ229";
const TALKTALK_URL = "https://talk.naver.com/wcbkhh";

/* ───────────── 수업 플로우 (정규 과정 Level 1~6) ───────────── */

type Stage = { key: string; name: string; period: string };

const STAGES: Stage[] = LEVELS.map((l) => ({
  key: `lv${l.no + 1}`,
  name: `${l.tag} ${l.name}`,
  period: l.period,
}));

const PREMIUM = { name: "프리미엄 개인레슨", period: "상시" };

/* ───────────── 샘플 프로필 ───────────── */

type Profile = {
  id: string;
  name: string;
  since: string;
  /** LEVELS 인덱스 · 0 = Level 1 */
  stage: number;
  /** 아직 원데이 체험이고 정규반 시작 전 */
  pre?: boolean;
  progress: { done: number; total: number; unit: string } | null;
};

const PROFILES: Profile[] = [
  { id: "roni", name: "로니", since: "2026년 11월 12일", stage: 0, progress: { done: 2, total: 4, unit: "주" } },
  {
    id: "byeoldabang",
    name: "별다방",
    since: "2026년 6월 2일",
    stage: 2,
    progress: { done: 6, total: 6, unit: "개월" },
  },
  {
    id: "ruth",
    name: "루쓰",
    since: "2026년 3월 9일",
    stage: 3,
    progress: { done: 8, total: 12, unit: "개월" },
  },
  { id: "gangjuhyeon", name: "강주현", since: "2026년 12월 8일", stage: 0, pre: true, progress: null },
];

function subscribeUrl(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

/* ============================================================
   ② 다음 달 수업 시간표 & 바로 신청
   ============================================================ */

function NextMonthSection({ studentId, studentName }: { studentId: string; studentName: string }) {
  const picks = usePicks(studentId);
  const apps = useApps(studentId);
  const [day, setDay] = useState(() => todayDay());
  const [chosen, setChosen] = useState<string | null>(null);
  const [name, setName] = useState(studentName);
  const [phone, setPhone] = useState("");

  const picked = picks.value
    .map((id) => classById(id))
    .filter((c): c is DanceClass => Boolean(c));
  const rows = classesOfDay(day);
  const chosenClass = chosen ? classById(chosen) : undefined;
  const appliedIds = apps.value.map((a) => a.classId);
  const opened = (id: string) => appliedIds.includes(id);

  const apply = () => {
    if (!chosenClass || !name.trim()) return;
    apps.add({ classId: chosenClass.id, name: name.trim(), phone: phone.trim() });
  };

  return (
    <section className="sd-sec" id="next" aria-labelledby="sd-h-next">
      <div className="sd-sec-head">
        <p className="sd-step-no">02</p>
        <h2 id="sd-h-next">다음 달 수업 시간표 &amp; 바로 신청</h2>
        <p className="sd-sec-sub">
          강사진이 골라 준 수업은 맨 위에 떠요. 요일을 눌러 시간표를 보고, 수업을 톡 누르면 그
          자리에서 신청됩니다.
        </p>
      </div>

      {/* ✨ 다음 달 추천 수업 — 강사진 추천 */}
      {picked.length > 0 ? (
        <div className="sd-reco">
          <div className="sd-reco-head">
            <b>✨ 다음 달 추천 수업</b>
            <span>강사진 추천</span>
          </div>
          <ul className="sd-reco-list">
            {picked.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`sd-reco-btn${opened(c.id) ? " is-done" : ""}`}
                  onClick={() => setChosen(c.id)}
                  aria-expanded={chosen === c.id}
                >
                  <span className="sd-reco-day">{DAYS[c.day]}</span>
                  <span className="sd-reco-text">
                    <b>{c.name}</b>
                    <small>
                      {c.time} · {c.length}
                      {c.teacher && ` · ${c.teacher}`}
                    </small>
                  </span>
                  <span className="sd-reco-flag">{opened(c.id) ? "신청 완료" : "신청하기"}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="sd-note">
          아직 강사진 추천이 없어요. 강사진이 매달 마지막 주에 다음 달 수업을 골라 둡니다. 아래
          시간표에서 직접 골라도 됩니다.
        </p>
      )}

      {/* 요일별 시간표 — 월~일 */}
      <div className="sd-days" role="tablist" aria-label="요일별 시간표">
        {DAYS.map((d, i) => {
          const marked = classesOfDay(i).some((c) => picked.some((p) => p.id === c.id));
          return (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={day === i}
              className={`sd-day${day === i ? " is-on" : ""}`}
              onClick={() => setDay(i)}
            >
              {d}
              {marked && <i aria-hidden="true">✨</i>}
            </button>
          );
        })}
      </div>

      <ul className="sd-cls">
        {rows.map((c) => {
          const isPick = picked.some((p) => p.id === c.id);
          const done = opened(c.id);
          return (
            <li key={c.id}>
              <button
                type="button"
                className={`sd-cls-btn${chosen === c.id ? " is-on" : ""}${done ? " is-done" : ""}`}
                onClick={() => setChosen(chosen === c.id ? null : c.id)}
                aria-expanded={chosen === c.id}
              >
                <span className="sd-cls-time">{c.time}</span>
                <span className="sd-cls-name">
                  {isPick && <i aria-label="강사진 추천">✨</i>}
                  {c.name}
                  <small>
                    {c.length}
                    {c.note && ` · ${c.note}`}
                    {c.teacher && ` · ${c.teacher}`}
                  </small>
                </span>
                <span className={`sd-cls-flag${done ? " is-done" : ""}`}>
                  {done ? "신청 완료" : "신청"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="sd-tt-stamp">{TIMETABLE_STAMP} 시간표 · 시간과 강사는 학원 사정에 따라 바뀔 수 있어요.</p>

      {/* 수업을 누르면 그 자리에서 열리는 신청 카드 */}
      {chosenClass && (
        <div className="sd-apply" id="sd-apply">
          <div className="sd-apply-head">
            <div>
              <p className="sd-apply-day">
                {DAYS[chosenClass.day]}요일 {chosenClass.time}
              </p>
              <h3>{chosenClass.name}</h3>
              <p className="sd-apply-when">
                {chosenClass.length}
                {chosenClass.note && ` · ${chosenClass.note}`}
                {chosenClass.teacher && ` · ${chosenClass.teacher}`}
              </p>
            </div>
            <button type="button" className="sd-apply-close" onClick={() => setChosen(null)}>
              접기
            </button>
          </div>

          {opened(chosenClass.id) ? (
            <p className="sd-applied">
              신청 접수 완료 ✓ 원장님 화면에 「다음 달 신청 완료」로 표시됩니다. 확정과 결제는
              학원에서 따로 안내드려요.
            </p>
          ) : (
            <>
              <div className="sd-apply-row">
                <label className="sd-apply-field">
                  <span>이름</span>
                  <input
                    className="sd-apply-input"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="수강생 이름"
                    aria-label="신청 이름"
                  />
                </label>
                <label className="sd-apply-field">
                  <span>연락처 (선택)</span>
                  <input
                    className="sd-apply-input"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    aria-label="신청 연락처"
                  />
                </label>
              </div>
              <div className="sd-apply-actions">
                <button type="button" className="sd-apply-btn" onClick={apply} disabled={!name.trim()}>
                  이 수업 수강신청
                </button>
                <a className="sd-apply-link" href={APPLY_FORM_URL} target="_blank" rel="noopener noreferrer">
                  구글폼으로 신청서 보내기
                </a>
                <a className="sd-apply-link" href={TALKTALK_URL} target="_blank" rel="noopener noreferrer">
                  톡톡으로 물어보기
                </a>
              </div>
              <p className="sd-apply-note">
                신청하면 원장님 화면에 바로 보입니다. 결제는 학원에서 안내드려요.
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}

/* ───────────── 화면 ───────────── */

export function StudentView() {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [concernDraft, setConcernDraft] = useState<{ id: string; text: string } | null>(null);
  const [diaryDraft, setDiaryDraft] = useState<{ id: string; text: string } | null>(null);
  const [dreamDraft, setDreamDraft] = useState<{ id: string; six: string; year: string } | null>(null);
  const [flash, setFlash] = useState<"concern" | "diary" | "dream" | null>(null);
  /** 꿈 적는 칸이 열린 자리 — "band"(요약 줄) 또는 단계 번호 */
  const [dreamAnchor, setDreamAnchor] = useState<"band" | number | null>(null);

  /* 주소의 ?student= — 서버 렌더에서는 null, 하이드레이션 뒤 실제 값 */
  const urlId = useSyncExternalStore(
    subscribeUrl,
    () => new URLSearchParams(window.location.search).get("student"),
    () => null,
  );

  const activeId =
    pickedId ?? (urlId && PROFILES.some((p) => p.id === urlId) ? urlId : PROFILES[0].id);

  const profile = PROFILES.find((p) => p.id === activeId) ?? PROFILES[0];
  const stage = STAGES[profile.stage];

  const concern = useConcern(activeId);
  const diary = useDiary(activeId);
  const dream = useDream(activeId);

  const concernText =
    concernDraft && concernDraft.id === activeId ? concernDraft.text : concern.value.text;
  const diaryText = diaryDraft && diaryDraft.id === activeId ? diaryDraft.text : "";
  const dreamSix =
    dreamDraft && dreamDraft.id === activeId ? dreamDraft.six : dream.value.six;
  const dreamYear =
    dreamDraft && dreamDraft.id === activeId ? dreamDraft.year : dream.value.year;

  const pick = (id: string) => {
    setPickedId(id);
    setFlash(null);
    setDreamAnchor(null);
    const url = new URL(window.location.href);
    url.searchParams.set("student", id);
    window.history.replaceState(null, "", url);
  };

  const saveConcern = () => {
    const text = concernText.trim();
    if (!text) return;
    concern.save(text);
    setConcernDraft(null);
    setFlash("concern");
  };

  const addDiary = () => {
    const text = diaryText.trim();
    if (!text) return;
    diary.add(text);
    setDiaryDraft(null);
    setFlash("diary");
  };

  const saveDream = () => {
    dream.save({ six: dreamSix.trim(), year: dreamYear.trim() });
    setDreamDraft(null);
    setFlash("dream");
  };

  const toggleDream = (anchor: "band" | number) => {
    if (dreamAnchor === anchor) {
      setDreamAnchor(null);
      return;
    }
    setDreamAnchor(anchor);
    setFlash(null);
  };

  /* 6개월 · 1년 후 꿈 — 수업 플로우 안에서 그 자리에 열린다 */
  const dreamPanel = (
    <div className="sd-dream-panel" id="sd-dream-panel" role="group" aria-labelledby="sd-dream-title">
      <h3 id="sd-dream-title">🌟 6개월 후, 1년 후 꿈꾸는 나의 모습은?</h3>
      <p className="sd-dream-sub">
        지금 적어 두면 원장님이 수업에서 같이 기억해 둡니다. 그날이 오면 같이 웃어요.
      </p>
      <div className="sd-dream-grid">
        <label className="sd-dream">
          <span className="sd-dream-label">
            <b>6개월 후</b> 나의 모습
          </span>
          <textarea
            className="ck-textarea"
            rows={2}
            value={dreamSix}
            onChange={(e) => {
              setDreamDraft({ id: activeId, six: e.target.value, year: dreamYear });
              setFlash(null);
            }}
            placeholder="예: 낯선 파트너와도 웃으면서 첫 곡을 자연스럽게 걷는 나"
            aria-label="6개월 후 나의 모습"
          />
        </label>
        <label className="sd-dream">
          <span className="sd-dream-label">
            <b>1년 후</b> 나의 모습
          </span>
          <textarea
            className="ck-textarea"
            rows={2}
            value={dreamYear}
            onChange={(e) => {
              setDreamDraft({ id: activeId, six: dreamSix, year: e.target.value });
              setFlash(null);
            }}
            placeholder="예: 밀롱가 밤에 좋아하는 음악이 나오면 망설임 없이 플로어로 나가는 나"
            aria-label="1년 후 나의 모습"
          />
        </label>
      </div>
      <div className="sd-dream-foot">
        <button type="button" className="ck-add" onClick={saveDream}>
          나의 꿈 저장
        </button>
        {flash === "dream" && <span className="ck-saved">저장했어요 ✓</span>}
        <span className="sd-stamp">
          {dream.isSample ? "아직 저장 전 · 예시" : `저장됨 · ${dream.value.savedAt}`}
        </span>
        <button type="button" className="sd-dream-close" onClick={() => setDreamAnchor(null)}>
          접기
        </button>
      </div>
    </div>
  );

  return (
    <main className="sd">
      <div className="sd-wrap">
        {/* ───────── 프로필 ───────── */}
        <header className="sd-hero">
          <p className="sd-eyebrow">EL TANGO · 나의 탱고 여정</p>
          <h1>
            {profile.name} 님의
            <br />
            탱고 성장 리포트
          </h1>
          <p className="sd-philo">
            나 자신을 사랑하고 서로를 존중하게 되는 커플댄스, 탱고.
            <br />
            지금 이 시간의 빛나는 순간과 앞으로의 멋진 인생을 기록합니다.
          </p>
          <p className="sd-sub">
            {profile.pre ? "원데이 체험 후 · " : ""}
            {stage.name} · {stage.period}
            {profile.progress && (
              <>
                {" · "}
                {profile.progress.done}/{profile.progress.total}
                {profile.progress.unit} 진행
              </>
            )}
          </p>
          <p className="sd-since">시작 {profile.since}</p>

          <div className="sd-badges">
            <span className="sd-badge sd-badge-safe">🔒 수강생 전용 · 검색에 안 뜹니다</span>
            <a className="sd-badge sd-badge-tel" href={TEL}>
              ☎ {TEL_TEXT}
            </a>
          </div>

          <div className="sd-picker">
            <span className="sd-picker-label">샘플 수강생으로 보기</span>
            <div className="sd-picker-row">
              {PROFILES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`sd-pick${p.id === activeId ? " is-on" : ""}`}
                  aria-pressed={p.id === activeId}
                  onClick={() => pick(p.id)}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* 01 · 4대 항목 + 3갈래 기록 + Before & After — 한 카드로 */}
        <section className="sd-sec" id="record" aria-labelledby="sd-h-record">
          <div className="sd-sec-head">
            <p className="sd-step-no">01</p>
            <h2 id="sd-h-record">이달의 탱고 성장 기록</h2>
            <p className="sd-sec-sub">
              네 칩으로 지금을 보고, 세 갈래로 이번 달을 적어 둡니다. 한 달에 한 번 10초 영상까지
              이 카드 하나에 담았어요.
            </p>
          </div>

          <div className="ck-card ck-merged">
            <AreaChecks id={activeId} variant="student" />
            <ThreeWay id={activeId} variant="student" />
            <BeforeAfter id={activeId} variant="student" />
          </div>
        </section>

        {/* 02 · 다음 달 수업 시간표 & 바로 신청 */}
        <NextMonthSection key={activeId} studentId={activeId} studentName={profile.name} />

        {/* 03 고민 포인트 & 성장일기 */}
        <section className="sd-sec" id="diary" aria-labelledby="sd-h-diary">
          <div className="sd-sec-head">
            <p className="sd-step-no">03</p>
            <h2 id="sd-h-diary">나의 고민 포인트 &amp; 성장일기</h2>
            <p className="sd-sec-sub">
              요즘 걸리는 점을 적어 두면 원장님이 다음 수업에서 같이 봐요. 한 줄 일기도 남겨 보세요.
            </p>
          </div>

          <div className="ck-card">
            <div className="sd-card">
              <div className="sd-card-head">
                <b>나의 고민 포인트</b>
                <span className="sd-stamp">
                  {concern.isSample ? "아직 저장 전 · 예시" : `저장됨 · ${concern.value.savedAt}`}
                </span>
              </div>
              <textarea
                className="ck-textarea"
                rows={2}
                value={concernText}
                onChange={(e) => {
                  setConcernDraft({ id: activeId, text: e.target.value });
                  setFlash(null);
                }}
                placeholder="예: 회전할 때 뒤꿈치가 자꾸 들려요."
                aria-label="나의 고민 포인트"
              />
              <div className="sd-card-foot">
                <button type="button" className="ck-add" onClick={saveConcern} disabled={!concernText.trim()}>
                  고민 저장
                </button>
                {flash === "concern" && <span className="ck-saved">저장했어요 ✓</span>}
              </div>
            </div>

            <div className="sd-card">
              <div className="sd-card-head">
                <b>성장일기</b>
                <span className="sd-stamp">{diary.value.length}개 · 수업 후 한 줄</span>
              </div>
              <textarea
                className="ck-textarea"
                rows={2}
                value={diaryText}
                onChange={(e) => {
                  setDiaryDraft({ id: activeId, text: e.target.value });
                  setFlash(null);
                }}
                placeholder="오늘 수업에서 새로 느낀 것 한 줄."
                aria-label="성장일기"
              />
              <div className="sd-card-foot">
                <button type="button" className="ck-add" onClick={addDiary} disabled={!diaryText.trim()}>
                  일기 남기기
                </button>
                {flash === "diary" && <span className="ck-saved">남겼어요 ✓</span>}
              </div>

              <ul className="sd-diary-list">
                {diary.value.map((d, i) => (
                  <li key={`${d.date}-${i}`} className="sd-diary">
                    <span className="sd-diary-date">{d.date}</span>
                    <p>{d.text}</p>
                    {!diary.isSample && (
                      <button
                        type="button"
                        className="sd-diary-del"
                        onClick={() => diary.remove(i)}
                        aria-label={`${d.date} 일기 지우기`}
                      >
                        지우기
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 04 유튜브 시연영상 */}
        <section className="sd-sec" id="video" aria-labelledby="sd-h-video">
          <div className="sd-sec-head">
            <p className="sd-step-no">04</p>
            <h2 id="sd-h-video">유튜브 시연영상</h2>
            <p className="sd-sec-sub">원장님의 시연을 영상으로 다시 봐요. 연습 전에 한 번이면 충분합니다.</p>
          </div>
          <DemoVideo variant="student" />
        </section>

        {/* 05 감사카드 */}
        <section className="sd-sec" id="thanks" aria-labelledby="sd-h-thanks">
          <div className="sd-sec-head">
            <p className="sd-step-no">05</p>
            <h2 id="sd-h-thanks">감사카드</h2>
            <p className="sd-sec-sub">고마운 사람에게 마음을 보내면, 정모 때 추첨으로 선물이 찾아갑니다.</p>
          </div>
          <ThanksBox from={profile.name} />
        </section>

        {/* + 엘땅고 수업 플로우 — 단계를 누르면 「6개월 · 1년 후 꿈」이 그 자리에 열린다 */}
        <section className="sd-sec" id="flow" aria-labelledby="sd-h-flow">
          <div className="sd-sec-head">
            <p className="sd-step-no">+</p>
            <h2 id="sd-h-flow">엘땅고 수업 플로우</h2>
            <p className="sd-sec-sub">
              정규 과정은 매달 첫주 개강, Level 1부터 Level 6까지 이어집니다. 지금 Level{" "}
              {profile.stage + 1}에 있어요. 단계를 누르면 6개월·1년 후 나의 모습을 그 자리에 적어 둘
              수 있습니다.
            </p>
          </div>

          {/* 꿈 요약 — 누르기 전에도 한 줄로 보인다 */}
          <button
            type="button"
            className={`sd-dreamband${dreamAnchor === "band" ? " is-open" : ""}`}
            aria-expanded={dreamAnchor === "band"}
            aria-controls="sd-dream-panel"
            onClick={() => toggleDream("band")}
          >
            <span className="sd-dreamband-top">
              <b>🌟 나의 꿈</b>
              <span className="sd-dreamband-chip">
                {dreamAnchor === "band" ? "접기" : dream.isSample ? "눌러서 적기" : "고치기"}
              </span>
            </span>
            <span className="sd-dreamband-line">
              <i>6개월 후</i>
              {dreamSix.trim() || "아직 적기 전"}
            </span>
            <span className="sd-dreamband-line">
              <i>1년 후</i>
              {dreamYear.trim() || "아직 적기 전"}
            </span>
            {dream.isSample && <span className="sd-dreamband-sample">예시로 채워 둔 칸이에요 · 눌러서 내 꿈으로 바꾸기</span>}
          </button>
          {dreamAnchor === "band" && <div className="sd-dream-slot">{dreamPanel}</div>}

          <p className="sd-flow-label">정규 과정 · 매달 첫주 개강</p>
          <ol className="sd-flow">
            {LEVELS.map((l, i) => {
              const state = i < profile.stage ? "done" : i === profile.stage ? "now" : "locked";
              const open = dreamAnchor === i;
              return (
                <Fragment key={l.tag}>
                  <li className={`sd-step sd-flow-step is-${state}${open ? " is-picked" : ""}`}>
                    <button
                      type="button"
                      className="sd-step-btn"
                      aria-expanded={open}
                      aria-controls="sd-dream-panel"
                      onClick={() => toggleDream(i)}
                    >
                      <span className="sd-step-num" aria-hidden="true">
                        {state === "done" ? "✓" : i + 1}
                      </span>
                      <span className="sd-step-name">
                        {l.tag} · {l.name}
                      </span>
                      <span className="sd-step-period">{l.period}</span>
                      <span className="sd-step-state">
                        {state === "done"
                          ? "마쳤어요"
                          : state === "now"
                            ? profile.pre
                              ? "곧 시작"
                              : "지금 여기"
                            : "다음 목표"}
                      </span>
                    </button>
                  </li>
                  {open && <li className="sd-dream-slot">{dreamPanel}</li>}
                </Fragment>
              );
            })}
          </ol>

          {/* 옆 트랙 — 트레이닝 클래스 · 특강 · 소그룹 클리닉 */}
          <p className="sd-flow-label">옆 트랙 · 정규 과정과 따로 열립니다</p>
          <div className="sd-tracks">
            {TRACKS.map((t) => (
              <div className="sd-track" key={t.key}>
                <div className="sd-track-head">
                  <b>
                    {t.icon} {t.title}
                  </b>
                  <span>{t.sub}</span>
                </div>
                <ul className="sd-track-items">
                  {t.items.map((it, idx) => (
                    <Fragment key={it.name}>
                      {idx > 0 && (
                        <li className="sd-track-sep" aria-hidden="true">
                          {it.step && t.items[idx - 1].step ? "→" : "·"}
                        </li>
                      )}
                      <li className="sd-track-item">
                        {it.name}
                        <small>{it.period}</small>
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="sd-premium">
            <b>＋ {PREMIUM.name}</b>
            <span>{PREMIUM.period} · 단계와 상관없이 언제든 추가할 수 있어요.</span>
          </div>
        </section>

        <footer className="sd-foot">
          <p className="sd-foot-brand">EL TANGO · 엘땅고 강남본점</p>
          <p>
            서울 서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분 · <a href={TEL}>{TEL_TEXT}</a>
          </p>
          <p className="sd-foot-copy">수강생 개인 링크입니다. 검색에는 노출되지 않습니다. · 심플 v4</p>
        </footer>
      </div>
    </main>
  );
}
