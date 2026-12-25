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
    "2026년 12월 26일(토) 오후 7시, 강남 엘땅고. 잭앤질 탱고부문·밀롱가부문으로 열리는 2026 Eltango Championship 참가 신청. 파트너 없이 혼자 참가 가능하고 초급자도 환영합니다. 참가자 전원 무료입장권, 두 부문 1~3등 시상. 1부문 25,000원 / 2부문 40,000원.",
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
    "2026년 12월 26일(토) 오후 7시부터 11시까지 강남 엘땅고에서 열리는 아르헨티나 탱고 대회. 잭앤질 랜덤 파트너로 파트너 없이 혼자 참가할 수 있고, 2026년 엘땅고 수업을 한 번이라도 들은 수강생이면 초급자도 환영합니다. 잭앤질 탱고부문(Tango Pista)·밀롱가부문(Milonga), 참가자 전원 무료입장권, 두 부문 1~3등 시상.",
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
  // 진행·심사: 엘땅고 강남본점 부부원장 피쉬·태봉 (화면 「심사위원」에 포함)
  performer: {
    "@type": "PerformingGroup",
    name: "엘땅고 강남본점 부부원장 이인경(피쉬)·길태호(태봉)",
    url: SITE_URL,
  },
  offers: {
    "@type": "Offer",
    price: "25000",
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock",
    url: PAGE_URL,
    description: "1인 1부문 25,000원 / 2부문 40,000원",
    // 신청 페이지 공개(신청 시작)일: 2026-12-11 (PR #214)
    validFrom: "2026-12-11T00:00:00+09:00",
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
          <a href="#prizes">시상</a>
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

            <ul className="champ-hero-tags" aria-label="대회 특징">
              <li>잭앤질 랜덤 파트너</li>
              <li>파트너 없이 혼자 참가</li>
              <li>초급자 대환영</li>
            </ul>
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
              <dd>
                잭앤질 탱고부문 (Tango Pista) · 밀롱가부문 (Milonga)
                <span className="champ-dd-sub">
                  파트너를 미리 정하지 않고, 현장에서 무작위로 짝을 지어 춥니다(잭앤질).
                </span>
              </dd>
            </div>
            <div>
              <dt>대상</dt>
              <dd>
                2026년 엘땅고 수강생
                <span className="champ-dd-sub">
                  수업을 한 번이라도 들으셨다면 누구나. 이제 막 시작한 초급자도 대환영입니다.
                </span>
              </dd>
            </div>
            <div>
              <dt>심사위원</dt>
              <dd>피쉬 · 태봉 · 둘쎄 · Leo쌤</dd>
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
            <p className="champ-invite-lead">
              이번 대회는 단순히 누가 더 잘 추는지를 가리는 대회가 아닙니다.
              2026년 한 해 동안 탱고와 함께 성장한 우리 모두를 축하하고,
              서로에게 아낌없는 박수를 보낸 특별한 연말 축제입니다.
            </p>
            <p>
              2026년을 함께 걸어온 수강생들이 한자리에 모입니다. 잭앤질 탱고부문과
              밀롱가부문, 두 개의 무대에서 각자의 탱고를 보여주세요.
            </p>
            <p>
              12월 26일 토요일 저녁 7시부터 11시까지, 강남 엘땅고에서 열립니다.
              참가 신청은 아래 신청서로 받습니다.
            </p>

            <ul className="champ-notes">
              <li>
                <span className="champ-note-label">JACK &amp; JILL</span>
                <b>파트너는 현장에서 무작위로</b>
                <p>
                  파트너를 미리 정하지 않고 그날 현장에서 짝을 짓습니다.{" "}
                  <em>파트너가 없어도 혼자 참가할 수 있어요.</em>
                </p>
              </li>
              <li>
                <span className="champ-note-label">FOR BEGINNERS</span>
                <b>초급자 대환영</b>
                <p>
                  2026년 엘땅고에서 수업을 한 번이라도 들으셨다면 누구나 참가할 수
                  있습니다. 실력보다 즐기는 마음을 응원합니다.
                </p>
              </li>
            </ul>

            <a href="#apply" className="champ-link">
              참가 신청서 작성하기 <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="champ-sec champ-prizes" id="prizes">
        <div className="champ-wrap">
          <div className="champ-sec-head">
            <p className="champ-eyebrow">
              <span aria-hidden />
              AWARDS
            </p>
            <h2 className="champ-h2">시상 및 상품</h2>
            <p className="champ-sec-sub">
              참가자 전원에게 드리는 입장권부터, 두 부문 1~3등까지.
            </p>
          </div>

          <div className="champ-prize-all">
            <p className="champ-prize-all-label">참가자 전원</p>
            <p className="champ-prize-all-item">
              Una Vez 무료입장권 <span>또는</span> 알롱가 무료입장권
            </p>
          </div>

          <div className="champ-prize-grid">
            <article className="champ-prize-card">
              <header>
                <p className="champ-prize-en">TANGO PISTA</p>
                <h3>잭앤질 탱고부문</h3>
              </header>
              <ol className="champ-prize-list">
                <li>
                  <span className="champ-rank champ-rank--1">1등</span>
                  <p className="champ-prize-item">
                    피쉬 · 태봉쌤
                    <b>1회 개인레슨권</b>
                  </p>
                </li>
                <li>
                  <span className="champ-rank">2등</span>
                  <p className="champ-prize-item">
                    디아나 둘쎄 드레스
                    <b>5만원 할인권</b>
                  </p>
                </li>
                <li>
                  <span className="champ-rank">3등</span>
                  <p className="champ-prize-item">
                    마담피봇 슈즈
                    <b>3만원 할인권</b>
                  </p>
                </li>
              </ol>
            </article>

            <article className="champ-prize-card">
              <header>
                <p className="champ-prize-en">MILONGA</p>
                <h3>잭앤질 밀롱가부문</h3>
              </header>
              <ol className="champ-prize-list">
                <li>
                  <span className="champ-rank champ-rank--1">1등</span>
                  <p className="champ-prize-item">
                    발란스 탱고슈즈
                    <b>1켤레</b>
                  </p>
                </li>
                <li>
                  <span className="champ-rank">2등</span>
                  <p className="champ-prize-item">
                    소라네 드레스
                    <b>5만원 할인권</b>
                  </p>
                </li>
                <li>
                  <span className="champ-rank">3등</span>
                  <p className="champ-prize-item">
                    마담피봇 슈즈
                    <b>3만원 할인권</b>
                  </p>
                </li>
              </ol>
            </article>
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
            <p className="champ-apply-hint">
              파트너가 없어도 혼자 신청할 수 있어요 · 현장에서 무작위로 짝을 짓습니다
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
