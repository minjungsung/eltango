import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NAVER_PLACE_URL, BEGINNER_FORM_URL } from "@/lib/site";
import { PayBlock } from "@/components/pay-block";
import { BeginnerTabs } from "./beginner-tabs";
import "./beginner.css";

/**
 * /beginner — 초급반 메인 신규 시안.
 *
 * /xmas에서 검증한 전환 구조(반박 제거 3종 → 상황별 미리보기 탭 → 실제 네이버
 * 방문자 리뷰 → 시간표·신청 연결)를 초급반 상시 페이지로 옮긴 화면이다.
 *
 * 기존 홈(app/[locale]/page.tsx · components/warmwhite-home.tsx)과 기존 라우트는
 * 한 줄도 건드리지 않는다. 이 폴더의 세 파일(page.tsx · beginner-tabs.tsx ·
 * beginner.css)만 새로 추가하고, CSS 선택자는 전부 .bn 아래로만 스코프한다.
 * 검색 색인에 간섭하지 않도록 noindex 로 둔다(기존 /home-3q · /salon 과 같은 방식).
 *
 * 사실 기준(2026-12-15): 2002년 시작 24년차 · 2009년 개원 17년째 · 누적 1만 명 ·
 * 2023 로마 FARABUTE 부부 챔피언(피쉬·태봉) · 원데이 90분 30,000원 ·
 * 당일 초급 등록 시 전액 차감한 첫 4주 70,000원 · 정규 4주 100,000원 ·
 * 월 11:30 낮반 · 수 19:00 직장인반 · 일 17:00 주말반 · 안심번호 0507-1404-9899.
 * 리뷰는 네이버 플레이스(20526245) 방문자 리뷰 원문만 옮겼다(지어낸 후기 없음).
 */

const TEL_TEXT = "0507-1404-9899";
const TEL_HREF = `tel:${TEL_TEXT.replace(/-/g, "")}`;
const BOOK_ONEDAY = "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234";
const GUIDE = "/guide?source=beginner";
const HER0_PHOTO = "/images/warmwhite/hero-hall.jpg";

export const metadata: Metadata = {
  title: "탱고, 처음이라도 혼자라도 괜찮습니다 — 엘땅고 초급반",
  description:
    "걷기부터 시작하는 24년차 부부원장의 초급반. 첫 90분 3만 원, 당일 등록하면 그 3만 원을 그대로 빼 드립니다. 월 11:30 · 수 19:00 · 일 17:00, 서초구 주흥길 12 2층.",
  keywords: [
    "강남 탱고학원",
    "탱고 초급반",
    "탱고 원데이",
    "혼자 배우는 탱고",
    "몸치 탱고",
    "서초 탱고",
    "엘땅고",
  ],
  robots: { index: false, follow: false },
};

/** 반박 제거 3종 — 상단 훅 바로 아래에서 세 질문에 먼저 답한다. */
const OBJECTIONS = [
  {
    no: "01",
    q: "파트너 없이 혼자 와도 되나요?",
    a: "혼자 오시는 분이 대부분입니다. 그날 온 사람끼리 짝을 바꿔 가며 서고, 인원은 그 자리에서 맞춥니다. 파트너를 구해 오지 않으셔도 됩니다.",
    tail: "혼자 와도 서 있을 자리는 있습니다",
  },
  {
    no: "02",
    q: "몸치·박치인데 따라갈 수 있나요?",
    a: "첫 시간은 춤이 아니라 걷기입니다. 음악 없이 한 걸음, 무게가 어디로 넘어가는지부터. 24년차 부부원장이 직접 봅니다.",
    tail: "운동화 신고 오시면 됩니다",
  },
  {
    no: "03",
    q: "수강료·부담이 크지 않나요?",
    a: "원데이 90분 30,000원입니다. 그날 초급반에 등록하시면 이 30,000원을 전액 빼 드려 첫 4주 70,000원, 정규 4주는 100,000원입니다.",
    tail: "3만 원으로 시작하고, 그 3만 원은 그대로 빼 드립니다",
  },
];

