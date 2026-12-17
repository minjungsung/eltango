import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { CLINIC, FEE_TEXT } from "@/lib/clinic";
import { AccountCopy, ClinicForm } from "./clinic-form";
import "./clinic.css";

/**
 * /clinic — 시니어 소그룹 클리닉 과정 신청 페이지 (2026-12-17 신설).
 *
 * /oneday 의 톤(딥그린 바탕 #06130f · 아이보리 카드 #FBF5E8 · 골드 포인트 #E3A741)을
 * 그대로 쓰되, 50·60대가 폰에서 확대 없이 읽도록 글씨·버튼·입력칸을 한 단계 키웠다
 * (/oneday 본문 11.5~14.5px → 이 화면 15~18px, 입력칸 50px → 58px).
 *
 * 지시(2026-12-17 원장님 브리프):
 *  · 기존 페이지는 손대지 않는다 — 이 폴더 세 파일(page · form · css)과
 *    lib/clinic.ts · app/api/clinic/route.ts 만 새로 추가했다. CSS 선택자는 전부 .cl 아래로 스코프.
 *  · 전화(tel:) 유도 없음 — "최대한 전화는 받지 말자". 문의는 카카오톡 채널·네이버 지도만.
 *  · 초기 화면이라 robots noindex/nofollow.
 *
 * 저장은 app/api/clinic → GOOGLE_SCRIPT_URL → 첫 수업 PDF 접수 시트([시간, 이름, 연락처, 메모, 출처]).
 * 출처는 `clinic (…)` 로 남겨 /guide·/oneday 신청과 구분한다.
 */

const PAGE_URL = `${SITE_URL}/clinic`;
const KAKAO_URL = "https://pf.kakao.com/_xkQEIxj";
const TEL_TEXT = "0507-1404-9899";

