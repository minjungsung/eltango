import Image from "next/image";
import { TIMETABLE, TIMETABLE_LABEL } from "@/lib/timetable";
import { HOME_FAQ } from "@/lib/home-faq";
import { Link } from "@/i18n/navigation";

/** 확정된 링크·연락처 (2026-11-17 기준) */
const BOOK_ONEDAY = "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234";
const BOOK_BEGINNER = "https://m.booking.naver.com/booking/6/bizes/1663050/items/7711384";
const KAKAO = "https://open.kakao.com/o/sVeY3gPi";
const SENIOR_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSczR1fZ23WgnFh4SyOzKEtMBngLeVSvIbPyxhy0pCwb0zr_fQ/viewform";
const TEL = "tel:0507-1404-9899";
const MAP = "https://m.place.naver.com/place/20526245";
const REVIEWS_URL = "https://m.place.naver.com/place/20526245/review/visitor";
const INSTAGRAM = "https://www.instagram.com/gangnamtango";
const YOUTUBE = "https://www.youtube.com/@seoultango";
const BLOG = "https://blog.naver.com/tangotraveler";

const STEPS = [
  {
    no: "01",
    title: "걷기",
    body: "음악에 맞춰 앞으로 걷습니다. 탱고의 절반은 걷기예요.",
    src: "/images/warmwhite/step-01.jpg",
    alt: "밤 골목에서 걷는 탱고 스텝",
  },
  {
    no: "02",
    title: "멈추기",
    body: "걷다가 멈추는 법을 익힙니다. 멈출 줄 알면 마음이 편해져요.",
    src: "/images/warmwhite/step-02.jpg",
    alt: "노을 바닷가에서 멈춰 서는 두 사람",
  },
  {
    no: "03",
    title: "방향 바꾸기",
    body: "돌고, 감고, 다시 걷기. 첫날은 여기까지 하면 충분합니다.",
    src: "/images/warmwhite/step-03.jpg",
    alt: "샹들리에 아래에서 방향을 바꾸는 커플",
  },
];

/** 2027년 1월 개강 초급반 네 반 — 공식 반명·기간은 학원 2027년 1월 전체 시간표 기준, 순서는 /beginner 와 같이 일 → 수 저녁 → 수 낮 → 월 */
const CLASSES: { name: string; time: string; time2?: string; for: string }[] = [
  {
    name: "Lv.1_초급 주말",
    time: "일 17:00 – 18:30",
    for: "90분 · 1/3~1/24 · 3040 추천 · 태봉. 주말에 한 번, 제대로 배우고 싶은 분께.",
  },
  {
    name: "Lv.1_초급 평일",
    time: "수 19:00 – 20:30",
    for: "90분 · 1/6~1/27 · 3040 직장인 · 태봉. 퇴근하고 오시는 분들이 가장 많은 반입니다.",
  },
  {
    name: "크루즈_초급",
    time: "수 11:30 – 12:30",
    for: "60분 · 1/6 개강 · 5060 낮반 · A·B홀 병행 운영(크루즈_인텐시브와 양쪽 홀 동시 진행, 홀 배정은 상황에 따라) · 겐샤이.",
  },
  {
    name: "웰니스탱고_Lv.1",
    time: "월 11:30 – 12:20",
    for: "50분 · 1/4 개강 · 5060 낮반 · LEO. 낮 시간이 편하신 분, 은퇴 후 시작하시는 분.",
  },
];

const RECORD = [
  { k: "2009", v: "강남에서 개원, 같은 자리에서 17년" },
  { k: "1만 명+", v: "지금까지 엘땅고를 다녀간 수강생" },
  { k: "2023", v: "로마 FARABUTE Tango Fest 부부 챔피언" },
  { k: "24년차", v: "전 KBS 방송작가 · 부에노스아이레스 유학 10회" },
];

