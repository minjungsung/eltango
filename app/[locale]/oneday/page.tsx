import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { PAY_ACCOUNT } from "@/lib/payment";
import { BOOKING_URLS } from "@/lib/oneday";
import { OnedayAccount, OnedayForm } from "./oneday-form";
import "./oneday.css";

/**
 * /oneday — 연령대별 원데이·초급 신청 페이지.
 *
 * 기존 Netlify `eltango.netlify.app/oneday`(연령대를 고르면 수업 목록이 갈리는 30초 신청서)를
 * Vercel 사이트로 옮긴 화면이다. 옛 화면의 구조(연령대 → 희망 수업 → 성별 → 경험 → 유입 → 성함)
 * 는 그대로 두고, 시간표를 2026-12-17 기준으로 고쳤다:
 *  · 20~50대  수 19:00 평일반 90분 · 일 17:00 주말반 90분 · 월 11:30 웰니스 낮반 50분(11:30–12:20) · 수 11:30 웰니스 낮반 60분(11:30–12:30)
 *  · 60대+    월 11:30–12:20(50분) · 수 11:30–12:30(60분) 낮반만 (옛 `월 오전 10:30` 표기는 모두 11:30)
 * 2026-12-25 수업 길이 정정: 월 웰니스 Lv.1 은 11:30–12:20 50분, 수 낮반은 11:30–12:30 60분.
 * 수강료: 원데이 90분 30,000원 · 정규 초급 4주 100,000원
 *        · 원데이 후 당일 초급 등록 시 1만 원 할인(첫 4주 90,000원) · 리뷰 남기면 1만 원 추가 할인(80,000원). 계좌·안심번호는 lib/payment·이 파일.
 * 신청 저장은 app/api/oneday → 기존 Apps Script 파이프라인(수강신청 시트).
 *
 * 기존 홈·페이지는 건드리지 않는다. 이 폴더의 세 파일(page.tsx · oneday-form.tsx ·
 * oneday.css)과 lib/oneday.ts · app/api/oneday/route.ts 만 새로 추가했다.
 * CSS 선택자는 전부 .od 아래로만 스코프한다.
 */

const PAGE_URL = `${SITE_URL}/oneday`;
const TEL = "0507-1404-9899";
const KAKAO_URL = "https://open.kakao.com/o/sVeY3gPi";

/**
 * 2026-12-17 원장님 지시.
 *  1) 히어로 보조 버튼: 첫 수업 안내서 → 네이버 지도 (엘땅고 강남본점 플레이스 20526245).
 *     "첫 수업 안내서 말고 네이버 지도 버튼으로" — 원데이보다 정규수업 신청 쪽 가능성이 크니,
 *     읽을거리 대신 지도로 위치·영업시간을 바로 보게 한다.
 *  2) 땅게라 클래스 문구는 이 페이지에서 전부 뺀다(희망 수업 도움말·수강료 카드).
 *  3) "최대한 전화는 받지 말자" — 문의 유도는 카톡 1:1 · 신청서로 돌리고, 전화번호는
 *     오시는 길·푸터에 정보로만 적는다(tel: 링크를 걸지 않는다).
 *  4) 히어로 아래 3줄 요약 카드(od-facts)는 삭제 — 수강료·오시는 길 절과 내용이 반복된다.
 *     지운 자리는 비우지 않고, 버튼 아래에서 신청서 1번(연령대)으로 바로 이어지게 붙였다.
 *
 * 2026-12-23 원장님 승인("좋아") — 원데이 결제를 쉽게.
 *  · 히어로 주 버튼은 네이버 원데이 예약(상품 8200234 · N페이 선결제 30,000원 · 바로확정)으로
 *    새 탭 연결한다. 클릭 전환(InitiateCheckout)은 conversion-tracker 가 href 로 자동으로 잡는다.
 *  · 계좌입금·간편 신청을 원하는 분은 주 버튼 바로 아래 작은 링크(계좌입금·간편 신청하기)로
 *    기존 신청서(#apply)에 이어지게 남겨 둔다. 초급 정규반(BOOKING_URLS.regular)은 쓰지 않는다.
 */