export const metadata: Metadata = {
  title: "시니어 소그룹 클리닉 과정 — 매주 수요일 11:30 · 엘땅고 강남",
  description:
    "걷기·안기·자세 밸런스·파티 에티켓까지 소그룹으로 밀착 교정하는 6개월 과정. 매주 수요일 오전 11:30~12:45(75분). 수강료 6개월 150만 원, 낮 프리패스 적용. 서초구 주흥길 12 2층, 신논현역 1번 출구 도보 4분.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "시니어 소그룹 클리닉 과정 — 매주 수요일 11:30",
    description:
      "여섯 달 동안 한 사람씩 바로잡습니다. 수요일 오전 11:30~12:45(75분) · 6개월 150만 원 · 낮 프리패스 적용.",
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

export default async function ClinicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <div className="cl">
      <header className="cl-top">
        <Link className="cl-brand" href="/" aria-label="엘땅고 홈">
          EL TANGO
          <span>강남 탱고학원</span>
        </Link>
        <nav className="cl-top-nav" aria-label="페이지 메뉴">
          <a href="#apply" className="is-cta">
            신청서 쓰기
          </a>
        </nav>
      </header>

      <main>
        {/* ─────────── 첫 화면 ─────────── */}
        <section className="cl-hero">
          <div className="cl-wrap">
            <p className="cl-eyebrow">
              <span aria-hidden>✦</span> SENIOR CLINIC · 매주 수요일 낮
            </p>

            <h1 className="cl-title">
              여섯 달 동안,
              <br />
              <em>한 사람씩</em>
              <br />
              바로잡습니다.
            </h1>

            <p className="cl-sub">
              걷기·안기·자세 밸런스·파티 에티켓까지, 소수로 모여 어긋난 자리를 그 자리에서
              고치는 6개월 클리닉입니다.
              <br />
              매주 수요일 오전 11시 30분, 75분.
            </p>

            <p className="cl-price-tag">
              6개월 <b>{FEE_TEXT}</b>
              <span>{CLINIC.pass}</span>
            </p>

            <div className="cl-hero-actions">
              <a href="#apply" className="cl-btn cl-btn--gold">
                신청서 쓰기
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href={NAVER_PLACE_URL}
                className="cl-btn cl-btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도
              </a>
            </div>
          </div>
        </section>

        {/* ─────────── 한눈에 보기 ─────────── */}
        <section className="cl-facts" aria-labelledby="cl-facts-title">
          <div className="cl-wrap">
            <p className="cl-label">CLINIC</p>
            <h2 className="cl-h2" id="cl-facts-title">
              여섯 달, 이렇게 진행됩니다.
            </h2>

            <div className="cl-card cl-facts-card">
              <dl className="cl-facts-list">
                <div>
                  <dt>기간</dt>
                  <dd>
                    <b>6개월</b> · 매주 수요일
                  </dd>
                </div>
                <div>
                  <dt>시간</dt>
                  <dd>
                    <b>오전 11:30 – 12:45</b> · 75분
                  </dd>
                </div>
                <div>
                  <dt>배우는 것</dt>
                  <dd>걷기 · 안기 · 자세 밸런스 · 파티 에티켓</dd>
                </div>
                <div>
                  <dt>수강료</dt>
                  <dd>
                    <b>6개월 {FEE_TEXT}</b>
                    <span className="cl-tag">{CLINIC.pass}</span>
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

            <p className="cl-facts-note">
              여럿이 크게 도는 수업과 다릅니다. 소그룹이라 서로의 걸음이 다 보이고, 어긋난 자리는
              그 자리에서 몇 번이고 다시 해 봅니다. 무릎이나 허리가 불편하시면 앉아서 하는
              동작부터 시작합니다.
            </p>
          </div>
        </section>

        {/* ─────────── 신청서 ─────────── */}
        <section className="cl-apply" id="apply" aria-labelledby="cl-apply-title">
          <div className="cl-wrap">
            <p className="cl-label">APPLICATION</p>
            <h2 className="cl-h2" id="cl-apply-title">
              신청서는 네 가지만 적으시면 됩니다.
            </h2>
            <p className="cl-apply-sub">
              성함, 연락처, 성별, 그리고 어떻게 시작하실지. 확인하고 연락드립니다.
            </p>
            <ClinicForm />
          </div>
        </section>

        {/* ─────────── 수강료 · 입금 ─────────── */}
        <section className="cl-pay" aria-labelledby="cl-pay-title">
          <div className="cl-wrap cl-split">
            <div className="cl-split-left">
              <p className="cl-label">TUITION</p>
              <h2 className="cl-h2" id="cl-pay-title">
                수강료와 입금
              </h2>
            </div>

            <div className="cl-card cl-pay-card">
              <ul className="cl-price-list">
                <li>
                  <span>시니어 소그룹 클리닉 · 6개월</span>
                  <b>{FEE_TEXT}</b>
                </li>
                <li>
                  <span>낮 프리패스</span>
                  <b>적용</b>
                </li>
              </ul>
              <p className="cl-price-note">
                낮 프리패스가 궁금하시면 신청서에서 &lsquo;낮 프리패스 상담&rsquo;을 골라 주세요.
                조건을 하나씩 설명해 드립니다.
              </p>

              {/* 계좌는 한 번만 보여 준다 — 누르면 숫자만 복사되는 블록 하나로. */}
              <div className="cl-account">
                <AccountCopy />
              </div>

              <p className="cl-account-help">
                입금하실 때 입금자명을 신청하신 성함과 같게 적어 주세요. 확인 연락을 받으신 뒤에
                입금하셔도 됩니다.
              </p>
            </div>
          </div>
        </section>

        {/* ─────────── 오실 때 챙기실 것 ─────────── */}
        <section className="cl-prep" aria-labelledby="cl-prep-title">
          <div className="cl-wrap">
            <p className="cl-label">BEFORE YOU COME</p>
            <h2 className="cl-h2" id="cl-prep-title">
              오실 때 챙기실 것
            </h2>

            <div className="cl-card cl-prep-card">
              <dl className="cl-prep-list">
                <div>
                  <dt>신발</dt>
                  <dd>
                    편한 운동화나 굽 낮은 실내화를 챙겨 주세요. 바닥이 매끄러운 신발이면
                    좋습니다. 플로어에 들어갈 때는 외부 구두를 벗습니다.
                  </dd>
                </div>
                <div>
                  <dt>혼자 오셔도</dt>
                  <dd>
                    처음 오시는 분의 <b>80%</b>가 혼자 옵니다. 짝이 없어도 수업은 그대로
                    진행됩니다.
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
        <section className="cl-visit" aria-labelledby="cl-visit-title">
          <div className="cl-wrap">
            <p className="cl-label">VISIT</p>
            <h2 className="cl-h2" id="cl-visit-title">
              오시는 길
            </h2>

            <div className="cl-card cl-visit-card">
              <p className="cl-visit-name">서울탱고아카데미 엘땅고 강남본점</p>
              <p className="cl-visit-addr">
                서울 서초구 주흥길 12, 2층
                <br />
                신논현역 1번 출구 도보 4분 · GS25 건물 2층
              </p>

              <dl className="cl-visit-facts">
                <div>
                  <dt>주차</dt>
                  <dd>
                    건물 옆 <b>서초 언구비 공영주차장</b>(5분당 150원)을 쓰시면 됩니다.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="cl-visit-actions">
              <a
                className="cl-btn cl-btn--gold"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도로 보기
              </a>
              <a
                className="cl-btn cl-btn--ghost"
                href={KAKAO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                카카오톡 채널
              </a>
            </div>

            <p className="cl-visit-note">문의는 카카오톡 채널로 남겨 주시면 가장 빠릅니다.</p>
          </div>
        </section>
      </main>

      <footer className="cl-foot">
        <p>서울탱고아카데미 엘땅고 강남본점 · 서초구 주흥길 12, 2층</p>
        <p>
          {TEL_TEXT} · 2009년 개원 17년 · 2023 로마 부부 챔피언
        </p>
        <p className="cl-foot-links">
          <Link href="/">엘땅고 홈</Link>
          <Link href="/privacy">개인정보처리방침</Link>
        </p>
      </footer>
    </div>
  );
}
