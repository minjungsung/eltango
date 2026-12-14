"use client";

import { useState } from "react";
import { trackGaEvent } from "@/lib/ga4";

/* ============================================================
   /xmas — ① 나에게 맞는 90분 미리 보기(탭) · ② 실제 방문자 리뷰
   ------------------------------------------------------------
   · 탭 내용은 확정된 사실(일정·가격·정원·복장·진행 순서)만 쓴다.
     진행 순서에 분 단위를 지어 넣지 않는다 — 90분을 어떻게 나누는지는
     실제 수업에서 정해진다.
   · 사진은 저장소 public/images 안의 실제 엘땅고 홀 사진만 쓴다.
   · 리뷰는 네이버 플레이스(20526245) 방문자 리뷰의 문장을 그대로 옮긴다.
     지어낸 후기·닉네임·날짜·별점은 넣지 않는다. 실명은 가린다.
   ============================================================ */

type Fit = {
  id: "solo" | "beginner" | "duo";
  tab: string;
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
    tab: "혼자 신청",
    head: "혼자 와도, 자리는 이미 있습니다",
    lead: "파트너를 구해 오지 않으셔도 됩니다. 신청서에 성별만 적어 주시면 자리는 저희가 준비합니다.",
    steps: [
      { t: "도착", d: "이름 확인하고 라커에 짐을 두고 홀로 들어갑니다." },
      { t: "인사와 걷기", d: "마주 서서 인사하고, 음악 없이 걷는 것부터. 탱고의 절반이 걷기예요." },
      { t: "한 곡", d: "익힌 걸 음악에 얹어 한 곡. 짝을 바꿔 가며 몇 번이고 다시 춥니다." },
    ],
    point: "남 10 · 여 10으로 자리를 나눠 두고, 그 자리에서 짝을 맞춰 드립니다.",
    prep: ["편한 옷", "실내용 운동화", "물 한 병", "라커·탈의실 있음"],
    photo: {
      src: "/images/xmas/hall-front.jpg",
      alt: "엘땅고 강남본점 홀 — 딥그린 벽과 통유리, 넓은 마루",
      caption: "엘땅고 강남본점 홀 · 혼자 와도 앉을 자리부터 있습니다",
    },
  },
  {
    id: "beginner",
    tab: "완전 몸치·왕초보",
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
      src: "/images/warmwhite/hero-hall.jpg",
      alt: "엘땅고 강남본점 홀 넓은 마루와 거울, 초록 소파",
      caption: "넓은 마루 — 첫걸음은 여기서 떼면 됩니다",
    },
  },
  {
    id: "duo",
    tab: "둘이·커플 신청",
    head: "둘이면, 손잡는 법부터",
    lead: "친구도, 연인도, 부모님과도. 2인 동반 50,000원, 1인당 25,000원입니다.",
    steps: [
      { t: "자세 맞추기", d: "둘이 서는 거리와 팔의 위치부터 천천히 맞춥니다." },
      { t: "무게 주고받기", d: "누가 이끌고 누가 따르는지, 발이 아니라 몸으로 익힙니다." },
      { t: "한 곡", d: "크리스마스에 추는 한 곡을 둘이 함께 끝까지." },
    ],
    point: "둘 다 운동화면 됩니다. 드레스도 정장도 필요 없어요.",
    prep: ["둘 다 운동화", "편한 옷", "2인 동반 50,000원"],
    photo: {
      src: "/images/14194.jpg",
      alt: "조명과 커튼이 있는 엘땅고 홀",
      caption: "조명 켜진 홀 · 마지막 한 곡은 여기서",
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
          <span aria-hidden>✦</span> FIND YOUR 90 MINUTES
        </p>
        <h2 className="xmas-fit-title" id="xmas-fit-title">
          나에게 맞는 90분,
          <br className="xmas-br" /> 눌러서 미리 보세요
        </h2>
        <p className="xmas-fit-lead">
          세 가지 중 하나를 고르면, 그 90분이 어떻게 흘러가는지 바로 보여 드립니다.
        </p>

        <div className="xmas-fit-tabs" role="tablist" aria-label="신청 유형별 90분 미리 보기">
          {FITS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              id={`xmas-fit-tab-${f.id}`}
              aria-selected={active === f.id}
              aria-controls="xmas-fit-panel"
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
      </div>
    </section>
  );
}

/* ───────────── 실제 방문자 리뷰 ───────────── */

const REVIEW_URL = "https://m.place.naver.com/place/20526245/review/visitor";

/** 네이버 플레이스 '이런 점이 좋았어요' 키워드 — 2026-12-15 확인값. */
const KEYWORDS = [
  { label: "수업이 체계적이에요", n: 29 },
  { label: "선생님이 열정적이에요", n: 29 },
  { label: "맞춤 지도를 잘해줘요", n: 24 },
  { label: "초보자에게도 적합해요", n: 19 },
  { label: "학생과 소통을 잘해요", n: 17 },
];

type Review = { name: string; date: string; text: string };

/**
 * 네이버 플레이스(20526245) 방문자 리뷰 원문 발췌.
 * 이름은 네이버에 공개된 닉네임 그대로, 실명이 있는 리뷰는 가렸다.
 * 날짜는 리뷰에 적힌 방문일.
 */
const REVIEWS: Review[] = [
  {
    name: "pla****",
    date: "2026. 9. 17",
    text: "원데이 체험클래스가 있어서, 처음하는 사람도 체험하기에 좋은 것 같아요. 깨끗하고 아늑한 공간이라 부담없고, 선생님들도 엄청 친절하시고 잘 가르쳐주세요.",
  },
  {
    name: "profmina",
    date: "2026. 4. 23",
    text: "탱고의 가장 기본이 되는 탱고 기초 자세와 걷기부터 차근차근 배웠습니다 … 소셜댄스 첫 도전인 몸치인 저에게 어렵지 않게 따라갈 수 있었어요.",
  },
  {
    name: "용용블루",
    date: "2026. 6. 28",
    text: "친구 추천으로 혼자 엘땅고를 방문했습니다 … 30대부터 60대까지 20여 명이 함께 연습하고 있었고 분위기도 정말 좋았습니다.",
  },
  {
    name: "LAM39",
    date: "2025. 8. 26",
    text: "원래 탱고 학원들은 오래 수업들은 기존 수강생끼리 친하다보니 적응하는데 오래걸리는데 엘땅은 수업은 수업대로, 친목은 친목대로 편안히 이루어져서 마음 놓고 방문했어요.",
  },
  {
    name: "dan****",
    date: "2026. 3. 28",
    text: "탱고를 이제야 접하게 되다니!! 더 일찍 태어날 걸!! 지금도 늦지 않았어요!! 오늘이 배우기 제일 어리니까!!!♡",
  },
  {
    name: "순정7987",
    date: "2026. 4. 23",
    text: "남편과 함께 탱고를 시작했는데 짝꿍과 함께 시작하는것 강추 … 물론 혼자와도 충분히 적응가능^^",
  },
  {
    name: "필라테스애플",
    date: "2026. 5. 16",
    text: "기초 수업이 탄탄하고 강사님들도 많고 선배님들이 많아서 1개월 짜리 초보자를 잘 끌어주셨어요",
  },
  {
    name: "takumi000",
    date: "2025. 9. 11",
    text: "40대 직장인 취미로 탱고배우기 정말 좋은 것 같아요. 기초를 꼼꼼하고 단단하게 다지기 좋은 곳이예요.",
  },
  {
    name: "cc101313",
    date: "2025. 7. 26",
    text: "탱고를 1년 가까이 배웠는데 실력이 잘 안늘어서 고민했는데 엘땅고에 와서 정말 체계적으로 배울 수 있었어요.",
  },
  {
    name: "리얼초코칩쿠키25",
    date: "2026. 6. 4",
    text: "아름다움은 탄탄한 기본기와 섬세함에서 나온다는 것을 알게 되었어요. 아끼고 아껴서 평생 즐기고 싶은 취미를 만들어준 엘땅 감사합니다.",
  },
  {
    name: "Helen84",
    date: "2025. 9. 2",
    text: "수강생이 많아서 분위기가 활기차네요. 같이 연습할 시간이 있어서 좋아요! 2층이라 환기가 잘되서 쾌적하네요^^",
  },
  {
    name: "Aru41",
    date: "2025. 7. 22",
    text: "신논현역에서 가깝고 바로 옆에 공영주차장도 있어서 찾아가기 쉬워요! 안양에서 왔다갔다 배우고 있는데 멀리서 찾아가는 보람이 있을 정도로 선생님들이 디테일하고 열정적으로 알려주시네요 ㅎㅎ",
  },
  {
    name: "dan****",
    date: "2025. 7. 26",
    text: "걸음만으로 행복을 느끼는 건 3살 이후 처음이에요! 왜 이제야 시작했나 싶을 정도 입니다!",
  },
  {
    name: "Lucasyoon",
    date: "2025. 9. 4",
    text: "회사일에 지쳐도 엘땅만 오면 정말 즐겁고 행복하네요. 굿굿! 강추합니다!",
  },
  {
    name: "드레양",
    date: "2025. 7. 26",
    text: "1일 체험으로 시작해서 벌써 일년이 훌쩍 넘었네요. 선생님들 너무너무 열정적이시고 학생들도 많아서 금방 친해지고 이제 삶의 일부가 됐네요.",
  },
  {
    name: "신**",
    date: "2026. 4. 16",
    text: "기초부터 고급과정까지 체계적인 커리큘럼과 실력있고 친절한 선생님들 그리고 수업과 쁘락 밀롱가가 연계되는 시스템이 좋아서 탱고를 시작하는 분들께 강추합니다.",
  },
];

/** 처음에 보이는 카드 수 — 나머지는 '더 보기'로 펼친다. */
const VISIBLE = 6;

export function XmasProof() {
  const [open, setOpen] = useState(false);

  return (
    <section className="xmas-proof" aria-labelledby="xmas-proof-title">
      <div className="xmas-wrap">
        <p className="xmas-eyebrow">
          <span aria-hidden>✦</span> REAL REVIEWS · NAVER
        </p>
        <h2 className="xmas-proof-title" id="xmas-proof-title">
          먼저 다녀간 분들이
          <br className="xmas-br" /> 남긴 말
        </h2>
        <p className="xmas-proof-lead">
          네이버 플레이스 방문자 리뷰에서 문장 그대로 옮겼습니다. 첫 방문부터 1년 9개월까지, 시작이
          달라도 말하는 건 비슷해요.
        </p>

        <ul className="xmas-proof-kw" aria-label="네이버 리뷰 키워드">
          {KEYWORDS.map((k) => (
            <li key={k.label}>
              <b>{k.n}</b> {k.label}
            </li>
          ))}
        </ul>

        <ul className={`xmas-proof-list ${open ? "is-open" : ""}`}>
          {REVIEWS.map((r, i) => (
            <li
              key={`${r.name}-${r.date}-${i}`}
              className={`xmas-proof-item ${i >= VISIBLE ? "is-extra" : ""}`}
            >
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <div className="xmas-proof-who">
                <span className="xmas-proof-n" aria-hidden>
                  N
                </span>
                <span className="xmas-proof-name">{r.name}</span>
                <span className="xmas-proof-dot" aria-hidden>
                  ·
                </span>
                <span className="xmas-proof-date">{r.date} 방문</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="xmas-proof-foot">
          {!open && (
            <button
              type="button"
              className="xmas-proof-more"
              onClick={() => {
                setOpen(true);
                trackGaEvent("xmas_reviews_more", { count: REVIEWS.length });
              }}
            >
              리뷰 {REVIEWS.length - VISIBLE}개 더 보기
            </button>
          )}
          <a className="xmas-proof-link" href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
            네이버 리뷰 전체 보기 <span aria-hidden>↗</span>
          </a>
        </div>
        <p className="xmas-proof-note">
          이름은 네이버에 공개된 닉네임 그대로이고, 실명이 적힌 리뷰는 가렸습니다.
        </p>
      </div>
    </section>
  );
}
