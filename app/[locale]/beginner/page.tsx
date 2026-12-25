import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { BeginnerApplySection } from "./beginner-form";
import "./beginner.css";

/* /guide 는 next.config rewrite 로 public/guide.html 을 받는 주소라 <Link>(typedRoutes) 대신 <a> 로 건다. */
/* eslint-disable @next/next/no-html-link-for-pages */

/**
 * /beginner — 정규 4주 초급반(Lv.1) 신청 전용 페이지 (2026-12-22 전면 리뉴얼).
 *
 * · /oneday(원데이 체험·30초 신청·밤 바탕)와 겹치지 않게, 원데이 문구·링크·
 *   가격(30,000원 / 첫 4주 70,000원)을 이 화면에서 모두 걷어냈다.
 * · 4주 로드맵 → 시작 전 세 가지 → 실제 네이버 리뷰 → 반 선택·수강료·인라인 신청서
 *   (#apply, beginner-form.tsx) → 원장 → 오시는 길.
 * · 따로 있던 `월·수·일 네 반` 카드 섹션과 `TIME TABLE · TUITION` 시간표를 신청서
 *   안의 반 선택 카드(1단계) 하나로 합쳤다(2026-12-22 "하나로 합치기"). 네 반은
 *   이 화면 전체에서 #apply 안에 한 번만 나온다.
 * · 신청은 구글 폼(forms.gle) 링크 대신 이 화면 안에서 바로 받는다(beginner-form.tsx):
 *   히어로·오시는 길·하단 바의 `초급반 신청하기`는 모두 #apply 로 스크롤한다.
 *   제출은 POST /api/beginner → Apps Script → 수강신청 시트, 접수 뒤 완료 화면과
 *   입금 계좌 카드를 보여 준다.
 * · 수업 길이는 반마다 다르다(2026-12-22 원장님 정정, 표시 순서 일 → 수 저녁 → 수 낮 → 월):
 *     일 17:00–18:30 주말반 90분 · 수 19:00–20:30 평일 저녁반 90분 ·
 *     수 11:30–12:30 수요일 낮반 60분 · 월 11:30–12:20 낮반 50분.
 *   네 반 모두 1월 첫 주 개강: 1/4(월) · 1/6(수) · 1/3(일).
 * · 전화 유도(tel: 링크·전화 버튼) 없음. 안심번호 0507-1404-9899 는 푸터·오시는 길에
 *   글자로만 둔다.
 * · 사이트 공통 헤더·하단고정바(원데이 예약·전화 상담)는 beginner.css 의
 *   `body:has(.bn)` 규칙으로 이 화면에서만 감추고, 이 페이지의 자체 헤더·하단 바를 쓴다.
 * · 기존 라우트·공유 컴포넌트는 한 줄도 건드리지 않는다. 이 폴더
 *   (page.tsx · beginner.css)만 수정한다.
 *   2026-12-25: 2027년 1월 정규 초급 주 전환 랜딩이 되어 검색 색인을 허용한다
 *   (noindex → index, canonical /beginner, sitemap·llms.txt 추가).
 *
 * 사실 기준(2026-12-22): 2002년 시작 24년차 · 2009년 개원 17년 · 누적 1만 명 ·
 * 2023 로마 FARABUTE 부부 챔피언(피쉬·태봉) · 정규 4주 100,000원 ·
 * 주차는 건물 옆 언구비공영주차장(1시간 1,800원).
 * 리뷰는 네이버 플레이스(20526245) 방문자 리뷰 원문만 옮겼다(지어낸 후기 없음).
 *
 * 2026-12-25 Phase 1 패치(원장님 확정 기준):
 * · 히어로에 `당일+리뷰 할인 최저 80,000원` · `등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시)` 노출.
 * · `서울 강남`을 title·description·히어로 배지·서브카피에 반영(H1 감성 문장은 그대로).
 * · 4개 반 카드에 3040 / 5060 트랙 태그와 반별 앵커(#sun-1700 · #wed-1900 · #wed-1130 · #mon-1130).
 * · 자주 묻는 질문(FAQ) 섹션 추가. 유입경로 필드는 beginner-form.tsx.
 */

const GUIDE = "/guide?source=beginner";
const NAVER_MAP = "https://map.naver.com/p/entry/place/20526245";
const NAVER_REVIEWS = `${NAVER_PLACE_URL}/review/visitor`;
const SAFETY_NUMBER = "0507-1404-9899";
const HERO_PHOTO = "/images/warmwhite/hero-hall.jpg";
const PAGE_URL = `${SITE_URL}/beginner`;