/** 가치 환산 — 시간표보다 먼저 "4주 뒤 몸에 남는 것"을 보여 준다 */
const VALUE = [
  {
    no: "01",
    title: "자세",
    body: "어깨·목·골반의 정렬을 수업 내내 같이 봅니다. 굽은 등은 스텝보다 먼저 펴져요.",
  },
  {
    no: "02",
    title: "균형과 체형",
    body: "한 발로 서서 무게를 옮기는 연습을 매 시간 합니다. 중심이 잡히면 걷는 모양이 달라집니다.",
  },
  {
    no: "03",
    title: "활력",
    body: "90분 동안 걷고, 돌고, 음악에 맞춥니다. 운동 다녀온 날 같은 개운함이 남아요.",
  },
  {
    no: "04",
    title: "취미와 사람",
    body: "파트너 없이도 되는 평생 취미. 같은 반에서 4주를 보내면 아는 얼굴이 생깁니다.",
  },
];

/**
 * 실제 수강생 후기 — 네이버 플레이스 방문자 리뷰에서 **그대로** 옮긴 문장.
 * 출처: messages/ko.json 의 testimonials(t1·t2·t4·t5). 문장을 고치거나 새로 만들지 말 것.
 */
const REVIEWS = [
  {
    author: "용용블루",
    period: "첫 방문",
    text: "친구 추천으로 혼자 방문했는데, 일요일 오전 가이드 쁘락이 정말 좋았어요. 3시간이 금방 지나갔습니다!",
  },
  {
    author: "필라테스애플",
    period: "1개월 수강",
    text: "탱고 접한지 1달 반 되었는데 생애 두번째 밀롱가에서 재밌게 놀았어요. 기초 수업이 탄탄해요!",
  },
  {
    author: "순정****",
    period: "1년 9개월 수강",
    text: "어느덧 1년 9개월~ 탱고 없이 어떻게 살아왔나 싶을 정도로 푹 빠져있다. 엘땅헬스장이라고 별칭을 붙일 정도로 매일 즐겁게 성장할 수 있어요!",
  },
  {
    author: "리얼초코***25",
    period: "1년 수강",
    text: "왜 김연아 선수의 경기가 혼자 예술이었는지 이해가 된다였어요. 아름다움은 탄탄한 기본기와 섬세함에서 나온다는 것을 알게 되었어요.",
  },
];

/** 후기 옆에 세우는 확인된 실적 — RECORD 와 같은 사실만 쓴다 */
const TRUST = [
  { k: "2009년 개원", v: "같은 자리에서 17년, 탱고 한 장르만" },
  { k: "1만 명+", v: "지금까지 엘땅고를 다녀간 수강생" },
  { k: "2023 로마", v: "세계대회 부부 챔피언 원장 부부 직강" },
  { k: "24년차", v: "원장 이인경(피쉬) 탱고 경력" },
];

