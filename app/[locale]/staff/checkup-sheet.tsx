"use client";

/* ============================================================
   /staff · /student 공용 — 심플 성장 기록 조각

   · AreaChecks  : 4대 항목(축·아브라소·피구라·뮤지컬리티) 3상태 + 한 줄 메모
   · ThreeWay    : 3갈래 진단 — ✨ 반짝였던 순간 · 🌿 몸에 스며든 변화 · 🌷 다음 달 기대
   · BeforeAfter : 한 달에 한 번 10초 영상 두 편(파일 또는 링크)을 나란히
   · DemoVideo   : 유튜브 시연영상 (원장님이 넣고, 수강생이 본다)
   · ThanksBox   : 수강생이 보내는 감사카드 (정모 추첨)
   · ThanksBoard : 강사가 보는 정모 추첨 감사카드 모음
   ============================================================ */

import { useEffect, useState } from "react";
import {
  AREAS,
  LEVELS,
  THREE_WAY,
  fileSize,
  getBaClip,
  levelLabel,
  monthLabel,
  normalizeLink,
  putBaClip,
  removeBaClip,
  stamp,
  useBa,
  useCheckup,
  useDemo,
  useSelfCheck,
  useThanks,
  youtubeId,
  type BaEntry,
  type BaSlot,
  type BaState,
  type Demo,
  type Level,
  type SavedCheckup,
  type ThankTarget,
} from "./checkup-core";

type Variant = "staff" | "student";

const EMPTY_MARK = { level: null as Level | null, memo: "" };

/* ───────────── 4대 항목 ───────────── */

