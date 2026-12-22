import type { Metadata } from "next";
import Image from "next/image";
import "./home-3q.css";
import { VideoFacade } from "./video-facade";

/**
 * /home-3q — 광주 제사음식 '풍년제사'(pungnyeonjesa.com) 홈페이지 구조를 벤치마킹한 새 홈 시안.
 *
 * 참고한 뼈대: ① 상단 신뢰 라인 ② 걱정을 먼저 꺼내는 안심 헤드라인 ③ 핵심 신뢰 칩
 * ④ "이런 점이 가장 어렵습니다" → 안심 3장 ⑤ "수상과 현장이 증명합니다" + 숫자 그리드
 * ⑥ 가격을 먼저 보여주는 대표 클래스 카드 ⑦ 후기 ⑧ FAQ ⑨ 마무리 안심 CTA.
 * 내용은 초자립 3Q 분석서(downloads/eltango/2026-12-12_엘땅고_초자립_3Q_분석.md)의
 * '너 · 나 · 세상' 순서대로 채웠고, 숫자는 전부 확정값만 썼다.
 *
 * 기존 홈(app/[locale]/page.tsx · components/warmwhite-home.tsx)과 기존 라우트는
 * 한 줄도 건드리지 않는다. 이 파일과 home-3q.css, public/images/home-3q/ 만 새로 추가한다.
 *
 * 사실 기준(2026-12-12): 2002년 시작 24년차 · 2009년 개원 17년째 · 누적 1만 명 ·
 * 2023 로마 FARABUTE Tango Fest 부부 챔피언(피쉬·태봉) · 원데이 30,000원 ·
 * 초급 4주 100,000원(원데이 후 당일 등록 시 1만 원 할인 → 90,000원, 리뷰 남기면 1만 원 추가 할인 → 80,000원) · 땅게라 원데이 35,000원 ·
 * 수 19:00 · 일 17:00 · 월 11:30 웰니스(월 10:30 아님) · 안심번호 0507-1404-9899.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const GUIDE = "/guide?source=home-3q";
const BOOK_ONEDAY = "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234";
const MAP = "https://m.place.naver.com/place/20526245";

export const metadata: Metadata = {
  title: "탱고 첫날 밤, 혼자 가도 될까 — 엘땅고 강남본점",
  description:
    "2009년 개원 17년, 탱고 한 장르만 가르치는 강남 탱고학원. 첫 방문의 80%가 혼자 옵니다. 24년차 부부 원장이 첫 90분을 직접 안내하고, 원데이는 3만 원입니다.",
  robots: { index: false, follow: false },
};

const CHIPS = [
  { key: "80%", label: "첫 방문이 혼자" },
  { key: "92.6%", label: "재수강률" },
  { key: "2023", label: "로마 부부 챔피언" },
  { key: "1만 명", label: "누적 수강생" },
];

const WORRIES = [
  {
    q: "몸치인데, 첫날 민폐가 되지 않을까요?",
    a: "첫 수업은 스텝이 아니라 걷기입니다. 한 걸음에 1~2초를 쓰고, 무게중심이 어디로 넘어가는지부터 잡습니다.",
  },
  {
    q: "혼자 가면 어색하지 않을까요?",
    a: "첫 방문의 80%가 혼자 옵니다. 그날 오신 분들끼리 돌아가며 손을 잡고, 짝은 원장이 그 자리에서 맞춥니다.",
  },
  {
    q: "박치인데 음악에 맞출 수 있을까요?",
    a: "박자를 세게 하지 않습니다. 발을 내디디는 순간이 음악의 정박에 얹히면 그걸로 충분합니다.",
  },
  {
    q: "뭘 입고 가야 하나요?",
    a: "운동화와 편한 바지면 됩니다. 2층에 드레스룸과 사물함이 있어 갈아입고 들어가시면 됩니다.",
  },
  {
    q: "나이 많은데 괜찮을까요?",
    a: "40·50대가 75%입니다. 50대에 시작해 60대에 추는 분들이 이 홀에 있습니다.",
  },
];

const COMFORT = [
  {
    title: "첫 90분은 이렇게 흐릅니다",
    body: "인사 20분 · 걷기 25분 · 살리다 15분 · 아브라소 20분 · 한 곡 10분. 스텝을 외우기 전에 몸이 먼저 편해집니다.",
  },
  {
    title: "짝은 원장이 맞춰 드립니다",
    body: "파트너 없이 오셔도 그날 자리를 맞춥니다. 4주 동안 같은 사람과만 추지 않습니다.",
  },
  {
    title: "신발은 운동화면 충분합니다",
    body: "처음부터 힐을 사지 않으셔도 됩니다. 드레스룸·사물함이 있어 갈아입고 들어가시면 됩니다.",
  },
];

const NUMBERS = [
  { no: "24년차", label: "부부 원장 경력", sub: "2002년 시작" },
  { no: "17년", label: "개원 이후 한 자리", sub: "2009년 강남" },
  { no: "10,000명+", label: "누적 수강생", sub: "2026년 기준" },
  { no: "92.6%", label: "재수강률", sub: "11월 등록 95명" },
  { no: "80%", label: "첫 방문이 혼자", sub: "채널 공통 집계" },
];

const HERITAGE = [
  {
    year: "2002",
    title: "탱고를 처음 잡다",
    body: "그때는 취미였습니다. 퇴근하고 한 곡 추는 일이 하루의 끝이었습니다.",
  },
  {
    year: "2004",
    title: "부에노스아이레스",
    body: "방송작가를 그만두고 떠났습니다. 그 뒤로 열 번을 더 다녀왔습니다.",
  },
  {
    year: "2009",
    title: "강남, 2층 홀을 열다",
    body: "동호회가 아니라 순서대로 쌓는 학교를 만들고 싶었습니다. 같은 층, 같은 홀에서 17년입니다.",
  },
  {
    year: "2023",
    title: "로마, 부부 챔피언",
    body: "남편 태봉과 둘이 FARABUTE Tango Fest에서 부부 챔피언이 되었습니다.",
  },
  {
    year: "2026",
    title: "1만 명, 그리고 지금",
    body: "지금까지 이 홀을 지나간 수강생이 1만 명을 넘었습니다. 오늘도 걷기부터 시작합니다.",
  },
];

const COMPARE = [
  {
    row: "가르치는 장르",
    club: "탱고 중심이지만 사람마다 배운 폭이 다릅니다",
    dance: "살사·자이브 등 여러 과목, 탱고는 한 과목",
    ours: "탱고 한 장르만 17년",
  },
  {
    row: "배우는 순서",
    club: "정해진 커리큘럼이 없는 경우가 많습니다",
    dance: "과목별로 있으나 반 구성에 따라 다릅니다",
    ours: "원데이 → 초급 4주 → 다음 레벨",
  },
  {
    row: "파트너",
    club: "개인이 구해야 하는 자리",
    dance: "개인이 구해야 하는 자리",
    ours: "그날 원장이 자리를 맞춤",
  },
  {
    row: "첫날",
    club: "눈치로 시작",
    dance: "반에 따라 다름",
    ours: "걷기부터, 90분 안에 한 곡",
  },
  {
    row: "비용",
    club: "회비·파티비 별도",
    dance: "과목마다 별도",
    ours: "원데이 3만 원 · 4주 10만 원, 숨은 비용 0원",
  },
  {
    row: "주 연령",
    club: "다양",
    dance: "20·30대 비중이 높은 곳이 많음",
    ours: "40·50대가 75%",
  },
];

const CLASSES = [
  {
    tag: "처음이라면",
    name: "원데이 체험",
    spec: "90분 · 30,000원",
    body: "운동화로 오셔서 걷기부터. 원데이 후 당일 정규 등록하면 1만 원 할인, 네이버 리뷰를 남기면 1만 원 추가 할인됩니다.",
    src: "/images/warmwhite/hero-hall.jpg",
    alt: "엘땅고 강남본점 홀 — 원목 마루와 딥그린 벽",
  },
  {
    tag: "4주 과정",
    name: "정규 초급 4주",
    spec: "주 1회 90분 · 100,000원",
    body: "수 19:00 평일직장인반 · 일 17:00 주말반 · 월 11:30 웰니스 낮반. 원데이 후 당일 등록하면 1만 원 할인으로 첫 4주 90,000원, 리뷰 남기면 1만 원 추가 할인으로 80,000원입니다.",
    src: "/images/warmwhite/space-hall.jpg",
    alt: "수업 전 엘땅고 홀 — 유리창과 원목 마루",
  },
  {
    tag: "여성 특화",
    name: "땅게라클래스 원데이",
    spec: "35,000원",
    body: "여성끼리 걷고 이어지는 감각을 익히는 클래스. 처음 오셔도 부담이 적습니다.",
    src: "/images/warmwhite/director-portrait.jpg",
    alt: "버건디 드레스를 입고 문가에 선 이인경 원장",
  },
  {
    tag: "기업·기관",
    name: "B2B 탱고 워크숍",
    spec: "인원·일정에 맞춰 견적",
    body: "연말 행사·팀 빌딩·기관 강의까지. 인원과 일정에 맞춰 24년차 부부 원장이 진행합니다.",
    src: "/images/warmwhite/entrance.jpg",
    alt: "엘땅고 강남본점 입구 — 골드 현판",
  },
];

const SCHEDULE = [
  { day: "수요일 19:00", name: "평일직장인반", note: "퇴근하고 오시는 분이 많은 반" },
  { day: "일요일 17:00", name: "주말반", note: "주말 오후를 쓰는 반" },
  { day: "월요일 11:30", name: "웰니스 낮반 (Lv.1)", note: "낮이 편한 분, 50·60대 함께" },
];

const REVIEWS = [
  {
    quote: "소셜댄스 첫 도전인 몸치인 저에게 어렵지 않게 따라갈 수 있었어요.",
    who: "profmina",
    when: "2026. 4. · 네이버 플레이스 방문자 리뷰",
  },
  {
    quote:
      "탱고를 1년 가까이 배웠는데 실력이 잘 안 늘어서 고민했는데, 엘땅고에 와서 정말 체계적으로 배울 수 있었어요.",
    who: "cc101313",
    when: "2025. 7. · 네이버 플레이스 방문자 리뷰",
  },
  {
    quote: "1일 체험으로 시작해서 벌써 일 년이 훌쩍 넘었네요. 수업이 체계적이어서 추천합니다.",
    who: "드레양",
    when: "2025. 7. · 네이버 플레이스 방문자 리뷰",
  },
];

const FAQ = [
  {
    q: "탱고가 처음인데 무엇부터 시작하나요?",
    a: "원데이 체험 90분부터 시작하시면 됩니다. 3만 원이고, 마음에 드시면 4주 초급반으로 이어집니다. 원데이 후 당일 등록하면 1만 원 할인, 리뷰를 남기면 1만 원 추가 할인됩니다.",
  },
  {
    q: "혼자 가도 되나요?",
    a: "네. 첫 방문의 80%가 혼자 옵니다. 짝이 없어도 그날 오신 분들끼리 돌아가며 추고, 자리는 원장이 맞춥니다.",
  },
  {
    q: "몸치인데 괜찮을까요?",
    a: "네. 첫 수업은 걷기부터입니다. 스텝을 외우는 수업이 아니라, 몸의 무게를 옮기는 수업으로 시작합니다.",
  },
  {
    q: "뭘 신고 가야 하나요?",
    a: "운동화면 충분합니다. 힐은 하시고 싶어질 때 사셔도 됩니다. 드레스룸과 사물함이 있습니다.",
  },
  {
    q: "4주 중에 못 가는 날이 생기면요?",
    a: "같은 레벨의 다른 요일 수업으로 보강합니다. 수 19:00 반과 일 17:00 반을 서로 오가는 식입니다.",
  },
  {
    q: "주차는 어떻게 하나요?",
    a: "바로 옆 언구비공영주차장이 도보 1분입니다. 1시간 1,800원이고 24시간 운영합니다.",
  },
  {
    q: "수강료는 어떻게 결제하나요?",
    a: "카드·현금·계좌이체 모두 됩니다. 온누리상품권도 쓸 수 있습니다(상품권 10% 할인 구매 기준). 교재비나 입회비는 따로 없습니다.",
  },
];

export default function Home3qPage() {
  return (
    <main className="hq">
      {/* ───────────── 상단 신뢰 라인 ───────────── */}
      <div className="hq-trustbar">
        <div className="hq-wrap hq-trustbar-in">
          <p>강남 탱고 전문 · 부부 원장 24년차 · 17년 누적 1만 명</p>
          <a href={TEL}>{TEL_TEXT}</a>
        </div>
      </div>

      {/* ───────────── 히어로 ───────────── */}
      <section className="hq-hero">
        <div className="hq-hero-media">
          <div className="hq-hero-img wide">
            <Image
              src="/images/warmwhite/hero-hall.jpg"
              alt="엘땅고 강남본점 홀 — 원목 마루와 딥그린 벽, 샹들리에"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hq-hero-img tall">
            <Image
              src="/images/home-3q/hero-tall.jpg"
              alt="엘땅고 강남본점 홀 — 딥그린 벽에 EL TANGO 로고와 원목 마루"
              fill
              sizes="100vw"
            />
          </div>
        </div>

        <div className="hq-wrap hq-hero-in">
          <p className="hq-eyebrow">SINCE 2009 · 신논현역 1번 출구 도보 4분</p>

          <h1>
            탱고 첫날 밤,
            <br />
            &lsquo;혼자 가도 될까?&rsquo;
            <br />
            걱정하지 않으셔도 됩니다
          </h1>

          <p className="hq-lead">
            운동화 한 켤레면 충분합니다. 첫 방문의 80%가 혼자 오고, 2009년부터 같은 자리에서
            부부 원장이 첫 90분을 직접 안내합니다.
          </p>

          <ul className="hq-chips">
            {CHIPS.map((c) => (
              <li key={c.key}>
                <b>{c.key}</b>
                <span>{c.label}</span>
              </li>
            ))}
          </ul>

          <div className="hq-hero-act">
            <a className="hq-btn" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 90분 · 3만 원
            </a>
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 가 아닌 <a> 로 건다. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="hq-btn ghost" href={GUIDE}>
              첫 수업 안내서 (무료)
            </a>
          </div>

          <p className="hq-hero-note">서울 서초구 주흥길 12, 2층 · 17년째 같은 홀 · 누적 1만 명</p>
        </div>
      </section>

      {/* ───────────── 걱정 → 안심 ───────────── */}
      <section className="hq-sec">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">First night</p>
            <h2>
              탱고 시작할 때,
              <br />
              이런 점이 가장 어렵습니다
            </h2>
            <p className="hq-sub">
              상담에서 가장 많이 나오는 다섯 가지입니다. 어려운 건 춤이 아니라 첫 문턱이어서,
              그 문턱부터 같이 넘습니다.
            </p>
          </header>

          <ol className="hq-worries">
            {WORRIES.map((w, i) => (
              <li key={w.q}>
                <span className="hq-worry-no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{w.q}</h3>
                  <p>{w.a}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="hq-comfort">
            {COMFORT.map((c) => (
              <article key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 수상과 현장 ───────────── */}
      <section className="hq-sec hq-sec-cream">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Proof</p>
            <h2>수상과 현장이 증명합니다</h2>
            <p className="hq-sub">
              취미로 시작한 두 사람이 부부로 세계대회에 나가기까지 24년이 걸렸습니다. 그 시간이
              초급반의 순서를 만들었습니다.
            </p>
          </header>

          <div className="hq-proof">
            <figure className="hq-proof-photo wide">
              <Image
                src="/images/warmwhite/award-farabute.jpg"
                alt="2023 로마 FARABUTE Tango Fest 부부 챔피언 — 이인경·길태호 원장이 트로피를 들고 있다"
                width={1800}
                height={1200}
                sizes="(max-width: 899px) 100vw, 640px"
              />
              <figcaption>
                2023 로마 FARABUTE Tango Fest · 부부 챔피언 · 사진 © Marcelo Direnzo
              </figcaption>
            </figure>

            <figure className="hq-proof-photo">
              <Image
                src="/images/warmwhite/space-hall.jpg"
                alt="엘땅고 강남본점 홀 — 수업 전 원목 마루와 유리창"
                width={1152}
                height={993}
                sizes="(max-width: 899px) 100vw, 380px"
              />
              <figcaption>강남본점 홀 · 17년째 같은 바닥</figcaption>
            </figure>
          </div>

          <figure className="hq-film">
            <VideoFacade
              id="KkIRyNhdwt0"
              poster="/images/home-3q/film-poster.jpg"
              title="결혼 22년차 부부가 탱고 배우고 진짜 놀란 이유 (4050 부부 취미) — 엘땅고"
            />
            <figcaption>
              결혼 22년차 부부가 탱고 배우고 진짜 놀란 이유 (4050 부부 취미) · 탱고학원 엘땅고
            </figcaption>
          </figure>

          <div className="hq-numbers">
            {NUMBERS.map((n) => (
              <div key={n.no}>
                <p className="hq-big">{n.no}</p>
                <p className="hq-num-label">{n.label}</p>
                <p className="hq-num-sub">{n.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 연혁 ('나') ───────────── */}
      <section className="hq-sec">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Heritage · 2002–2026</p>
            <h2>
              한 사람이 탱고를 만나
              <br />
              학원이 되기까지
            </h2>
            <p className="hq-sub">
              유행을 따라 장르를 바꾼 적이 없습니다. 2002년에 잡은 한 장르를 지금까지 가르쳐
              왔습니다.
            </p>
          </header>

          <div className="hq-heritage">
            <div className="hq-heritage-photo">
              <Image
                src="/images/home-3q/couple-directors.jpg"
                alt="엘땅고 부부 원장 이인경·길태호 — 버건디 드레스와 턱시도"
                width={1080}
                height={1080}
                sizes="(max-width: 899px) 100vw, 420px"
              />
              <p className="hq-credit">이인경 · 길태호 · 엘땅고 강남본점 부부 원장</p>
            </div>

            <ol className="hq-years">
              {HERITAGE.map((h) => (
                <li key={h.year}>
                  <span className="hq-year">{h.year}</span>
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

      {/* ───────────── 비교 ('세상') ───────────── */}
      <section className="hq-sec hq-sec-green">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Why EL TANGO</p>
            <h2>
              왜 엘땅고인가,
              <br />
              한 장으로 비교합니다
            </h2>
            <p className="hq-sub">
              어디서 배우든 틀린 선택은 없습니다. 다만 처음 시작하는 사람에게는 순서가 있는
              곳이 4주를 채우게 합니다.
            </p>
          </header>

          <div className="hq-compare-cards">
            {COMPARE.map((c) => (
              <article key={c.row}>
                <h3>{c.row}</h3>
                <p>
                  <span>동호회</span>
                  {c.club}
                </p>
                <p>
                  <span>여러 장르 학원</span>
                  {c.dance}
                </p>
                <p className="ours">
                  <span>엘땅고</span>
                  {c.ours}
                </p>
              </article>
            ))}
          </div>

          <div className="hq-table-scroll hq-desktop-only">
            <table className="hq-compare">
              <caption className="hq-caption">
                동호회 · 여러 장르를 가르치는 학원 · 엘땅고 강남본점 비교(2026년 12월 기준)
              </caption>
              <thead>
                <tr>
                  <th scope="col">기준</th>
                  <th scope="col">동호회</th>
                  <th scope="col">여러 장르 학원</th>
                  <th scope="col" className="ours">
                    엘땅고
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((c) => (
                  <tr key={c.row}>
                    <th scope="row">{c.row}</th>
                    <td>{c.club}</td>
                    <td>{c.dance}</td>
                    <td className="ours">{c.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────── 본질 3원칙 ───────────── */}
      <section className="hq-sec">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Craft</p>
            <h2>거품은 빼고, 본질에 집중합니다</h2>
          </header>

          <div className="hq-pillars">
            <article>
              <p className="hq-pillar-no">01</p>
              <h3>탱고 한 장르만 17년</h3>
              <p>
                2009년에 연 홀에서 다른 장르를 열지 않았습니다. 대신 초급에서 무엇을 먼저
                잡아야 하는지가 정리됐습니다. 걷기, 무게중심, 아브라소 순서입니다.
              </p>
            </article>
            <article>
              <p className="hq-pillar-no">02</p>
              <h3>부부 원장이 직접 지도합니다</h3>
              <p>
                첫 90분과 4주 초급은 24년차 부부 원장이 맡습니다. 섭외한 강사가 아니라, 같은
                홀에서 계속 가르쳐 온 두 사람입니다.
              </p>
            </article>
            <article>
              <p className="hq-pillar-no">03</p>
              <h3>숨은 비용이 없습니다</h3>
              <p>
                교재비 없고, 입회비 없습니다. 원데이 3만 원, 4주 10만 원. 원데이 후 당일
                등록하면 1만 원 할인, 리뷰를 남기면 1만 원 추가 할인됩니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ───────────── 대표 클래스 ───────────── */}
      <section className="hq-sec hq-sec-cream">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Classes</p>
            <h2>가격부터 먼저 보여드립니다</h2>
            <p className="hq-sub">
              상담에서 달라지는 금액이 없습니다. 화면에 있는 가격이 기준입니다.
            </p>
          </header>

          <div className="hq-grid">
            {CLASSES.map((c) => (
              <article className="hq-card" key={c.name}>
                <div className="hq-card-media">
                  <Image src={c.src} alt={c.alt} fill sizes="(max-width: 719px) 100vw, 25vw" />
                  <span className="hq-tag">{c.tag}</span>
                </div>
                <div className="hq-card-body">
                  <h3>{c.name}</h3>
                  <p className="hq-spec">{c.spec}</p>
                  <p className="hq-body">{c.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="hq-schedule">
            <h3>초급반 시간표</h3>
            <div className="hq-table-scroll">
              <table>
                <caption className="hq-caption">
                  2026년 12월 기준 · 주 1회 90분 · 4주 100,000원(원데이 후 당일 등록 시 1만 원 할인 90,000원 · 리뷰 남기면 1만 원 추가 할인 80,000원)
                </caption>
                <thead>
                  <tr>
                    <th scope="col">요일 · 시간</th>
                    <th scope="col">반</th>
                    <th scope="col">이런 분께</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE.map((s) => (
                    <tr key={s.day}>
                      <th scope="row">{s.day}</th>
                      <td>{s.name}</td>
                      <td>{s.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="hq-note">
              월요일 낮반은 Lv.1 11:30 · Lv.2 12:30 · Lv.3 13:30으로 이어집니다. 그 주에 자리가
              있는지는 네이버 예약이나 <span className="hq-tel">{TEL_TEXT}</span>로 확인하시면
              정확합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── 후기 ───────────── */}
      <section className="hq-sec">
        <div className="hq-wrap">
          <header className="hq-head">
            <p className="hq-label">Reviews</p>
            <h2>먼저 시작한 분들의 말</h2>
            <p className="hq-sub">
              네이버 플레이스에 남겨 주신 방문자 리뷰에서 그대로 옮겼습니다.
            </p>
          </header>

          <div className="hq-reviews">
            {REVIEWS.map((r) => (
              <figure key={r.who}>
                <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption>
                  <b>{r.who}</b>
                  <span>{r.when}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="hq-sec hq-sec-cream">
        <div className="hq-wrap hq-faq-wrap">
          <header className="hq-head">
            <p className="hq-label">FAQ</p>
            <h2>궁금한 점, 미리 답해드려요</h2>
          </header>

          <div className="hq-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 오시는 길 + 마무리 CTA ───────────── */}
      <section className="hq-sec">
        <div className="hq-wrap">
          <div className="hq-visit">
            <div className="hq-visit-rows">
              <header className="hq-head">
                <p className="hq-label">Visit</p>
                <h2>오시는 길</h2>
              </header>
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

            <div className="hq-visit-photo">
              <Image
                src="/images/warmwhite/entrance.jpg"
                alt="엘땅고 강남본점 입구 — 2층 골드 현판"
                width={1400}
                height={824}
                sizes="(max-width: 899px) 100vw, 520px"
              />
            </div>
          </div>

          <div className="hq-cta">
            <p className="hq-cta-quote">
              &ldquo;&lsquo;탱고가 처음입니다&rsquo; 한마디면 됩니다.
              <br />
              나머지는 17년 1만 명의 경험으로 안내해 드립니다.&rdquo;
            </p>
            <p className="hq-cta-sub">
              예약이 아니어도 괜찮습니다. 무엇을 물어볼지 모르셔도, 처음이라는 말만 주세요.
            </p>
            <div className="hq-cta-act">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="hq-btn" href={GUIDE}>
                첫 수업 안내서 보기
              </a>
              <a className="hq-btn ghost" href={TEL}>
                전화 {TEL_TEXT}
              </a>
            </div>
            <p className="hq-cta-note">
              <a href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
                네이버 원데이 예약
              </a>
              <span aria-hidden="true"> · </span>
              <a href={MAP} target="_blank" rel="noopener noreferrer">
                네이버 지도로 보기
              </a>
            </p>
          </div>
        </div>
      </section>

      <footer className="hq-foot">
        <div className="hq-wrap">
          <span className="hq-foot-brand">EL TANGO</span>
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
