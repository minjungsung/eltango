"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CheckupSummary,
  CheckupTable,
  DiagnosisBlock,
  MediaBoard,
  MirrorCases,
  PhotoGrid,
} from "../staff/checkup-sheet";
import { photosFromFiles, stamp, useClips, useLinks, usePhotos, useStored, writeKey } from "../staff/checkup-core";
import "../staff/checkup-sheet.css";

/* ============================================================
   /student — 수강생 성장 리포트 & 일기 (시안 · 샘플 데이터)
   · 강사가 /staff 에서 복사해 보낸 링크(`/student?student=아이디`)로 열린다.
   · 맨 위 ‘이번 달 집중 포인트’는 강사가 표시한 흔들림·집중 교정만 모은 요약이다
     (카스페이스 검수결과지의 ‘내가 표시한 곳’과 같은 자리).
   · 02번은 이번 달 성장 검수 결과지 — 원장 기록과 내 셀프 체크를 나란히 본다.
   · 목표·성장일기·사진은 브라우저 localStorage 에만 저장되지만, 같은 브라우저에서
     /staff 를 열면 강사가 그 내용을 그대로 볼 수 있다(연동 시연).
   · localStorage·주소 파라미터는 useSyncExternalStore 로 읽는다. 효과(effect) 안에서
     setState 를 부르지 않아 첫 화면(서버 렌더)과 하이드레이션이 어긋나지 않는다.
   ============================================================ */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";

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

/* ───────────── 프로필 (샘플) ───────────── */

type Diary = { date: string; text: string };
type Comment = { author: string; role: string; good: string; next: string };
type SavedGoal = { text: string; savedAt: string };

type Profile = {
  id: string;
  name: string;
  since: string;
  stage: number;
  progress: { done: number; total: number; unit: string } | null;
  comments: Comment[];
  video: { title: string; caption: string };
  goal: string;
  diaries: Diary[];
};

const VIDEO_ID = "KkIRyNhdwt0";
const VIDEO_TITLE = "결혼 22년차 부부가 탱고 배우고 진짜 놀란 이유";
const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const VIDEO_THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;

const FISH = { author: "피쉬", role: "대표 원장 · 탱고 24년차" };
const TAEBONG = { author: "태봉", role: "공동 원장 · 2023 로마 부부 챔피언" };

