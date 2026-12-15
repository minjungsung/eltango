"use client";

import { useState } from "react";
import { trackGaEvent } from "@/lib/ga4";

/* ============================================================
   /beginner — 상황별 미리보기 탭 (혼자 와도 · 완전 몸치·왕초보 · 직장인·4050)
   ------------------------------------------------------------
   · /xmas 의 '나에게 맞는 90분 미리 보기' 구조를 초급반 상설 페이지로 옮겼다.
   · 탭 내용은 확정된 사실(시간표·진행 순서·준비물)만 쓴다. 분 단위 진행은 지어 넣지 않는다.
   · 사진은 public/images 안의 실사 사진만 쓴다(생성 이미지 없음).
     혼자 → 14194.jpg(수업 전 홀), 몸치 → warmwhite/dress-room.jpg(드레스룸·사물함),
     직장인 → warmwhite/entrance.jpg(2층 입구).
   · 순서·이름은 숫자로 보여 주고, 스크린리더에는 질문 전체를 읽어 준다.
   ============================================================ */

type Fit = {
  id: "solo" | "newbie" | "worker";
  tab: string;
  ask: string;
  head: string;
  lead: string;
  steps: { t: string; d: string }[];
  point: string;
  prep: string[];
  photo: { src: string; alt: string; caption: string; w: number; h: number };
};

const FITS: Fit[] = [
  {
    id: "solo",
    tab: "혼자 와도",
    ask: "파트너 없이 혼자 와도 되나요?",
    head: "혼자 와도, 서 있을 자리는 있습니다",
    lead: "파트너 없이 신청하시면 됩니다. 도착하면 이름을 확인하고, 수업 중에는 짝을 바꿔 가며 섭니다.",
    steps: [
      { t: "도착", d: "2층 드레스룸에서 옷을 갈아입고 사물함에 짐을 두고 들어갑니다." },
      { t: "걷기부터", d: "마주 서서 손을 잡는 거리, 무게를 주고받는 법부터." },
      { t: "짝 바꿔 한 곡", d: "그날 온 사람들과 돌아가며 서고, 익힌 걸 음악에 얹어 봅니다." },
    ],
    point: "혼자 오시는 분이 대부분이라, 첫날의 어색함은 생각보다 빨리 사라집니다.",
    prep: ["운동화", "편한 바지", "물 한 병", "드레스룸·사물함 있음"],
    photo: {
      src: "/images/14194.jpg",
      alt: "수업 전 엘땅고 홀 — 초록 벽과 나무 마루, 좌석이 놓인 모습",
      caption: "수업 전 홀 · 혼자 와도 앉을 자리는 있습니다",
      w: 960,
      h: 720,
    },
  },
  {
    id: "newbie",
    tab: "완전 몸치·왕초보",
    ask: "몸치·박치인데 따라갈 수 있나요?",
    head: "몸치라서, 운동화부터",
    lead: "첫 수업은 스텝이 아니라 걷기입니다. 한 걸음에 1~2초, 무게가 어디로 넘어가는지부터 잡습니다.",
    steps: [
      { t: "운동화·편한 바지", d: "굽 있는 구두는 두고 오세요. 원데이 날은 그대로 신고 오셔도 됩니다." },
      { t: "걷기", d: "음악 없이 한 걸음씩. 발이 아니라 몸이 어디로 가는지부터." },
      { t: "한 곡", d: "익힌 걸 음악에 얹어 봅니다. 박자를 세게 하지 않습니다." },
    ],
    point: "발을 내디디는 순간이 음악의 정박에 얹히면 그걸로 충분합니다.",
    prep: ["운동화", "편한 바지", "물 한 병", "첫날은 걷기만"],
    photo: {
      src: "/images/warmwhite/dress-room.jpg",
      alt: "엘땅고 2층 드레스룸 — 사물함과 탈의실",
      caption: "2층 드레스룸 · 갈아입고 사물함에 두면 됩니다",
      w: 1000,
      h: 750,
    },
  },
  {
    id: "worker",
    tab: "직장인·4050",
    ask: "직장인·40·50대도 할 수 있나요?",
    head: "퇴근하고 19시, 한 시간 반",
    lead: "수 19:00 저녁반, 일 17:00 주말반, 월 11:30 낮반. 주 한 번, 한 시간 반이면 충분합니다.",
    steps: [
      { t: "퇴근 후 도착", d: "신논현역 1번 출구에서 도보 4분. 회사 옷 그대로 오셔도 됩니다." },
      { t: "90분 수업", d: "몸을 풀고, 걷기와 기본 동작까지. 무리한 동작은 없습니다." },
      { t: "다음 주에 또", d: "같은 반 사람들과 순서대로 이어서 나갑니다. 4주가 한 과정입니다." },
    ],
    point: "30대부터 60대까지 함께 춥니다. 나이 때문에 눈치 볼 일은 없습니다.",
    prep: ["수 19:00", "일 17:00", "월 11:30", "4주 한 과정"],
    photo: {
      src: "/images/warmwhite/entrance.jpg",
      alt: "엘땅고 강남본점 2층 입구 — 유리문과 금색 간판",
      caption: "2층 문을 열면 수업이 시작됩니다 · 신논현역 도보 4분",
      w: 1400,
      h: 824,
    },
  },
];

