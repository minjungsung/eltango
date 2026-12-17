import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { PAY_ACCOUNT } from "@/lib/payment";
import { OnedayAccount, OnedayForm } from "./oneday-form";
import "./oneday.css";

/**
 * /oneday — 연령대별 원데이·초급 신청 페이지.
 *
 * 기존 Netlify `eltango.netlify.app/oneday`(연령대를 고르면 수업 목록이 갈리는 30초 신청서)를
 * Vercel 사이트로 옮긴 화면이다. 옛 화면의 구조(연령대 → 희망 수업 → 성별 → 경험 → 유입 → 성함)
 * 는 그대로 두고, 시간표를 2026-12-17 기준으로 고쳤다:
 *  · 20~50대  수 19:00 평일반 90분 · 일 17:00 주말반 90분 · 월 11:30 낮반 60분 · 수 11:30 낮반 60분
 *  · 60대+    월 11:30~12:30 · 수 11:30~12:30 낮반만 (옛 `월 오전 10:30` 표기는 모두 11:30)
 * 수강료: 원데이 90분 30,000원(땅게라 클래스 원데이 35,000원) · 정규 초급 4주 100,000원
 *        · 원데이 당일 초급 등록 시 첫 4주 70,000원. 계좌·안심번호는 lib/payment·이 파일.
 * 신청 저장은 app/api/oneday → 기존 Apps Script 파이프라인(수강신청 시트).
 *
 * 기존 홈·페이지는 건드리지 않는다. 이 폴더의 세 파일(page.tsx · oneday-form.tsx ·
 * oneday.css)과 lib/oneday.ts · app/api/oneday/route.ts 만 새로 추가했다.
 * CSS 선택자는 전부 .od 아래로만 스코프한다.
 */

const PAGE_URL = `${SITE_URL}/oneday`;
const TEL = "0507-1404-9899";
const TEL_HREF = `tel:${TEL.replace(/-/g, "")}`;
const KAKAO_URL = "https://open.kakao.com/o/sVeY3gPi";

export const metadata: Metadata = {
  title: "원데이 & 초급 클래스 신청 — 강남 엘땅고",
  description:
    "연령대를 고르면 지금 열려 있는 수업만 보여 드립니다. 원데이 90분 30,000원, 정규 초급반 4주 100,000원. 원데이 체험 당일 리뷰 등록 후 정규반 등록 시 참가비 30,000원 전액 차감으로 첫 4주 70,000원. 60대 이상은 관절에 무리 없는 월·수 오전 11:30 낮반. 서초구 주흥길 12 2층, 신논현역 1번 출구 도보 4분.",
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
          <a href={TEL_HREF} className="od-top-tel">
            {TEL}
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
              어떤 반부터
              <br />
              시작할지,
              <br />
              <em>30초면</em> 정해집니다.
            </h1>

            <p className="od-sub">
              연령대만 고르면 지금 열려 있는 수업이 맞춤으로 나옵니다.
              <br />
              탱고가 처음이어도, 혼자 오셔도 괜찮습니다.
            </p>

            <div className="od-hero-actions">
              <a href="#apply" className="od-btn od-btn--green">
                신청서 쓰기
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href={TEL_HREF} className="od-btn od-btn--line">
                전화 문의
              </a>
            </div>

            <ul className="od-facts">
              <li>
                <span>원데이 90분</span>
                <b>30,000원</b>
                <small>땅게라 클래스 35,000원</small>
              </li>
              <li>
                <span>정규 초급반 4주</span>
                <b>100,000원</b>
                <small>원데이 체험 당일 리뷰 등록 후 정규반 등록 시 참가비 차감</small>
              </li>
              <li>
                <span>오시는 길</span>
                <b>신논현역 도보 4분</b>
                <small>서초구 주흥길 12, 2층</small>
              </li>
            </ul>
          </div>
        </section>

        {/* ─────────── 신청서 ─────────── */}
        <section className="od-apply" id="apply" aria-labelledby="od-apply-title">
          <div className="od-wrap od-split">
            <div className="od-apply-head od-split-left">
              <p className="od-label">APPLICATION</p>
              <h2 id="od-apply-title">6가지만 고르면 끝납니다.</h2>
              <p className="od-lead">
                보내주시면 원장이 직접 확인하고 안내 문자를 드립니다.
                <br />
                원데이 체험 당일, 리뷰를 남기고 정규반에 등록하시면 참가비 30,000원을 전액
                빼 드립니다 — 첫 4주 70,000원.
              </p>

              <ol className="od-steps">
                <li>
                  <span>01</span>
                  <b>신청서 보내기</b>
                  <small>30초, 여섯 가지만 고르면 끝</small>
                </li>
                <li>
                  <span>02</span>
                  <b>원장이 확인</b>
                  <small>보통 하루 안에 안내 문자</small>
                </li>
                <li>
                  <span>03</span>
                  <b>날짜 확정</b>
                  <small>네이버 예약에서 결제까지</small>
                </li>
              </ol>
            </div>

            <div className="od-split-right">
              <OnedayForm />
            </div>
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
              <ul className="od-price-list">
                <li>
                  <span>원데이 체험 90분</span>
                  <b>30,000원</b>
                </li>
                <li>
                  <span>땅게라 클래스 원데이</span>
                  <b>35,000원</b>
                </li>
                <li>
                  <span>정규 초급반 4주</span>
                  <b>100,000원</b>
                </li>
              </ul>
              <p className="od-price-note">
                원데이 체험 당일 리뷰를 등록하고 정규반에 등록하시면 참가비 30,000원을 전액 빼
                드립니다 — 첫 4주 70,000원.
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
        </section>

        {/* ─────────── 오시는 길 ─────────── */}
        <section className="od-visit" aria-labelledby="od-visit-title">
          <div className="od-wrap">
            <p className="od-label">VISIT</p>
            <h2 className="od-h2" id="od-visit-title">
              오시는 길
            </h2>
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

            <div className="od-visit-actions">
              <a
                className="od-btn od-btn--green"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도로 보기
              </a>
              <a className="od-btn od-btn--line" href={KAKAO_URL} target="_blank" rel="noopener noreferrer">
                카톡 1:1 문의
              </a>
            </div>

            <p className="od-visit-tel">
              문의 <a href={TEL_HREF}>{TEL}</a> · 안심번호로 연결됩니다.
            </p>

            <nav className="od-more" aria-label="더 보기">
              <Link href="/beginner">초급반 자세히 보기</Link>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- /guide 는 app 라우트가 아니라 public/guide.html rewrite 주소다. next-intl Link 로 감싸면 /ko/guide(404) 로 붙는다. */}
              <a href="/guide">첫 수업 안내서</a>
            </nav>
          </div>
        </section>
      </main>

      <footer className="od-foot">
        <p>서울탱고아카데미 엘땅고 강남본점 · 서초구 주흥길 12 2층</p>
        <p>
          <a href={TEL_HREF}>{TEL}</a> · 2002년 시작 24년차 · 2023 로마 부부 챔피언
        </p>
        <p className="od-foot-links">
          <Link href="/">엘땅고 홈</Link>
          <Link href="/privacy">개인정보처리방침</Link>
        </p>
      </footer>
    </div>
  );
}