const PROFILES: Profile[] = [
  {
    id: "roni",
    name: "로니",
    since: "2026년 11월 12일",
    stage: 1,
    progress: { done: 2, total: 4, unit: "주" },
    comments: [
      {
        ...FISH,
        good: "두 주 만에 걷는 속도가 눈에 띄게 안정됐습니다. 파트너와 마주 볼 때 시선을 피하지 않고 끝까지 걸어 주는 점이 좋았어요.",
        next: "다음 달은 멈출 때 무게를 한 발에 확실히 싣는 것 하나만 잡습니다. 3분 걷기 끝까지 흔들리지 않는 게 목표입니다.",
      },
      {
        ...TAEBONG,
        good: "음악이 나오면 어깨에 힘이 들어가는데, 오늘은 스스로 알아채고 한 번 풀었습니다. 그 감각을 기억해 두면 됩니다.",
        next: "파트너를 앞에 두고 시작할 때 첫 한 걸음을 조금 늦추는 연습을 같이 해 봅니다.",
      },
    ],
    video: {
      title: VIDEO_TITLE,
      caption: "이번 달 수업에서 다룬 ‘멈추기’를 부부 원장이 직접 설명한 영상입니다.",
    },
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
  },
  {
    id: "byeoldabang",
    name: "별다방",
    since: "2026년 6월 2일",
    stage: 4,
    progress: { done: 6, total: 6, unit: "개월" },
    comments: [
      {
        ...FISH,
        good: "엘프 6개월 동안 출석을 한 번도 놓치지 않았습니다. 같은 곡을 함께 걸어도 훨씬 편안해졌어요.",
        next: "엘도라도 전문과정으로 넘어가기 전에, 낯선 파트너와도 첫 곡을 무리 없이 시작하는 것까지 확인합니다.",
      },
      {
        ...TAEBONG,
        good: "리드의 방향을 눈이 아니라 몸으로 먼저 읽어 내기 시작했습니다. 이게 되면 다음 단계가 훨씬 쉬워집니다.",
        next: "밀롱가에서 세 곡을 끊지 않고 이어 걷는 것까지. 다음 달에 한 번 같이 확인해 봅니다.",
      },
    ],
    video: {
      title: VIDEO_TITLE,
      caption: "엘프 6개월 마무리로 다시 본 영상입니다. 처음 배울 때와 지금이 어떻게 다른지 비교해 보세요.",
    },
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
  },
  {
    id: "ruth",
    name: "루쓰",
    since: "2026년 3월 9일",
    stage: 5,
    progress: { done: 8, total: 12, unit: "개월" },
    comments: [
      {
        ...FISH,
        good: "전문과정 8개월 차, 음악을 듣고 첫 걸음을 고르는 시간이 확실히 짧아졌습니다.",
        next: "다음 달은 악단별 리듬 차이를 몸으로 구분하는 것까지. 곡을 미리 알고 추는 것과 모르고 추는 것의 차이를 없앱니다.",
      },
      {
        ...TAEBONG,
        good: "스스로 판단해서 시작하는 횟수가 늘었습니다. 틀려도 멈추지 않고 이어 가는 힘이 생겼어요.",
        next: "대회를 목표로 한다면, 지금은 한 곡을 끝까지 흔들림 없이 추는 것부터 다시 봅니다.",
      },
    ],
    video: {
      title: VIDEO_TITLE,
      caption: "전문과정에서 다시 짚는 기본 — 부부 원장이 말하는 ‘처음 배울 때 놀란 이유’.",
    },
    goal: "1년 과정 안에 대회 한 번 나가 보고, 그 전에 밀롱가에서 열 곡을 혼자 판단해서 추기.",
    diaries: [
      {
        date: "2026.12.06",
        text: "악단별로 박자를 세는 게 아직 헷갈린다. 다리엔소만 따로 모아서 들어 봐야겠다.",
      },
    ],
  },
  {
    id: "gangjuhyeon",
    name: "강주현",
    since: "2026년 12월 8일",
    stage: 0,
    progress: null,
    comments: [
      {
        ...FISH,
        good: "첫 90분에 끝까지 집중해서 걸었습니다. 처음인데도 음악에 맞춰 멈추는 타이밍을 두 번이나 스스로 잡았어요.",
        next: "초급 레벨1 4주를 시작하면, 첫 두 주는 걷기 속도를 일정하게 유지하는 것만 봅니다.",
      },
      {
        ...TAEBONG,
        good: "운동화만 있으면 된다는 말, 오늘 직접 확인하셨죠. 준비물은 그걸로 충분합니다.",
        next: "다음 수업에서는 파트너와 마주 서서 첫 한 걸음을 같이 떼는 것까지 해 봅니다.",
      },
    ],
    video: {
      title: VIDEO_TITLE,
      caption: "원데이에서 배운 걷기를 4050 부부가 어떻게 받아들였는지 담은 영상입니다.",
    },
    goal: "12월 안에 초급 레벨1 등록해서 4주를 끝까지 채우기.",
    diaries: [
      {
        date: "2026.12.08",
        text: "생각보다 어렵지 않았다. 운동화만 있으면 된다는 말이 진짜였다.",
      },
    ],
  },
];

/* ───────────── 브라우저 저장소 (시안) ───────────── */

const KEY_GOAL = (id: string) => `eltango-student-v1:${id}:goal`;
const KEY_DIARY = (id: string) => `eltango-student-v1:${id}:diary`;

const EMPTY_DIARIES: Diary[] = [];