export function BeginnerTabs() {
  const [active, setActive] = useState<Fit["id"]>("solo");
  const fit = FITS.find((f) => f.id === active) ?? FITS[0];

  function pick(id: Fit["id"]) {
    setActive(id);
    trackGaEvent("beginner_fit_tab", { tab: id });
  }

  return (
    <section className="bn-sec bn-sec--cream bn-fit" aria-labelledby="bn-fit-title">
      <div className="bn-wrap">
        <p className="bn-label">FIRST 90 MINUTES</p>
        <h2 className="bn-h2" id="bn-fit-title">
          나에게 맞는
          <br />
          첫 90분
        </h2>
        <p className="bn-lead">궁금한 것 하나만 눌러 보세요. 그날 90분이 어떻게 흘러가는지 담았습니다.</p>

        <div className="bn-fit-tabs" role="tablist" aria-label="상황별 첫 90분 미리보기">
          {FITS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`bn-fit-tab-${f.id}`}
              aria-selected={active === f.id}
              aria-controls="bn-fit-panel"
              aria-label={f.ask}
              tabIndex={active === f.id ? 0 : -1}
              className={`bn-fit-tab ${active === f.id ? "is-on" : ""}`}
              onClick={() => pick(f.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const i = FITS.findIndex((x) => x.id === active);
                const next = FITS[(i + (e.key === "ArrowRight" ? 1 : FITS.length - 1)) % FITS.length];
                pick(next.id);
                document.getElementById(`bn-fit-tab-${next.id}`)?.focus();
              }}
            >
              {f.tab}
            </button>
          ))}
        </div>

        <div
          className="bn-fit-panel"
          id="bn-fit-panel"
          role="tabpanel"
          aria-labelledby={`bn-fit-tab-${fit.id}`}
          tabIndex={0}
        >
          <figure className="bn-fit-photo">
            <img
              src={fit.photo.src}
              alt={fit.photo.alt}
              width={fit.photo.w}
              height={fit.photo.h}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{fit.photo.caption}</figcaption>
          </figure>

          <div className="bn-fit-body">
            <h3>{fit.head}</h3>
            <p className="bn-fit-lead">{fit.lead}</p>

            <ol className="bn-fit-flow">
              {fit.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="bn-fit-no" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="bn-fit-step">
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="bn-fit-point">{fit.point}</p>

            <ul className="bn-fit-prep" aria-label="준비물·시간">
              {fit.prep.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <a className="bn-fit-cta" href="#apply">
              이 90분으로 신청하기 <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