const PAGE_TITLE = "서울 강남 탱고 초급반 4주 신청 — 월·수·일 | 엘땅고 강남본점";
const PAGE_DESCRIPTION =
  "서울 강남·신논현역 4분, 탱고가 처음이어도 걷기부터. 주 1회·4주 정규 초급반 100,000원 · 당일+리뷰 할인 최저 80,000원 · 등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시). 3040 일 17:00·수 19:00 / 5060 수 11:30·월 11:30, 서초구 주흥길 12 2층.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  // 루트 레이아웃의 공유 OG·트위터 문구에는 원데이 안내가 들어 있어,
  // 이 화면의 메타에는 정규 초급반 문구만 따로 둔다.
  // canonical 을 지정하지 않으면 레이아웃의 홈(`/`) canonical 을 물려받아
  // 색인을 허용한 뒤 홈의 중복 페이지로 묶이므로 반드시 이 주소로 고정한다.
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/images/warmwhite/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "엘땅고 강남본점 댄스홀",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/warmwhite/og-cover.jpg"],
  },
  keywords: [
    "서울 탱고학원",
    "서울 탱고학원 추천",
    "강남 탱고",
    "강남 탱고학원",
    "신논현 탱고",
    "탱고 초급반",
    "탱고 정규반",
    "4주 초급반",
    "3040 탱고",
    "5060 탱고",
    "혼자 배우는 탱고",
    "서초 탱고",
    "엘땅고",
  ],
  robots: { index: true, follow: true },
};

/** 4주 로드맵 — /guide(첫 수업 안내서)의 4주 흐름과 같은 순서. */
const WEEKS = [
  {
    no: "01",
    week: "1주차",
    title: "안고 걷기",
    sub: "아브라소 · 까미나타",
    body: "낯선 사람과 편하게 안고 걷는 것부터. 발을 외우지 않고 무게를 주고받으며 긴장을 풉니다.",
  },
  {
    no: "02",
    week: "2주차",
    title: "음악에 맞춰 첫걸음",
    sub: "살리다",
    body: "한 걸음에 1~2초, 느린 곡 한 곡을 끝까지 멈추지 않고 걸어 봅니다.",
  },
  {
    no: "03",
    week: "3주차",
    title: "방향 바꾸기",
    sub: "오초(8자)",
    body: "앞으로만 걷던 몸이 돌기 시작합니다. 좁은 홀에서도 부딪히지 않게.",
  },
  {
    no: "04",
    week: "4주차",
    title: "파티에서 한 곡",
    sub: "토요 밀롱가",
    body: "아는 곡 한 곡, 아는 사람 한 명이면 충분합니다. 못 춰도 끝까지 서 있으면 성공입니다.",
  },
];

/** 시작 전에 가장 많이 받는 세 질문. */
const OBJECTIONS = [
  {
    no: "01",
    q: "파트너 없이 혼자 와도 되나요?",
    a: "네, 됩니다. 혼자 오시는 분이 대부분이고, 수업 중에는 짝을 바꿔 가며 섭니다. 인원은 그 자리에서 맞춥니다.",
    tail: "혼자 와도 서 있을 자리는 있습니다",
  },
  {
    no: "02",
    q: "몸치·박치인데 4주를 따라갈 수 있을까요?",
    a: "4주는 걷기부터입니다. 첫 시간은 춤이 아니라 한 걸음, 무게가 어디로 넘어가는지부터. 24년차 부부원장이 직접 봅니다.",
    tail: "운동화 신고 오시면 됩니다",
  },
  {
    no: "03",
    q: "뭘 준비해서 가야 하나요?",
    a: "바닥이 매끄러운 실내용 운동화와 움직임이 편한 복장이면 충분합니다. 2층에 드레스룸과 사물함이 있어 갈아입고 들어가시면 됩니다. 탱고 슈즈는 4주 뒤에 사도 늦지 않습니다.",
    tail: "드레스룸·사물함이 2층에 있습니다",
  },
];

