"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CLASSES, DAYS, memoLabel } from "@/lib/wellness";

/**
 * /wellness-admin — 강사용 웰니스 신청자 명단 · 출석부 (2026-12-22 신설).
 *
 * 원장님 지시(2026-12-22):
 *  · 비밀번호 없음 — 링크를 열면 바로 명단·출석부가 보인다(화면은 noindex, nofollow).
 *  · 탭 2개만: ① 신청자 명단 ② 출석부.
 *  · 명단: 시트 실시간 조회 · 전체/대기/입금확인 요약 · 대기 ↔ 입금확인 원터치 토글 ·
 *          입금확인 카드에는 「안내문자 복사」(+ 문구 보기) · 메모 저장 · 전화번호 복사(tel: 없음).
 *  · 출석부: 날짜 선택(기본 오늘) · 월·수·목 10과목 필터 · 입금확인 신청자만 기본 표시(대기 포함 토글) ·
 *          학생별 출석 / 결석 원터치 저장(다시 누르면 기록 지움).
 *
 * 데이터는 모두 /api/wellness-admin → Apps Script → 「엘땅고 웰니스 신청자 명단」 시트.
 * 이 파일은 새 라우트 전용으로만 쓰고, 기존 /wellness · /staff 파일은 건드리지 않는다.
 */

type Applicant = {
  row: number;
  appliedAt: string;
  name: string;
  phone: string;
  gender: string;
  classes: string;
  plan: string;
  source: string;
  status: string;
  memo: string;
};

type Attendance = {
  row: number;
  date: string;
  className: string;
  name: string;
  phone: string;
  status: string;
  recordedAt: string;
  memo: string;
};

type ListResponse = {
  ok?: boolean;
  applicants?: Applicant[];
  attendance?: Attendance[];
  fetchedAt?: string;
  message?: string;
};


/** 신청일시 "2026-12-22 12:28:07" → "12.22 12:28" */
function shortDate(value: string): string {
  const m = (value || "").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return m ? `${m[2]}.${m[3]} ${m[4]}:${m[5]}` : value || "";
}

/** 오늘 날짜를 한국 시간 기준 YYYY-MM-DD 로. */
function todaySeoul(): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    if (/^\d{4}-\d{2}-\d{2}$/.test(parts)) return parts;
  } catch {
    /* 아래 기본값으로 */
  }
  return new Date().toISOString().slice(0, 10);
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function dateLabel(value: string): string {
  const m = (value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return value;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return `${Number(m[1])}년 ${Number(m[2])}월 ${Number(m[3])}일 ${WEEKDAYS[d.getDay()]}요일`;
}

function isWait(status: string): boolean {
  return (status || "대기").trim() === "대기";
}

/** 수강권 문구에서 괄호 안 가격표를 덜어낸 짧은 이름 — 안내문자에 넣는다. */
function shortPlan(plan: string): string {
  const raw = (plan || "").trim();
  const base = raw.replace(/\s*\([^)]*\)\s*$/, "").trim();
  return base || raw || "웰니스 수업";
}

/**
 * 입금 확인 후 보내는 안내문자 — 원장님 직접 확정 문구(2026-12-22 15:35).
 * 문구는 토씨 하나 바꾸지 않고 그대로 쓰고, {이름}·{신청수업}만 신청자 데이터로 치환한다.
 */
function buildSms(a: Applicant): string {
  const name = (a.name || "").trim() || "선생님";
  const classes = (a.classes || "").trim() || "웰니스 수업";
  return [
    `[엘땅고 강남본점] ${name} 님, 입금 확인 및 등록 완료됐어요!`,
    "1월 4일 첫 수업때 뵐게요~",
    "",
    `📍수업: ${classes}`,
    "",
    "👠준비물:",
    "- 갈아신고 들어갈 바닥이 매끄러운 실내용 운동화",
    "- 움직임이 편한 복장",
    "- 낯선 문을 열고 들어올 용기",
    "- 서로 존중하는 매너",
    "",
    "📮위치: 서울 서초구 주흥길 12 2층 (신논현역 도보 4분)",
    "https://map.naver.com/p/entry/place/20526245",
    "🚘주차안내 -언구비공영주차장 (1시간 1800원)",
  ].join("\n");
}

