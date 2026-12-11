import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/site";
import { AccountCopy, ChampionshipForm, StickyApply } from "./championship-client";
import "./championship.css";

/**
 * /championship — 2026 Eltango Championship 참가 신청 페이지.
 * 12/26(토) 대회 한 건만을 위한 단독 페이지라 번역 키를 쓰지 않고 한국어 문구를
 * 이 파일 안에 둔다(기존 messages/*.json 을 건드리지 않기 위해서).
 * 신청 저장은 새 구글 폼의 formResponse 로 보낸다 — app/api/championship/route.ts.
 */

const PAGE_URL = `${SITE_URL}/championship`;
const POSTER = `${SITE_URL}/images/championship-2026.jpg`;
const TEL = "0507-1404-9899";

export const metadata: Metadata = {
  title: "2026 Eltango Championship · 엘땅고 아르헨티나 탱고 대회",
  description:
    "2026년 12월 26일(토) 오후 7시, 강남 엘땅고. 잭앤질 탱고부문·밀롱가부문으로 열리는 2026 Eltango Championship 참가 신청. 2026년 엘땅고 수강생 대상, 1부문 25,000원 / 2부문 40,000원.",
  keywords: [
    "2026 Eltango Championship",
    "엘땅고 대회",
    "엘땅고 챔피언십",
    "탱고 대회",
    "강남 탱고",
    "아르헨티나 탱고",
    "잭앤질 탱고",
    "밀롱가",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "2026 Eltango Championship · 엘땅고 아르헨티나 탱고 대회",
    description:
      "12월 26일(토) 오후 7시, 강남 엘땅고. 잭앤질 탱고부문·밀롱가부문 참가 신청. 2026년 엘땅고 수강생 대상.",
    type: "website",
    url: PAGE_URL,
    locale: "ko_KR",
    images: [{ url: POSTER, width: 937, height: 1679, alt: "2026 Eltango Championship 공식 포스터" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "2026 Eltango Championship",
    description: "12월 26일(토) 오후 7시, 강남 엘땅고. 참가 신청 페이지.",
    images: [POSTER],
  },
  robots: { index: true, follow: true },
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "2026 Eltango Championship",
  alternateName: "엘땅고 아르헨티나 탱고 대회",
  description:
    "2026년 12월 26일(토) 오후 7시부터 11시까지 강남 엘땅고에서 열리는 아르헨티나 탱고 대회. 잭앤질 탱고부문·밀롱가부문, 2026년 엘땅고 수강생 대상.",
  startDate: "2026-12-26T19:00:00+09:00",
  endDate: "2026-12-26T23:00:00+09:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [POSTER],
  url: PAGE_URL,
  location: {
    "@type": "Place",
    name: "엘땅고 강남본점",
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
  },
  offers: {
    "@type": "Offer",
    price: "25000",
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock",
    url: PAGE_URL,
    description: "1인 1부문 25,000원 / 2부문 40,000원",
    // 신청 마감: 2026년 12월 24일(목) 자정(24:00) 입금 완료 기준.
    validThrough: "2026-12-25T00:00:00+09:00",
  },
};

export default async function ChampionshipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <div className="champ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <header className="champ-top">
        <Link className="champ-brand" href="/" aria-label="엘땅고 홈">
          EL TANGO
          <span>강남 탱고학원</span>
        </Link>
        <nav className="champ-top-nav" aria-label="대회 메뉴">
          <a href="#info">대회 안내</a>
          <a href="#apply" className="is-cta">
            참가 신청
          </a>
        </nav>
      </header>

      <main>
      <section className="champ-hero">
        <div className="champ-hero-media" aria-hidden>
          <img src="/images/championship-2026-hero.jpg" alt="" />
        </div>

        <div className="champ-hero-in champ-wrap">
          <div className="champ-hero-copy">
            <p className="champ-eyebrow">
              <span aria-hidden />
              SINCE 2009 · EL TANGO
            </p>
            <h1 className="champ-title">
              <span className="champ-title-year">2026</span>
              <span className="champ-title-en">Eltango</span>
              <span className="champ-title-en">Championship</span>
            </h1>
            <p className="champ-title-ko">엘땅고 아르헨티나 탱고 대회</p>

            <div className="champ-hero-meta">
              <span>
                <b>12. 26</b> SAT
              </span>
              <i aria-hidden />
              <span>PM 7:00 – 11:00</span>
              <i aria-hidden />
              <span>강남 엘땅고</span>
            </div>

            <div className="champ-hero-actions">
              <a href="#apply" className="champ-btn champ-btn--gold">
                참가 신청하기
              </a>
              <a href="#info" className="champ-btn champ-btn--ghost">
                대회 안내
              </a>
            </div>

            <p className="champ-hero-note">
              2026년 엘땅고 수강생 대상 · 1부문 25,000원 / 2부문 40,000원
              <br />
              <b className="champ-deadline-gold">
                신청 마감 12. 24 (목) 자정 · 입금 완료 기준
              </b>
            </p>
          </div>
        </div>
      </section>

      <section className="champ-sec champ-info" id="info">
        <div className="champ-wrap">
          <div className="champ-sec-head">
            <p className="champ-eyebrow">
              <span aria-hidden />
              THE NIGHT
            </p>
            <h2 className="champ-h2">대회 안내</h2>
          </div>

          <dl className="champ-rows">
            <div>
              <dt>일시</dt>
              <dd>
                2026년 12월 26일 (토)
                <br className="champ-br" /> 오후 7:00 – 11:00
              </dd>
            </div>
            <div>
              <dt>형식</dt>
              <dd>잭앤질 탱고부문 · 밀롱가부문</dd>
            </div>
            <div>
              <dt>대상</dt>
              <dd>2026년 엘땅고 수강생</dd>
            </div>
            <div>
              <dt>장소</dt>
              <dd>
                강남 엘땅고
                <span className="champ-dd-sub">
                  서울 서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분
                </span>
              </dd>
            </div>
            <div>
              <dt>신청 마감</dt>
              <dd>
                <strong className="champ-deadline-gold">
                  2026년 12월 24일 (목) 자정 · 입금 완료 기준
                </strong>
                <span className="champ-dd-sub">
                  12월 24일(목) 24:00까지 입금이 확인되어야 참가가 최종 확정됩니다.
                </span>
              </dd>
            </div>
            <div>
              <dt>문의</dt>
              <dd>
                <a href={`tel:${TEL.replace(/-/g, "")}`} className="champ-tel">
                  {TEL}
                </a>
                <span className="champ-dd-sub">안심번호</span>
              </dd>
            </div>
          </dl>

          <div className="champ-fee">
            <p className="champ-fee-label">참가비 · 1인 기준</p>
            <div className="champ-fee-grid">
              <div className="champ-fee-card">
                <span>1부문</span>
                <b>
                  25,000<small>원</small>
                </b>
                <em>잭앤질 탱고 또는 밀롱가</em>
              </div>
              <div className="champ-fee-card is-gold">
                <span>2부문</span>
                <b>
                  40,000<small>원</small>
                </b>
                <em>잭앤질 탱고 + 밀롱가</em>
              </div>
            </div>
          </div>

          <div className="champ-account-card champ-account-card--wide" id="account">
            <div>
              <p className="champ-account-label">입금 계좌</p>
              <p className="champ-account-number">국민은행 460-24-0298-930</p>
              <p className="champ-account-holder">예금주 이인경 · 입금자명은 신청서와 같게 적어주세요</p>
            </div>
            <AccountCopy />
          </div>
        </div>
      </section>

      <section className="champ-sec champ-invite">
        <div className="champ-wrap champ-invite-grid">
          <figure className="champ-invite-photo">
              <img
              src="/images/championship-2026-couple.jpg"
              alt="탱고를 추는 커플, 2026 Eltango Championship 포스터"
            />
          </figure>

          <div className="champ-invite-copy">
            <p className="champ-eyebrow">
              <span aria-hidden />
              INVITATION
            </p>
            <h2 className="champ-h2">
              한 해의 마지막 밤,
              <br />
              당신의 탱고를 무대 위에.
            </h2>
            <p>
              2026년을 함께 걸어온 수강생들이 한자리에 모입니다. 잭앤질 탱고부문과
              밀롱가부문, 두 개의 무대에서 각자의 탱고를 보여주세요.
            </p>
            <p>
              12월 26일 토요일 저녁 7시부터 11시까지, 강남 엘땅고에서 열립니다.
              참가 신청은 아래 신청서로 받습니다.
            </p>
            <a href="#apply" className="champ-link">
              참가 신청서 작성하기 <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="champ-apply" id="apply">
        <div className="champ-wrap">
          <div className="champ-apply-head">
            <p className="champ-eyebrow champ-eyebrow--dark">
              <span aria-hidden />
              APPLICATION
            </p>
            <h2 className="champ-h2 champ-h2--dark">참가 신청</h2>
            <p className="champ-apply-sub">
              2026년 12월 26일(토) · 강남 엘땅고
              <br />
              신청 마감: 2026년 12월 24일(목) 자정 · 입금 완료 기준
              <br />
              <strong className="champ-deadline">
                12월 24일(목) 자정까지 입금 완료 시 참가가 최종 확정됩니다.
              </strong>
            </p>
          </div>

          <div className="champ-card">
            <ChampionshipForm />
          </div>

          <p className="champ-privacy-note">
            개인정보 수집·이용에 대한 자세한 내용은{" "}
            <Link href="/privacy">개인정보처리방침</Link>에서 확인하실 수 있습니다.
          </p>
        </div>
      </section>

      <section className="champ-sec champ-poster-sec">
        <div className="champ-wrap champ-poster-grid">
          <div className="champ-poster-copy">
            <p className="champ-eyebrow">
              <span aria-hidden />
              OFFICIAL POSTER
            </p>
            <h2 className="champ-h2">공식 포스터</h2>
            <p>
              이미지로 저장해 함께 오는 분께 보내주세요.
              <br />
              포스터를 누르면 원본 크기로 열립니다.
            </p>
            <div className="champ-poster-actions">
              <a
                className="champ-btn champ-btn--gold"
                href="/images/championship-2026.jpg"
                download
              >
                포스터 저장
              </a>
              <a
                className="champ-btn champ-btn--ghost"
                href="/images/championship-2026.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                크게 보기
              </a>
            </div>
          </div>
          <a
            className="champ-poster-frame"
            href="/images/championship-2026.jpg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="2026 Eltango Championship 포스터 크게 보기"
          >
              <img src="/images/championship-2026.jpg" alt="2026 Eltango Championship 공식 포스터" />
          </a>
        </div>
      </section>

      </main>

      <footer className="champ-foot" id="footer">
        <div className="champ-wrap champ-foot-in">
          <div>
            <p className="champ-foot-brand">EL TANGO</p>
            <p className="champ-foot-sub">강남 탱고학원 · SINCE 2009</p>
          </div>
          <div className="champ-foot-info">
            <p>서울 서초구 주흥길 12, 2층</p>
            <p>
              <a href={`tel:${TEL.replace(/-/g, "")}`}>{TEL}</a> (안심번호)
            </p>
          </div>
          <div className="champ-foot-links">
            <Link href="/">엘땅고 홈</Link>
            <Link href="/privacy">개인정보처리방침</Link>
            <a href="#apply">참가 신청</a>
          </div>
        </div>
        <p className="champ-copyline">© 2026 EL TANGO. All rights reserved.</p>
      </footer>

      <StickyApply />
    </div>
  );
}