/** 자주 묻는 질문 — 2026-12-25 Phase 1 (무료 재수강 · 할인 · 3040/5060 트랙). */
const FAQS = [
  {
    q: "등록 후에도 초급반을 다시 들을 수 있나요?",
    a: "네. 정규 초급반(Lv.1)에 등록하시면 등록 후 1년간 초급반을 무료로 재수강하실 수 있습니다. 정원 내 사전 신청 시 가능합니다.",
    tail: "등록 후 1년간 초급 무료 재수강 · 정원 내 사전 신청 시",
  },
  {
    q: "수강료 할인은 어떻게 받나요?",
    a: "정규 초급반 4주는 100,000원입니다. 원데이 체험 후 당일 등록하시면 1만 원 할인된 90,000원, 리뷰를 남기시면 1만 원을 더 할인해 최저 80,000원입니다.",
    tail: "당일 등록 1만 원 + 리뷰 1만 원 = 최저 80,000원",
  },
  {
    q: "3040 트랙과 5060 트랙은 무엇이 다른가요?",
    a: "둘 다 같은 Lv.1 초급반이고 4주 과정도 같습니다. 3040 트랙은 일 17:00·수 19:00(90분), 5060 트랙은 수 11:30(60분)·월 11:30(50분, 웰니스 Lv.1)입니다.",
    tail: "편한 시간과 연령대에 맞춰 고르시면 됩니다",
  },
];

