"use client";

import { useState } from "react";
import { trackGaEvent } from "@/lib/ga4";

/* ============================================================
   /xmas — ① 세 가지만 확인하고 오세요(탭) · ② 실제 방문자 리뷰 1개
   ------------------------------------------------------------
   · 원데이 1회성 이벤트라 화면은 짧게 둔다. 반박 제거 3종과
     '나에게 맞는 90분 미리 보기'는 한 섹션·한 카드로 합쳤다.
   · 탭 내용은 확정된 사실(일정·가격·정원·복장·진행 순서)만 쓴다.
     진행 순서에 분 단위를 지어 넣지 않는다.
   · 사진은 public/images/xmas 안의 탭별 실사 이미지만 쓴다.
   · 리뷰는 네이버 플레이스(20526245) 방문자 리뷰 문장을 그대로 옮긴다.
     지어낸 후기·닉네임·날짜·별점은 넣지 않는다. 실명은 가린다.
   ============================================================ */

type Fit = {
  id: "solo" | "beginner" | "duo";
  tab: string;
  /** 화면에는 짧게 보이고, 스크린리더에는 질문 전체를 읽어 준다. */
  ask: string;
  head: string;
  lead: string;
  steps: { t: string; d: string }[];
  point: string;
  prep: string[];
  photo: { src: string; alt: string; caption: string };
};

const FITS: Fit[] = [
  {
    id: "solo",
    tab: "혼자 와도",
    ask: "혼자 와도 되나요?",
    head: "혼자 와도, 자리는 이미 있습니다",
    lead: "파트너 없이 신청하시면 됩니다. 남 10 · 여 10으로 자리를 나눠 두고 그 자리에서 짝을 맞춰 드려요.",
    steps: [
      { t: "도착", d: "이름 확인하고 라커에 짐을 두고 홀로 들어갑니다." },
      { t: "인사와 걷기", d: "마주 서서 인사하고, 음악 없이 걷는 것부터." },
      { t: "한 곡", d: "익힌 걸 음악에 얹어 한 곡. 짝을 바꿔 가며 다시." },
    ],
    point: "신청서에 성별만 적어 주시면 자리는 준비되어 있습니다. 혼자 와도 설레는 건 똑같아요.",
    prep: ["편한 옷", "실내용 운동화", "물 한 병", "라커·탈의실 있음"],
    photo: {
      src: "/images/xmas/tab-solo.jpg",
      alt: "엘땅고 홀에서 혼자 온 참가자들이 웃으며 이야기하는 모습",
      caption: "혼자 온 사람끼리 인사부터 · 첫 대화는 가볍게",
    },
  },
  {
    id: "beginner",
    tab: "몸치·복장",
    ask: "몸치·복장이 걱정돼요",
    head: "몸치여도, 첫날은 걷기부터",
    lead: "한 번도 안 춰봤어도 됩니다. 인사와 기본 동작부터, 서두르지 않고 갑니다.",
    steps: [
      { t: "몸 풀기", d: "어깨와 골반부터. 굳은 몸을 먼저 풀고 시작합니다." },
      { t: "걷기·멈추기·방향", d: "전진과 후진, 멈추는 법, 돌아서는 법까지 하나씩." },
      { t: "한 곡", d: "오늘 배운 동작만으로 음악에 맞춰 한 곡을 끝까지." },
    ],
    point: "전용 댄스화는 필요 없습니다. 실내용 운동화만 있으면 충분해요.",
    prep: ["굽 없는 운동화", "움직이기 편한 바지", "댄스화 없어도 OK"],
    photo: {
      src: "/images/xmas/tab-beginner.jpg",
      alt: "강사의 안내에 따라 초보자들이 기본 동작을 함께 연습하는 수업 장면",
      caption: "처음 배우는 사람들만 모여 · 기본 동작부터",
    },
  },
  {
    id: "duo",
    tab: "둘이·커플",
    ask: "둘이 와도 되고, 추가 결제는 없나요?",
    head: "둘이면, 1인당 25,000원",
    lead: "친구도, 연인도, 부모님과도. 2인 동반 50,000원이면 끝입니다.",
    steps: [
      { t: "자세 맞추기", d: "둘이 서는 거리와 팔의 위치부터 천천히 맞춥니다." },
      { t: "무게 주고받기", d: "누가 이끌고 누가 따르는지, 발이 아니라 몸으로." },
      { t: "한 곡", d: "크리스마스에 추는 한 곡을 둘이 함께 끝까지." },
    ],
    point: "추가 결제 없습니다. 1인 30,000원, 2인 동반 50,000원이 전부예요.",
    prep: ["둘 다 운동화", "편한 옷", "2인 동반 50,000원"],
    photo: {
      src: "/images/xmas/tab-duo.jpg",
      alt: "운동화를 신은 남녀 커플이 홀에서 함께 탱고를 추는 모습",
      caption: "둘 다 운동화 그대로 · 드레스도 정장도 필요 없어요",
    },
  },
];