function subscribeUrl(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

/* ───────────── 화면 ───────────── */

export function StudentView() {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [goalDraft, setGoalDraft] = useState<{ id: string; text: string } | null>(null);
  const [diaryDraft, setDiaryDraft] = useState<{ id: string; text: string } | null>(null);
  const [flash, setFlash] = useState<{ id: string; kind: "goal" | "diary" } | null>(null);
  const [busy, setBusy] = useState(false);

  /* 주소의 ?student= — 서버 렌더에서는 null, 하이드레이션 뒤 실제 값 */
  const urlId = useSyncExternalStore(
    subscribeUrl,
    () => new URLSearchParams(window.location.search).get("student"),
    () => null,
  );

  const activeId =
    pickedId ??
    (urlId && PROFILES.some((p) => p.id === urlId) ? urlId : PROFILES[0].id);

  const profile = PROFILES.find((p) => p.id === activeId) ?? PROFILES[0];
  const stage = STAGES[profile.stage];

  const storedGoal = useStored<SavedGoal | null>(KEY_GOAL(activeId), null);
  const mine = useStored<Diary[]>(KEY_DIARY(activeId), EMPTY_DIARIES);
  const [photos, setPhotos] = usePhotos(activeId);
  const [links] = useLinks(activeId);
  const [clips] = useClips(activeId);

  const diaryPhotos = photos.filter((p) => p.tag === "diary");
  const hasStaffVideo = links.length > 0 || clips.length > 0;

  const goalText =
    goalDraft && goalDraft.id === activeId ? goalDraft.text : (storedGoal?.text ?? profile.goal);
  const diaryText = diaryDraft && diaryDraft.id === activeId ? diaryDraft.text : "";
  const flashKind = flash && flash.id === activeId ? flash.kind : null;

  const pick = (id: string) => {
    setPickedId(id);
    setFlash(null);
    const url = new URL(window.location.href);
    url.searchParams.set("student", id);
    window.history.replaceState(null, "", url);
  };

  const saveGoal = () => {
    const text = goalText.trim();
    if (!text) return;
    writeKey(KEY_GOAL(activeId), { text, savedAt: stamp() });
    setGoalDraft(null);
    setFlash({ id: activeId, kind: "goal" });
  };

  const addDiary = () => {
    const text = diaryText.trim();
    if (!text) return;
    writeKey(KEY_DIARY(activeId), [{ date: stamp(), text }, ...mine]);
    setDiaryDraft(null);
    setFlash({ id: activeId, kind: "diary" });
  };

  const removeDiary = (index: number) => {
    writeKey(
      KEY_DIARY(activeId),
      mine.filter((_, i) => i !== index),
    );
  };

  const addDiaryPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    const added = await photosFromFiles(files, "diary", stamp());
    setPhotos([...photos, ...added]);
    setBusy(false);
  };

  return (
    <main className="sd">
      <div className="sd-wrap">
        {/* ───────── 프로필 ───────── */}
        <header className="sd-hero">
          <p className="sd-eyebrow">EL TANGO · 나의 탱고 여정</p>
          <h1>
            {profile.name} 님의
            <br />
            성장 리포트
          </h1>
          <p className="sd-sub">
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

        {/* ───────── 이번 달 집중 포인트 (자동 집계) ───────── */}
        <section className="sd-focus" aria-labelledby="sd-h-focus">
          <h2 id="sd-h-focus" className="sd-focus-title">
            {profile.name} 님, 이번 달에 볼 곳만 모았습니다
          </h2>
          <CheckupSummary id={activeId} />
        </section>

        {/* ───────── 1 · 7단계 여정 ───────── */}
        <section className="sd-sec" id="journey" aria-labelledby="sd-h-journey">
          <div className="sd-sec-head">
            <p className="sd-step-no">01</p>
            <h2 id="sd-h-journey">나의 7단계 탱고 여정</h2>
            <p className="sd-sec-sub">
              지금 단계까지 열려 있고, 다음 단계는 목표와 기간만 미리 보여 줍니다.
            </p>
          </div>

          <ol className="sd-journey">
            {STAGES.map((s, i) => {
              const state = i < profile.stage ? "done" : i === profile.stage ? "now" : "locked";
              return (
                <li key={s.key} className={`sd-step is-${state}`}>
                  <span className="sd-step-num" aria-hidden="true">
                    {state === "done" ? "✓" : state === "now" ? "▶" : "🔒"}
                  </span>
                  <div className="sd-step-body">
                    <div className="sd-step-title">
                      <b>{s.name}</b>
                      <span className="sd-step-period">{s.period}</span>
                    </div>
                    {s.sub && <p className="sd-step-sub">{s.sub}</p>}

                    {state === "done" && <p className="sd-step-state">마쳤어요</p>}

                    {state === "now" && (
                      <>
                        <p className="sd-step-state is-now">지금 여기</p>
                        {profile.progress ? (
                          <div className="sd-progress-row">
                            <div className="sd-progress">
                              <div
                                className="sd-progress-bar"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    Math.round(
                                      (profile.progress.done / profile.progress.total) * 100,
                                    ),
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="sd-progress-text">
                              {profile.progress.done}/{profile.progress.total}
                              {profile.progress.unit}
                            </span>
                          </div>
                        ) : (
                          <p className="sd-step-state is-now-small">
                            아직 시작 전 · 첫 수업을 기다리는 중
                          </p>
                        )}
                      </>
                    )}

                    {state === "locked" && (
                      <p className="sd-step-state is-locked">
                        다음 목표 · {s.period}
                        <small>이전 단계를 마치면 열립니다</small>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="sd-premium">
            <div>
              <b>＋ {PREMIUM.name}</b>
              <span className="sd-premium-period">{PREMIUM.period}</span>
            </div>
            <p>
              단계와 상관없이 언제든 추가할 수 있습니다. 급할 때 한 번, 무대를 앞두고 몇 번 —
              필요할 때 원장에게 말하면 됩니다.
            </p>
          </div>

          <p className="sd-note">
            전체 {STAGES.length}단계 중 {profile.stage + 1}단계에 있습니다.
          </p>
        </section>

        {/* ───────── 2 · 성장 검수 결과지 ───────── */}
        <section className="sd-sec" id="checkup" aria-labelledby="sd-h-checkup">
          <div className="sd-sec-head">
            <p className="sd-step-no">02</p>
            <h2 id="sd-h-checkup">이번 달 성장 검수 결과지</h2>
            <p className="sd-sec-sub">
              자세·축, 걷기, 아브라소, 뮤지컬리티 — 네 영역을 원장님이 세 상태로 봤습니다. 내가
              느낀 것과 나란히 두고, 다른 곳은 수업에서 같이 짚습니다.
            </p>
          </div>

          <div className="sd-ck-stack">
            <CheckupTable id={activeId} variant="student" />
            <MirrorCases id={activeId} variant="student" />
            <DiagnosisBlock id={activeId} variant="student" />
          </div>

          <p className="sd-note">
            이상이 없어도 기록은 남깁니다. 지금 걸음이 어디쯤인지 알면, 다음 달에 무엇이 달라졌는지
            비교할 수 있습니다.
          </p>
        </section>

        {/* ───────── 3 · 강사 피드백 & 영상 ───────── */}
        <section className="sd-sec" id="report" aria-labelledby="sd-h-report">
          <div className="sd-sec-head">
            <p className="sd-step-no">03</p>
            <h2 id="sd-h-report">이달의 강사 피드백 &amp; 영상 리포트</h2>
            <p className="sd-sec-sub">부부 원장이 한 달에 한 번 남깁니다.</p>
          </div>

          <div className="sd-comments">
            {profile.comments.map((c) => (
              <article key={c.author} className="sd-comment">
                <header>
                  <span className="sd-comment-avatar" aria-hidden="true">
                    {c.author.slice(0, 1)}
                  </span>
                  <div>
                    <b>{c.author} 원장</b>
                    <small>{c.role}</small>
                  </div>
                </header>
                <dl>
                  <div>
                    <dt>이번 달 잘한 점</dt>
                    <dd>{c.good}</dd>
                  </div>
                  <div>
                    <dt>다음 달 포인트</dt>
                    <dd>{c.next}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="sd-ck-stack sd-ck-stack-media">
            <MediaBoard id={activeId} variant="student" />
          </div>

          {!hasStaffVideo && (
            <a className="sd-video" href={VIDEO_URL} target="_blank" rel="noopener noreferrer">
              <img
                src={VIDEO_THUMB}
                alt={`${profile.video.title} 영상 썸네일`}
                width={480}
                height={360}
                loading="lazy"
              />
              <span className="sd-video-play" aria-hidden="true">
                ▶
              </span>
              <div className="sd-video-body">
                <p className="sd-video-label">이달의 수업 영상</p>
                <b>{profile.video.title}</b>
                <p className="sd-video-caption">{profile.video.caption}</p>
                <span className="sd-video-link">유튜브에서 보기 ↗</span>
              </div>
            </a>
          )}
        </section>

        {/* ───────── 4 · 목표 선언 & 성장일기 ───────── */}
        <section className="sd-sec" id="diary" aria-labelledby="sd-h-diary">
          <div className="sd-sec-head">
            <p className="sd-step-no">04</p>
            <h2 id="sd-h-diary">나의 목표 선언 &amp; 성장일기</h2>
            <p className="sd-sec-sub">
              이번 단계에서 이루고 싶은 것을 직접 적어 두면, 강사가 다음 수업에서 같이 봅니다.
            </p>
          </div>

          {/* 목표 선언 */}
          <div className="sd-card">
            <div className="sd-card-head">
              <b>이번 단계 목표</b>
              <span className="sd-stamp">
                {storedGoal ? `저장됨 · ${storedGoal.savedAt}` : "아직 저장 전 · 예시"}
              </span>
            </div>
            <textarea
              className="sd-textarea"
              rows={3}
              value={goalText}
              onChange={(e) => {
                setGoalDraft({ id: activeId, text: e.target.value });
                setFlash(null);
              }}
              placeholder="예: 12월 안에 3분 걷기에서 상체가 흔들리지 않게."
              aria-label="이번 단계 목표"
            />
            <div className="sd-card-foot">
              <button
                type="button"
                className="sd-btn"
                onClick={saveGoal}
                disabled={!goalText.trim()}
              >
                목표 저장
              </button>
              {flashKind === "goal" && <span className="sd-saved">저장했어요 ✓</span>}
            </div>
          </div>

          {/* 성장일기 */}
          <div className="sd-card">
            <div className="sd-card-head">
              <b>성장일기</b>
              <span className="sd-stamp">{mine.length + profile.diaries.length}개 · 수업 후 한 줄</span>
            </div>
            <textarea
              className="sd-textarea"
              rows={2}
              value={diaryText}
              onChange={(e) => {
                setDiaryDraft({ id: activeId, text: e.target.value });
                setFlash(null);
              }}
              placeholder="오늘 수업에서 새로 느낀 것 한 줄."
              aria-label="성장일기 한 줄"
            />
            <div className="sd-card-foot">
              <button
                type="button"
                className="sd-btn"
                onClick={addDiary}
                disabled={!diaryText.trim()}
              >
                일기 남기기
              </button>
              {flashKind === "diary" && <span className="sd-saved">남겼어요 ✓</span>}
            </div>

            <div className="sd-attach-row">
              <label className="sd-attach">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => void addDiaryPhotos(e.target.files)}
                />
                <span>{busy ? "줄이는 중…" : "📷 사진 붙이기"}</span>
              </label>
              <span className="sd-attach-note">
                오늘 수업 사진을 여러 장 붙일 수 있습니다 · 원장님 화면에도 함께 보입니다
              </span>
            </div>

            <ul className="sd-diary-list">
              {mine.map((d, i) => (
                <li key={`mine-${d.date}-${i}`} className="sd-diary is-mine">
                  <span className="sd-diary-date">{d.date}</span>
                  <p>{d.text}</p>
                  <button
                    type="button"
                    className="sd-diary-del"
                    onClick={() => removeDiary(i)}
                    aria-label={`${d.date} 일기 지우기`}
                  >
                    지우기
                  </button>
                </li>
              ))}
              {profile.diaries.map((d, i) => (
                <li key={`sample-${d.date}-${i}`} className="sd-diary">
                  <span className="sd-diary-date">{d.date}</span>
                  <p>{d.text}</p>
                  <span className="sd-diary-tag">샘플</span>
                </li>
              ))}
            </ul>

            {diaryPhotos.length > 0 && (
              <div className="sd-diary-gallery">
                <span className="sd-diary-gallery-label">내가 붙인 사진 {diaryPhotos.length}장</span>
                <PhotoGrid
                  photos={diaryPhotos}
                  label="내가 붙인 사진"
                  onDelete={(pid) => setPhotos(photos.filter((p) => p.id !== pid))}
                />
              </div>
            )}
          </div>

          <p className="sd-note">
            시안이라 지금 쓴 글과 사진은 이 브라우저에만 저장됩니다. 구글 시트 연동 뒤에는 학원
            계정에 쌓여서, 강사가 다음 수업 전에 미리 봅니다.
          </p>
        </section>

        <footer className="sd-foot">
          <p className="sd-foot-brand">EL TANGO · 엘땅고 강남본점</p>
          <p>
            서울 서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분 ·{" "}
            <a href={TEL}>{TEL_TEXT}</a>
          </p>
          <p className="sd-foot-copy">
            수강생 개인 링크입니다. 검색에는 노출되지 않습니다. · 시안 v2 (2026-12-12)
          </p>
        </footer>
      </div>
    </main>
  );
}