function phoneDigits(phone: string): string {
  return (phone || "").replace(/\D/g, "");
}

/** https 가 아니거나 클립보드 권한이 막힌 브라우저를 위한 예비 복사. */
function copyFallback(text: string): boolean {
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.top = "-1000px";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback */
  }
  return copyFallback(text);
}

/** 출석부 한 줄을 찾는 키 — 날짜 · 과목 · 전화번호(없으면 이름). */
function attendanceKey(date: string, className: string, name: string, phone: string): string {
  const digits = phoneDigits(phone);
  return `${date}|${className}|${digits || name.trim()}`;
}

const CLASS_META = CLASSES.map((c) => {
  const label = memoLabel(c);
  const parts = label.split(" ");
  return {
    id: c.id,
    label,
    when: parts.slice(0, 2).join(" "),
    name: parts.slice(2).join(" "),
    day: DAYS.find((d) => d.key === c.day)?.short ?? "",
    dayKey: c.day,
  };
});

/**
 * 출석부 과목 버튼 2열 배열 — 원장님 지시(2026-12-22): "월 목 왼쪽으로 수 오른쪽 정렬".
 *  · 왼쪽 열(월 · 목): 월 5과목(시간순) + 목 1과목 = 6칸
 *  · 오른쪽 열(수): 수 4과목(시간순) = 4칸
 * 과목 순서는 CLASSES 배열 순서를 그대로 따른다.
 */
const ATT_COLUMNS: { key: string; label: string; dayKeys: string[] }[] = [
  { key: "mon-thu", label: "월 · 목", dayKeys: ["MON", "THU"] },
  { key: "wed", label: "수", dayKeys: ["WED"] },
];