const TIMETABLE = [
  {
    day: "월",
    time: "11:30 – 12:20",
    name: "낮반 · 웰니스 탱고 Lv.1",
    who: "낮 시간이 편한 분, 은퇴 후 시작하고 싶은 분",
  },
  {
    day: "수",
    time: "19:00 – 20:30",
    name: "평일 저녁반 · Lv.1",
    who: "퇴근하고 한 시간 반, 직장인",
  },
  {
    day: "일",
    time: "17:00 – 18:30",
    name: "주말반 · Lv.1",
    who: "주중엔 시간이 없는 분, 주말에 몰아서",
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
      {/* ─────────── 상단 훅 ─────────── */}
      <section className="bn-hero">
        <div className="bn-wrap">
          <p className="bn-eyebrow">
            <span aria-hidden>✦</span> EL TANGO · 초급반
          </p>

          <h1 className="bn-title">
            탱고는 처음이어도,
            <br />
            <em>혼자여도</em> 괜찮습니다.
          </h1>

          <p className="bn-sub">
            걷기부터 시작하는 24년차 부부원장의 초급반.
            <br className="bn-br" /> 첫 90분 <span className="bn-nb">3만 원</span>, 그날 등록하면 그{" "}
            <span className="bn-nb">3만 원</span>은 그대로 빼 드립니다.
          </p>

          <div className="bn-cta">
            <a
              className="bn-btn bn-btn--green"
              href={BEGINNER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              초급반 신청서 쓰기
              <span aria-hidden>→</span>
            </a>
            <a className="bn-btn bn-btn--line" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 90분 예약
            </a>
          </div>

          <p className="bn-call">
            날짜가 고민되시면{" "}
            <a href={TEL_HREF}>{TEL_TEXT}</a> 로 전화 주세요. 안심번호로 연결됩니다.
          </p>

          <figure className="bn-hero-photo">
            <img
              src={HER0_PHOTO}
              alt="엘땅고 강남본점 홀 — 나무 마루와 초록 벽, 수업 전 모습"
              width={1600}
              height={1066}
            />
            <figcaption>서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분</figcaption>
          </figure>

          <dl className="bn-facts">
            <div>
              <dt>첫 90분</dt>
              <dd>30,000원</dd>
              <small>당일 등록 시 전액 차감</small>
            </div>
            <div>
              <dt>정규 4주</dt>
              <dd>100,000원</dd>
              <small>첫 4주는 70,000원</small>
            </div>
            <div>
              <dt>시간</dt>
              <dd>월·수·일</dd>
              <small>11:30 · 19:00 · 17:00</small>
            </div>
          </dl>

          <p className="bn-micro">
            2002년 시작 <b>24년차</b> · 2009년 개원 <b>17년</b> · 누적 <b>1만 명</b> · 2023 로마 부부
            챔피언
          </p>
        </div>
      </section>

      {/* ─────────── 반박 제거 3종 ─────────── */}
      <section className="bn-sec bn-sec--paper" aria-labelledby="bn-obj-title">
        <div className="bn-wrap">
          <p className="bn-label">BEFORE YOU COME</p>
          <h2 className="bn-h2" id="bn-obj-title">
            먼저, 세 가지만
            <br />
            답해 드릴게요.
          </h2>
          <p className="bn-lead">
            처음 문의로 가장 많이 오는 세 가지입니다. 여기서 답이 되지 않으면 전화로 물어보세요.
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

      {/* ─────────── 상황별 미리보기 탭 ─────────── */}
      <BeginnerTabs />

      {/* ─────────── 실제 네이버 방문자 리뷰 ─────────── */}
      <section className="bn-sec bn-sec--paper" aria-labelledby="bn-rev-title">
        <div className="bn-wrap">
          <p className="bn-label">REAL REVIEWS · NAVER</p>
          <h2 className="bn-h2" id="bn-rev-title">
            먼저 다녀간 분들이
            <br />
            남긴 말
          </h2>
          <p className="bn-lead">
            네이버 플레이스 방문자 리뷰 186개 가운데, 이 페이지의 세 가지 질문에 답이 되는 네 편만
            그대로 옮겼습니다. 닉네임은 네이버에 공개된 그대로입니다.
          </p>

          <ul className="bn-rev">
            <li>
              <span className="bn-rev-tag">혼자 와도</span>
              <blockquote>
                &ldquo;친구 추천으로 혼자 엘땅고를 방문했습니다. … 초보자도 부담 없이 참여할 수 있었습니다.
                가보니 30대부터 60대까지 20여 명이 함께 연습하고 있었고 분위기도 정말 좋았습니다.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 용용블루 · 2026. 6. 28. 방문
              </p>
            </li>
            <li>
              <span className="bn-rev-tag">몸치·왕초보</span>
              <blockquote>
                &ldquo;이제 탱고 접한지 1달하고 반 되었는데 … 기초 수업이 탄탄하고 강사님들도 많고
                선배님들이 많아서 1개월 짜리 초보자를 잘 끌어주셨어요.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 필라테스애플 · 2026. 5. 16. 방문
              </p>
            </li>
            <li>
              <span className="bn-rev-tag">수강료·부담</span>
              <blockquote>
                &ldquo;기초부터 고급과정까지 잘 세분화 돼있어서 필요에 따라 요일/레벨별로 골라서 수강 할
                수 있어요. 여가 취미활동으로 부담없이 다니기에 좋아요.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> 언제나6043 · 2026. 9. 13. 방문
              </p>
            </li>
            <li>
              <span className="bn-rev-tag">직장인</span>
              <blockquote>
                &ldquo;직장에서 가깝기도 하고, 지하철역 가까워서 오기 편했어요. 원데이 체험클래스가 있어서,
                처음하는 사람도 체험하기에 좋은 것 같아요. 깨끗하고 아늑한 공간이라 부담없고, 선생님들도
                엄청 친절하시고 잘 가르쳐주세요.&rdquo;
              </blockquote>
              <p className="bn-rev-who">
                <span aria-hidden>N</span> pla**** · 2026. 9. 17. 방문
              </p>
            </li>
          </ul>

          <a
            className="bn-more"
            href="https://m.place.naver.com/place/20526245/review/visitor"
            target="_blank"
            rel="noopener noreferrer"
          >
            네이버 방문자 리뷰 186개 더 보기 <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      {/* ─────────── 시간표 · 수강료 · 신청 ─────────── */}
      <section className="bn-sec bn-sec--green" id="apply" aria-labelledby="bn-tt-title">
        <div className="bn-wrap">
          <p className="bn-label bn-label--light">TIME TABLE</p>
          <h2 className="bn-h2 bn-h2--light" id="bn-tt-title">
            주 한 번,
            <br />
            한 시간 반이면 됩니다.
          </h2>

          <ul className="bn-tt">
            {TIMETABLE.map((t) => (
              <li key={t.day}>
                <span className="bn-tt-day">{t.day}</span>
                <span className="bn-tt-time">{t.time}</span>
                <span className="bn-tt-name">{t.name}</span>
                <span className="bn-tt-who">{t.who}</span>
              </li>
            ))}
          </ul>

          <div className="bn-price">
            <p>
              <span>정규 초급반 4주</span>
              <b>100,000원</b>
            </p>
            <p>
              <span>원데이 90분</span>
              <b>30,000원</b>
            </p>
            <p className="bn-price-note">당일 초급반 등록 시 원데이 30,000원 전액 차감 · 첫 4주 70,000원</p>
          </div>

          <div className="bn-apply">
            <a
              className="bn-btn bn-btn--cream"
              href={BEGINNER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              초급반 신청서 쓰기
              <span aria-hidden>→</span>
            </a>
            <a className="bn-btn bn-btn--ghost" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 먼저 해보기
            </a>
          </div>

          {/* 계좌이체로 등록하실 때 — 금액을 고르면 그 금액의 안내가 바로 붙고,
              계좌번호는 숫자만 한 번에 복사된다(은행 앱 계좌번호 칸에 그대로 붙여넣기). */}
          <PayBlock
            className="bn-pay"
            tone="dark"
            title="입금으로 등록하실 때"
            lead="신청서를 보내 주시고, 아래 계좌로 수강료를 입금하시면 등록이 끝납니다."
            defaultId="first4"
            amounts={[
              {
                id: "oneday",
                label: "원데이 90분",
                amount: 30000,
                note: "먼저 체험만",
                confirm: "그날 초급반에 등록하시면 이 금액을 그대로 빼 드립니다.",
              },
              {
                id: "first4",
                label: "첫 4주",
                amount: 70000,
                note: "그날 바로 등록",
                confirm: "원데이 30,000원을 빼 드린 금액입니다.",
              },
              {
                id: "regular",
                label: "정규 4주",
                amount: 100000,
                note: "첫 등록이 아닐 때",
                confirm: "첫 등록이 아닐 때의 정규 수강료입니다.",
              },
            ]}
            footnote="입금자명은 신청서에 적으신 성함과 같게 적어 주세요. 카드·네이버페이로 먼저 해보시려면 원데이 예약(30,000원)을 쓰시면 됩니다."
          />

          <p className="bn-prep">
            준비물은 <b>운동화와 편한 바지</b>면 충분합니다. 2층에 드레스룸과 사물함이 있어 갈아입고
            들어가시면 됩니다.
          </p>

          <p className="bn-guide">
            수업이 어떻게 진행되는지 먼저 읽어보시겠어요?{" "}
            {/* /guide 는 next.config rewrite 로 public/guide.html 을 받는 주소라 Link(typedRoutes) 대신 a 로 건다. */}
            <a href={GUIDE}>첫 수업 안내서 보기 →</a>
          </p>
        </div>
      </section>

      {/* ─────────── 원장 ─────────── */}
      <section className="bn-sec bn-sec--cream" aria-labelledby="bn-dir-title">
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
              href="https://m.place.naver.com/place/20526245"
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

          <a className="bn-map" href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer">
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
              <dt>문의</dt>
              <dd>
                <a href={TEL_HREF}>{TEL_TEXT}</a> · 안심번호로 연결됩니다
              </dd>
            </div>
            <div>
              <dt>수업</dt>
              <dd>월 11:30 · 수 19:00 · 일 17:00</dd>
            </div>
          </dl>

          <div className="bn-apply bn-apply--end">
            <a
              className="bn-btn bn-btn--green"
              href={BEGINNER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              초급반 신청서 쓰기
              <span aria-hidden>→</span>
            </a>
            <a className="bn-btn bn-btn--line" href={TEL_HREF}>
              전화로 문의하기
            </a>
          </div>
        </div>
      </section>

      <footer className="bn-foot">
        <div className="bn-wrap">
          <p className="bn-foot-brand">EL TANGO</p>
          <p>
            서울탱고아카데미 엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층 ·{" "}
            <a href={TEL_HREF}>{TEL_TEXT}</a>
          </p>
          <p className="bn-foot-links">
            <Link href="/">엘땅고 홈</Link>
            <Link href="/privacy">개인정보처리방침</Link>
            <a href={GUIDE}>첫 수업 안내서</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
