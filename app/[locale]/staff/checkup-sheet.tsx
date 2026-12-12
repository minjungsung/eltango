"use client";

/* ============================================================
   /staff · /student 공용 — 성장 검수 화면 조각

   · CheckupSummary : 잡아야 할 영역(흔들림·집중 교정)만 자동 집계
   · CheckupTable   : 4대 영역 4항목 + 3상태 (강사는 입력, 수강생은 조회 + 셀프 체크)
   · MirrorCases    : 혼자 거울로는 안 보이는 3곳
   · DiagnosisBlock : 3갈래 진단 + Before/After
   · MediaBoard     : 사진(리사이즈) · 영상 링크 · 현장 클립(IndexedDB)
   ============================================================ */

import { useEffect, useState } from "react";
import {
  AREAS,
  LEVELS,
  MIRROR_CASES,
  checkedCount,
  countLevel,
  fileSize,
  getClip,
  levelLabel,
  linkLabel,
  markedAreas,
  monthLabel,
  monthStamp,
  newId,
  normalizeLink,
  photosFromFiles,
  putClip,
  removeClip,
  stamp,
  useCheckup,
  useClips,
  useLinks,
  usePhotos,
  useSelfCheck,
  youtubeId,
  type ClipMeta,
  type Level,
  type Photo,
  type PhotoTag,
  type SavedCheckup,
  type VideoLink,
} from "./checkup-core";

type Variant = "staff" | "student";

const EMPTY_MARK = { level: null as Level | null, memo: "" };

/* ───────────── 집계 박스 ───────────── */

export function CheckupSummary({ id, variant = "student" }: { id: string; variant?: Variant }) {
  const { value } = useCheckup(id);
  const marked = markedAreas(value);
  const focus = countLevel(value, "focus");
  const wobbly = countLevel(value, "wobbly");
  const seen = checkedCount(value);

  if (marked.length === 0) {
    return (
      <div className={`ck-scope ck-summary is-empty${variant === "staff" ? " is-staff" : ""}`}>
        <div className="ck-summary-head">
          <b>
            이번 달 집중 포인트 <span className="ck-summary-count">0</span>개
          </b>
          <span className="ck-summary-stamp">
            {monthLabel(value.month)} · {seen}/4 영역 확인
          </span>
        </div>
        <p className="ck-summary-empty">
          {variant === "staff"
            ? "아직 표시한 영역이 없습니다. 아래 검수표에서 흔들림·집중 교정을 누르면 여기에 모입니다."
            : "이번 달은 표시된 곳이 없습니다. 지금 걸음 그대로 두어도 됩니다."}
        </p>
      </div>
    );
  }

  return (
    <div className={`ck-scope ck-summary${variant === "staff" ? " is-staff" : ""}`}>
      <div className="ck-summary-head">
        <b>
          이번 달 집중 포인트 <span className="ck-summary-count">{marked.length}</span>개
        </b>
        <span className="ck-summary-stamp">
          {monthLabel(value.month)} · 집중 교정 {focus} · 흔들림 {wobbly}
        </span>
      </div>
      <ul className="ck-summary-list">
        {marked.map(({ area, mark }) => (
          <li key={area.id}>
            <span className={`ck-dot is-${mark.level}`} aria-hidden="true" />
            <b>
              {area.mark} {area.name}
            </b>
            <span className={`ck-chip is-${mark.level}`}>{levelLabel(mark.level)}</span>
            {mark.memo && <span className="ck-summary-memo">{mark.memo}</span>}
          </li>
        ))}
      </ul>
      <p className="ck-summary-foot">
        {variant === "staff"
          ? "수강생 화면 맨 위에도 같은 목록이 그대로 보입니다. 이 화면을 보여 주며 설명하면 됩니다."
          : "수업이 끝나면 이 목록만 다시 보면 됩니다. 전부 고칠 필요는 없습니다."}
      </p>
    </div>
  );
}

/* ───────────── 4영역 검수표 ───────────── */