export function WellnessAdminClient() {
  const [tab, setTab] = useState<"list" | "attendance">("list");
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // 신청자 명단
  const [statusBusy, setStatusBusy] = useState<number | null>(null);
  const [memoDraft, setMemoDraft] = useState<Record<number, string>>({});
  const [memoState, setMemoState] = useState<Record<number, "saving" | "saved" | "error" | undefined>>({});
  const [copiedSms, setCopiedSms] = useState<number | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<number | null>(null);
  const [openSms, setOpenSms] = useState<Record<number, boolean>>({});

  // 출석부
  const [date, setDate] = useState<string>(() => todaySeoul());
  const [selectedClass, setSelectedClass] = useState<string>(CLASSES[0]?.id ?? "");
  const [includeWait, setIncludeWait] = useState(false);
  const [attBusy, setAttBusy] = useState<string | null>(null);

  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const fetchList = useCallback(async (): Promise<ListResponse> => {
    const res = await fetch("/api/wellness-admin", { cache: "no-store" });
    const data = (await res.json().catch(() => ({}))) as ListResponse;
    if (!res.ok || !data.ok) throw new Error(data.message || "FAILED");
    return data;
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchList();
      setApplicants(Array.isArray(data.applicants) ? data.applicants : []);
      setAttendance(Array.isArray(data.attendance) ? data.attendance : []);
    } catch {
      setError("명단을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  }, [fetchList]);

  useEffect(() => {
    let alive = true;
    fetchList()
      .then((data) => {
        if (!alive) return;
        setApplicants(Array.isArray(data.applicants) ? data.applicants : []);
        setAttendance(Array.isArray(data.attendance) ? data.attendance : []);
        setError("");
      })
      .catch(() => {
        if (alive) setError("명단을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [fetchList]);

  // 다른 화면에 갔다가 돌아오면 최신 시트 내용으로 조용히 새로고침.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [load]);

  const flashNotice = useCallback((message: string) => {
    setNotice(message);
    const t = window.setTimeout(() => setNotice(""), 2600);
    timers.current.push(t);
  }, []);

  const counts = useMemo(() => {
    const wait = applicants.filter((a) => isWait(a.status)).length;
    return { total: applicants.length, wait, confirm: applicants.length - wait };
  }, [applicants]);

  /* ─────────── 신청자 명단 동작 ─────────── */

  async function toggleStatus(a: Applicant) {
    if (statusBusy !== null) return;
    const next = isWait(a.status) ? "입금확인" : "대기";
    setStatusBusy(a.row);
    setError("");
    try {
      const res = await fetch("/api/wellness-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "updateStatus", row: a.row, status: next }),
      });
      const data = (await res.json().catch(() => ({}))) as ListResponse;
      if (!res.ok || !data.ok) throw new Error(data.message || "FAILED");
      if (Array.isArray(data.applicants)) setApplicants(data.applicants);
      flashNotice(`${a.name} 님 상태를 '${next}'(으)로 바꿨어요.`);
    } catch {
      setError("상태를 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setStatusBusy(null);
    }
  }

  async function saveMemo(a: Applicant) {
    const value = (memoDraft[a.row] ?? a.memo ?? "").trim();
    setMemoState((prev) => ({ ...prev, [a.row]: "saving" }));
    try {
      const res = await fetch("/api/wellness-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "updateMemo", row: a.row, memo: value }),
      });
      const data = (await res.json().catch(() => ({}))) as ListResponse;
      if (!res.ok || !data.ok) throw new Error(data.message || "FAILED");
      if (Array.isArray(data.applicants)) setApplicants(data.applicants);
      setMemoDraft((prev) => {
        const next = { ...prev };
        delete next[a.row];
        return next;
      });
      setMemoState((prev) => ({ ...prev, [a.row]: "saved" }));
      const t = window.setTimeout(
        () => setMemoState((prev) => ({ ...prev, [a.row]: undefined })),
        1800,
      );
      timers.current.push(t);
    } catch {
      setMemoState((prev) => ({ ...prev, [a.row]: "error" }));
      setError("메모를 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    }
  }

  async function copyPhone(a: Applicant) {
    const ok = await copyText(a.phone);
    if (!ok) {
      flashNotice("복사가 막혀 있어요. 전화번호를 길게 눌러 복사해 주세요.");
      return;
    }
    setCopiedPhone(a.row);
    const t = window.setTimeout(() => setCopiedPhone((v) => (v === a.row ? null : v)), 2000);
    timers.current.push(t);
  }

  async function copySms(a: Applicant) {
    const ok = await copyText(buildSms(a));
    if (!ok) {
      flashNotice("복사가 막혀 있어요. '문구 보기'의 내용을 길게 눌러 복사해 주세요.");
      return;
    }
    setCopiedSms(a.row);
    const t = window.setTimeout(() => setCopiedSms((v) => (v === a.row ? null : v)), 2200);
    timers.current.push(t);
  }

  /* ─────────── 출석부 동작 ─────────── */

  const selectedMeta = CLASS_META.find((c) => c.id === selectedClass) ?? CLASS_META[0];

  const attendanceMap = useMemo(() => {
    const map = new Map<string, Attendance>();
    attendance.forEach((r) => {
      map.set(attendanceKey(r.date, r.className, r.name, r.phone), r);
    });
    return map;
  }, [attendance]);

  const students = useMemo(() => {
    if (!selectedMeta) return [];
    return applicants.filter((a) => {
      const list = (a.classes || "")
        .split(/\s*,\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      const match = list.includes(selectedMeta.label) || (a.classes || "").includes(selectedMeta.label);
      if (!match) return false;
      return includeWait ? true : !isWait(a.status);
    });
  }, [applicants, selectedMeta, includeWait]);

  const attendanceSummary = useMemo(() => {
    if (!selectedMeta) return { present: 0, absent: 0 };
    let present = 0;
    let absent = 0;
    students.forEach((a) => {
      const rec = attendanceMap.get(attendanceKey(date, selectedMeta.label, a.name, a.phone));
      if (rec?.status === "출석" || rec?.status === "지각") present += 1;
      else if (rec?.status === "결석") absent += 1;
    });
    return { present, absent };
  }, [attendanceMap, date, selectedMeta, students]);

  async function markAttendance(a: Applicant, status: "출석" | "결석") {
    if (!selectedMeta) return;
    const key = attendanceKey(date, selectedMeta.label, a.name, a.phone);
    if (attBusy) return;
    const current = attendanceMap.get(key)?.status ?? "";
    const next = current === status ? "" : status;

    setAttBusy(key);
    setError("");
    try {
      const res = await fetch("/api/wellness-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "saveAttendance",
          date,
          className: selectedMeta.label,
          name: a.name,
          phone: a.phone,
          status: next,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as ListResponse;
      if (!res.ok || !data.ok) throw new Error(data.message || "FAILED");
      if (Array.isArray(data.attendance)) setAttendance(data.attendance);
      if (next === "") flashNotice(`${a.name} 님 ${dateLabel(date)} ${status} 기록을 지웠어요.`);
    } catch {
      setError("출석을 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setAttBusy(null);
    }
  }

  /* ─────────── 화면 ─────────── */

  return (
    <div className="wa">
      <header className="wa-head">
        <div className="wa-lead">
          <div>
            <p className="wa-eyebrow">EL TANGO · STAFF</p>
            <h1 className="wa-title">웰니스 강사용 관리</h1>
            <p className="wa-sub">신청자 명단과 출석부 · 구글 시트와 바로 연결돼요</p>
          </div>
          <button
            type="button"
            className="wa-refresh"
            onClick={() => void load()}
            disabled={loading}
            aria-label="새로고침"
          >
            ↻
          </button>
        </div>

        <nav className="wa-tabs" aria-label="관리 화면 탭">
          <button
            type="button"
            className={`wa-tab ${tab === "list" ? "is-on" : ""}`}
            onClick={() => setTab("list")}
            aria-pressed={tab === "list"}
          >
            신청자 명단 <em>{counts.total}</em>
          </button>
          <button
            type="button"
            className={`wa-tab ${tab === "attendance" ? "is-on" : ""}`}
            onClick={() => setTab("attendance")}
            aria-pressed={tab === "attendance"}
          >
            출석부
          </button>
        </nav>
      </header>

      <main className="wa-main">
        {notice && (
          <p className="wa-toast" role="status" aria-live="polite">
            {notice}
          </p>
        )}
        {error && (
          <div className="wa-banner" role="alert">
            <span>{error}</span>
            <button type="button" className="wa-banner-btn" onClick={() => void load()}>
              다시 시도
            </button>
          </div>
        )}

        {tab === "list" ? (
          <>
            <div className="wa-sum" aria-label="신청 현황 요약">
              <div className="wa-sum-card">
                <span className="wa-sum-k">전체</span>
                <span className="wa-sum-v">
                  {counts.total}
                  <small>명</small>
                </span>
              </div>
              <div className="wa-sum-card">
                <span className="wa-sum-k">대기</span>
                <span className="wa-sum-v">
                  {counts.wait}
                  <small>명</small>
                </span>
              </div>
              <div className="wa-sum-card">
                <span className="wa-sum-k">입금확인</span>
                <span className="wa-sum-v">
                  {counts.confirm}
                  <small>명</small>
                </span>
              </div>
            </div>

            {loading && applicants.length === 0 ? (
              <div className="wa-state">명단을 불러오는 중…</div>
            ) : applicants.length === 0 ? (
              <div className="wa-state">아직 웰니스 신청자가 없어요.</div>
            ) : (
              <ul className="wa-list">
                {applicants.map((a) => {
                  const confirmed = !isWait(a.status);
                  const sms = buildSms(a);
                  const memoValue = memoDraft[a.row] ?? a.memo ?? "";
                  const mState = memoState[a.row];
                  return (
                    <li className="wa-card" key={a.row}>
                      <div className="wa-card-top">
                        <span className="wa-name">{a.name}</span>
                        {a.gender && <span className="wa-gender">{a.gender}</span>}
                        <span className={`wa-badge ${confirmed ? "wa-badge--confirm" : "wa-badge--wait"}`}>
                          {confirmed ? "입금확인" : "대기"}
                        </span>
                      </div>

                      {a.phone && (
                        <div className="wa-phone-row">
                          <span className="wa-phone">{a.phone}</span>
                          <button
                            type="button"
                            className={`wa-mini ${copiedPhone === a.row ? "is-copied" : ""}`}
                            onClick={() => void copyPhone(a)}
                          >
                            {copiedPhone === a.row ? "복사됐어요" : "번호 복사"}
                          </button>
                        </div>
                      )}

                      <div className="wa-meta">
                        <div>
                          <span className="wa-k">신청 수업</span>
                          <div className="wa-classes">
                            {(a.classes
                              ? a.classes.split(/\s*,\s*/).filter(Boolean)
                              : ["수업 미표기"]
                            ).map((c) => (
                              <span className="wa-class-chip" key={c}>
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="wa-k">수강권</span>
                          <p className="wa-plan">{a.plan || "미표기"}</p>
                        </div>
                      </div>

                      <p className="wa-from">
                        {a.appliedAt && <span>신청 {shortDate(a.appliedAt)}</span>}
                        {a.source && <span>유입 {a.source}</span>}
                      </p>

                      <div className="wa-toggle" role="group" aria-label="입금 확인 상태">
                        <button
                          type="button"
                          className={`wa-toggle-btn ${!confirmed ? "is-on" : ""}`}
                          data-status="대기"
                          disabled={statusBusy === a.row}
                          onClick={() => {
                            if (!confirmed) return;
                            void toggleStatus(a);
                          }}
                        >
                          대기
                        </button>
                        <button
                          type="button"
                          className={`wa-toggle-btn ${confirmed ? "is-on" : ""}`}
                          data-status="입금확인"
                          disabled={statusBusy === a.row}
                          onClick={() => {
                            if (confirmed) return;
                            void toggleStatus(a);
                          }}
                        >
                          입금확인
                        </button>
                      </div>

                      <div className="wa-memo">
                        <input
                          type="text"
                          className="wa-memo-input"
                          value={memoValue}
                          onChange={(e) =>
                            setMemoDraft((prev) => ({ ...prev, [a.row]: e.target.value }))
                          }
                          placeholder="메모 (강사용)"
                          maxLength={300}
                          aria-label={`${a.name} 님 메모`}
                        />
                        <button
                          type="button"
                          className="wa-memo-save"
                          onClick={() => void saveMemo(a)}
                          disabled={mState === "saving"}
                        >
                          {mState === "saving"
                            ? "저장 중…"
                            : mState === "saved"
                              ? "저장됨"
                              : mState === "error"
                                ? "다시 저장"
                                : "메모 저장"}
                        </button>
                      </div>

                      {confirmed && (
                        <div className="wa-sms">
                          <button
                            type="button"
                            className={`wa-sms-copy ${copiedSms === a.row ? "is-copied" : ""}`}
                            onClick={() => void copySms(a)}
                          >
                            {copiedSms === a.row ? "복사됐어요 ✓" : "안내문자 복사"}
                          </button>
                          <button
                            type="button"
                            className="wa-sms-view"
                            aria-expanded={!!openSms[a.row]}
                            onClick={() =>
                              setOpenSms((prev) => ({ ...prev, [a.row]: !prev[a.row] }))
                            }
                          >
                            {openSms[a.row] ? "문구 접기" : "문구 보기"}
                          </button>
                          {openSms[a.row] && <p className="wa-sms-text">{sms}</p>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        ) : (
          <>
            <section className="wa-att-card" aria-labelledby="wa-date-label">
              <div className="wa-date-row">
                <label className="wa-date-label" htmlFor="wa-date" id="wa-date-label">
                  날짜
                </label>
                <input
                  id="wa-date"
                  type="date"
                  className="wa-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value || todaySeoul())}
                />
                <span className="wa-day">{dateLabel(date)}</span>
              </div>

              <div className="wa-class-grid" role="group" aria-label="월·수·목 10과목 선택">
                {ATT_COLUMNS.map((col) => (
                  <div className="wa-class-col" key={col.key} role="group" aria-label={col.label}>
                    <span className="wa-class-col-label" aria-hidden="true">
                      {col.label}
                    </span>
                    {CLASS_META.filter((c) => col.dayKeys.includes(c.dayKey)).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`wa-class-btn ${selectedClass === c.id ? "is-on" : ""}`}
                        onClick={() => setSelectedClass(c.id)}
                        aria-pressed={selectedClass === c.id}
                      >
                        <span>{c.when}</span>
                        <b>{c.name}</b>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <section className="wa-att-card" aria-labelledby="wa-att-title">
              <div className="wa-att-head">
                <div>
                  <p className="wa-k">선택한 수업</p>
                  <h2 className="wa-att-title" id="wa-att-title">
                    {selectedMeta?.label}
                  </h2>
                </div>
                <span className="wa-att-count">
                  신청 <b>{students.length}</b>명
                </span>
              </div>

              <div className="wa-att-tools">
                <span className="wa-att-sum">
                  출석 {attendanceSummary.present} · 결석 {attendanceSummary.absent}
                </span>
                <label className="wa-check">
                  <input
                    type="checkbox"
                    checked={includeWait}
                    onChange={(e) => setIncludeWait(e.target.checked)}
                  />
                  대기 포함
                </label>
              </div>

              {loading && applicants.length === 0 ? (
                <p className="wa-att-empty">출석부를 불러오는 중…</p>
              ) : students.length === 0 ? (
                <p className="wa-att-empty">
                  이 수업에 {includeWait ? "신청한" : "입금확인 된"} 분이 아직 없어요.
                  <br />
                  {!includeWait && "대기 중인 신청까지 보려면 ‘대기 포함’을 눌러 주세요."}
                </p>
              ) : (
                <ul className="wa-att-list">
                  {students.map((a) => {
                    const key = attendanceKey(date, selectedMeta.label, a.name, a.phone);
                    const rec = attendanceMap.get(key);
                    const current = rec?.status ?? "";
                    const busy = attBusy === key;
                    return (
                      <li className="wa-att-row" key={`${a.row}-${a.name}`}>
                        <div className="wa-att-top">
                          <span className="wa-att-name">{a.name}</span>
                          {a.gender && <span className="wa-gender">{a.gender}</span>}
                          <span className="wa-att-plan">{shortPlan(a.plan)}</span>
                          {rec?.recordedAt && (
                            <span className="wa-att-saved">{shortDate(rec.recordedAt)} 저장</span>
                          )}
                        </div>
                        <div className="wa-att-btns" role="group" aria-label={`${a.name} 님 출석`}>
                          <button
                            type="button"
                            className={`wa-att-btn wa-att-btn--present ${current === "출석" ? "is-on" : ""}`}
                            disabled={busy}
                            onClick={() => void markAttendance(a, "출석")}
                          >
                            출석
                          </button>
                          <button
                            type="button"
                            className={`wa-att-btn wa-att-btn--absent ${current === "결석" ? "is-on" : ""}`}
                            disabled={busy}
                            onClick={() => void markAttendance(a, "결석")}
                          >
                            결석
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
              <p className="wa-att-hint">이미 눌린 버튼을 다시 누르면 그 기록이 지워져요.</p>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