export default async function BeginnerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main className="bn">
      {/* ─────────── 자체 헤더 (공통 헤더는 이 화면에서 감춘다) ─────────── */}
      <header className="bn-head">
        <div className="bn-wrap bn-head-in">
          <Link className="bn-brand" href="/" aria-label="엘땅고 홈">
            <b>EL TANGO</b>
            <span>강남 탱고학원 · 정규 초급반</span>
          </Link>
          <nav className="bn-nav" aria-label="페이지 메뉴">
            <a href="#apply">반 선택·신청</a>
            <a href="#course">4주 과정</a>
            <a href="#visit">오시는 길</a>
          </nav>
        </div>
      </header>

      {/* ─────────── 상단 훅 ─────────── */}
      <section className="bn-hero">
        <div className="bn-wrap">
          <p className="bn-eyebrow">
            <span aria-hidden>✦</span> 서울 강남 · 정규 초급반 Lv.1 · 월·수·일
          </p>

          <h1 className="bn-title">
            망설이던 탱고,
            <br />
            <em>오늘이 시작하기 딱 좋은 날!</em>
            <br />
            &apos;여인의 향기&apos; 속 주인공이 되어보세요~
          </h1>

          <p className="bn-sub">
            서울 강남 · 신논현역 1번 출구 도보 4분.
            <br className="bn-br" /> 매주 한 번, 같은 반 사람들과 걷기부터 한 곡까지 순서대로
            갑니다.
            <br className="bn-br" /> 월·수·일 네 반 중에 편한 날을 고르시면 됩니다.
          </p>

          <div className="bn-cta">
            <a className="bn-btn bn-btn--green" href="#apply">
              초급반 신청하기
              <span aria-hidden>→</span>
            </a>
            <a className="bn-btn bn-btn--line" href={GUIDE}>
              첫 수업 안내서
            </a>
          </div>

          <figure className="bn-hero-photo">
            <img
              src={HERO_PHOTO}
              alt="엘땅고 강남본점 홀 — 나무 마루와 초록 벽, 수업 전 모습"
              width={1600}
              height={1066}
            />
            <figcaption>서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분</figcaption>
          </figure>

          <dl className="bn-facts">
            <div>
              <dt>정규 4주</dt>
              <dd>100,000원</dd>
              <small>교재비·입회비 없음</small>
            </div>
            <div>
              <dt>수업</dt>
              <dd>주 1회</dd>
              <small>수 저녁·일 90분 · 수 낮 60분 · 월 50분</small>
            </div>
            <div>
              <dt>반</dt>
              <dd>네 반</dd>
              <small>일&nbsp;주말 · 수&nbsp;저녁 · 수&nbsp;낮 · 월&nbsp;낮</small>
            </div>
          </dl>

          <ul className="bn-perks" aria-label="등록 혜택">
            <li className="bn-perk">
              <span className="bn-perk-kicker">할인</span>
              <strong className="bn-perk-main">당일+리뷰 할인 최저 80,000원</strong>
              <span className="bn-perk-sub">
                원데이 후 당일 등록 1만 원 · 리뷰 남기면 1만 원 추가 할인
              </span>
            </li>
            <li className="bn-perk">
              <span className="bn-perk-kicker">재수강</span>
              <strong className="bn-perk-main">등록 후 1년간 초급 무료 재수강</strong>
              <span className="bn-perk-sub">정원 내 사전 신청 시</span>
            </li>
          </ul>

          <p className="bn-micro">
            2002년 시작 <b>24년차</b> · 2009년 개원 <b>17년</b> · 누적 <b>1만 명</b> · 2023 로마
            부부 챔피언
          </p>
        </div>
      </section>

      {/* ─────────── 4주 과정 ─────────── */}
      <section className="bn-sec bn-sec--paper" id="course" aria-labelledby="bn-course-title">
        <div className="bn-wrap">
          <p className="bn-label">4-WEEK COURSE</p>
          <h2 className="bn-h2" id="bn-course-title">
            4주 동안,
            <br />이 순서로 갑니다.
          </h2>
          <p className="bn-lead">
            1주차부터 4주차까지, 주마다 하나씩 가져갑니다. 어느 반이든 같은 순서로 이어집니다.
          </p>

          <ol className="bn-weeks">
            {WEEKS.map((w) => (
              <li key={w.no} className="bn-week">
                <span className="bn-week-no" aria-hidden>
                  {w.no}
                </span>
                <div>
                  <p className="bn-week-tag">{w.week}</p>
                  <h3>
                    {w.title}
                    <span>{w.sub}</span>
                  </h3>
                  <p>{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─────────── 시작 전에 세 가지 ─────────── */}
      <section className="bn-sec bn-sec--paper" aria-labelledby="bn-obj-title">
        <div className="bn-wrap">
          <p className="bn-label">BEFORE YOU START</p>
          <h2 className="bn-h2" id="bn-obj-title">
            시작 전에,
            <br />
            세 가지만.
          </h2>
          <p className="bn-lead">
            처음 문의로 가장 많이 오는 세 가지입니다. 여기서 답이 되지 않으면 첫 수업 안내서에
            더 자세히 적어 두었습니다.
          </p>

          <ul className="bn-obj">
            {OBJECTIONS.map((o) => (
              <li key={o.no}>
                <span className="bn-obj-no" aria-hidden>
                  {o.no}
                </span>
                <div className="bn-obj-body">
                  <h3>{o.q}</h3>
                  <p>{o.a}</p>
                  <p className="bn-obj-tail">{o.tail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─────────── 실제 네이버 방문자 리뷰 ─────────── */}
      <section className="bn-sec bn-sec--cream" aria-labelledby="bn-rev-title">
        <div className="bn-wrap">
          <p className="bn-label">REAL REVIEWS · NAVER</p>
          <h2 className="bn-h2" id="bn-rev-title">
            먼저 다녀간 분들이
            <br />남긴 말
          </h2>
          <p className="bn-lead">
            네이버 플레이스 방문자 리뷰 가운데, 초급반을 고민하는 분께 도움이 되는 세 편만
            그대로 옮겼습니다. 닉네임은 네이버에 공개된 그대로입니다.
          </p>

          <ul className="bn-rev">
            <li>
              <span className="bn-rev-tag">혼자 와도</span>
              <blockquote>
                &ldquo;친구 추천으로 혼자 엘땅고를 방문했습니다. … 초보자도 부담 없이 참여할 수
                있었습니다. 가보니 30대부터 60대까지 20여 명이 함께 연습하고 있었고 분위기도 정말
                좋았습니다.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 용용블루 · 2026. 6. 28. 방문
              </p>
            </li>
            <li>
              <span className="bn-rev-tag">기초가 탄탄한 수업</span>
              <blockquote>
                &ldquo;이제 탱고 접한지 1달하고 반 되었는데 … 기초 수업이 탄탄하고 강사님들도 많고
                선배님들이 많아서 1개월 짜리 초보자를 잘 끌어주셨어요.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 필라테스애플 · 2026. 5. 16. 방문
              </p>
            </li>
            <li>
              <span className="bn-rev-tag">요일·레벨별 수업</span>
              <blockquote>
                &ldquo;기초부터 고급과정까지 잘 세분화 돼있어서 필요에 따라 요일/레벨별로 골라서
                수강 할 수 있어요. 여가 취미활동으로 부담없이 다니기에 좋아요.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 언제나6043 · 2026. 9. 13. 방문
              </p>
            </li>
          </ul>

          <a className="bn-more" href={NAVER_REVIEWS} target="_blank" rel="noopener noreferrer">
            네이버 방문자 리뷰 더 보기 <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      {/* ─────────── 자주 묻는 질문 (2026-12-25 Phase 1) ─────────── */}
      <section className="bn-sec bn-sec--paper" id="faq" aria-labelledby="bn-faq-title">
        <div className="bn-wrap">
          <p className="bn-label">FAQ</p>
          <h2 className="bn-h2" id="bn-faq-title">
            등록하기 전에,
            <br />
            자주 묻는 질문.
          </h2>
          <p className="bn-lead">
            재수강·할인·트랙에 대해 가장 많이 묻는 세 가지입니다.
          </p>

          <ul className="bn-obj">
            {FAQS.map((f, i) => (
              <li key={f.q}>
                <span className="bn-obj-no" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="bn-obj-body">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                  <p className="bn-obj-tail">{f.tail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─────────── 반 선택 · 인라인 신청서 (#apply, beginner-form.tsx) ─────────── */}
      <BeginnerApplySection />

      {/* ─────────── 원장 ─────────── */}
      <section className="bn-sec bn-sec--paper" aria-labelledby="bn-dir-title">
        <div className="bn-wrap bn-dir">
          <figure className="bn-dir-photo">
            <img
              src="/images/home-3q/couple-directors.jpg"
              alt="엘땅고 부부원장 피쉬와 태봉"
              width={1080}
              height={1080}
              loading="lazy"
            />
          </figure>
          <div className="bn-dir-body">
            <p className="bn-label">DIRECTORS</p>
            <h2 className="bn-h2" id="bn-dir-title">
              24년차 부부원장이
              <br />
              직접 가르칩니다.
            </h2>
            <p>
              2002년에 탱고를 시작해 2026년 24년차, 2009년에 문을 연 뒤 17년 동안 탱고 한 장르만
              가르쳐 왔습니다. 2023년 로마 FARABUTE 탱고 페스티벌에서 부부로 챔피언이 됐고, 그동안
              함께한 수강생이 1만 명을 넘습니다.
            </p>
            <p className="bn-dir-small">
              초급반은 부부원장이 직접 봅니다. 첫날 걷는 자세부터, 손을 잡는 거리까지.
            </p>
            <a
              className="bn-dir-award"
              href={NAVER_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              2023 로마 FARABUTE 부부 챔피언 · 피쉬 &amp; 태봉
            </a>
          </div>
        </div>
      </section>

      {/* ─────────── 오시는 길 ─────────── */}
      <section className="bn-sec bn-visit" id="visit" aria-labelledby="bn-visit-title">
        <div className="bn-wrap">
          <p className="bn-label">PLACE</p>
          <h2 className="bn-h2" id="bn-visit-title">
            신논현역 1번 출구,
            <br />
            도보 4분
          </h2>

          <a className="bn-map" href={NAVER_MAP} target="_blank" rel="noopener noreferrer">
            <img
              src="/images/map.png"
              alt="신논현역에서 엘땅고 강남본점까지의 위치를 표시한 지도"
              width={1908}
              height={1624}
              loading="lazy"
            />
            <span>네이버 지도에서 보기 ↗</span>
          </a>

          <dl className="bn-visit-rows">
            <div>
              <dt>주소</dt>
              <dd>서울 서초구 주흥길 12, 2층 (신논현역 1번 출구 도보 4분)</dd>
            </div>
            <div>
              <dt>주차</dt>
              <dd>건물 옆 언구비공영주차장 · 1시간 1,800원</dd>
            </div>
            <div>
              <dt>수업</dt>
              <dd>일 17:00(90분) · 수 19:00(90분) · 수 11:30(60분) · 월 11:30(50분)</dd>
            </div>
            <div>
              <dt>문의</dt>
              <dd>{SAFETY_NUMBER} (안심번호)</dd>
            </div>
          </dl>

          <div className="bn-apply bn-apply--end">
            <a className="bn-btn bn-btn--green" href="#apply">
              초급반 신청하기
              <span aria-hidden>→</span>
            </a>
            <a
              className="bn-btn bn-btn--line"
              href={NAVER_MAP}
              target="_blank"
              rel="noopener noreferrer"
            >
              네이버 지도 보기
            </a>
          </div>
        </div>
      </section>

      <footer className="bn-foot">
        <div className="bn-wrap">
          <p className="bn-foot-brand">EL TANGO</p>
          <p className="bn-foot-classes">
            정규 초급반 Lv.1 · 일 17:00(90분) · 수 19:00(90분) · 수 11:30(60분) · 월 11:30(50분) ·
            4주 100,000원
          </p>
          <p>
            서울탱고아카데미 엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층 · {SAFETY_NUMBER}
          </p>
          <p className="bn-foot-links">
            <Link href="/">엘땅고 홈</Link>
            <Link href="/privacy">개인정보처리방침</Link>
            <a href={GUIDE}>첫 수업 안내서</a>
          </p>
        </div>
      </footer>

      {/* ─────────── 모바일 하단 고정 바 (전화·원데이 없음) ─────────── */}
      <div className="bn-bar" role="navigation" aria-label="초급반 신청 바로가기">
        <a className="bn-bar-guide" href={GUIDE}>
          첫 수업 안내서
        </a>
        <a className="bn-bar-apply" href="#apply">
          초급반 신청하기
        </a>
      </div>
    </main>
  );
}