export function CheckupTable({ id, variant }: { id: string; variant: Variant }) {
  const { value, isSample, save } = useCheckup(id);
  const self = useSelfCheck(id);

  const write = (patch: Partial<SavedCheckup>) =>
    save({ ...value, ...patch, month: monthStamp() });

  const setItem = (areaId: string, patch: Partial<{ level: Level | null; memo: string }>) => {
    const current = value.items[areaId] ?? EMPTY_MARK;
    write({ items: { ...value.items, [areaId]: { ...current, ...patch } } });
  };

  const seen = checkedCount(value);

  return (
    <section className={`ck-scope ck-table${variant === "student" ? " is-student" : ""}`}>
      <header className="ck-table-head">
        <div>
          <h3>네 영역 검수표</h3>
          <p>
            {monthLabel(value.month)} · 4영역 중 {seen} 확인
            {isSample ? " · 샘플" : value.savedAt ? ` · ${value.savedAt} 저장` : ""}
          </p>
        </div>
        <div className="ck-legend">
          {LEVELS.map((l) => (
            <span key={l.key} className={`ck-chip is-${l.key}`}>
              {l.label}
            </span>
          ))}
        </div>
      </header>

      <div className="ck-areas">
        {AREAS.map((area) => {
          const mark = value.items[area.id] ?? EMPTY_MARK;
          const own = self.value[area.id] ?? null;
          return (
            <article key={area.id} className="ck-area">
              <div className="ck-area-head">
                <span className="ck-area-mark" aria-hidden="true">
                  {area.mark}
                </span>
                <b>{area.name}</b>
                {variant === "student" && (
                  <span className={`ck-chip is-${mark.level ?? "none"}`}>{levelLabel(mark.level)}</span>
                )}
              </div>
              <p className="ck-area-base">{area.base}</p>
              <p className="ck-area-hint">{area.hint}</p>

              {variant === "staff" ? (
                <div className="ck-area-body">
                  <div className="ck-seg" role="group" aria-label={`${area.name} 상태`}>
                    {LEVELS.map((l) => (
                      <button
                        key={l.key}
                        type="button"
                        className={`ck-seg-btn is-${l.key}${mark.level === l.key ? " is-on" : ""}`}
                        aria-pressed={mark.level === l.key}
                        onClick={() => setItem(area.id, { level: mark.level === l.key ? null : l.key })}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                  <input
                    className="ck-memo"
                    type="text"
                    value={mark.memo}
                    onChange={(e) => setItem(area.id, { memo: e.target.value })}
                    placeholder="한 줄 메모 — 수강생 화면에 그대로 보입니다"
                    aria-label={`${area.name} 메모`}
                  />
                </div>
              ) : (
                <div className="ck-compare">
                  <div className="ck-compare-col">
                    <span className="ck-compare-label">원장님이 본 것</span>
                    {mark.memo ? (
                      <p className="ck-memo-text">{mark.memo}</p>
                    ) : (
                      <p className="ck-memo-empty">메모 없음</p>
                    )}
                  </div>
                  <div className="ck-compare-col is-mine">
                    <span className="ck-compare-label">내가 느끼기엔</span>
                    <div className="ck-seg is-small" role="group" aria-label={`${area.name} 셀프 체크`}>
                      {LEVELS.map((l) => (
                        <button
                          key={l.key}
                          type="button"
                          className={`ck-seg-btn is-${l.key}${own === l.key ? " is-on" : ""}`}
                          aria-pressed={own === l.key}
                          onClick={() => self.toggle(area.id, l.key)}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                    {own && mark.level && own !== mark.level && (
                      <p className="ck-diff">원장님 기록과 다름</p>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="ck-table-foot">
        {variant === "staff"
          ? "같은 상태 버튼을 한 번 더 누르면 지워집니다. 메모는 입력하는 대로 저장됩니다."
          : "셀프 체크는 내가 느낀 대로 눌러 두면 됩니다. 원장님 기록과 다르면 수업에서 같이 봅니다."}
      </p>
    </section>
  );
}

/* ───────────── 혼자 거울로는 안 보이는 3곳 ───────────── */

export function MirrorCases({ id, variant }: { id: string; variant: Variant }) {
  const { value, save } = useCheckup(id);

  const setItem = (caseId: string, patch: Partial<{ level: Level | null; memo: string }>) => {
    const current = value.mirror[caseId] ?? EMPTY_MARK;
    save({ ...value, month: monthStamp(), mirror: { ...value.mirror, [caseId]: { ...current, ...patch } } });
  };

  return (
    <section className={`ck-scope ck-mirror${variant === "student" ? " is-student" : ""}`}>
      <header className="ck-mirror-head">
        <div>
          <h3>혼자 거울로는 안 보이는 세 곳</h3>
          <p>
            {variant === "staff"
              ? "원장님 시선 전용입니다. 수강생 화면에는 ‘원장님이 본 것’으로 따로 보입니다."
              : "거울로는 확인이 안 되는 곳이라 원장님이 직접 보고 남깁니다."}
          </p>
        </div>
      </header>

      <div className="ck-mirror-grid">
        {MIRROR_CASES.map((c) => {
          const mark = value.mirror[c.id] ?? EMPTY_MARK;
          return (
            <article key={c.id} className="ck-case">
              <div className="ck-case-head">
                <span className="ck-no">{c.no}</span>
                <b>{c.title}</b>
                {variant === "student" && (
                  <span className={`ck-chip is-${mark.level ?? "none"}`}>{levelLabel(mark.level)}</span>
                )}
              </div>
              <p className="ck-case-body">{c.body}</p>
              <p className="ck-case-why">{c.why}</p>

              {variant === "staff" ? (
                <div className="ck-case-body-edit">
                  <div className="ck-seg is-small" role="group" aria-label={`${c.title} 상태`}>
                    {LEVELS.map((l) => (
                      <button
                        key={l.key}
                        type="button"
                        className={`ck-seg-btn is-${l.key}${mark.level === l.key ? " is-on" : ""}`}
                        aria-pressed={mark.level === l.key}
                        onClick={() => setItem(c.id, { level: mark.level === l.key ? null : l.key })}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                  <input
                    className="ck-memo"
                    type="text"
                    value={mark.memo}
                    onChange={(e) => setItem(c.id, { memo: e.target.value })}
                    placeholder="무엇이 보였는지 한 줄"
                    aria-label={`${c.title} 메모`}
                  />
                </div>
              ) : (
                mark.memo && <p className="ck-memo-text">{mark.memo}</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────── 3갈래 진단 + Before/After ───────────── */

export function DiagnosisBlock({ id, variant }: { id: string; variant: Variant }) {
  const { value, isSample, save } = useCheckup(id);
  const [photos, setPhotos] = usePhotos(id);
  const [busy, setBusy] = useState(false);

  const write = (patch: Partial<SavedCheckup>) => save({ ...value, ...patch, month: monthStamp() });

  const before = photos.filter((p) => p.tag === "before");
  const after = photos.filter((p) => p.tag === "after");
  /** 수강생 화면에서는 사진도 메모도 없으면 이 칸 자체를 그리지 않는다 */
  const showBA = variant === "staff" || before.length > 0 || after.length > 0 || Boolean(value.fixNote);

  const addPair = async (tag: PhotoTag, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    const added = await photosFromFiles(files, tag);
    setPhotos([...photos, ...added]);
    setBusy(false);
  };

  const rows: { key: "keep" | "fixed" | "focusNext"; no: string; title: string; sub: string }[] = [
    { key: "keep", no: "①", title: "그대로 두어도 되는 강점", sub: "이미 잡힌 것은 손대지 않습니다." },
    { key: "fixed", no: "②", title: "수업 중 바로 잡힌 점", sub: "같은 수업 안에서 달라진 것만 남깁니다." },
    { key: "focusNext", no: "③", title: "이번 달 집중 교정", sub: "다음 네 주 동안 볼 것은 이것 하나입니다." },
  ];

  return (
    <section className={`ck-scope ck-diag${variant === "student" ? " is-student" : ""}`}>
      <header className="ck-diag-head">
        <div>
          <h3>세 갈래로 정리</h3>
          <p>
            {variant === "staff"
              ? "네 영역을 다 숙제로 드리지 않습니다. 유지·즉시 교정·집중 교정 세 갈래로만 나눕니다."
              : "무엇을 그대로 두고, 무엇을 이번 달에 고치는지 정리한 것입니다."}
          </p>
        </div>
        {variant === "staff" && (
          <span className="ck-save-note">
            {isSample ? "샘플 값" : value.savedAt ? `${value.savedAt} 자동 저장` : "자동 저장"}
          </span>
        )}
      </header>

      <div className="ck-diag-grid">
        {rows.map((r) => (
          <article key={r.key} className={`ck-diag-card is-${r.key}`}>
            <div className="ck-diag-card-head">
              <span className="ck-diag-no" aria-hidden="true">
                {r.no}
              </span>
              <b>{r.title}</b>
            </div>
            <p className="ck-diag-sub">{r.sub}</p>
            {variant === "staff" ? (
              <textarea
                className="ck-textarea"
                rows={3}
                value={value[r.key]}
                onChange={(e) => write({ [r.key]: e.target.value } as Partial<SavedCheckup>)}
                placeholder="한두 문장이면 충분합니다."
                aria-label={r.title}
              />
            ) : value[r.key] ? (
              <p className="ck-diag-text">{value[r.key]}</p>
            ) : (
              <p className="ck-diag-text is-empty">아직 정리 전입니다.</p>
            )}
          </article>
        ))}
      </div>

      {showBA && (
        <div className="ck-ba">
          <div className="ck-ba-head">
            <b>Before / After</b>
            <span>같은 수업에서 달라진 순간을 사진 두 장으로 남깁니다.</span>
          </div>

          <div className="ck-ba-grid">
            {([
              { tag: "before" as PhotoTag, label: "Before · 고치기 전", list: before },
              { tag: "after" as PhotoTag, label: "After · 잡은 뒤", list: after },
            ]).map((slot) => (
              <div key={slot.tag} className="ck-ba-slot">
                <span className="ck-ba-label">{slot.label}</span>
                {slot.list.length > 0 ? (
                  <PhotoGrid
                    photos={slot.list}
                    onDelete={
                      variant === "staff"
                        ? (pid) => setPhotos(photos.filter((p) => p.id !== pid))
                        : undefined
                    }
                  />
                ) : (
                  <div className="ck-ba-empty">
                    {variant === "staff" ? "사진 없음" : "이번 달은 사진 없이 메모만 남겼습니다."}
                  </div>
                )}
                {variant === "staff" && (
                  <label className="ck-file is-small">
                    <input type="file" accept="image/*" onChange={(e) => void addPair(slot.tag, e.target.files)} />
                    <span>{busy ? "줄이는 중…" : "사진 넣기"}</span>
                  </label>
                )}
              </div>
            ))}
          </div>

          {variant === "staff" ? (
            <input
              className="ck-memo"
              type="text"
              value={value.fixNote}
              onChange={(e) => write({ fixNote: e.target.value })}
              placeholder="두 사진의 차이를 한 줄로 (예: 어깨가 올라간 상태 → 힘을 뺀 같은 걸음)"
              aria-label="Before After 메모"
            />
          ) : (
            value.fixNote && <p className="ck-memo-text">{value.fixNote}</p>
          )}
        </div>
      )}
    </section>
  );
}

/* ───────────── 사진 격자 + 라이트박스 ───────────── */

export function PhotoGrid({
  photos,
  onDelete,
  label,
}: {
  photos: Photo[];
  onDelete?: (id: string) => void;
  label?: string;
}) {
  const [open, setOpen] = useState<Photo | null>(null);

  return (
    <>
      <ul className="ck-photos" aria-label={label ?? "사진"}>
        {photos.map((p) => (
          <li key={p.id}>
            <button type="button" className="ck-photo" onClick={() => setOpen(p)} aria-label={`${p.at} 사진 크게 보기`}>
              <img src={p.src} alt={p.note ? `${p.at} ${p.note}` : `${p.at} 수업 사진`} loading="lazy" />
              <span className="ck-photo-date">{p.at}</span>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div className="ck-lightbox" role="dialog" aria-modal="true" aria-label="사진 크게 보기">
          <button type="button" className="ck-lightbox-back" onClick={() => setOpen(null)} aria-label="닫기" />
          <figure>
            <img src={open.src} alt={open.note ? `${open.at} ${open.note}` : `${open.at} 수업 사진`} />
            <figcaption>
              <span>{open.at}</span>
              {open.note && <span>{open.note}</span>}
            </figcaption>
          </figure>
          <div className="ck-lightbox-actions">
            {onDelete && (
              <button
                type="button"
                className="ck-lightbox-del"
                onClick={() => {
                  onDelete(open.id);
                  setOpen(null);
                }}
              >
                이 사진 지우기
              </button>
            )}
            <button type="button" className="ck-lightbox-close" onClick={() => setOpen(null)}>
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ───────────── 클립 재생 (IndexedDB) ───────────── */

function ClipVideo({ studentId, clip, onDelete }: { studentId: string; clip: ClipMeta; onDelete?: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    let made: string | null = null;
    void (async () => {
      try {
        const blob = await getClip(studentId, clip.id);
        if (!blob) {
          if (alive) setFailed(true);
          return;
        }
        made = URL.createObjectURL(blob);
        if (alive) setUrl(made);
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
      if (made) URL.revokeObjectURL(made);
    };
  }, [studentId, clip.id]);

  return (
    <figure className="ck-clip">
      {url ? (
        <video src={url} controls playsInline preload="metadata" />
      ) : (
        <div className="ck-clip-wait">{failed ? "이 기기에서 영상을 찾지 못했습니다." : "영상을 불러오는 중…"}</div>
      )}
      <figcaption>
        <span>{clip.name}</span>
        <span className="ck-clip-meta">
          {fileSize(clip.size)} · {clip.at}
        </span>
        {onDelete && (
          <button type="button" className="ck-clip-del" onClick={onDelete}>
            지우기
          </button>
        )}
      </figcaption>
    </figure>
  );
}

/* ───────────── 영상 카드 (유튜브·링크) ───────────── */

function LinkCard({ link, onDelete }: { link: VideoLink; onDelete?: () => void }) {
  const [play, setPlay] = useState(false);
  const yt = youtubeId(link.url);

  if (yt && play) {
    return (
      <div className="ck-video is-playing">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
          title={link.title || linkLabel(link.url)}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <article className="ck-video">
      {yt ? (
        <button type="button" className="ck-video-thumb" onClick={() => setPlay(true)} aria-label="영상 재생">
          <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="ck-video-play" aria-hidden="true">
            ▶
          </span>
        </button>
      ) : null}
      <div className="ck-video-body">
        <b>{link.title || linkLabel(link.url)}</b>
        <a href={link.url} target="_blank" rel="noopener noreferrer">
          원본 열기 ↗
        </a>
        {onDelete && (
          <button type="button" className="ck-video-del" onClick={onDelete}>
            지우기
          </button>
        )}
      </div>
    </article>
  );
}

/* ───────────── 사진 · 영상 기록 ───────────── */

export function MediaBoard({ id, variant }: { id: string; variant: Variant }) {
  const [photos, setPhotos] = usePhotos(id);
  const [links, setLinks] = useLinks(id);
  const [clips, setClips] = useClips(id);
  const [linkDraft, setLinkDraft] = useState("");
  const [linkTitle, setLinkTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const feedback = photos.filter((p) => p.tag === "feedback");
  const staffUploadAllowed = variant === "staff";

  const addPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    setNotice("");
    const added = await photosFromFiles(files, "feedback", monthLabel(monthStamp()));
    setPhotos([...photos, ...added]);
    setNotice(added.length > 0 ? `사진 ${added.length}장을 담았습니다.` : "사진을 읽지 못했습니다. 다른 파일로 해보세요.");
    setBusy(false);
  };

  const addLink = () => {
    const url = normalizeLink(linkDraft);
    if (!url) {
      setNotice("주소를 다시 확인해 주세요. https:// 로 시작하는 링크만 담깁니다.");
      return;
    }
    setLinks([{ id: newId(), url, title: linkTitle.trim() || linkLabel(url), at: stamp() }, ...links]);
    setLinkDraft("");
    setLinkTitle("");
    setNotice("");
  };

  const addClip = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setNotice("");
    try {
      const clipId = newId();
      await putClip(id, clipId, file);
      setClips([{ id: clipId, name: file.name || "현장 클립", size: file.size, at: stamp() }, ...clips]);
      setNotice("클립을 담았습니다. 30MB가 넘으면 재생이 느릴 수 있습니다.");
    } catch {
      setNotice("클립을 저장하지 못했습니다. 이 브라우저에서 저장이 막혀 있을 수 있습니다.");
    }
    setBusy(false);
  };

  return (
    <section className={`ck-scope ck-media${variant === "student" ? " is-student" : ""}`}>
      <header className="ck-media-head">
        <div>
          <h3>사진 · 영상 기록</h3>
          <p>
            {variant === "staff"
              ? "수업 중에 찍은 사진과 영상은 여기에 모읍니다. 사진은 1000px로 줄여 담고, 짧은 클립은 별도 저장소에 담습니다."
              : "원장님이 남긴 사진과 영상입니다. 이상이 없어도 기록은 남깁니다."}
          </p>
        </div>
      </header>

      {staffUploadAllowed && (
        <div className="ck-upload-row">
          <label className="ck-file">
            <input type="file" accept="image/*" multiple onChange={(e) => void addPhotos(e.target.files)} />
            <span>📷 사진 올리기</span>
          </label>
          <label className="ck-file">
            <input type="file" accept="video/*" onChange={(e) => void addClip(e.target.files?.[0])} />
            <span>🎬 짧은 클립 올리기</span>
          </label>
          <span className="ck-upload-note">
            {busy ? "담는 중…" : "사진은 여러 장 한 번에 · 클립은 30MB 이하 권장"}
          </span>
        </div>
      )}

      {notice && <p className="ck-notice">{notice}</p>}

      <div className="ck-media-block">
        <div className="ck-media-title">
          <b>검수 사진</b>
          <span>{feedback.length}장</span>
        </div>
        {feedback.length > 0 ? (
          <PhotoGrid
            photos={feedback}
            label="검수 사진"
            onDelete={staffUploadAllowed ? (pid) => setPhotos(photos.filter((p) => p.id !== pid)) : undefined}
          />
        ) : (
          <p className="ck-empty">
            {variant === "staff"
              ? "이번 달 검수 사진이 없습니다. 한 장이면 나중에 비교할 때 훨씬 정확합니다."
              : "이번 달은 사진 없이 메모로만 남겼습니다."}
          </p>
        )}
      </div>

      <div className="ck-media-block">
        <div className="ck-media-title">
          <b>수업 영상</b>
          <span>
            링크 {links.length} · 클립 {clips.length}
          </span>
        </div>

        {links.length === 0 && clips.length === 0 && (
          <p className="ck-empty">
            {variant === "staff"
              ? "유튜브·쇼츠 링크를 붙여 넣거나, 현장에서 찍은 클립을 바로 올릴 수 있습니다."
              : "이번 달 영상은 없습니다."}
          </p>
        )}

        {links.length > 0 && (
          <div className="ck-videos">
            {links.map((l) => (
              <LinkCard
                key={l.id}
                link={l}
                onDelete={staffUploadAllowed ? () => setLinks(links.filter((x) => x.id !== l.id)) : undefined}
              />
            ))}
          </div>
        )}

        {clips.length > 0 && (
          <div className="ck-clips">
            {clips.map((c) => (
              <ClipVideo
                key={c.id}
                studentId={id}
                clip={c}
                onDelete={
                  staffUploadAllowed
                    ? () => {
                        void removeClip(id, c.id);
                        setClips(clips.filter((x) => x.id !== c.id));
                      }
                    : undefined
                }
              />
            ))}
          </div>
        )}

        {staffUploadAllowed && (
          <div className="ck-link-row">
            <input
              className="ck-input"
              type="url"
              inputMode="url"
              value={linkDraft}
              onChange={(e) => setLinkDraft(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              aria-label="영상 링크"
            />
            <input
              className="ck-input is-short"
              type="text"
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="제목 (선택)"
              aria-label="영상 제목"
            />
            <button type="button" className="ck-add" onClick={addLink}>
              링크 담기
            </button>
          </div>
        )}

        <p className="ck-storage-note">
          {variant === "staff"
            ? "시안 모드라 지금 쓰는 기기 브라우저에만 저장됩니다. 구글 시트·드라이브 연동 뒤에는 학원 계정에 쌓입니다."
            : "지금은 이 기기 브라우저에 담긴 기록을 보고 있습니다."}
        </p>
      </div>
    </section>
  );
}

/* ───────────── 수강생 일기 사진 (강사 화면에서 보기) ───────────── */

export function DiaryPhotoStrip({ photos, onDelete }: { photos: Photo[]; onDelete?: (id: string) => void }) {
  if (photos.length === 0) return null;
  return (
    <div className="ck-diary-photos">
      <span className="ck-compare-label">수강생이 올린 일기 사진 {photos.length}장</span>
      <PhotoGrid photos={photos} label="수강생 일기 사진" onDelete={onDelete} />
    </div>
  );
}

/* ───────────── 셀프 체크 요약 (강사 화면) ───────────── */

export function SelfCheckSummary({ id }: { id: string }) {
  const self = useSelfCheck(id);
  const rows = AREAS.map((area) => ({ area, level: self.value[area.id] ?? null })).filter((r) => r.level);
  const hard = rows.filter((r) => r.level === "focus" || r.level === "wobbly");

  return (
    <div className="ck-self-summary">
      <span className="ck-compare-label">
        본인이 누른 값 <small>{self.isSample ? "샘플" : "수강생 화면에서"}</small>
      </span>
      {rows.length === 0 ? (
        <p className="ck-empty">아직 스스로 체크한 영역이 없습니다.</p>
      ) : (
        <ul>
          {hard.map(({ area, level }) => (
            <li key={area.id}>
              <span className={`ck-dot is-${level}`} aria-hidden="true" />
              {area.name}
              <span className={`ck-chip is-${level}`}>{levelLabel(level)}</span>
            </li>
          ))}
          {hard.length === 0 && <li className="ck-empty">스스로는 모두 안정적이라고 봤습니다.</li>}
        </ul>
      )}
    </div>
  );
}
