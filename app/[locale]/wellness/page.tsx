import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { CLASSES } from "@/lib/wellness";
import { WellnessForm } from "./wellness-form";
import "./wellness.css";

/**
 * /wellness — 월·수·목 낮수업 전체 다중 체크 신청 페이지 (2026-12-17 신설).
 *
 * 시간표 이미지(`2026-12-17_월수목_낮수업_시간표_수정.png`)에 있는 열 과목을 요일별로 놓고,
 * 여러 개를 동시에 체크해 한 번에 신청하게 만든 화면이다.
 *
 * /clinic 과 같은 톤(딥그린 바탕 #06130f · 아이보리 카드 #FBF5E8 · 골드 포인트 #E3A741)을
 * 그대로 쓰고, 50·60대가 폰에서 확대 없이 읽도록 글씨·버튼·입력칸을 키웠다.
 *
 * 지시(2026-12-17 원장님 브리프):
 *  · 기존 페이지는 손대지 않는다 — 이 폴더 세 파일(page · form · css)과
 *    lib/wellness.ts · app/api/wellness/route.ts 만 새로 추가했다. CSS 선택자는 전부 .wl 아래로 스코프.
 *  · 전화(tel:) 유도 없음 — 문의는 카카오톡 채널·네이버 지도만.
 *  · 초기 화면이라 robots noindex/nofollow.
 *
 * 저장은 app/api/wellness → GOOGLE_SCRIPT_URL → 첫 수업 PDF 접수 시트([시간, 이름, 연락처, 메모, 출처]).
 * 출처는 `wellness (…)` 로 남겨 /guide·/oneday·/clinic 신청과 구분한다.
 */

const PAGE_URL = `${SITE_URL}/wellness`;
const KAKAO_URL = "https://pf.kakao.com/_xkQEIxj";
const TEL_TEXT = "0507-1404-9899";

export const metadata: Metadata = {
  title: "월·수·목 낮수업 열 과목 — 한 번에 체크해서 신청 · 엘땅고 강남",
  description:
    "월요일 웰니스 Lv.1부터 목요일 웰니스 가이드 쁘락띠까까지, 평일 낮에 열리는 열 과목을 한 화면에서 체크해 신청합니다. 1과목 월 10만 원, 웰니스 프리패스 월 25만 원. 서초구 주흥길 12 2층, 신논현역 1번 출구 도보 4분.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "월·수·목 낮수업 열 과목 — 한 번에 체크해서 신청",
    description:
      "평일 낮에 열리는 열 과목을 한 화면에서 골라 담으세요. 1과목 월 10만 원 · 웰니스 프리패스 월 25만 원.",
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
  // 초기 화면 — 검색에 올리기 전까지 색인하지 않는다.
  robots: { index: false, follow: false },
};