export function XmasFit() {
  const [active, setActive] = useState<Fit["id"]>("solo");
  const fit = FITS.find((f) => f.id === active) ?? FITS[0];

  function pick(id: Fit["id"]) {
    setActive(id);
    trackGaEvent("xmas_fit_tab", { tab: id });
  }

  return (
    <section className="xmas-fit" aria-labelledby="xmas-fit-title">
      <div className="xmas-wrap">
        <p className="xmas-eyebrow">
          <span aria-hidden>✦</span> BEFORE YOU DECIDE
        </p>
        <h2 className="xmas-fit-title" id="xmas-fit-title">
          세 가지만 확인하고 오세요
        </h2>
        <p className="xmas-fit-lead">
          궁금한 것 하나만 눌러 보세요. 답과 그 90분의 흐름을 한 카드에 담았습니다.
        </p>

        <div className="xmas-fit-tabs" role="tablist" aria-label="신청 전 확인 3가지">
          {FITS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`xmas-fit-tab-${f.id}`}
              aria-selected={active === f.id}
              aria-controls="xmas-fit-panel"
              aria-label={`${f.ask} — 90분 미리 보기`}
              tabIndex={active === f.id ? 0 : -1}
              className={`xmas-fit-tab ${active === f.id ? "is-on" : ""}`}
              onClick={() => pick(f.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const i = FITS.findIndex((x) => x.id === active);
                const next = FITS[(i + (e.key === "ArrowRight" ? 1 : FITS.length - 1)) % FITS.length];
                pick(next.id);
                document.getElementById(`xmas-fit-tab-${next.id}`)?.focus();
              }}
            >
              {f.tab}
            </button>
          ))}
        </div>

        <div
          className="xmas-fit-panel"
          id="xmas-fit-panel"
          role="tabpanel"
          aria-labelledby={`xmas-fit-tab-${fit.id}`}
          tabIndex={0}
        >
          <figure className="xmas-fit-photo">
            <img src={fit.photo.src} alt={fit.photo.alt} loading="lazy" decoding="async" />
            <figcaption>{fit.photo.caption}</figcaption>
          </figure>

          <div className="xmas-fit-body">
            <h3 className="xmas-fit-head">{fit.head}</h3>
            <p className="xmas-fit-sub">{fit.lead}</p>

            <ol className="xmas-fit-flow">
              {fit.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="xmas-fit-no" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="xmas-fit-step">
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="xmas-fit-point">{fit.point}</p>

            <ul className="xmas-fit-prep" aria-label="준비물">
              {fit.prep.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <a className="xmas-fit-cta" href="#apply">
              이 90분으로 신청하기 <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <p className="xmas-fit-nums">
          <span>
            <b>2002년</b> 시작 <b>24년차</b>
          </span>
          <span>
            누적 <b>1만 명</b>
          </span>
          <span>
            <b>2023 로마</b> 부부 챔피언
          </span>
        </p>
        <p className="xmas-fit-note">마음에 드시면 당일 초급반 등록 시 참가비 전액 차감</p>
      </div>
    </section>
  );
}

/* ───────────── 실제 방문자 리뷰 1개 ───────────── */

const REVIEW_URL = "https://m.place.naver.com/place/20526245/review/visitor";

/**
 * 네이버 플레이스(20526245) 방문자 리뷰 원문 — 원데이 체험자가 남긴 1개만 둔다.
 * 이름은 네이버에 공개된 닉네임 그대로, 날짜는 리뷰에 적힌 방문일.
 */
const REVIEW = {
  name: "pla****",
  date: "2026. 9. 17",
  text: "원데이 체험클래스가 있어서, 처음하는 사람도 체험하기에 좋은 것 같아요. 깨끗하고 아늑한 공간이라 부담없고, 선생님들도 엄청 친절하시고 잘 가르쳐주세요.",
};

export function XmasProof() {
  return (
    <section className="xmas-proof" aria-labelledby="xmas-proof-title">
      <div className="xmas-wrap">
        <p className="xmas-eyebrow">
          <span aria-hidden>✦</span> REAL REVIEW · NAVER
        </p>
        <h2 className="xmas-proof-title" id="xmas-proof-title">
          먼저 다녀간 분이 남긴 말
        </h2>

        <figure className="xmas-proof-item">
          <blockquote>&ldquo;{REVIEW.text}&rdquo;</blockquote>
          <figcaption className="xmas-proof-who">
            <span className="xmas-proof-n" aria-hidden>
              N
            </span>
            <span className="xmas-proof-name">{REVIEW.name}</span>
            <span className="xmas-proof-dot" aria-hidden>
              ·
            </span>
            <span className="xmas-proof-date">{REVIEW.date} 방문</span>
          </figcaption>
        </figure>

        <a
          className="xmas-proof-link"
          href={REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGaEvent("xmas_naver_review_more", {})}
        >
          네이버 리뷰 더 보기 <span aria-hidden>↗</span>
        </a>
      </div>
    </section>
  );
}
