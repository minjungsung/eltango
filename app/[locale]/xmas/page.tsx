import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, SITE_URL } from "@/lib/site";
import { XmasForm, XmasSticky } from "./xmas-client";
import { XmasFit, XmasProof } from "./xmas-fit";
import "./xmas.css";

/**
 * /xmas — 2026 크리스마스 원데이 클래스(12/25 금) 신청 페이지.
 * 대회 페이지(/championship)와 같은 구조다. 한 행사만을 위한 단독 페이지라
 * 번역 키를 쓰지 않고 한국어 문구를 이 파일 안에 둔다(messages/*.json 무수정).
 * 신청 저장은 새 구글 폼의 formResponse 로 보낸다 — app/api/xmas/route.ts.
 */

const PAGE_URL = `${SITE_URL}/xmas`;
const POSTER = `${SITE_URL}/images/xmas-2026.jpg`;
const PHOTO = "/images/xmas/hero-red-couple.jpg";
const TEL = "0507-1404-9899";
const TEL_HREF = `tel:${TEL.replace(/-/g, "")}`;

export const metadata: Metadata = {
  title: "크리스마스에, 낯선 설렘 한 곡 어때요? · 2026 엘땅고 크리스마스 원데이",
  description:
    "2026년 12월 25일(금) 오후 5:00–6:30, 엘땅고 강남본점 크리스마스 탱고 원데이 클래스. 탱고 수업 60분 + 와인 소셜 타임 30분, 총 90분. 혼자 와도 커플이 와도 특별한 하루, 영화 속 주인공이 되는 90분. 남 10명·여 10명 선착순 20명, 1인 30,000원 / 2인 동반 50,000원. 드레스 코드는 레드, 편한 파티룩도 좋아요.",
  keywords: [
    "크리스마스 원데이 클래스",
    "크리스마스 탱고",
    "강남 탱고 원데이",
    "엘땅고",
    "서울탱고아카데미",
    "아르헨티나 탱고",
    "크리스마스 데이트",
    "혼자 배우는 탱고",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "크리스마스에, 낯선 설렘 한 곡 어때요?",
    description:
      "12월 25일(금) 오후 5시, 강남 엘땅고. 혼자 와도 커플이 와도 특별한 하루, 영화 속 주인공이 되는 90분. 남 10·여 10 선착순 20명.",
    type: "website",
    url: PAGE_URL,
    locale: "ko_KR",
    images: [{ url: POSTER, width: 1000, height: 1319, alt: "2026 엘땅고 크리스마스 탱고 원데이 클래스 포스터" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "크리스마스에, 낯선 설렘 한 곡 어때요?",
    description: "12월 25일(금) 5PM · 엘땅고 강남본점 · 90분 · 1인 30,000원",
    images: [POSTER],
  },
  robots: { index: true, follow: true },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "2026 엘땅고 크리스마스 원데이 클래스",
  alternateName: "크리스마스에, 낯선 설렘 한 곡 어때요?",
  description:
    "2026년 12월 25일(금) 오후 5시부터 6시 30분까지 서울탱고아카데미 엘땅고 강남본점에서 열리는 크리스마스 탱고 원데이 클래스. 탱고 수업 60분에 와인 소셜 타임 30분, 총 90분. 탱고가 처음이어도, 혼자 와도 참여할 수 있습니다. 남 10명·여 10명 선착순 20명, 1인 30,000원 / 2인 동반 50,000원. 드레스 코드는 레드.",
  startDate: "2026-12-25T17:00:00+09:00",
  endDate: "2026-12-25T18:30:00+09:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  maximumAttendeeCapacity: 20,
  image: [POSTER],
  url: PAGE_URL,
  location: {
    "@type": "Place",
    name: "서울탱고아카데미 엘땅고 강남본점",
    address: {
      "@type": "PostalAddress",
      streetAddress: "서초구 주흥길 12, 2층",
      addressLocality: "서울특별시",
      addressCountry: "KR",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "엘땅고",
    url: SITE_URL,
    telephone: TEL,
  },
  // 강사: 24년차 부부원장 피쉬·태봉 (화면 「강사」와 같은 표기)
  performer: {
    "@type": "PerformingGroup",
    name: "엘땅고 강남본점 부부원장 이인경(피쉬)·길태호(태봉)",
    url: SITE_URL,
  },
  offers: {
    "@type": "Offer",
    price: "30000",
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock",
    // 신청 페이지 공개(신청 시작)일: 2026-12-14 (PR #223)
    validFrom: "2026-12-14T00:00:00+09:00",
    url: PAGE_URL,
    description: "1인 신청 30,000원 / 2인 동반 50,000원",
  },
};

export default async function XmasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <div className="xmas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <header className="xmas-top">
        <Link className="xmas-brand" href="/" aria-label="엘땅고 홈">
          EL TANGO
          <span>강남 탱고학원</span>
        </Link>
        <nav className="xmas-top-nav" aria-label="페이지 메뉴">
          <a href="#apply" className="is-cta">
            신청하기
          </a>
          <a href={TEL_HREF} className="xmas-top-tel">
            {TEL}
          </a>
        </nav>
      </header>

      <main>
        <section className="xmas-hero">
          <div className="xmas-hero-media" aria-hidden>
            <img src={PHOTO} alt="" />
          </div>

          <div className="xmas-hero-in xmas-wrap">
            <div className="xmas-hero-copy">
              <p className="xmas-eyebrow">
                <span aria-hidden>✦</span> CHRISTMAS TANGO · 2026
              </p>

              <h1 className="xmas-title">
                크리스마스에,
                <br />
                <em>낯선 설렘</em> 한 곡 어때요?
              </h1>

              <p className="xmas-hero-sub">
                혼자 와도 커플이 와도 특별한 하루 — 탱고 60분, 와인 소셜 타임 30분
              </p>

              <p className="xmas-hero-date">
                <b>2026. 12. 25 (금)</b>
                <i aria-hidden />
                <span>PM 5:00 – 6:30 · 90분</span>
              </p>

              <div className="xmas-hero-actions">
                <a href="#apply" className="xmas-btn xmas-btn--gold">
                  신청하기
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href={TEL_HREF} className="xmas-btn xmas-btn--ghost">
                  전화 문의
                </a>
              </div>

              <ul className="xmas-hero-facts">
                <li>
                  <span>정원</span>
                  <b>남 10 · 여 10</b>
                  <small>선착순 20명</small>
                </li>
                <li>
                  <span>참가비</span>
                  <b>1인 30,000원</b>
                  <small>2인 동반 50,000원</small>
                </li>
                <li>
                  <span>장소</span>
                  <b>신논현역 도보 4분</b>
                  <small>엘땅고 강남본점</small>
                </li>
              </ul>
            </div>

            <figure className="xmas-hero-poster">
              <img
                src="/images/xmas-2026.jpg"
                alt="2026 엘땅고 크리스마스 탱고 원데이 클래스 포스터"
                width={1000}
                height={1319}
              />
            </figure>
          </div>
        </section>

        {/* 신청 전 확인 3가지 + 나에게 맞는 90분 미리 보기 — 원데이라 한 섹션·한 카드로 합쳤다.
            탭을 누르면 답·사진·90분 흐름·준비물이 그 자리에서 바뀐다. */}
        <XmasFit />

        <section className="xmas-apply" id="apply">
          <div className="xmas-wrap xmas-apply-grid">
            <div className="xmas-apply-copy">
              <p className="xmas-eyebrow">
                <span aria-hidden>✦</span> BEFORE YOU COME
              </p>
              <h2 className="xmas-h2">
                혼자 와도 커플이 와도,
                <br />
                특별한 하루.
              </h2>

              <ul className="xmas-notes">
                <li>
                  <b>탱고가 처음이라면</b>
                  <p>한 번도 안 춰봤어도 됩니다. 첫 시간은 인사와 기본 동작부터 시작해요.</p>
                </li>
                <li>
                  <b>혼자 오신다면</b>
                  <p>파트너 없이 그냥 신청하시면 됩니다. 그 자리에서 짝을 맞춰 드려요.</p>
                </li>
                <li>
                  <b>둘이 오신다면</b>
                  <p>
                    2인 동반은 50,000원, 1인당 25,000원. 친구도 커플도 좋아요.
                  </p>
                </li>
              </ul>

              <dl className="xmas-rows">
                <div>
                  <dt>일시</dt>
                  <dd>
                    2026년 12월 25일(금)
                    <br className="xmas-br" /> 오후 5:00 – 6:30 · 90분
                  </dd>
                </div>
                <div>
                  <dt>참가비</dt>
                  <dd>
                    1인 신청 30,000원 / 2인 동반 50,000원
                    <span className="xmas-dd-sub">
                      친구·커플 동반 시 1만 원 할인 · 1인당 25,000원
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>복장</dt>
                  <dd>
                    드레스 코드는 레드
                    <span className="xmas-dd-sub">
                      빨간 드레스·수트 환영 · 편한 파티룩도 좋아요
                    </span>
                    <span className="xmas-dd-sub">
                      굽 높은 구두보다는 실내용 신발이 편해요
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>강사</dt>
                  <dd>
                    24년차 부부원장
                    <span className="xmas-dd-sub">2023 로마 부부 챔피언 · 피쉬 &amp; 태봉</span>
                  </dd>
                </div>
              </dl>
            </div>

            <XmasForm />
          </div>
        </section>

        {/* 실제 방문자 리뷰 2개 — 신청서를 다 쓴 뒤 마지막으로 등을 밀어 주는 자리. */}
        <XmasProof />

        <section className="xmas-info" id="info">
          <div className="xmas-wrap">
            {/* 찾아오시는 길 + 문의 전화 — 지도·주소·전화를 한 카드에 모은다. */}
            <article className="xmas-place">
              <a
                className="xmas-place-map"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/map.png"
                  alt="신논현역에서 엘땅고 강남본점까지의 위치를 표시한 지도"
                  width={1908}
                  height={1624}
                  loading="lazy"
                  decoding="async"
                />
                <span className="xmas-place-mapcta">
                  네이버 지도에서 보기 <span aria-hidden>↗</span>
                </span>
              </a>

              <div className="xmas-place-body">
                <p className="xmas-serif xmas-info-en">PLACE · CONTACT</p>
                <h3>찾아오시는 길</h3>
                <p className="xmas-info-strong">서울탱고아카데미 엘땅고 강남본점</p>
                <p className="xmas-place-addr">
                  서울 서초구 주흥길 12, 2층
                  <br />
                  신논현역 1번 출구 도보 4분
                </p>

                <div className="xmas-place-tel">
                  <span className="xmas-place-tel-label">문의</span>
                  <a className="xmas-info-tel" href={TEL_HREF}>
                    {TEL}
                  </a>
                </div>
                <p className="xmas-place-note">
                  안심번호로 연결됩니다. 신청 후 확인 문자도 이 번호로 드립니다.
                </p>
              </div>
            </article>
          </div>
        </section>

        <footer className="xmas-foot xmas-sec--dark" id="footer">
          <div className="xmas-wrap xmas-foot-in">
            <div>
              <p className="xmas-brand xmas-brand--foot">EL TANGO</p>
              <p className="xmas-foot-line">
                서울탱고아카데미 엘땅고 강남본점 · 서초구 주흥길 12 2층 ·{" "}
                <a href={TEL_HREF}>{TEL}</a>
              </p>
            </div>
            <div className="xmas-foot-links">
              <a href="#apply">신청서로</a>
              <a href="/images/xmas-2026.jpg" download>
                포스터 저장
              </a>
              <Link href="/privacy">개인정보처리방침</Link>
              <Link href="/">엘땅고 홈</Link>
            </div>
          </div>
        </footer>
      </main>

      <XmasSticky />
    </div>
  );
}