export function AreaChecks({ id, variant }: { id: string; variant: Variant }) {
  const { value, isSample, save } = useCheckup(id);
  const self = useSelfCheck(id);

  const write = (patch: Partial<SavedCheckup>) => save({ ...value, ...patch });

  const setItem = (areaId: string, patch: Partial<{ level: Level | null; memo: string }>) => {
    const current = value.items[areaId] ?? EMPTY_MARK;
    write({ items: { ...value.items, [areaId]: { ...current, ...patch } } });
  };

  const seen = AREAS.filter((a) => value.items[a.id]?.level).length;

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>4대 항목</h3>
          <p>
            {monthLabel(value.month)} · {seen}/4 기록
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

      <ul className="ck-areas">
        {AREAS.map((area) => {
          const mark = value.items[area.id] ?? EMPTY_MARK;
          const own = self.value[area.id] ?? null;
          return (
            <li key={area.id} className={`ck-area${variant === "student" ? " is-student" : ""}`}>
              <div className="ck-area-name">
                <b>{area.name}</b>
                <span>{area.base}</span>
              </div>

              {variant === "staff" ? (
                <>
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
                    placeholder="한 줄 메모 (수강생 화면에 그대로 보여요)"
                    aria-label={`${area.name} 메모`}
                  />
                </>
              ) : (
                <div className="ck-student-body">
                  <div className="ck-student-row">
                    <span className={`ck-chip is-${mark.level ?? "none"}`}>{levelLabel(mark.level)}</span>
                    {mark.memo && <p className="ck-note">“{mark.memo}”</p>}
                  </div>
                  <div className="ck-self-row">
                    <span className="ck-self-label">내가 느끼기엔</span>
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
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ───────────── 3갈래 진단 ───────────── */

export function ThreeWay({ id, variant }: { id: string; variant: Variant }) {
  const { value, isSample, save } = useCheckup(id);

  const write = (patch: Partial<SavedCheckup>) => save({ ...value, ...patch });

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>3갈래 진단</h3>
          <p>
            {variant === "staff"
              ? "오늘 빛난 순간, 한 달 사이 달라진 몸, 다음에 같이 기대할 것 — 세 줄이면 충분합니다."
              : "원장님이 이번 달 우리 수업에서 본 것을 세 갈래로 적어 두었어요."}
          </p>
        </div>
        {variant === "staff" && (
          <span className="ck-save-note">
            {isSample ? "샘플" : value.savedAt ? `${value.savedAt} 자동 저장` : "자동 저장"}
          </span>
        )}
      </header>

      <div className="ck-three">
        {THREE_WAY.map((t) => (
          <article key={t.key} className={`ck-three-card is-${t.key}`}>
            <div className="ck-three-head">
              <span className="ck-three-emoji" aria-hidden="true">
                {t.emoji}
              </span>
              <div>
                <b>{t.title}</b>
                <small>{t.sub}</small>
              </div>
            </div>
            {variant === "staff" ? (
              <textarea
                className="ck-textarea"
                rows={3}
                value={value[t.key]}
                onChange={(e) => write({ [t.key]: e.target.value } as Partial<SavedCheckup>)}
                placeholder={t.placeholder}
                aria-label={t.title}
              />
            ) : value[t.key] ? (
              <p className="ck-three-text">{value[t.key]}</p>
            ) : (
              <p className="ck-three-text is-empty">원장님이 적어 주시면 여기에 남아요.</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Before / After 10초 영상 ───────────── */

function StoredClip({ id, slot, onRemove }: { id: string; slot: BaSlot; onRemove?: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    let made: string | null = null;
    void (async () => {
      try {
        const blob = await getBaClip(id, slot);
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
  }, [id, slot]);

  return (
    <div className="ck-video-box">
      {url ? (
        <video src={url} controls playsInline preload="metadata" />
      ) : (
        <p className="ck-video-wait">
          {failed ? "이 기기에서는 영상을 찾지 못했어요." : "영상을 불러오는 중…"}
        </p>
      )}
      {onRemove && (
        <button type="button" className="ck-video-del" onClick={onRemove}>
          지우기
        </button>
      )}
    </div>
  );
}

function LinkVideo({ url }: { url: string }) {
  const [play, setPlay] = useState(false);
  const yt = youtubeId(url);

  if (yt && play) {
    return (
      <div className="ck-video-box is-playing">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
          title="Before After 영상"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (yt) {
    return (
      <button type="button" className="ck-video-box ck-video-thumb" onClick={() => setPlay(true)}>
        <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" loading="lazy" />
        <span className="ck-video-play" aria-hidden="true">
          ▶
        </span>
      </button>
    );
  }

  return (
    <div className="ck-video-box">
      <video src={url} controls playsInline preload="metadata" />
    </div>
  );
}

function BaSlotView({
  id,
  slot,
  label,
  entry,
  variant,
  onChange,
  onClear,
}: {
  id: string;
  slot: BaSlot;
  label: string;
  entry: BaEntry;
  variant: Variant;
  onChange: (patch: Partial<BaEntry>) => void;
  onClear: () => void;
}) {
  const [draft, setDraft] = useState(entry.url);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setNotice("");
    try {
      await putBaClip(id, slot, file);
      onChange({ url: "", name: file.name || "10초 영상", size: file.size, at: stamp() });
      setDraft("");
    } catch {
      setNotice("이 브라우저에서는 저장이 막혀 있어요. 링크로 넣어 주세요.");
    }
    setBusy(false);
  };

  const addLink = () => {
    const url = normalizeLink(draft);
    if (!url) {
      setNotice("주소를 다시 확인해 주세요.");
      return;
    }
    onChange({ url, name: "", size: 0, at: stamp() });
    setNotice("");
  };

  const filled = Boolean(entry.url || entry.name);

  return (
    <div className="ck-ba-col">
      <span className="ck-ba-label">{label}</span>

      {entry.name && !entry.url ? (
        <StoredClip
          id={id}
          slot={slot}
          onRemove={
            variant === "staff"
              ? () => void removeBaClip(id, slot).then(onClear)
              : undefined
          }
        />
      ) : entry.url ? (
        <div className="ck-ba-link">
          <LinkVideo url={entry.url} />
          {variant === "staff" && (
            <button type="button" className="ck-video-del" onClick={onClear}>
              지우기
            </button>
          )}
        </div>
      ) : (
        <div className="ck-ba-empty">
          <span aria-hidden="true">🎬</span>
          <p>10초 영상이 아직 없어요</p>
        </div>
      )}

      {entry.at && (
        <p className="ck-ba-meta">
          {entry.at} · {entry.name ? fileSize(entry.size) || "영상" : "링크"}
        </p>
      )}

      {variant === "staff" && (
        <div className="ck-ba-tools">
          <label className="ck-file">
            <input type="file" accept="video/*" onChange={(e) => void upload(e.target.files?.[0])} />
            <span>{busy ? "담는 중…" : filled ? "다른 영상으로 바꾸기" : "10초 영상 올리기"}</span>
          </label>
          <div className="ck-link-row">
            <input
              className="ck-input"
              type="url"
              inputMode="url"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="유튜브·영상 링크 붙여넣기"
              aria-label={`${label} 영상 링크`}
            />
            <button type="button" className="ck-add" onClick={addLink}>
              링크
            </button>
          </div>
          {notice && <p className="ck-notice">{notice}</p>}
        </div>
      )}
    </div>
  );
}

export function BeforeAfter({ id, variant }: { id: string; variant: Variant }) {
  const { value, save } = useBa(id);

  const setSlot = (slot: BaSlot, patch: Partial<BaEntry>) =>
    save({ ...value, [slot]: { ...value[slot], ...patch } } as BaState);

  const clearSlot = (slot: BaSlot) => save({ ...value, [slot]: { url: "", name: "", size: 0, at: "" } });

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>Before &amp; After</h3>
          <p>한 달에 한 번, 10초 영상으로 남겨요. 두 편을 나란히 두고 보면 달라진 게 보입니다.</p>
        </div>
      </header>

      <div className="ck-ba">
        <BaSlotView
          id={id}
          slot="before"
          label="Before · 지난 달"
          entry={value.before}
          variant={variant}
          onChange={(patch) => setSlot("before", patch)}
          onClear={() => clearSlot("before")}
        />
        <BaSlotView
          id={id}
          slot="after"
          label="After · 이번 달"
          entry={value.after}
          variant={variant}
          onChange={(patch) => setSlot("after", patch)}
          onClear={() => clearSlot("after")}
        />
      </div>

      {variant === "staff" ? (
        <input
          className="ck-memo is-wide"
          type="text"
          value={value.note}
          onChange={(e) => save({ ...value, note: e.target.value })}
          placeholder="두 영상의 차이를 한 줄로 (예: 어깨가 올라간 걸음 → 힘을 뺀 같은 걸음)"
          aria-label="Before After 메모"
        />
      ) : (
        value.note && <p className="ck-note is-center">“{value.note}”</p>
      )}
    </section>
  );
}

/* ───────────── 유튜브 시연영상 ───────────── */

const CHANNEL_URL = "https://www.youtube.com/@seoultango";

function DemoCard({ demo }: { demo: Demo }) {
  const [play, setPlay] = useState(false);
  const yt = youtubeId(demo.url);
  const title = demo.title.trim() || "엘땅고 시연영상";
  const caption =
    demo.caption ||
    (demo.url ? "" : "원장님이 시연영상을 올리면 이 자리에서 바로 재생됩니다.");

  if (yt && play) {
    return (
      <div className="ck-demo-player">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (yt) {
    return (
      <button type="button" className="ck-demo-card" onClick={() => setPlay(true)}>
        <span className="ck-demo-thumb">
          <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt={`${title} 썸네일`} loading="lazy" />
          <span className="ck-demo-play" aria-hidden="true">
            ▶
          </span>
        </span>
        <span className="ck-demo-body">
          <small>유튜브 시연영상</small>
          <b>{title}</b>
          {caption && <span className="ck-demo-caption">{caption}</span>}
          <span className="ck-demo-link">눌러서 바로 재생 ↗</span>
        </span>
      </button>
    );
  }

  if (demo.url) {
    return (
      <a className="ck-demo-card is-link" href={demo.url} target="_blank" rel="noopener noreferrer">
        <span className="ck-demo-empty-icon" aria-hidden="true">
          ▶
        </span>
        <span className="ck-demo-body">
          <small>유튜브 시연영상</small>
          <b>{title}</b>
          {caption && <span className="ck-demo-caption">{caption}</span>}
          <span className="ck-demo-link">유튜브에서 보기 ↗</span>
        </span>
      </a>
    );
  }

  return (
    <a className="ck-demo-card is-empty" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
      <span className="ck-demo-empty-icon" aria-hidden="true">
        ▶
      </span>
      <span className="ck-demo-body">
        <small>유튜브 시연영상</small>
        <b>{demo.title.trim() || "엘땅고 유튜브 채널"}</b>
        {caption && <span className="ck-demo-caption">{caption}</span>}
        <span className="ck-demo-link">유튜브에서 보기 ↗</span>
      </span>
    </a>
  );
}

export function DemoVideo({ variant }: { variant: Variant }) {
  const { value, save } = useDemo();
  const [draft, setDraft] = useState<Demo | null>(null);
  const form = draft ?? value;
  const [flash, setFlash] = useState(false);

  const field = (patch: Partial<Demo>) => {
    setDraft({ ...form, ...patch });
    setFlash(false);
  };

  const submit = () => {
    const url = normalizeLink(form.url);
    save({
      url: url || (form.title.trim() ? CHANNEL_URL : ""),
      title: form.title.trim(),
      caption: form.caption.trim(),
    });
    setDraft(null);
    setFlash(true);
  };

  if (variant === "student") {
    return (
      <section className="ck-card">
        <header className="ck-head">
          <div>
            <h3>유튜브 시연영상</h3>
            <p>원장님이 직접 보여 주는 탱고 시연 — 글로는 안 잡히는 감각을 영상으로.</p>
          </div>
        </header>
        <DemoCard demo={value} />
      </section>
    );
  }

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>유튜브 시연영상</h3>
          <p>링크를 넣으면 수강생 화면에 썸네일 카드로 바로 보입니다. 비워 두면 엘땅고 채널로 연결돼요.</p>
        </div>
        {flash && <span className="ck-save-note">수강생 화면에 반영됨 ✓</span>}
      </header>

      <div className="ck-demo-form">
        <input
          className="ck-input"
          type="url"
          inputMode="url"
          value={form.url}
          onChange={(e) => field({ url: e.target.value })}
          placeholder="https://www.youtube.com/watch?v=..."
          aria-label="유튜브 시연영상 링크"
        />
        <input
          className="ck-input"
          type="text"
          value={form.title}
          onChange={(e) => field({ title: e.target.value })}
          placeholder="제목 (예: 처음 배우는 탱고, 걷기부터)"
          aria-label="유튜브 시연영상 제목"
        />
        <input
          className="ck-input"
          type="text"
          value={form.caption}
          onChange={(e) => field({ caption: e.target.value })}
          placeholder="짧은 설명 (선택)"
          aria-label="유튜브 시연영상 설명"
        />
        <button type="button" className="ck-add is-wide" onClick={submit}>
          수강생 화면에 연결
        </button>
      </div>

      <DemoCard demo={form} />
    </section>
  );
}

/* ───────────── 감사카드 (정모 추첨) ───────────── */

const TARGETS: ThankTarget[] = ["선배", "동기", "강사"];

export function ThanksBox({ from }: { from: string }) {
  const { value, add, remove } = useThanks();
  const [target, setTarget] = useState<ThankTarget>("선배");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const mine = value.filter((c) => c.from === from);

  const send = () => {
    if (!name.trim() || !message.trim()) return;
    add({ from, target, toName: name.trim(), message: message.trim() });
    setName("");
    setMessage("");
    setSent(true);
  };

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>💌 이번 달 감사카드</h3>
          <p>
            이번 달 나의 성장을 도와준 선배, 동기, 강사님께 감사카드를 보내면 정모 때 추첨으로 선물을
            드립니다.
          </p>
        </div>
      </header>

      <div className="ck-thanks-form">
        <div className="ck-seg is-small" role="group" aria-label="감사카드 대상">
          {TARGETS.map((t) => (
            <button
              key={t}
              type="button"
              className={`ck-seg-btn is-plain${target === t ? " is-on" : ""}`}
              aria-pressed={target === t}
              onClick={() => setTarget(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <input
          className="ck-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름 (예: 태봉 쌤, 로니 님)"
          aria-label="감사카드 받는 분 이름"
        />
        <textarea
          className="ck-textarea"
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="고마웠던 한 마디 (예: 돌 때 중심 잡는 법, 덕분에 처음으로 됐어요!)"
          aria-label="감사카드 내용"
        />
        <div className="ck-thanks-foot">
          <button
            type="button"
            className="ck-add"
            onClick={send}
            disabled={!name.trim() || !message.trim()}
          >
            감사카드 보내기
          </button>
          {sent && <span className="ck-saved">정모 선물 추첨 응모 완료 🎁</span>}
        </div>
      </div>

      {mine.length > 0 && (
        <div className="ck-thanks-mine">
          <p className="ck-sub-title">내가 보낸 카드 {mine.length}장</p>
          <ul className="ck-thanks-list">
            {mine.map((c) => (
              <li key={c.id} className="ck-thanks-card">
                <div className="ck-thanks-card-head">
                  <span className="ck-thanks-target">{c.target}</span>
                  <b>{c.toName}</b>
                  <small>{c.at}</small>
                  <button
                    type="button"
                    className="ck-thanks-del"
                    onClick={() => remove(c.id)}
                    aria-label={`${c.toName} 님에게 보낸 카드 지우기`}
                  >
                    지우기
                  </button>
                </div>
                <p>{c.message}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function ThanksBoard() {
  const { value } = useThanks();

  return (
    <section className="ck-card">
      <header className="ck-head">
        <div>
          <h3>💌 정모 추첨 감사카드</h3>
          <p>
            수강생이 보낸 감사카드 전체입니다. 정모에서 이 명단으로 추첨해 선물을 드리면 됩니다.
          </p>
        </div>
        <span className="ck-count">{value.length}장</span>
      </header>

      {value.length === 0 ? (
        <p className="ck-empty">아직 도착한 감사카드가 없습니다. 수강생 화면에서 보낸 카드가 여기에 모입니다.</p>
      ) : (
        <ul className="ck-thanks-list">
          {value.map((c) => (
            <li key={c.id} className="ck-thanks-card">
              <div className="ck-thanks-card-head">
                <span className="ck-from">{c.from}</span>
                <span className="ck-thanks-target">{c.target}</span>
                <b>{c.toName}</b>
                <small>{c.at}</small>
              </div>
              <p>{c.message}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