export default async function WellnessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <div className="wl">
      <header className="wl-top">
        <Link className="wl-brand" href="/" aria-label="엘땅고 홈">
          EL TANGO
          <span>강남 탱고학원</span>
        </Link>
        <nav className="wl-top-nav" aria-label="페이지 메뉴">
          <a href="#apply" className="is-cta">
            신청서 쓰기
          </a>
        </nav>
      </header>

      <main>
        {/* ─────────── 첫 화면 ─────────── */}
        <section className="wl-hero">
          <div className="wl-wrap">
            <p className="wl-eyebrow">
              <span aria-hidden>✦</span> WEEKDAY DAY · 월·수·목 낮 수업
            </p>

            <h1 className="wl-title">
              낮에,
              <br />
              <em>듣고 싶은 만큼</em>
              <br />
              고르시면 됩니다.
            </h1>

            <p className="wl-sub">
              월요일 웰니스부터 목요일 가이드 쁘락띠까까지, 평일 낮에 열리는 {CLASSES.length}
              과목입니다.
              <br />
              한 과목만 골라도 되고, 여러 개를 한 번에 담아도 됩니다.
            </p>

            <p className="wl-price-tag">
              1과목 <b>월 10만 원</b>부터
              <span>프리패스 월 25만 원</span>
            </p>

            <div className="wl-hero-actions">
              <a href="#apply" className="wl-btn wl-btn--gold">
                신청서 쓰기
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden
                >
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href={NAVER_PLACE_URL}
                className="wl-btn wl-btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도
              </a>
            </div>
          </div>
        </section>

        {/* ─────────── 한눈에 보기 ─────────── */}
        <section className="wl-facts" aria-labelledby="wl-facts-title">
          <div className="wl-wrap">
            <p className="wl-label">AT A GLANCE</p>
            <h2 className="wl-h2" id="wl-facts-title">
              낮 수업, 이렇게 열립니다.
            </h2>

            <div className="wl-card wl-facts-card">
              <dl className="wl-facts-list">
                <div>
                  <dt>요일</dt>
                  <dd>
                    <b>월 · 수 · 목</b> 평일 낮
                  </dd>
                </div>
                <div>
                  <dt>수업</dt>
                  <dd>
                    <b>{CLASSES.length}과목</b> · 월 5 · 수 4 · 목 1
                  </dd>
                </div>
                <div>
                  <dt>시간</dt>
                  <dd>
                    <b>오전 10:30 – 오후 4:00</b> 사이 (수업마다 다름)
                  </dd>
                </div>
                <div>
                  <dt>수강료</dt>
                  <dd>
                    <b>1과목 월 10만 원</b>부터
                    <span className="wl-tag">프리패스 월 25만 원</span>
                  </dd>
                </div>
                <div>
                  <dt>장소</dt>
                  <dd>
                    엘땅고 강남본점
                    <br />
                    서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분
                  </dd>
                </div>
              </dl>
            </div>

            <p className="wl-facts-note">
              처음 오시는 분의 <b>80%</b>가 혼자 옵니다. 짝이 없어도 수업은 그대로 진행되고,
              체크만 하시면 나머지는 저희가 맞춰 드립니다. 같은 시간에 두 반이 열리는 곳은
              &lsquo;별도 반&rsquo;으로 적어 두었습니다.
            </p>
          </div>
        </section>

        {/* ─────────── 수업 고르기 · 수강권 · 신청서 ─────────── */}
        <WellnessForm />

        {/* ─────────── 오실 때 챙기실 것 ─────────── */}
        <section className="wl-prep" aria-labelledby="wl-prep-title">
          <div className="wl-wrap">
            <p className="wl-label">BEFORE YOU COME</p>
            <h2 className="wl-h2" id="wl-prep-title">
              오실 때 챙기실 것
            </h2>

            <div className="wl-card wl-prep-card">
              <dl className="wl-prep-list">
                <div>
                  <dt>신발</dt>
                  <dd>
                    편한 운동화나 굽 낮은 실내화를 챙겨 주세요. 플로어에 들어갈 때는 외부 구두를
                    벗습니다.
                  </dd>
                </div>
                <div>
                  <dt>몸이 불편하시면</dt>
                  <dd>
                    무릎이나 허리가 불편하시면 <b>앉아서 하는 동작</b>부터 시작합니다. 신청서
                    &lsquo;남기실 말&rsquo;에 적어 주시면 미리 준비합니다.
                  </dd>
                </div>
                <div>
                  <dt>스튜디오</dt>
                  <dd>
                    2009년에 문을 연 직영 스튜디오에서 <b>17년째</b> 탱고 한 가지만 가르칩니다.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ─────────── 오시는 길 ─────────── */}
        <section className="wl-visit" aria-labelledby="wl-visit-title">
          <div className="wl-wrap">
            <p className="wl-label">VISIT</p>
            <h2 className="wl-h2" id="wl-visit-title">
              오시는 길
            </h2>

            <div className="wl-card wl-visit-card">
              <p className="wl-visit-name">서울탱고아카데미 엘땅고 강남본점</p>
              <p className="wl-visit-addr">
                서울 서초구 주흥길 12, 2층
                <br />
                신논현역 1번 출구 도보 4분 · GS25 건물 2층
              </p>

              <dl className="wl-visit-facts">
                <div>
                  <dt>주차</dt>
                  <dd>
                    건물 옆 <b>서초 언구비 공영주차장</b>(5분당 150원)을 쓰시면 됩니다.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="wl-visit-actions">
              <a
                className="wl-btn wl-btn--gold"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도로 보기
              </a>
              <a
                className="wl-btn wl-btn--ghost"
                href={KAKAO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                카카오톡 채널
              </a>
            </div>

            <p className="wl-visit-note">문의는 카카오톡 채널로 남겨 주시면 가장 빠릅니다.</p>
          </div>
        </section>
      </main>

      <footer className="wl-foot">
        <p>서울탱고아카데미 엘땅고 강남본점 · 서초구 주흥길 12, 2층</p>
        <p>
          {TEL_TEXT} · 2009년 개원 17년 · 2023 로마 부부 챔피언
        </p>
        <p className="wl-foot-links">
          <Link href="/">엘땅고 홈</Link>
          <Link href="/privacy">개인정보처리방침</Link>
        </p>
      </footer>
    </div>
  );
}