export function WarmWhiteHome() {
  return (
    <main className="ww">
      {/* ─────────── 히어로 ─────────── */}
      <section className="ww-wrap ww-hero">
        <div className="ww-hero-photo">
          <Image
            src="/images/warmwhite/hero-hall.jpg"
            alt="엘땅고 강남본점 스튜디오 — 딥그린 벽과 원목 마루"
            fill
            priority
            sizes="(max-width: 999px) 100vw, 44vw"
          />
        </div>

        <div className="ww-hero-copy">
          {/* 첫 문장 훅 — 외부 검색자가 멈추는 키워드(혼자 와도 · 40대 자세교정)부터 */}
          <p className="ww-hook">혼자 와도 괜찮은 강남 탱고 · 2009년부터 17년</p>

          <h1>
            40대 자세교정,
            <br />
            세계 챔피언에게{" "}
            <br className="ww-br-pc" />
            배우는 첫 90분
          </h1>

          <p className="ww-hookline">
            어깨 굽은 채 하루 종일 앉아 계셨다면, 첫 90분은 잘 추는 법보다{" "}
            <b>몸이 편해지는 법</b>부터 시작합니다.
          </p>

          <p className="ww-sub">
            서울 서초구 신논현역 1번 출구 도보 4분 · 2009년 개원 17년 탱고 전문 학원 · 첫날 체험 3만 원
          </p>

          <a className="ww-btn" href={BOOK_BEGINNER} target="_blank" rel="noopener noreferrer">
            초급반 신청하기
          </a>
          <a className="ww-btn ww-btn-ghost" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
            원데이 예약하기 · 3만 원
          </a>

          <p className="ww-ask">
            혼자 와도 되나요?{" "}
            <a href={KAKAO} target="_blank" rel="noopener noreferrer">
              1분 카톡 문의
            </a>
          </p>

          <div className="ww-facts">
            <div className="row">
              <div className="num">17년 · 1만 명+</div>
              <div className="desc">
                2009년 개원, 동호회 아닌
                <br />
                단계별 커리큘럼 전문 아카데미
              </div>
            </div>
            <div className="row">
              <div className="num">2023 로마</div>
              <div className="desc">세계대회 부부 챔피언 · 24년차 원장 직접 지도</div>
            </div>
            <div className="row">
              <div className="num">3만 원</div>
              <div className="desc">운동화로 시작 · 당일 정규 등록 1만 원 할인, 리뷰 시 1만 원 추가</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── 가치 환산 ─────────── */}
      <section id="value" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Value · One hour a week</span>
          <h2>
            주 1회, 4주에
            <br />
            몸에 남는 것
          </h2>
          <p className="ww-lead">
            시간표를 보기 전에, 4주 뒤 무엇이 달라지는지부터. 탱고는 잘 추는 기술보다 몸을 쓰는
            순서가 먼저 바뀌는 춤이에요.
          </p>
        </div>

        <div className="ww-value">
          {VALUE.map((v) => (
            <div key={v.no} className="row">
              <div className="no">{v.no}</div>
              <div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="ww-value-note">
          초급 정규반은 <b>4주 10만 원</b>. 주 1회 네 번이면 회당 2만 5천 원이고, 4주로 나누면 하루
          3,600원쯤이에요. 커피 한 잔 값으로 몸 쓰는 순서를 배우는 셈입니다. 수업이 끝난 뒤
          연습(쁘락)과 밀롱가까지 이어지는 게 엘땅고의 순서고요.
        </p>
      </section>

      {/* ─────────── 첫 90분 ─────────── */}
      <section id="steps" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">First 90 minutes</span>
          <h2>
            첫 90분은
            <br />
            이렇게 흘러갑니다
          </h2>
          <p className="ww-lead">
            잘 추는 사람이 되기 전에, 몸이 편해지는 시간부터. 처음 오시는 날에는 이 세 가지만
            합니다.
          </p>
        </div>

        <div className="ww-steps">
          {STEPS.map((s) => (
            <article key={s.no} className="ww-step">
              <div className="ww-step-photo">
                <Image src={s.src} alt={s.alt} fill sizes="(max-width: 999px) 100vw, 30vw" />
              </div>
              <h3>
                <i>{s.no}</i>
                {s.title}
              </h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>

        <p className="ww-note" style={{ marginTop: 16 }}>
          운동화와 편한 옷이면 됩니다. 파트너 없이 오셔도 그날 자리를 맞춰 드립니다.
        </p>

        {/* AEO 내부 링크 — /guide(첫 수업 안내서)는 로케일 없는 단일 주소라 <a href> 로 건다. */}
        <p className="ww-note" style={{ marginTop: 26 }}>
          첫 수업이 걱정되시면{" "}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- /guide 는 app 라우트가 아니라 public/guide.html rewrite 주소다. next-intl Link 로 감싸면 /ko/guide(404) 로 붙는다. */}
          <a href="/guide?source=home" style={{ color: "var(--ww-point)", borderBottom: "1px solid #c9d3cd" }}>
            첫 수업 안내서
          </a>
          를 먼저 읽어보세요. 준비물 OX, 초급에 쓰는 용어 3개, 첫 밀롱가 예절까지 10페이지로 정리해
          두었습니다.
        </p>
      </section>

      {/* ─────────── 시간표 ─────────── */}
      <section id="timetable" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Schedule · Jan 2027</span>
          <h2>
            수요일, 일요일, 월요일.
            <br />
            편한 시간에 시작하세요
          </h2>
          <p className="ww-lead">
            초급 정규반은 처음 시작하는 분들만 모여 4주 동안 같은 순서로 나갑니다. 2027년 1월은
            Lv.1_초급 주말(일 17:00)·Lv.1_초급 평일(수 19:00)·크루즈_초급(수 11:30)·웰니스탱고_Lv.1(월
            11:30) 네 반이 첫 주에 함께 열립니다. 원데이 체험은 90분 3만 원으로, 가볍게 해 보고
            결정하셔도 됩니다.
          </p>
        </div>

        <div className="ww-tti">
          <div>
            <div className="ww-table">
              {CLASSES.map((c) => (
                <div key={c.name} className="tr">
                  <div className="name">{c.name}</div>
                  <div className="time">
                    {c.time}
                    {c.time2 ? (
                      <>
                        <br />
                        {c.time2}
                      </>
                    ) : null}
                  </div>
                  <div className="for">{c.for}</div>
                </div>
              ))}
            </div>
            <p className="ww-fee">
              초급 정규반 <b>4주 10만 원</b> · 원데이 후 당일 등록 <b>1만 원 할인</b>(90,000원) · 리뷰 작성 시{" "}
              <b>1만 원 추가 할인</b>(최저 80,000원) · 등록 후 <b>1년간 초급 무료 재수강</b>(정원 내 사전 신청 시).
              수강료 안내와 등록은{" "}
              <a
                href={BOOK_BEGINNER}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ww-point)", borderBottom: "1px solid #c9d3cd" }}
              >
                네이버 예약
              </a>
              으로도 확인하실 수 있습니다. 수요일 11:30 크루즈_초급(60분)은 같은 시간
              크루즈_인텐시브(80분)와 A·B홀 병행 운영(양쪽 홀 동시 진행, 홀 배정은 상황에 따라)으로 진행됩니다.
            </p>
            <a className="ww-btn" href={BOOK_BEGINNER} target="_blank" rel="noopener noreferrer" style={{ marginTop: 16 }}>
              초급반 신청하기
            </a>
            <p className="ww-note" style={{ marginTop: 8 }}>
              네이버 예약에서 신청하시면 원장이 확인한 뒤 확정해 드립니다.
            </p>
          </div>

          <div className="ww-oneday" id="oneday">
            <span className="tag">Sub · One day · 90 min</span>
            <div className="price">
              30,000원 <span>90분 체험</span>
            </div>
            <ul>
              <li>그날 정규반에 등록하시면 1만 원 할인해 드립니다(4주 90,000원).</li>
              <li>네이버 리뷰를 남겨 주시면 1만 원을 더 할인해 드립니다(최종 80,000원).</li>
              <li>등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시)</li>
              <li>매월 첫째 주가 아니라 매주 상시 · 수 19:00 · 일 17:00 · 수 11:30 · 월 11:30 정규반과 연계</li>
              <li>운동화, 편한 바지면 충분합니다.</li>
            </ul>
            <a className="ww-btn" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 예약하기
            </a>
            {/* /oneday — 연령대별 수업 고르기·신청서 화면으로 가는 진입 링크 (2026-12-18) */}
            <Link className="ww-btn ww-btn-ghost" href="/oneday?source=home">
              연령대별 신청서 작성 →
            </Link>
            <p className="ww-ask">
              날짜가 고민되시면{" "}
              <a href={KAKAO} target="_blank" rel="noopener noreferrer">
                1분 카톡 문의
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ─────────── 후기 ─────────── */}
      <section id="reviews" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Reviews · Naver Place</span>
          <h2>
            먼저 시작한 분들이
            <br />
            남긴 말
          </h2>
          <p className="ww-lead">
            네이버 플레이스에 남겨 주신 방문자 리뷰에서 그대로 옮겼습니다. 첫 방문부터 1년 9개월까지,
            시작이 달라도 말하는 건 비슷해요.
          </p>
        </div>

        <div className="ww-reviews">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="ww-review">
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="who">
                <span className="n" aria-hidden="true">N</span>
                <span>{r.author}</span>
                <span className="dot">·</span>
                <span>{r.period}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="ww-trust">
          {TRUST.map((t) => (
            <div key={t.k} className="row">
              <div className="k">{t.k}</div>
              <div className="v">{t.v}</div>
            </div>
          ))}
        </div>

        <p className="ww-reviews-more">
          <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            네이버 리뷰 전체 보기 →
          </a>
          <span className="ww-note"> 방문자 리뷰에서 발췌한 문장 그대로입니다.</span>
        </p>
      </section>

      {/* ─────────── 시니어 탱고 전문가 과정 ─────────── */}
      <section id="senior" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Senior Course · 6 months</span>
          <h2>
            은퇴하고 처음 잡은 손,
            <br />
            반 년 뒤엔 선상에서 한 곡
          </h2>
          <p className="ww-lead">
            수요일 오전 11시 30분, 같은 시간에 만나는 6개월 과정입니다. 걸음이 급하지 않으신 분,
            한 곡을 제대로 완성하고 싶으신 분께 맞춘 반이에요.
          </p>
        </div>

        <div className="ww-senior">
          <div className="ww-senior-card">
            <span className="tag">수 11:30 – 12:30 · 60분</span>
            <h3>시니어 탱고 전문가 과정</h3>
            <p className="price">
              6개월 150만 원 <span>크루즈 인텐시브 포함</span>
            </p>
            <ul>
              <li>매주 수요일 11:30, 60분 수업 · 6개월 과정</li>
              <li>수요일 낮반 Lv.1(60분)과 A·B홀 병행 운영(홀 배정은 상황에 따라)</li>
              <li>크루즈 인텐시브 — 2027 선상 파티에서 추는 한 곡을 완성합니다</li>
              <li>기초 워킹 · 우아한 포즈 · 파티 에티켓까지 순서대로</li>
              <li>50·60대 환영 · 운동화로 시작해도 괜찮습니다</li>
            </ul>
            <a
              className="ww-btn ww-btn-cream"
              href={SENIOR_FORM}
              target="_blank"
              rel="noopener noreferrer"
            >
              시니어 과정 상담 신청하기
            </a>
            <p className="ww-ask">
              전화로 문의하셔도 됩니다{" "}
              <a href={TEL}>0507-1404-9899</a>
            </p>
          </div>

          <div className="ww-senior-copy">
            <p>
              낮 수업은 서두르지 않습니다. 음악에 맞춰 걷는 것부터, 파트너의 무게중심을 읽는 것까지
              한 주에 한 가지씩 쌓아 갑니다.
            </p>
            <p>
              반 년을 끝내면 2027년 크루즈 이브닝 파티에서 구경만 하고 계시지 않아도 됩니다.
              멋진 복장은 나중에 장만하셔도 되고요.
            </p>
            <div className="ww-senior-row">
              <div className="k">대상</div>
              <div className="v">50·60대, 왕초보 환영 · 부부도 함께</div>
            </div>
            <div className="ww-senior-row">
              <div className="k">시간</div>
              <div className="v">매주 수요일 11:30 – 12:30 · A·B홀 병행 운영(홀 배정은 상황에 따라)</div>
            </div>
            <div className="ww-senior-row">
              <div className="k">기간·수강료</div>
              <div className="v">6개월 · 1,500,000원</div>
            </div>
            <p className="ww-note" style={{ marginTop: 14 }}>
              수업 중에는 카톡 문의가 가장 빠릅니다. 오시는 길은 신논현역 1번 출구 도보 4분입니다.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────── 12월 전체 시간표 ─────────── */}
      <section id="schedule" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">December timetable</span>
          <h2>
            {TIMETABLE_LABEL}
            <br />
            전체 시간표
          </h2>
          <p className="ww-lead">
            레벨 수업부터 밀롱가·낮밀롱가까지, 12월에 열리는 모든 수업입니다. 날짜가 적힌 것은 그
            기간에만 진행하는 반이에요.
          </p>
        </div>

        <div className="ww-tt-grid">
          {TIMETABLE.map((d) => (
            <div key={d.day} className="ww-tt-day">
              <h3>
                {d.day}
                <span>{d.en}</span>
              </h3>
              <ul>
                {d.items.map((it) => (
                  <li key={`${it.t}-${it.name}`} className="ww-tt-item">
                    <span className="t">{it.t}</span>
                    <span className="n">{it.name}</span>
                    {it.note ? <span className="d">{it.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="ww-note" style={{ marginTop: 18 }}>
          수업은 각 50~90분이며 시각은 시작 시간입니다. 수강신청과 문의는 안심번호{" "}
          <a href={TEL} style={{ color: "var(--ww-point)" }}>
            0507-1404-9899
          </a>
          로 주시면 됩니다.
        </p>

        <figure className="ww-tt-img">
          <Image
            src="/images/schedule.png"
            alt={`${TIMETABLE_LABEL} 엘땅고 강남본점 전체 수업 시간표 — 월 웰니스탱고, 수 시니어 탱고 전문가 과정, 토 밀롱가 ON`}
            width={1654}
            height={1123}
            sizes="(max-width: 999px) 100vw, 1080px"
          />
          <figcaption>다음카페 [엘땅고]에 올린 {TIMETABLE_LABEL} 시간표 · 대관 및 수업문의 0507-1404-9899</figcaption>
        </figure>
      </section>

      {/* ─────────── 원장 ─────────── */}
      <section id="director" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Director</span>
          <h2>
            24년째,
            <br />
            탱고만 가르쳤습니다
          </h2>
        </div>

        <div className="ww-director">
          <div className="ww-dir-photo">
            <Image
              src="/images/warmwhite/director-portrait.jpg"
              alt="이인경 원장 — 초록 문 앞에서"
              fill
              sizes="(max-width: 999px) 100vw, 33vw"
            />
          </div>

          <div className="ww-dir-body">
            <p>
              안녕하세요, 엘땅고 원장 <strong>이인경</strong>입니다. 2004년 부에노스아이레스에서
              탱고를 만났고, 그 뒤로 열 번을 더 다녀왔습니다. 2009년 강남에서 이 홀을 열었고,
              그때부터 지금까지 탱고 한 가지만 가르치고 있어요.
            </p>
            <p>
              동호회처럼 눈치 보며 배우는 곳이 아니라, 순서대로 쌓아 올리는 학교를 만들고
              싶었습니다. 그래서 초급반도 커리큘럼 순서대로 나갑니다. 급하게 늘지 않아도, 몇 달
              뒤에 거리에서 음악이 나오면 몸이 먼저 움직이는 그 순간을 위해요.
            </p>
            <p>
              처음 오시는 분의 첫 90분은 제가 직접 안내합니다. 잘하실 필요 없어요, 오시기만
              하세요.
            </p>

            <div className="ww-record">
              {RECORD.map((r) => (
                <div key={r.k} className="row">
                  <div className="k">{r.k}</div>
                  <div className="v">{r.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ww-award">
          <div>
            <div className="pic">
              <Image
                src="/images/warmwhite/award-farabute.jpg"
                alt="2023 로마 FARABUTE Tango Fest 부부 챔피언 트로피"
                fill
                sizes="(max-width: 999px) 100vw, 55vw"
              />
            </div>
            <p className="ww-credit">2023 로마 FARABUTE Tango Fest · 사진 © Marcelo Direnzo</p>
          </div>

          <blockquote>
            트로피보다 값진 건, 수강생이 몇 달 뒤 거리에서 음악에 맞춰 자연스럽게 걷기
            시작하는 순간입니다.
            <cite>이인경</cite>
          </blockquote>
        </div>
      </section>

      {/* ─────────── 공간 ─────────── */}
      <section id="space" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Studio</span>
          <h2>
            2층 문을 열면,
            <br />
            원목 마루와 딥그린 벽
          </h2>
          <p className="ww-lead">
            신논현역 1번 출구에서 4분. 골드 현판이 보이면 도착입니다. 넓은 홀과 통유리, 탈의실과
            사물함까지 처음 오신 날에도 어색하지 않게 준비해 두었습니다.
          </p>
        </div>

        <div className="ww-space">
          <figure className="wide">
            <div className="pic">
              <Image
                src="/images/warmwhite/space-hall.jpg"
                alt="엘땅고 홀 — 딥그린 벽과 원목 마루"
                fill
                sizes="(max-width: 999px) 100vw, 55vw"
              />
            </div>
            <figcaption>홀 — 수업과 밀롱가가 열리는 자리</figcaption>
          </figure>

          <figure className="half">
            <div className="pic">
              <Image
                src="/images/warmwhite/dress-room.jpg"
                alt="엘땅고 드레스룸 — 사물함과 거울"
                fill
                sizes="(max-width: 999px) 50vw, 30vw"
              />
            </div>
            <figcaption>드레스룸 — 사물함과 거울</figcaption>
          </figure>
        </div>
      </section>

      {/* ─────────── 신청 전 Q&A (CTA 바로 위) ─────────── */}
      <section id="faq" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Before you book</span>
          <h2>
            신청 전에
            <br />
            많이 묻는 것들
          </h2>
          <p className="ww-lead">
            처음 오시는 분들이 상담에서 가장 많이 물으시는 것들이에요. 답이 안 보이는 건 1분
            카톡으로 물어보세요.
          </p>
        </div>

        <div className="ww-faq">
          {HOME_FAQ.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p className="a">{item.a}</p>
            </details>
          ))}
        </div>

        <p className="ww-faq-more">
          더 궁금한 건 카톡이 가장 빨라요.{" "}
          <a href={KAKAO} target="_blank" rel="noopener noreferrer">
            1분 카톡 문의
          </a>
          {" "}· 안심번호{" "}
          <a href={TEL}>0507-1404-9899</a>
        </p>
      </section>

      {/* ─────────── 예약 밴드 ─────────── */}
      <section className="ww-band">
        <div className="ww-wrap">
          <div>
            <h2>
              정규 초급반 4주,
              <br />
              네 반 중에 고르세요.
            </h2>
            <p>
              초급 4주 10만 원 · 원데이 후 당일 등록 1만 원 할인(90,000원) · 리뷰 작성 시 1만 원 추가
              할인(최저 80,000원) · 등록 후 1년간 초급 무료 재수강(정원 내 사전 신청 시).
            </p>
          </div>
          <div className="btns">
            <a className="ww-btn ww-btn-cream" href={BOOK_BEGINNER} target="_blank" rel="noopener noreferrer">
              초급반 신청하기
            </a>
            <a className="alt" href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 예약하기
            </a>
            <a className="alt" href={KAKAO} target="_blank" rel="noopener noreferrer">
              카톡으로 1분 문의
            </a>
          </div>
        </div>
      </section>

      {/* ─────────── 개인정보 수집·이용 안내 (신청 밴드 바로 아래) ─────────── */}
      <section className="ww-wrap" aria-labelledby="privacy-consent-title">
        <div className="ww-faq ww-consent">
          <details>
            <summary id="privacy-consent-title">개인정보 수집·이용 동의 (필수)</summary>
            <div className="a">
              <p>
                서울탱고아카데미 엘땅고는 수강신청 접수, 수업 성비 배정 및 안내 연락을 위해
                아래 개인정보를 수집·이용합니다.
              </p>
              <dl>
                <div>
                  <dt>수집 항목</dt>
                  <dd>성명(닉네임), 연락처, 성별, 연령대</dd>
                </div>
                <div>
                  <dt>보유·이용 기간</dt>
                  <dd>수강 종료 및 안내 완료 후 1년 (요청 시 즉시 삭제)</dd>
                </div>
                <div>
                  <dt>동의 거부 시</dt>
                  <dd>동의를 거부하실 수 있으나, 수강신청 및 안내 연락이 제한될 수 있습니다.</dd>
                </div>
              </dl>
              <p>
                동의는 신청서(네이버 예약·구글 폼)에서 받습니다.{" "}
                <Link href="/privacy">개인정보처리방침 전문 보기</Link>
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ─────────── 오시는 길 ─────────── */}
      <section id="visit" className="ww-wrap ww-sec">
        <div className="ww-sec-head">
          <span className="ww-eyebrow">Visit</span>
          <h2>오시는 길</h2>
        </div>

        <div className="ww-visitgrid">
          <div className="ww-visit">
            <div className="row">
              <div className="k">주소</div>
              <div className="v">
                서울 서초구 주흥길 12 2층
                <small>
                  <a href={MAP} target="_blank" rel="noopener noreferrer">
                    네이버 지도로 보기
                  </a>
                </small>
              </div>
            </div>
            <div className="row">
              <div className="k">지하철</div>
              <div className="v">
                신논현역 1번 출구 도보 4분
                <small>9호선·신분당선</small>
              </div>
            </div>
            <div className="row">
              <div className="k">주차</div>
              <div className="v">
                언구비공영주차장 도보 1분
                <small>1시간 1,800원</small>
              </div>
            </div>
            <div className="row">
              <div className="k">전화</div>
              <div className="v">
                <a href={TEL}>0507-1404-9899</a>
                <small>수업 중에는 카톡 문의가 가장 빠릅니다</small>
              </div>
            </div>
            <div className="row">
              <div className="k">카톡</div>
              <div className="v">
                <a href={KAKAO} target="_blank" rel="noopener noreferrer">
                  혼자 와도 되나요? 1분 카톡 문의
                </a>
              </div>
            </div>
          </div>

          <div className="ww-visit-photo">
            <Image
              src="/images/warmwhite/entrance.jpg"
              alt="엘땅고 강남본점 입구 — 2층 골드 현판"
              fill
              sizes="(max-width: 999px) 100vw, 42vw"
            />
          </div>
        </div>

        <p className="ww-note" style={{ marginTop: 18 }}>
          정규반과 원데이 체험은 모두 이 강남본점(서울 서초구 주흥길 12, 2층)에서 합니다. 홍대에서는 연
          1회, 1~2월 시즌 특강만 진행합니다.
        </p>
      </section>

      {/* ─────────── 푸터 ─────────── */}
      <footer className="ww-wrap ww-foot">
        <div>
          <div className="brand">EL TANGO</div>
          <p>
            엘땅고 · 서울탱고아카데미
            <br />
            서울 서초구 주흥길 12 2층
            <br />
            0507-1404-9899 · 아르헨티나 탱고 전문 · 2009년 개원
          </p>
          <div className="sns">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              인스타 @gangnamtango
            </a>
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
              유튜브 @seoultango
            </a>
            <a href={BLOG} target="_blank" rel="noopener noreferrer">
              블로그
            </a>
            <a href={KAKAO} target="_blank" rel="noopener noreferrer">
              카카오톡 문의
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- /guide 는 public/guide.html rewrite 주소(앱 라우트 아님) */}
            <a href="/guide?source=home">첫 수업 안내서</a>
            <Link href="/privacy">개인정보처리방침</Link>
          </div>
        </div>
        <p className="copy">© 2026 EL TANGO</p>
      </footer>
    </main>
  );
}
