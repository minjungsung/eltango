import type { Metadata } from "next";
import Image from "next/image";
import "./home-v2.css";

/**
 * /home-v2 — PNB 풍년제과(pnb1951.com) 홈페이지 구조를 벤치마킹한 새 홈 시안.
 *
 * 참고한 뼈대: ① 대표 이미지 + 한 문장 ② 헤리티지 스토리(연혁) ③ 대표 상품 카드 그리드
 * ④ 장인 철학과 영상 ⑤ 매장 안내. 내용은 전부 엘땅고의 확정 사실로만 채웠다.
 *
 * 기존 홈(app/[locale]/page.tsx · components/warmwhite-home.tsx)은 한 줄도 건드리지 않는다.
 * 사실 기준(2026-12-11): 2009년 개원 17년째 · 24년차 부부 원장(피쉬·태봉) ·
 * 2023 로마 부부 챔피언 · 누적 1만 명 · 원데이 30,000원 · 초급 4주 100,000원 ·
 * 땅게라 원데이 35,000원 · 안심번호 0507-1404-9899.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const GUIDE = "/guide?source=home-v2";
const BOOK_ONEDAY = "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234";
const MAP = "https://m.place.naver.com/place/20526245";

export const metadata: Metadata = {
  title: "탱고 한 장르만 17년 · 엘땅고 강남본점 (홈 v2)",
  description:
    "2009년 개원 17년, 탱고 한 장르만 가르치는 강남 탱고학원. 24년차 부부 원장이 직접 지도하고, 처음 오시는 분의 80%가 혼자 옵니다. 원데이 3만 원.",
  robots: { index: false, follow: false },
};

const HERITAGE = [
  {
    year: "2004",
    title: "부에노스아이레스, 첫 골목",
    body: "방송작가를 그만두고 떠난 부에노스아이레스에서 탱고를 처음 만났습니다. 그 뒤로 열 번을 더 다녀왔습니다.",
  },
  {
    year: "2009",
    title: "강남, 2층 홀을 열다",
    body: "동호회가 아니라 순서대로 쌓는 학교를 만들고 싶었습니다. 같은 자리에서 지금까지 17년입니다.",
  },
  {
    year: "2023",
    title: "로마, 부부 챔피언",
    body: "남편 태봉 원장과 둘이 FARABUTE Tango Fest에서 부부 챔피언이 되었습니다. 트로피보다 값진 건 그 뒤의 수업이었습니다.",
  },
  {
    year: "2026",
    title: "1만 명, 그리고 지금",
    body: "지금까지 엘땅고를 다녀간 수강생이 1만 명을 넘었습니다. 오늘도 2층 홀에서 걷기부터 시작합니다.",
  },
];

const CLASSES = [
  {
    name: "원데이 체험",
    spec: "90분 · 30,000원",
    body: "운동화로 오셔서 걷기부터. 리뷰를 남기면 1만 원 환급, 당일 정규 등록하면 체험비 전액 차감.",
    src: "/images/warmwhite/step-01.jpg",
    alt: "밤 골목을 걷는 탱고 스텝",
    tag: "처음이라면",
  },
  {
    name: "정규 초급 4주",
    spec: "주 1회 90분 · 100,000원",
    body: "수 19:00 평일직장인반 · 일 17:00 주말반 · 월 11:30 웰니스 낮반. 4주 뒤 다음 단계로.",
    src: "/images/warmwhite/space-hall.jpg",
    alt: "원목 마루와 딥그린 벽의 엘땅고 홀",
    tag: "4주 과정",
  },
  {
    name: "땅게라클래스 원데이",
    spec: "35,000원",
    body: "여성끼리 함께 걷고 이어지는 감각을 익히는 클래스. 처음 오셔도 부담 없습니다.",
    src: "/images/warmwhite/step-03.jpg",
    alt: "샹들리에 아래에서 방향을 바꾸는 두 사람",
    tag: "여성 특화",
  },
  {
    name: "시니어 탱고 전문가 과정",
    spec: "6개월 · 1,500,000원",
    body: "수 11:30–12:30, 60분. 50·60대가 기초 걷기부터 파티 에티켓까지 차분히 배우는 과정입니다.",
    src: "/images/warmwhite/step-02.jpg",
    alt: "노을 바닷가에서 멈춰 서는 두 사람",
    tag: "50·60대",
  },
];

const REASONS = [
  { no: "80%", title: "혼자 와도 괜찮습니다", body: "처음 오시는 분의 80%가 혼자, 운동화 차림으로 옵니다. 짝이 없어도 그날 오신 분들끼리 돌아가며 걷습니다." },
  { no: "24년", title: "원장이 직접 지도합니다", body: "섭외한 강사가 아니라, 24년차 부부 원장이 첫날부터 마지막 날까지 같은 홀에서 가르칩니다." },
  { no: "17년", title: "한 장르, 1만 명", body: "2009년 개원 뒤 같은 자리에서 탱고 한 장르만. 그 사이 1만 명이 이 홀을 지나갔습니다." },
];

export default function HomeV2Page() {
  return (
    <main className="hv">
      {/* ───────────── 히어로 ───────────── */}
      <section className="hv-hero">
        <div className="hv-hero-media">
          <Image
            src="/images/warmwhite/hero-hall.jpg"
            alt="엘땅고 강남본점 홀 — 원목 마루와 딥그린 벽"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hv-wrap hv-hero-in">
          <p className="hv-eyebrow">SINCE 2009 · SEOUL GANGNAM</p>
          <h1>
            탱고 한 장르만,
            <br />
            17년
          </h1>
          <p className="hv-lead">
            잘 추는 법보다 몸이 편해지는 법부터. 2009년 강남의 2층 홀에서 시작해, 지금도 같은
            자리에서 걷기부터 가르칩니다.
          </p>
          <div className="hv-hero-act">
            <a className="hv-btn" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              90분 원데이 3만 원
            </a>
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 가 아닌 <a> 로 건다. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="hv-btn ghost" href={GUIDE}>
              첫 수업 안내서
            </a>
          </div>
          <p className="hv-hero-note">서울 서초구 신논현역 1번 출구 도보 4분 · 17년 · 누적 1만 명</p>
        </div>
      </section>

      {/* ───────────── 헤리티지 ───────────── */}
      <section className="hv-sec">
        <div className="hv-wrap">
          <header className="hv-head">
            <p className="hv-label">Heritage · 2004–2026</p>
            <h2>
              한 사람이 탱고를 만나
              <br />
              학원이 되기까지
            </h2>
            <p className="hv-sub">
              유행을 따라 바뀐 장르가 아니라, 22년 전 부에노스아이레스에서 만난 한 장르를 계속
              가르쳐 왔습니다.
            </p>
          </header>

          <div className="hv-heritage">
            <div className="hv-heritage-photo">
              <Image
                src="/images/warmwhite/director-portrait.jpg"
                alt="이인경 원장 — 초록 문 앞에서"
                width={900}
                height={1200}
                sizes="(max-width: 999px) 100vw, 420px"
              />
            </div>

            <ol className="hv-years">
              {HERITAGE.map((h) => (
                <li key={h.year}>
                  <span className="hv-year">{h.year}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── 대표 클래스 ───────────── */}
      <section className="hv-sec hv-sec-cream">
        <div className="hv-wrap">
          <header className="hv-head">
            <p className="hv-label">Classes</p>
            <h2>지금 열리는 네 가지</h2>
            <p className="hv-sub">
              처음이면 원데이, 이어서 하려면 초급 4주. 여성만 모이는 땅게라, 50·60대를 위한
              시니어 과정도 있습니다.
            </p>
          </header>

          <div className="hv-grid">
            {CLASSES.map((c) => (
              <article className="hv-card" key={c.name}>
                <div className="hv-card-media">
                  <Image src={c.src} alt={c.alt} fill sizes="(max-width: 719px) 100vw, 25vw" />
                  <span className="hv-tag">{c.tag}</span>
                </div>
                <div className="hv-card-body">
                  <h3>{c.name}</h3>
                  <p className="hv-spec">{c.spec}</p>
                  <p className="hv-body">{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 3가지 이유 ───────────── */}
      <section className="hv-sec hv-sec-green">
        <div className="hv-wrap">
          <header className="hv-head">
            <p className="hv-label">Why EL TANGO</p>
            <h2>
              엘땅고를 선택하는
              <br />
              세 가지 이유
            </h2>
          </header>

          <div className="hv-reasons">
            {REASONS.map((r) => (
              <article key={r.title}>
                <p className="hv-big">{r.no}</p>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 영상 ───────────── */}
      <section className="hv-sec">
        <div className="hv-wrap">
          <header className="hv-head">
            <p className="hv-label">Film</p>
            <h2>말보다 영상 한 편</h2>
            <p className="hv-sub">
              부부 원장이 직접 나온 실제 영상입니다. 40·50대 부부가 탱고를 배우고 나서 무엇이
              달라졌는지, 광고 없이 이야기합니다.
            </p>
          </header>

          <figure className="hv-film">
            <div className="hv-frame">
              <iframe
                src="https://www.youtube.com/embed/KkIRyNhdwt0"
                title="결혼 22년차 부부가 탱고 배우고 진짜 놀란 이유 (4050 부부 취미) — 엘땅고"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <figcaption>
              결혼 22년차 부부가 탱고 배우고 진짜 놀란 이유 (4050 부부 취미) · 탱고학원 엘땅고
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────────── 장인 철학 ───────────── */}
      <section className="hv-sec hv-sec-cream">
        <div className="hv-wrap hv-philosophy">
          <div className="hv-philosophy-photo">
            <Image
              src="/images/warmwhite/award-farabute.jpg"
              alt="2023 로마 FARABUTE Tango Fest 부부 챔피언 트로피"
              width={1200}
              height={800}
              sizes="(max-width: 999px) 100vw, 460px"
            />
            <p className="hv-credit">2023 로마 FARABUTE Tango Fest · 사진 © Marcelo Direnzo</p>
          </div>

          <div>
            <p className="hv-label">Craft</p>
            <h2 className="hv-philosophy-h">
              트로피보다 값진 건,
              <br />
              몇 달 뒤의 걸음
            </h2>
            <p>
              수강생이 몇 달 뒤 거리에서 음악이 나오면 몸이 먼저 움직이는 순간. 그 순간을 위해
              초급반도 순서대로 나갑니다. 급하게 늘지 않아도 괜찮습니다.
            </p>
            <p>
              처음 오시는 분의 첫 90분은 원장이 직접 안내합니다. 잘하실 필요 없어요. 오시기만
              하세요.
            </p>
            <p className="hv-sign">이인경 · 길태호 <span>엘땅고 강남본점 부부 원장</span></p>
          </div>
        </div>
      </section>

      {/* ───────────── 오시는 길 ───────────── */}
      <section className="hv-sec">
        <div className="hv-wrap">
          <header className="hv-head">
            <p className="hv-label">Visit</p>
            <h2>오시는 길</h2>
          </header>

          <div className="hv-visit">
            <div className="hv-visit-rows">
              <div>
                <span>주소</span>
                <b>서울 서초구 주흥길 12, 2층</b>
              </div>
              <div>
                <span>지하철</span>
                <b>신논현역 1번 출구 도보 4분</b>
              </div>
              <div>
                <span>주차</span>
                <b>언구비공영주차장 도보 1분</b>
              </div>
              <div>
                <span>전화</span>
                <a href={TEL}>{TEL_TEXT}</a>
              </div>
            </div>

            <div className="hv-visit-photo">
              <Image
                src="/images/warmwhite/entrance.jpg"
                alt="엘땅고 강남본점 입구 — 2층 골드 현판"
                width={900}
                height={1200}
                sizes="(max-width: 999px) 100vw, 380px"
              />
            </div>
          </div>

          <div className="hv-cta">
            <p>이번 주 원데이, 수 19:00 · 일 17:00 · 월 11:30</p>
            <div className="hv-cta-act">
              <a className="hv-btn" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
                원데이 자리 보기
              </a>
              <a className="hv-btn ghost" href={TEL}>
                전화 {TEL_TEXT}
              </a>
            </div>
          </div>

          <p className="hv-note">
            정규반과 원데이 체험은 모두 강남본점에서 열립니다.{" "}
            <a href={MAP} target="_blank" rel="noopener noreferrer">
              네이버 지도로 보기
            </a>
          </p>
        </div>
      </section>

      <footer className="hv-foot">
        <div className="hv-wrap">
          <span className="hv-foot-brand">EL TANGO</span>
          <p>
            엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층
            <br />
            {TEL_TEXT} · 2009년 개원 17년 · 아르헨티나 탱고 전문
          </p>
        </div>
      </footer>
    </main>
  );
}
