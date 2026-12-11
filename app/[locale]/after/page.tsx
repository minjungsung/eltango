import type { Metadata } from "next";
import "./after.css";

/**
 * /after — 수업 직후에 보내는 「오늘의 첫걸음 리포트」.
 *
 * 원데이를 마치고 나오는 길에 카톡·문자로 링크만 보내면 되는 화면이다.
 * 기존 페이지의 컴포넌트·문구를 쓰지 않는다(after.css 안에서만 스타일 완결).
 *
 * 사실 기준(2026-12-11): 정규 초급 4주 100,000원 · 원데이 30,000원 ·
 * 당일 등록 시 첫 4주 70,000원(원데이 전액 차감) · 수 19:00 / 일 17:00 / 월 11:30 ·
 * 네이버 영수증 리뷰 10,000원 환급 · 안심번호 0507-1404-9899.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const KAKAO = "https://open.kakao.com/o/sVeY3gPi";
const REVIEWS = "https://m.place.naver.com/place/20526245/review/visitor";
const GUIDE = "/guide?source=after";
const BOOK = "https://m.booking.naver.com/booking/6/bizes/1663050/items/7711384";

export const metadata: Metadata = {
  title: "오늘의 첫걸음 리포트 · 엘땅고 강남본점",
  description:
    "오늘 90분 수고하셨습니다. 오늘 한 세 가지와 다음 4주 안내, 당일 등록 첫 4주 7만 원, 수·일·월 교차 보강, 네이버 영수증 리뷰 1만 원 환급을 한 장에 담았습니다.",
  robots: { index: false, follow: false },
};

const TODAY = [
  { no: "01", title: "걷기", body: "한 발에 무게를 싣고 넘어가는 순서. 오늘 가장 많이 한 동작입니다." },
  { no: "02", title: "멈추기", body: "걷다가 멈춰 서는 법. 멈출 줄 알면 마음이 먼저 편해집니다." },
  { no: "03", title: "방향 바꾸기", body: "돌고, 감고, 다시 걷기. 첫날은 여기까지면 충분합니다." },
];

const CLASSES = [
  {
    day: "수",
    time: "19:00 – 20:30",
    name: "평일직장인반",
    for: "퇴근하고 오시는 분들이 가장 많은 반",
  },
  {
    day: "일",
    time: "17:00 – 18:30",
    name: "주말반",
    for: "주말에 한 번, 제대로 배우고 싶은 분",
  },
  {
    day: "월",
    time: "11:30 – 12:20",
    name: "웰니스 낮반",
    for: "낮 시간이 편하신 분, 은퇴 후 시작하시는 분",
  },
];

const REVIEW_STEPS = [
  { no: "1", title: "네이버 지도에서 엘땅고를 엽니다", body: "예약·결제에 쓴 그 계정으로 들어가면 됩니다." },
  { no: "2", title: "영수증 리뷰를 남깁니다", body: "오늘 수업에서 좋았던 점 한 줄이면 충분해요." },
  { no: "3", title: "10,000원을 돌려드립니다", body: "리뷰 확인 후 원장님이 직접 안내드립니다." },
];

export default function AfterPage() {
  return (
    <main className="af">
      {/* ───────────── 리포트 머리 ───────────── */}
      <section className="af-hero">
        <div className="af-wrap">
          <div className="af-paper">
            <div className="af-top">
              <span>EL TANGO · 오늘의 첫걸음 리포트</span>
              <span className="af-stamp">완료</span>
            </div>

            <h1>
              오늘 첫걸음,
              <br />
              수고하셨어요.
            </h1>
            <p className="af-lead">
              90분 동안 걷고, 멈추고, 방향을 바꿨습니다. 잘 추지 못해도 괜찮아요. 오늘 몸이 기억한
              세 가지는 다음 주에 그대로 이어집니다.
            </p>

            <div className="af-dash" />

            <ul className="af-today">
              {TODAY.map((t) => (
                <li key={t.no}>
                  <span className="af-no">{t.no}</span>
                  <div>
                    <h2>{t.title}</h2>
                    <p>{t.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="af-dash" />

            <p className="af-foot-note">
              오늘 신은 운동화, 다음 주에도 그대로 신고 오시면 됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── 당일 등록 ───────────── */}
      <section className="af-sec">
        <div className="af-wrap">
          <header className="af-head">
            <p className="af-label">오늘만 적용되는 안내</p>
            <h2>오늘 등록하시면 첫 4주 70,000원</h2>
            <p className="af-sub">
              원데이 체험비 30,000원을 첫 4주 수강료에서 전액 빼 드립니다. 별도로 신청서를 쓰지
              않고, 오늘 말씀해 주시면 그 자리에서 등록됩니다.
            </p>
          </header>

          <div className="af-calc">
            <div className="af-calc-row">
              <span>정규 초급반 4주</span>
              <b>100,000원</b>
            </div>
            <div className="af-calc-row minus">
              <span>오늘 낸 원데이 체험비</span>
              <b>− 30,000원</b>
            </div>
            <div className="af-calc-row total">
              <span>오늘 등록하면</span>
              <b>70,000원</b>
            </div>
          </div>

          <p className="af-small">
            정규 초급반은 4주 과정, 주 1회 90분입니다. 4주가 끝나면 같은 반에서 다음 단계로
            이어집니다.
          </p>

          <div className="af-act">
            <a className="af-btn" href={TEL}>
              오늘 등록 문의 {TEL_TEXT}
            </a>
            <a className="af-btn ghost" href={KAKAO} target="_blank" rel="noopener noreferrer">
              카톡으로 물어보기
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── 교차 보강 ───────────── */}
      <section className="af-sec af-sec-cream">
        <div className="af-wrap">
          <header className="af-head">
            <p className="af-label">놓친 주가 있어도</p>
            <h2>수 · 일 · 월, 같은 초급이 세 번 열립니다</h2>
            <p className="af-sub">
              한 주를 놓치면 같은 과정이 열리는 다른 요일 반에서 보강하실 수 있어요. 직장 일,
              여행, 몸 컨디션 때문에 빠지는 주가 생겨도 4주가 끊기지 않습니다.
            </p>
          </header>

          <div className="af-classes">
            {CLASSES.map((c) => (
              <div className="af-class" key={c.name}>
                <div className="af-day">{c.day}</div>
                <div className="af-time">{c.time}</div>
                <h3>{c.name}</h3>
                <p>{c.for}</p>
              </div>
            ))}
          </div>

          <p className="af-small">
            보강은 정규 등록 기간 안에서, 같은 초급 과정이 열리는 다른 요일 반에 자리가 있을 때
            가능합니다. 그 주 자리는 전화로 먼저 확인해 주세요.
          </p>

          <div className="af-act">
            <a className="af-btn ghost" href={BOOK} target="_blank" rel="noopener noreferrer">
              정규반 자리 보기
            </a>
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 가 아닌 <a> 로 건다. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="af-btn ghost" href={GUIDE}>
              첫 수업 안내서
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── 리뷰 환급 ───────────── */}
      <section className="af-sec">
        <div className="af-wrap">
          <header className="af-head">
            <p className="af-label">오늘 하신 일, 한 줄만 남겨 주세요</p>
            <h2>네이버 영수증 리뷰 쓰면 10,000원</h2>
            <p className="af-sub">
              광고가 아니라, 오늘 실제로 다녀오신 분의 한 줄이 다음 사람에게 가장 큰 도움이
              됩니다. 남겨 주신 리뷰를 확인한 뒤 10,000원을 돌려드려요.
            </p>
          </header>

          <ol className="af-steps">
            {REVIEW_STEPS.map((s) => (
              <li key={s.no}>
                <span className="af-step-no">{s.no}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="af-act">
            <a className="af-btn" href={REVIEWS} target="_blank" rel="noopener noreferrer">
              네이버 영수증 리뷰 쓰기
            </a>
          </div>

          <p className="af-small">
            리뷰 환급은 주 3회 중 1회까지 적용됩니다. 등록 안내와 함께 받으실 수 있는지는
            원장님이 그 자리에서 확인해 드려요.
          </p>
        </div>
      </section>

      {/* ───────────── 마무리 ───────────── */}
      <section className="af-last">
        <div className="af-wrap">
          <p className="af-label">다음 주에 뵙겠습니다</p>
          <h2>
            오늘의 90분이
            <br />
            다음 주의 걸음이 됩니다
          </h2>
          <p className="af-last-p">
            궁금한 게 있으면 언제든 전화 주세요. 수업 중에는 카톡이 가장 빠릅니다.
          </p>
          <div className="af-act">
            <a className="af-btn light" href={TEL}>
              {TEL_TEXT}
            </a>
            <a className="af-btn light ghost" href={KAKAO} target="_blank" rel="noopener noreferrer">
              카톡 문의
            </a>
          </div>
        </div>
      </section>

      <footer className="af-foot">
        <div className="af-wrap">
          <span className="af-foot-brand">EL TANGO</span>
          <p>
            엘땅고 강남본점 · 서울 서초구 주흥길 12, 2층
            <br />
            {TEL_TEXT} · 2009년 개원 17년 · 아르헨티나 탱고 전문
          </p>
        </div>
      </footer>
    </main>
  );
}