export const metadata: Metadata = {
  title: "원데이 & 초급 클래스 신청 — 강남 엘땅고",
  description:
    "연령대를 고르면 지금 열려 있는 수업만 보여 드립니다. 원데이 90분 30,000원, 정규 초급반 4주 100,000원. 원데이 후 당일 정규반 등록 시 1만 원 할인으로 첫 4주 90,000원, 리뷰 남기면 1만 원 추가 할인으로 80,000원. 등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시). 60대 이상은 관절에 무리 없는 월·수 오전 11:30 낮반(월 50분, 수 60분). 서초구 주흥길 12 2층, 신논현역 1번 출구 도보 4분.",
  keywords: [
    "강남 탱고 원데이",
    "탱고 원데이 클래스",
    "탱고 초급반",
    "60대 탱고",
    "시니어 탱고",
    "아르헨티나 탱고 배우기",
    "엘땅고",
    "서울탱고아카데미",
    "신논현 탱고",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "원데이 & 초급 클래스 신청 — 강남 엘땅고",
    description:
      "연령대만 고르면 끝, 30초 신청. 원데이 90분 30,000원 · 정규 초급 4주 100,000원 · 60대+는 월·수 오전 11:30 낮반.",
    type: "website",
    url: PAGE_URL,
    locale: "ko_KR",
    images: [
      {
        url: `${SITE_URL}/images/warmwhite/og-cover.jpg`,
        width: 1200,
        height: 630,
        alt: "엘땅고 강남본점 댄스홀",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "원데이 & 초급 클래스 신청 — 강남 엘땅고",
    description: "연령대만 고르면 끝, 30초 신청 · 원데이 90분 30,000원 · 신논현역 도보 4분",
    images: [`${SITE_URL}/images/warmwhite/og-cover.jpg`],
  },
  robots: { index: true, follow: true },
};

export default async function OnedayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <div className="od">
      <header className="od-top">
        <Link className="od-brand" href="/" aria-label="엘땅고 홈">
          EL TANGO
          <span>강남 탱고학원</span>
        </Link>
        <nav className="od-top-nav" aria-label="페이지 메뉴">
          <a href="#apply" className="is-cta">
            신청서 쓰기
          </a>
          <a
            href={KAKAO_URL}
            className="od-top-kakao"
            target="_blank"
            rel="noopener noreferrer"
          >
            카톡 1:1 문의
          </a>
        </nav>
      </header>

      <main>
        {/* ─────────── 첫 화면 ─────────── */}
        <section className="od-hero">
          <div className="od-wrap od-hero-in">
            <p className="od-eyebrow">
              <span aria-hidden>✦</span> ONE DAY &amp; BEGINNER · 30초 신청
            </p>

            <h1 className="od-title">
              탱고, 나에게 맞는
              <br />
              취미일지
              <br />
              <em>1일 체험해보기</em>
            </h1>

            <p className="od-sub">
              연령대만 고르면 지금 열려 있는 수업이 맞춤으로 나옵니다.
              <br />
              탱고가 처음이어도, 혼자 오셔도 괜찮습니다.
            </p>

            <div className="od-hero-actions">
              {/* 2026-12-23: 주 신청 버튼 → 네이버 원데이 예약(8200234) N페이 선결제 30,000원.
                  클릭하면 conversion-tracker 가 InitiateCheckout(GA4·Meta)을 자동으로 보낸다. */}
              <a
                href={BOOKING_URLS.oneday}
                className="od-btn od-btn--gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버로 원데이 바로 예약·결제
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              {/* 계좌입금을 원하시는 분용 작은 보조 링크 — 기존 신청서(#apply)로 이어진다. */}
              <a href="#apply" className="od-hero-alt">
                계좌입금·간편 신청하기
              </a>
              {/* 2026-12-17 원장님 지시: 히어로 보조 버튼을 첫 수업 안내서 → 네이버 지도.
                  오시는 길 카드와 같은 NAVER_PLACE_URL(플레이스 20526245)을 새 탭으로 연다. */}
              <a
                href={NAVER_PLACE_URL}
                className="od-btn od-btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도
              </a>
            </div>
          </div>
        </section>

        {/* ─────────── 신청서 ───────────
            2026-12-17: 히어로 버튼 바로 아래에서 1번(연령대)으로 이어지도록
            사이에 있던 APPLICATION 제목·장문 설명·01/02/03 단계를 걷어냈다.
            같은 날 원장님 지시로 히어로의 요약 카드(원데이 30,000원 · 초급 4주 100,000원 ·
            신논현역 도보 4분)도 삭제 — 아래 수강료·오시는 길 절과 반복되어서.
            안내 문구는 아래 TUITION·VISIT 절에 그대로 있다. */}
        <section className="od-apply" id="apply" aria-labelledby="od-apply-title">
          <div className="od-wrap">
            <h2 className="od-sr" id="od-apply-title">
              원데이·초급 신청서
            </h2>
            <OnedayForm />
          </div>
        </section>

        {/* ─────────── 수강료 · 입금 ─────────── */}
        <section className="od-pay" aria-labelledby="od-pay-title">
          <div className="od-wrap od-split">
            <div className="od-split-left">
              <p className="od-label">TUITION</p>
              <h2 className="od-h2" id="od-pay-title">
                수강료는
                <br />
                한 번만 보시면 됩니다.
              </h2>
            </div>

            <div className="od-split-right">
              <div className="od-card od-pay-card">
                <ul className="od-price-list">
                  <li>
                    <span>원데이 체험 90분</span>
                    <b>30,000원</b>
                  </li>
                  <li>
                    <span>정규 초급반 4주</span>
                    <b>100,000원</b>
                  </li>
                </ul>
                <p className="od-price-note">
                  원데이 후 당일 정규반에 등록하시면 1만 원 할인으로 첫 4주 90,000원,
                  리뷰를 남기면 1만 원 추가 할인으로 80,000원입니다. 등록 후 1년간 초급 무료
                  재수강 (정원 내 사전 신청 시)도 함께합니다.
                </p>

                <div className="od-account">
                  <div className="od-account-row">
                    <div>
                      <p className="od-account-label">입금 계좌 · {PAY_ACCOUNT.bank}</p>
                      <p className="od-account-number">{PAY_ACCOUNT.number}</p>
                      <p className="od-account-holder">예금주 {PAY_ACCOUNT.holder}</p>
                    </div>
                    <OnedayAccount />
                  </div>
                  <p className="od-account-help">
                    네이버 예약에서 카드·네이버페이로 바로 결제하셔도 됩니다. 계좌이체로 하실 때는
                    입금자명을 신청하신 성함과 같게 적어 주세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── 오시는 길 ─────────── */}
        <section className="od-visit" aria-labelledby="od-visit-title">
          <div className="od-wrap">
            <p className="od-label">VISIT</p>
            <h2 className="od-h2" id="od-visit-title">
              오시는 길
            </h2>

            <div className="od-card od-visit-card">
              <p className="od-visit-name">서울탱고아카데미 엘땅고 강남본점</p>
              <p className="od-visit-addr">
                서울 서초구 주흥길 12, 2층
                <br />
                신논현역 1번 출구 도보 4분 · GS25 건물 2층
              </p>

              <dl className="od-visit-facts">
                <div>
                  <dt>복장·신발</dt>
                  <dd>
                    움직임이 편한 복장이면 충분합니다. 바닥이 매끄러운 운동화나 재즈화를 신고
                    오세요. 플로어에 들어갈 때는 외부 구두를 벗으니, 바닥이 깨끗한 슈즈를
                    챙겨 주시면 됩니다.
                  </dd>
                </div>
                <div>
                  <dt>주차</dt>
                  <dd>
                    건물 옆 <b>서초 언구비 공영주차장</b>(5분당 150원)을 쓰시면 됩니다. 학원 건물
                    안 주차장은 평일 낮에는 어렵고, 주말에 자리가 있으면 가능합니다.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="od-visit-actions">
              <a
                className="od-btn od-btn--gold"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도로 보기
              </a>
              <a className="od-btn od-btn--ghost" href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
                카톡 1:1 문의
              </a>
            </div>

            <p className="od-visit-tel">
              문의 {TEL} (안심번호) · 카톡 1:1이 더 빨라요.
            </p>

            <nav className="od-more" aria-label="더 보기">
              <Link href="/beginner">초급반 자세히 보기</Link>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- /guide 는 app 라우트가 아니라 public/guide.html rewrite 주소다. next-intl Link 로 감싸면 /ko/guide(404) 로 붙는다. */}
              <a href="/guide?source=oneday">첫 수업 안내서</a>
            </nav>
          </div>
        </section>
      </main>

      <footer className="od-foot">
        <p>서울탱고아카데미 엘땅고 강남본점 · 서초구 주흥길 12 2층</p>
        <p>
          {TEL} · 2002년 시작 24년차 · 2023 로마 부부 챔피언
        </p>
        <p className="od-foot-links">
          <Link href="/">엘땅고 홈</Link>
          <Link href="/privacy">개인정보처리방침</Link>
        </p>
      </footer>
    </div>
  );
}
