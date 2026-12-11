import type { Metadata } from "next";
import Image from "next/image";
import "./welcome.css";

/**
 * /welcome — 원데이·초급 방문 전에 보내는 웹 초대장.
 *
 * 기존 페이지(/ · /guide · /blog · /rental · /link)와 문구·스타일을 공유하지 않는
 * 독립 화면이다. 레이아웃·전역 CSS·메시지 파일은 건드리지 않고, 이 파일과
 * welcome.css 안에서만 스타일을 완결한다.
 *
 * 사실 기준(2026-12-11): 2009년 개원 17년째 · 신논현역 1번 출구 도보 4분 ·
 * 언구비공영주차장 도보 1분 · 원데이 90분 3만 원 · 안심번호 0507-1404-9899.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const MAP = "https://m.place.naver.com/place/20526245";
const GUIDE = "/guide?source=welcome";
const KAKAO = "https://open.kakao.com/o/sVeY3gPi";

export const metadata: Metadata = {
  title: "첫 수업 초대장 · 엘땅고 강남본점",
  description:
    "처음 오시는 날, 운동화 한 켤레면 충분합니다. 첫 90분에 하는 일과 준비물, 오시는 길을 미리 담았습니다. 서울 서초구 신논현역 1번 출구 도보 4분, 엘땅고 강남본점.",
  robots: { index: false, follow: false },
};

const TIMELINE = [
  {
    time: "0–10분",
    title: "준비",
    body: "2층 문을 열고 들어오시면 이름을 확인하고, 편한 자리에 앉아 물 한 모금 하십니다. 갈아입을 옷이 있으면 탈의실에서 편하게 갈아입으세요.",
  },
  {
    time: "10–40분",
    title: "걷기",
    body: "음악 없이 앞으로 걷는 것부터 합니다. 한 발에 무게를 싣고, 다른 발로 넘어가는 순서만 연습해요. 탱고의 절반은 이 걷기입니다.",
  },
  {
    time: "40–65분",
    title: "멈추기와 방향 바꾸기",
    body: "걷다가 멈추고, 돌고, 다시 걷습니다. 멈출 줄 알면 마음이 편해지고, 그때부터 음악이 들리기 시작해요.",
  },
  {
    time: "65–90분",
    title: "음악에 맞추기",
    body: "오늘 배운 걷기와 멈추기를 음악에 얹어 봅니다. 마지막에는 다 같이 한 번 걸어 보고, 다음 주 시간을 안내합니다.",
  },
];

const ITEMS = [
  {
    title: "실내용 운동화",
    body: "마루를 긁지 않을 만큼 깨끗한 운동화 한 켤레면 됩니다. 구두나 힐은 첫날 필요 없어요.",
  },
  {
    title: "편한 복장",
    body: "돌고 감을 때 불편하지 않은 옷이면 충분합니다. 청바지도 좋아요. 정장을 입고 오실 필요는 없습니다.",
  },
  {
    title: "물 한 병",
    body: "90분 동안 생각보다 많이 걷습니다. 중간에 물 마실 시간을 두고 진행해요.",
  },
];

export default function WelcomePage() {
  return (
    <main className="wl">
      {/* ───────────── 초대장 ───────────── */}
      <section className="wl-hero">
        <div className="wl-wrap">
          <div className="wl-card">
            <p className="wl-top">EL TANGO · 강남본점 · SINCE 2009</p>
            <p className="wl-kicker">첫 수업 초대장</p>
            <h1>
              운동화 한 켤레면
              <br />
              충분합니다
            </h1>
            <p className="wl-lead">
              탱고는 잘 추는 사람이 되기 전에, 몸이 편해지는 법부터 배우는 춤이에요.
              90분 동안 걷고, 멈추고, 음악에 맞춰 보는 것. 첫 수업의 전부입니다.
            </p>

            <div className="wl-meta">
              <span>90분</span>
              <span>원데이 3만 원</span>
              <span>혼자 와도 괜찮아요</span>
            </div>

            <div className="wl-act">
              {/* /guide 는 App Router 페이지가 아니라 public/guide.html 로 가는 rewrite 주소라 <a> 로 건다. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="wl-btn" href={GUIDE}>
                첫 수업 안내서 보기
              </a>
              <a className="wl-tel" href={TEL}>
                전화로 물어보기 <b>{TEL_TEXT}</b>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 90분은 이렇게 ───────────── */}
      <section className="wl-sec">
        <div className="wl-wrap">
          <header className="wl-head">
            <p className="wl-num">01</p>
            <h2>첫 90분은 이렇게 흘러갑니다</h2>
            <p className="wl-sub">
              잘하는 사람이 되기 전에, 몸이 편해지는 시간부터. 처음 오시는 날에는 이 네 가지만
              합니다.
            </p>
          </header>

          <ol className="wl-line">
            {TIMELINE.map((t) => (
              <li key={t.title}>
                <div className="wl-line-time">{t.time}</div>
                <div className="wl-line-body">
                  <h3>{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="wl-note">
            처음 오시는 분의 80%가 혼자, 운동화 차림으로 오십니다. 짝이 없어도 괜찮아요. 그날
            오신 분들끼리 돌아가며 함께 걸어 봅니다.
          </p>
        </div>
      </section>

      {/* ───────────── 준비물 ───────────── */}
      <section className="wl-sec wl-sec-cream">
        <div className="wl-wrap">
          <header className="wl-head">
            <p className="wl-num">02</p>
            <h2>가져오실 것은 세 가지뿐</h2>
            <p className="wl-sub">탱고화도, 화려한 옷도 첫날에는 필요 없습니다.</p>
          </header>

          <div className="wl-items">
            {ITEMS.map((it, i) => (
              <div className="wl-item" key={it.title}>
                <span className="wl-item-no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>

          <div className="wl-photo">
            <Image
              src="/images/warmwhite/dress-room.jpg"
              alt="엘땅고 강남본점 탈의실 — 편하게 갈아입고 들어오는 공간"
              width={1200}
              height={800}
              sizes="(max-width: 999px) 100vw, 560px"
            />
            <p className="wl-credit">2층 문을 열면 바로 탈의실이 있습니다.</p>
          </div>
        </div>
      </section>

      {/* ───────────── 오시는 길 ───────────── */}
      <section className="wl-sec">
        <div className="wl-wrap">
          <header className="wl-head">
            <p className="wl-num">03</p>
            <h2>오시는 길</h2>
            <p className="wl-sub">신논현역 1번 출구에서 4분, 2층 골드 현판을 찾으시면 됩니다.</p>
          </header>

          <div className="wl-visit">
            <div className="wl-visit-rows">
              <div className="wl-row">
                <span className="wl-k">주소</span>
                <span className="wl-v">
                  서울 서초구 주흥길 12, 2층
                  <small>
                    <a href={MAP} target="_blank" rel="noopener noreferrer">
                      네이버 지도로 보기
                    </a>
                  </small>
                </span>
              </div>
              <div className="wl-row">
                <span className="wl-k">지하철</span>
                <span className="wl-v">
                  신논현역 1번 출구 도보 4분
                  <small>9호선 · 신분당선</small>
                </span>
              </div>
              <div className="wl-row">
                <span className="wl-k">주차</span>
                <span className="wl-v">
                  언구비공영주차장 도보 1분
                  <small>1시간 1,800원</small>
                </span>
              </div>
              <div className="wl-row">
                <span className="wl-k">전화</span>
                <span className="wl-v">
                  <a href={TEL}>{TEL_TEXT}</a>
                  <small>수업 중에는 카톡 문의가 가장 빠릅니다</small>
                </span>
              </div>
            </div>

            <div className="wl-visit-photo">
              <Image
                src="/images/warmwhite/entrance.jpg"
                alt="엘땅고 강남본점 입구 — 2층으로 이어지는 골드 현판"
                width={900}
                height={1200}
                sizes="(max-width: 999px) 100vw, 420px"
              />
            </div>
          </div>

          <p className="wl-note">
            도착해서 2층 문이 잠겨 있으면 {TEL_TEXT}로 전화 주세요. 수업 중이면 잠시 뒤에
            받습니다. <a href={KAKAO} target="_blank" rel="noopener noreferrer">카톡으로 문의</a>
          </p>
        </div>
      </section>

      {/* ───────────── 원장 인사 ───────────── */}
      <section className="wl-sec wl-sec-green">
        <div className="wl-wrap wl-greet">
          <div className="wl-greet-photo">
            <Image
              src="/images/warmwhite/award-farabute.jpg"
              alt="2023 로마 FARABUTE Tango Fest 부부 챔피언 — 피쉬와 태봉"
              width={1200}
              height={800}
              sizes="(max-width: 999px) 100vw, 480px"
            />
          </div>

          <div className="wl-greet-body">
            <p className="wl-num">04</p>
            <h2>부부 원장이 문 앞에서 기다리고 있습니다</h2>
            <p>
              안녕하세요, 엘땅고 원장 이인경입니다. 2004년 부에노스아이레스에서 탱고를 처음
              만났고, 2009년 강남에서 이 홀을 열었습니다. 그때부터 지금까지 탱고 한 가지만
              가르치고 있어요.
            </p>
            <p>
              첫날은 제가 직접 안내합니다. 잘하실 필요 없어요. 오시기만 하세요. 남편 태봉
              원장과 둘이서, 걷는 순서부터 천천히 같이 걸어 드립니다.
            </p>
            <p className="wl-sign">
              이인경 · 길태호 <span>엘땅고 강남본점 부부 원장</span>
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── 마무리 ───────────── */}
      <section className="wl-sec">
        <div className="wl-wrap wl-last">
          <h2>
            이번 주,
            <br />
            걸어볼까요?
          </h2>
          <p>
            원데이는 수 19:00 · 일 17:00 · 월 11:30 정규반과 함께 열립니다. 날짜가 맞지 않으면
            전화로 그 주 자리를 확인해 드려요.
          </p>
          <div className="wl-act">
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 가 아닌 <a> 로 건다. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="wl-btn" href={GUIDE}>
              첫 수업 안내서 보기
            </a>
            <a className="wl-tel" href={TEL}>
              전화로 물어보기 <b>{TEL_TEXT}</b>
            </a>
          </div>
        </div>
      </section>

      <footer className="wl-foot">
        <div className="wl-wrap">
          <div className="wl-foot-brand">EL TANGO</div>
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
