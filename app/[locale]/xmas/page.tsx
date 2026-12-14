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
const PHOTO = "/images/xmas-2026-pair.jpg";
const TEL = "0507-1404-9899";
const TEL_HREF = `tel:${TEL.replace(/-/g, "")}`;

export const metadata: Metadata = {
  title: "크리스마스에, 낯선 설렘 한 곡 어때요? · 2026 엘땅고 크리스마스 원데이",
  description:
    "2026년 12월 25일(금) 오후 5:00–6:30, 엘땅고 강남본점 90분 크리스마스 탱고 원데이 클래스. 혼자 와도 설레고, 둘이 오면 더 로맨틱한 하루. 남 10명·여 10명 선착순 20명, 1인 30,000원 / 2인 동반 50,000원. 첫 방문이어도 괜찮고 편한 옷과 운동화면 충분합니다.",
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
      "12월 25일(금) 오후 5시, 강남 엘땅고. 혼자 와도 설레고 둘이 오면 더 로맨틱한 90분. 남 10·여 10 선착순 20명.",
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
    "2026년 12월 25일(금) 오후 5시부터 6시 30분까지 서울탱고아카데미 엘땅고 강남본점에서 열리는 90분 크리스마스 탱고 원데이 클래스. 탱고가 처음이어도, 혼자 와도 참여할 수 있습니다. 남 10명·여 10명 선착순 20명, 1인 30,000원 / 2인 동반 50,000원.",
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
  offers: {
    "@type": "Offer",
    price: "30000",
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock",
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
                혼자 와도 설레고, 둘이 오면 더 로맨틱한 90분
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

        {/* 광고 유입 직후 1초 안에 결심하게 만드는 반박 제거 3종 — 검증된 숫자만 적는다. */}
        <section className="xmas-fears" aria-labelledby="xmas-fears-title">
          <div className="xmas-wrap">
            <p className="xmas-eyebrow">
              <span aria-hidden>✦</span> BEFORE YOU DECIDE
            </p>
            <h2 className="xmas-fears-title" id="xmas-fears-title">
              세 가지만 확인하고 오세요
            </h2>

            <ul className="xmas-fears-list">
              <li>
                <span className="xmas-fears-num" aria-hidden>
                  01
                </span>
                <p className="xmas-fears-q">혼자 와도 되나요?</p>
                <p className="xmas-fears-a">
                  네, 파트너 없이 신청하시면 됩니다. 남 10 · 여 10으로 자리를 나눠 두고 그
                  자리에서 짝을 맞춰 드려요.
                </p>
              </li>
              <li>
                <span className="xmas-fears-num" aria-hidden>
                  02
                </span>
                <p className="xmas-fears-q">몸치·복장이 걱정돼요</p>
                <p className="xmas-fears-a">
                  인사와 기본 동작부터 시작합니다. 전용 댄스화도 필요 없어요. 실내용 운동화만
                  있으면 충분합니다.
                </p>
              </li>
              <li>
                <span className="xmas-fears-num" aria-hidden>
                  03
                </span>
                <p className="xmas-fears-q">추가 결제는 없나요?</p>
                <p className="xmas-fears-a">
                  1인 30,000원, 2인 동반 50,000원이 전부입니다. 탱고화나 의상, 교재비를 따로 살
                  필요 없고 현장에서 더 낼 것도 없어요.
                </p>
                <p className="xmas-fears-tip">
                  마음에 드시면 당일 초급반 등록 시 참가비 전액 차감
                </p>
              </li>
            </ul>

            <p className="xmas-fears-nums">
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
          </div>
        </section>

        {/* 내 상황을 직접 눌러 보는 미리 보기 — 반박 제거 다음, 신청 전. */}
        <XmasFit />

        {/* 실제 방문자 리뷰 — 신청 버튼 앞에서 마지막으로 등을 밀어 주는 자리. */}
        <XmasProof />

        <section className="xmas-apply" id="apply">
          <div className="xmas-wrap xmas-apply-grid">
            <div className="xmas-apply-copy">
              <p className="xmas-eyebrow">
                <span aria-hidden>✦</span> BEFORE YOU COME
              </p>
              <h2 className="xmas-h2">
                처음이어도,
                <br />
                혼자여도 괜찮아요.
              </h2>

              <ul className="xmas-notes">
                <li>
                  <b>탱고가 처음이라면</b>
                  <p>한 번도 안 춰봤어도 됩니다. 첫 시간은 인사와 기본 동작부터 시작해요.</p>
                </li>
                <li>
                  <b>혼자 오신다면</b>
                  <p>혼자 와도 설레는 건 똑같아요. 파트너 없이 그냥 신청하시면 됩니다.</p>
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
                    편한 옷 + 운동화·단화 OK
                    <span className="xmas-dd-sub">첫날은 꾸밀 필요 없어요</span>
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

        <section className="xmas-info" id="info">
          <div className="xmas-wrap xmas-info-grid">
            <article className="xmas-info-card">
              <p className="xmas-serif xmas-info-en">PLACE</p>
              <h3>찾아오시는 길</h3>
              <p className="xmas-info-strong">서울탱고아카데미 엘땅고 강남본점</p>
              <p>서울 서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분</p>
              <a
                className="xmas-link"
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버 지도에서 보기 <span aria-hidden>↗</span>
              </a>
            </article>

            <article className="xmas-info-card">
              <p className="xmas-serif xmas-info-en">DRESS CODE</p>
              <h3>복장 안내</h3>
              <p className="xmas-info-strong">편한 옷 + 운동화·단화</p>
              <p>
                첫날은 꾸밀 필요 없습니다. 맨발 대신 벗기 편한 운동화나 단화만 챙겨 주세요.
              </p>
            </article>

            <article className="xmas-info-card">
              <p className="xmas-serif xmas-info-en">CONTACT</p>
              <h3>문의</h3>
              <a className="xmas-info-tel" href={TEL_HREF}>
                {TEL}
              </a>
              <p>안심번호로 연락 주세요. 신청 후 확인 문자의 회신도 이 번호로 드립니다.</p>
            </article>
          </div>
        </section>

        <footer className="xmas-foot" id="footer">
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
