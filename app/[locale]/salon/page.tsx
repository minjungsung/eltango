import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import "./salon.css";

/**
 * /salon — 카스페이스 분당판교점 홈페이지의 구조를 엘땅고에 옮긴 독립 랜딩.
 *
 * 구조만 빌려 왔다(문제 제기 → 검색 피로 → 실제 반응 → 고르는 사람 → 세 번 챙김
 * → 고민 지우기 → 검수 리포트 → 가격·오시는 길). 문구·사진·사실은 전부 엘땅고 것이다.
 * 기존 페이지·컴포넌트·메시지 파일은 건드리지 않고, 이 파일과 salon.css 안에서만 끝낸다.
 *
 * 사실 기준(2026-12-12): 2009년 개원 17년째 · 24년차 부부 원장(이인경·길태호) ·
 * 2023 로마 파라부테 부부 챔피언 · 누적 수강생 1만 명 · 처음 오신 분 80%가 혼자
 * 운동화 차림 · 원데이 90분 30,000원 · 땅게라 원데이 35,000원 ·
 * 정규 초급 4주 100,000원(원데이 후 당일 등록 시 1만 원 할인 90,000원 · 리뷰 남기면 1만 원 추가 할인 80,000원) · 수 19:00 / 일 17:00 / 월 11:30 ·
 * 신논현역 1번 출구 도보 4분 · 언구비공영주차장 도보 1분 · 안심번호 0507-1404-9899.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const PLACE = "https://m.place.naver.com/place/20526245";
const REVIEWS = "https://m.place.naver.com/place/20526245/review/visitor";
const KAKAO = "https://open.kakao.com/o/sVeY3gPi";
const GUIDE = "/guide?source=salon";

export const metadata: Metadata = {
  title: "몸치인데, 나이도 있는데, 탱고 배워도 될까요 · 엘땅고 강남본점",
  description:
    "혼자 와도 80%, 운동화 한 켤레면 충분합니다. 첫 90분에 하는 일과 수업 뒤 검수 리포트, 원데이 후 당일 등록 1만 원 할인·리뷰 남기면 1만 원 추가 할인까지 한 장에 담았습니다. 서울 서초구 신논현역 1번 출구 도보 4분, 엘땅고 강남본점.",
  robots: { index: false, follow: false },
};

/** 탱고를 시작하기 전에 혼자 정해야 하는 것 — 카스페이스의 ‘인도 전 숙제 8개’ 자리 */
const HOMEWORK = [
  "파트너가 없어도 되는지",
  "어떤 신발을 신어야 하는지",
  "무슨 옷을 입고 가야 하는지",
  "어느 반부터 들어가야 하는지",
  "몸치도 따라갈 수 있는지",
  "남녀 비율이 맞는지",
  "얼마나 다녀야 춤이 되는지",
  "어디서 배워야 하는지",
];

/** 검색창 흉내 — 카스페이스의 ‘배터리 0%’ 화면 자리 */
const SEARCHES = [
  {
    query: "탱고 학원 혼자 가도 되나요",
    source: "카페 글",
    worries: [
      "남녀 비율이 맞아야 한다던데",
      "파트너 없이 가면 민폐인가요",
      "첫날 혼자 가면 어색하지 않나요",
      "40대가 끼어도 괜찮을까요",
    ],
  },
  {
    query: "몸치도 탱고 배울 수 있나요",
    source: "카페 글",
    worries: [
      "박치인데 괜찮을까요",
      "따라 못 가면 창피할까 봐",
      "유튜브 보면 다 잘 추던데",
      "첫날부터 춤을 추나요",
    ],
  },
  {
    query: "탱고화 꼭 사야 하나요",
    source: "카페 글",
    worries: [
      "구두부터 사야 하나요",
      "운동화 신으면 안 되나요",
      "얼마짜리를 사야 하나요",
      "안 신게 되면 어쩌죠",
    ],
  },
  {
    query: "강남 탱고학원 추천",
    source: "가게 찾기",
    worries: [
      "후기가 다 좋다고만 해서",
      "원데이만 하고 등록 권하면",
      "몇 년째 가르치는 곳인지",
      "수업이 체계적인지",
    ],
  },
  {
    query: "탱고 원데이 클래스 가격",
    source: "카페 글",
    worries: [
      "3만 원이 맞나요",
      "리뷰 쓰면 추가 할인된다던데",
      "당일 등록하면 깎아 주나요",
    ],
  },
];

/**
 * 실제 수강생 반응 — 네이버 플레이스 방문자 리뷰 원문 발췌.
 * 닉네임·날짜는 리뷰에 적힌 그대로이고, 수강생 실명은 쓰지 않는다.
 * (출처: 플레이스 20526245 리뷰 탭, 2026-11-27 실조회 아카이브)
 */
const VOICES = [
  {
    nickname: "profmina",
    date: "2026.04.23",
    keyword: "몸치·첫 도전",
    text: "소셜댄스 첫 도전인 몸치인 저에게 어렵지 않게 따라갈 수 있었어요. 기초부터 탄탄하게 정통 아르헨티나 탱고를 배우고 싶으신 분들께 적극 추천합니다!",
  },
  {
    nickname: "cc101313",
    date: "2025.07.26",
    keyword: "다시 시작·기본기",
    text: "탱고를 1년 가까이 배웠는데 실력이 잘 안 늘어서 고민했는데, 엘땅고에 와서 정말 체계적으로 배울 수 있었어요. 안 되던 동작들이 몸을 쓰는 방법과 움직임의 원리를 배우니 잘 되더라고요.",
  },
  {
    nickname: "LAM39",
    date: "2025.08.26",
    keyword: "적응·분위기",
    text: "원래 탱고 학원들은 기존 수강생끼리 친하다 보니 적응하는 데 오래 걸리는데, 엘땅은 수업은 수업대로, 친목은 친목대로 편안히 이루어져서 마음 놓고 방문했어요.",
  },
  {
    nickname: "takumi000",
    date: "2025.09.11",
    keyword: "40대·직장인",
    text: "40대 직장인 취미로 탱고 배우기 정말 좋은 것 같아요. 기초를 꼼꼼하고 단단하게 다지기 좋은 곳이에요.",
  },
  {
    nickname: "드레양",
    date: "2025.07.26",
    keyword: "원데이 → 1년",
    text: "1일 체험으로 시작해서 벌써 일 년이 훌쩍 넘었네요. 수업이 체계적이어서 저처럼 처음부터 탱고를 시작하시는 분들께 강추합니다.",
  },
  {
    nickname: "리얼초코칩쿠키25",
    date: "2026.06.04",
    keyword: "원장 직강",
    text: "대표 원장님은 티칭 경험이 매우 풍부하셔서 몸을 쓰는 원리를 학생에 따라서 이해가 가도록 설명해 주세요…",
  },
];

const CHECKLIST = [
  "2009년 개원, 탱고 한 장르만 17년",
  "부부 원장이 처음부터 끝까지 직접",
  "2023 로마 파라부테 부부 챔피언",
  "누적 수강생 1만 명",
  "첫날 구두·의상 없이 오셔도 됩니다",
  "들은 가격 그대로, 추가 결제 없음",
];

const THREE = [
  {
    no: "01",
    stage: "오시기 전",
    question: "무엇을 신고, 뭘 입고 가야 할지",
    title: "오시기 전에 한 번, 준비물부터 정리합니다",
    body: "예약하실 때 주소·주차·준비물 세 가지만 함께 안내드립니다. 첫날 구두는 필요 없다고 미리 말씀드려요. 갈아입을 옷과 사물함은 2층 드레스룸에 있습니다.",
    photo: "/images/warmwhite/entrance.jpg",
    alt: "엘땅고 강남본점 2층 입구 — 금색 EL TANGO 현판이 걸린 문",
  },
  {
    no: "02",
    stage: "첫 90분 수업",
    question: "몸치인데 90분을 버틸 수 있을까요",
    title: "걷기부터, 음악 없이 90분을 씁니다",
    body: "준비 10분, 걷기 30분, 멈추기와 방향 바꾸기 25분, 음악에 얹기 25분. 처음 오신 분 80%가 혼자 오시고, 그날 파트너는 그 자리에서 맞춰 드립니다.",
    photo: "/images/warmwhite/step-01.jpg",
    alt: "거리에서 부부 원장이 탱고를 추는 모습 — 걷기와 멈추기",
  },
  {
    no: "03",
    stage: "수업 직후",
    question: "잘하고 있는 건지, 뭐가 문제인지 모르겠어요",
    title: "검수 리포트와 다음 주 보강으로 한 번 더",
    body: "중심·밸런스, 걷기, 안기, 음악과 멈춤 — 4영역 12항목으로 본 것을 리포트 링크로 보내 드립니다. 집에서 5분이면 바뀌는 것만 숙제로 남기고, 나머지는 다음 수업에서 원장이 직접 잡습니다.",
    photo: "/images/warmwhite/step-03.jpg",
    alt: "조명 아래에서 아브라소로 이어진 부부 원장",
  },
];

const CONCERNS = [
  {
    worry: "혼자 가면 어색하지 않을까요?",
    answer: "혼자 오시는 분이 대부분입니다",
    detail:
      "처음 오신 분 80%가 혼자, 운동화 차림으로 오십니다. 그날 파트너는 그 자리에서 맞춰 드리고, 4주 동안 같은 반 얼굴들을 보다 보면 두 번째 주부터는 아는 사람이 생깁니다.",
  },
  {
    worry: "몸치·박치인데 민폐 아닐까요?",
    answer: "첫날은 다 같이 같은 동작만 합니다",
    detail:
      "음악 없이 앞으로 걷고, 멈추고, 방향을 바꾸는 것까지. 잘하는 사람과 비교할 자리가 없습니다. 몸이 굳어 있을수록 걷기와 균형부터 차근히 하는 편이 오래 갑니다.",
  },
  {
    worry: "구두나 의상을 사야 하나요?",
    answer: "운동화와 편한 바지면 충분합니다",
    detail:
      "바닥이 미끄럽지 않은 실내화가 있으면 더 좋고, 없으면 그대로 오셔도 됩니다. 탱고화는 발이 동작에 익숙해진 뒤에 보셔도 늦지 않습니다.",
  },
  {
    worry: "원데이만 듣고 그만둬도 되나요?",
    answer: "네, 등록을 전제로 하지 않습니다",
    detail:
      "90분 해 보시고 결정하시면 됩니다. 그날 정규반에 등록하시면 1만 원 할인으로 첫 4주를 9만 원, 리뷰까지 남기시면 1만 원 추가 할인으로 8만 원에 시작하실 수 있습니다.",
  },
  {
    worry: "잘 가르치는 곳인지 어떻게 알까요?",
    answer: "기록을 보세요",
    detail:
      "2009년부터 탱고만 17년, 탱고 24년차 부부 원장, 2023 로마 파라부테 부부 챔피언, 누적 1만 명. 그리고 네이버 플레이스에 남은 방문자 리뷰까지 — 말보다 기록이 오래 남습니다.",
  },
];

const AREAS = [
  { name: "중심과 밸런스", detail: "서 있을 때 무게가 어느 발에 실려 있는지" },
  { name: "걷기(까미나르)", detail: "무게를 싣고 발을 모으는 순서" },
  { name: "안기(아브라소)", detail: "손이 아니라 등으로 이어지는 거리" },
  { name: "음악과 멈춤", detail: "박자 위에서 멈추고 방향을 바꾸는 것" },
];

const PRICES = [
  { name: "원데이 체험 · 90분", price: "30,000원", note: "당일 정규 등록·리뷰 시 할인" },
  { name: "땅게라클래스 원데이", price: "35,000원", note: "탱고화 신고 오시는 체험" },
  { name: "정규 초급반 4주", price: "100,000원", note: "주 1회 90분, 4주 과정" },
  { name: "원데이 후 당일 정규 등록", price: "90,000원", note: "1만 원 할인 · 리뷰 남기면 1만 원 추가 할인 → 80,000원" },
  { name: "온누리상품권", price: "10% 할인", note: "연말정산 소득공제 최대 40%" },
];

const CLASSES = [
  { day: "수", time: "19:00 – 20:30", name: "평일 직장인반", who: "퇴근하고 오시는 분들이 가장 많은 반" },
  { day: "일", time: "17:00 – 18:30", name: "주말반", who: "주말에 한 번, 제대로 배우고 싶은 분" },
  { day: "월", time: "11:30 – 12:20", name: "웰니스 낮반", who: "낮 시간이 편하신 분, 은퇴 후 시작하시는 분" },
];

const FAQ = [
  {
    q: "탱고는 처음인데 가도 되나요?",
    a: "처음 접하는 분들이 대부분입니다. 첫날은 음악에 맞춰 앞으로 걷고, 멈추고, 방향을 바꾸는 것까지만 합니다.",
  },
  {
    q: "혼자 가도 되나요?",
    a: "처음 오신 분 80%가 혼자 옵니다. 그날 파트너는 그 자리에서 맞춰 드리고, 운동화 신고 오시면 됩니다.",
  },
  {
    q: "무엇을 신고 가야 하나요?",
    a: "운동화와 편한 바지면 충분합니다. 바닥이 미끄럽지 않은 실내화가 있으면 더 좋고, 없으면 그대로 오셔도 됩니다.",
  },
  {
    q: "원데이와 정규반은 뭐가 다른가요?",
    a: "원데이는 90분 체험 한 번이고, 정규 초급반은 4주 동안 같은 반에서 이어서 배웁니다. 원데이 후 당일 등록하시면 1만 원 할인, 리뷰를 남기시면 1만 원 추가 할인입니다.",
  },
];

export default function SalonPage() {
  return (
    <main className="sal">
      {/* ───────────── 첫 화면 ───────────── */}
      <section className="sal-hero">
        <Image
          className="sal-hero-img"
          src="/images/warmwhite/hero-hall.jpg"
          alt="엘땅고 강남본점 2층 홀 — 딥그린 벽과 마루, EL TANGO 로고"
          width={1600}
          height={1066}
          priority
        />
        <div className="sal-hero-shade" />
        <div className="sal-wrap sal-hero-inner">
          <p className="sal-kicker">EL TANGO · 강남본점 · SINCE 2009</p>
          <h1>
            몸치인데, 나이도 있는데,
            <br />
            <em>탱고 배워도 될까요?</em>
          </h1>
          <p className="sal-lead">
            어떻게 움직이고 싶은지만 알려 주세요. 첫 90분에 무엇을 하고, 무엇을 안 해도 되는지
            원장이 직접 정리해 드립니다.
          </p>
          <div className="sal-hero-meta">
            <span>한 분을 세 번 챙깁니다</span>
            <span>첫 90분 수업</span>
            <span>당일 검수 리포트</span>
          </div>
        </div>
      </section>

      {/* ───────────── 공감 ───────────── */}
      <section className="sal-sec sal-sec-dark">
        <div className="sal-wrap">
          <div className="sal-say">
            <p>“혼자 가면 어색할 것 같아서…”</p>
            <p>“몸치라서 민폐일까 봐…”</p>
          </div>

          <p className="sal-center sal-dark-lead">
            다른 취미는 그냥 가면 됐는데,
            <br />
            탱고는 첫발부터 겁이 납니다. 이유가 있습니다.
          </p>

          <p className="sal-label sal-center sal-label-gap">탱고를 시작하기 전에, 혼자 정해야 하는 것</p>
          <ul className="sal-homework">
            {HOMEWORK.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <p className="sal-center sal-dark-lead">
            하나를 정하면 또 하나가 걸립니다.
            <br />
            그사이 시작은 다음 달로, 또 다음 달로 밀립니다.
          </p>
        </div>
      </section>

      {/* ───────────── 검색 피로 ───────────── */}
      <section className="sal-sec">
        <div className="sal-wrap">
          <p className="sal-label sal-center">잠깐!</p>
          <h2 className="sal-h2 sal-center">
            탱고 학원을 고르기 전에,
            <br />
            이 많은 걸 어떻게 정하실까요?
          </h2>

          <div className="sal-phone" aria-label="밤늦게 탱고 학원을 검색하는 화면 예시">
            <div className="sal-phone-bar">
              <span>23:40</span>
              <span className="sal-battery">배터리 12%</span>
            </div>
            <div className="sal-phone-body">
              {SEARCHES.map((s) => (
                <div className="sal-search" key={s.query}>
                  <p className="sal-search-q">{s.query}</p>
                  <p className="sal-search-src">{s.source}</p>
                  <ul>
                    {s.worries.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="sal-phone-end">
                <p className="sal-phone-end-title">배터리 부족</p>
                <p>“이제 그만 검색하고, 한 번 가 보고 싶다…”</p>
              </div>
            </div>
          </div>

          <p className="sal-center sal-after-phone">
            검색어를 스무 개 읽는 것보다,
            <br />
            한 번 걸어 보는 게 빠릅니다.
          </p>
        </div>
      </section>

      {/* ───────────── 실제 반응 ───────────── */}
      <section className="sal-sec sal-sec-soft">
        <div className="sal-wrap">
          <p className="sal-label sal-center">다녀가신 분들의 말</p>
          <h2 className="sal-h2 sal-center">
            그 고민, 실제로 다녀간 분들이
            <br />
            지웠습니다
          </h2>
          <p className="sal-sub sal-center">
            네이버 플레이스 방문자 리뷰에서 그대로 옮겼습니다. 닉네임과 날짜는 리뷰에 적힌
            그대로입니다.
          </p>

          <ul className="sal-keys">
            <li>수업이 체계적</li>
            <li>선생님이 열정적</li>
            <li>맞춤 지도</li>
            <li>초보자에게 적합</li>
            <li>학생과 소통</li>
          </ul>

          <div className="sal-voices">
            {VOICES.map((v) => (
              <figure className="sal-voice" key={v.nickname + v.date}>
                <figcaption>
                  <span className="sal-voice-key">{v.keyword}</span>
                </figcaption>
                <blockquote>“{v.text}”</blockquote>
                <p className="sal-voice-meta">
                  {v.nickname} · {v.date} · 방문자 리뷰
                </p>
              </figure>
            ))}
          </div>

          <div className="sal-act">
            <a className="sal-btn ghost" href={REVIEWS} target="_blank" rel="noopener noreferrer">
              네이버 플레이스에서 리뷰 전체 보기
            </a>
          </div>
          <p className="sal-small sal-center">
            리뷰 원문 일부를 그대로 옮겼습니다. 사진과 사장님 답글은 네이버 플레이스에서 보실 수
            있어요. ‘이런 점이 좋았어요’ 키워드는 34회·28명 참여 기준입니다.
          </p>
        </div>
      </section>

      {/* ───────────── 고르는 사람 ───────────── */}
      <section className="sal-sec">
        <div className="sal-wrap sal-two">
          <div className="sal-two-media">
            <Image
              src="/images/warmwhite/award-farabute.jpg"
              alt="2023 로마 파라부테 탱고 페스티벌에서 부부 챔피언 트로피를 든 이인경·길태호 원장"
              width={1800}
              height={1200}
            />
          </div>
          <div className="sal-two-text">
            <p className="sal-label">고르는 사람</p>
            <h2 className="sal-h2">탱고에 꼭 필요한 것만 알려 드립니다</h2>
            <p className="sal-person">
              엘땅고 강남본점
              <br />
              <strong>이인경 · 길태호 부부 원장</strong>
              <span>탱고 24년차 · 2023 로마 파라부테 부부 챔피언</span>
            </p>
            <p className="sal-sub">
              어떻게 움직이고 싶은지 먼저 듣고, 첫날 할 것과 안 해도 되는 것을 나눠 알려 드립니다.
            </p>
            <ul className="sal-checks">
              {CHECKLIST.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="sal-price-line">
              가장 많이 시작하시는 것 · 원데이 체험 90분 <b>30,000원</b>
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── 세 번 챙김 ───────────── */}
      <section className="sal-sec sal-sec-soft">
        <div className="sal-wrap">
          <p className="sal-label sal-center">한 사람을 세 번 보는 이유</p>
          <h2 className="sal-h2 sal-center">
            한 분을
            <br />
            세 번 챙깁니다
          </h2>

          <div className="sal-three">
            {THREE.map((t) => (
              <article className="sal-three-card" key={t.no}>
                <Image src={t.photo} alt={t.alt} width={1200} height={900} />
                <p className="sal-three-stage">
                  <span>{t.no}</span> {t.stage}
                </p>
                <p className="sal-three-q">“{t.question}”</p>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                {t.no === "03" ? (
                  <Link className="sal-inline-link" href="/checkup">
                    검수 리포트 예시 보기 →
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 고민 지우기 ───────────── */}
      <section className="sal-sec">
        <div className="sal-wrap">
          <p className="sal-label sal-center">말 대신 기준으로</p>
          <h2 className="sal-h2 sal-center">
            배우기 전 드는 고민,
            <br />
            하나씩 지워 드립니다
          </h2>

          <ol className="sal-concerns">
            {CONCERNS.map((c) => (
              <li key={c.worry}>
                <p className="sal-concern-worry">
                  <span>고민</span>“{c.worry}”
                </p>
                <div className="sal-concern-solve">
                  <span>해결</span>
                  <strong>{c.answer}</strong>
                  <p>{c.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── 검수 리포트 ───────────── */}
      <section className="sal-sec sal-sec-dark">
        <div className="sal-wrap sal-report">
          <div>
            <p className="sal-label">수업이 끝난 뒤에 오는 것</p>
            <h2 className="sal-h2">첫 90분 검수 리포트를 미리 보세요</h2>
            <p className="sal-sub sal-sub-dark">
              중심·밸런스, 걷기(까미나르), 안기(아브라소), 음악과 멈춤 — 4영역 12항목을 눈으로 한
              번, 리듬으로 한 번 더 보고 정리합니다. 수업이 끝나면 카톡으로 링크만 보내 드립니다.
            </p>
            <div className="sal-act sal-act-left">
              <Link className="sal-btn light" href="/checkup">
                검수 리포트 예시 보기
              </Link>
              <a className="sal-btn light ghost" href={TEL}>
                전화로 물어보기 {TEL_TEXT}
              </a>
            </div>
          </div>

          <div className="sal-report-card" aria-label="검수 리포트 미리보기">
            <p className="sal-report-top">
              <span>EL TANGO · 첫걸음 검수 리포트</span>
              <span className="sal-report-stamp">샘플</span>
            </p>
            <ul>
              {AREAS.map((a) => (
                <li key={a.name}>
                  <b>{a.name}</b>
                  <span>{a.detail}</span>
                  <em>3항목</em>
                </li>
              ))}
            </ul>
            <p className="sal-report-foot">눈으로 한 번 · 리듬으로 한 번 더 · 원장 직접</p>
          </div>
        </div>
      </section>

      {/* ───────────── 원장 한마디 ───────────── */}
      <section className="sal-sec">
        <div className="sal-wrap sal-quote">
          <div className="sal-quote-media">
            <Image
              src="/images/warmwhite/step-03.jpg"
              alt="아브라소로 이어진 부부 원장 — 눈을 감고 음악에 집중하는 순간"
              width={577}
              height={511}
            />
          </div>
          <div>
            <p className="sal-label">부부 원장 한마디</p>
            <blockquote className="sal-blockquote">
              “내가 가르치면서도, 처음 배우는 분 마음으로 봅니다. 첫날 잘 추는 사람은 없어요.
              어디가 어떻게 굳어 있는지, 무엇부터 풀면 되는지는 제가 봅니다.”
            </blockquote>
            <p className="sal-quote-cite">이인경(피쉬) · 엘땅고 강남본점 원장 · 탱고 24년차</p>
          </div>
        </div>
      </section>

      {/* ───────────── 가격·시간표 ───────────── */}
      <section className="sal-sec sal-sec-soft">
        <div className="sal-wrap">
          <p className="sal-label sal-center">가격과 시간</p>
          <h2 className="sal-h2 sal-center">처음 들은 가격이 그대로입니다</h2>

          <div className="sal-prices">
            {PRICES.map((p) => (
              <div className="sal-price-row" key={p.name}>
                <span className="sal-price-name">{p.name}</span>
                <span className="sal-price-note">{p.note}</span>
                <b>{p.price}</b>
              </div>
            ))}
          </div>
          <p className="sal-small sal-center">
            리뷰 추가 할인은 주 3회 중 1회까지 적용됩니다. 받으실 수 있는지는 그 자리에서 확인해
            드립니다.
          </p>

          <div className="sal-classes">
            {CLASSES.map((c) => (
              <div className="sal-class" key={c.name}>
                <div className="sal-class-day">{c.day}</div>
                <div className="sal-class-time">{c.time}</div>
                <h3>{c.name}</h3>
                <p>{c.who}</p>
              </div>
            ))}
          </div>
          <p className="sal-small sal-center">
            정규 초급반은 주 1회 90분, 4주 과정입니다. 한 주를 놓치면 같은 초급이 열리는 다른
            요일 반에서 보강하실 수 있어요.
          </p>
        </div>
      </section>

      {/* ───────────── 오시는 길 ───────────── */}
      <section className="sal-sec">
        <div className="sal-wrap sal-two sal-two-rev">
          <div className="sal-two-media">
            <Image
              src="/images/warmwhite/space-hall.jpg"
              alt="엘땅고 강남본점 내부 — 딥그린 벽과 마루 홀"
              width={1152}
              height={993}
            />
          </div>
          <div className="sal-two-text">
            <p className="sal-label">오시는 길</p>
            <h2 className="sal-h2">신논현역 1번 출구에서 4분</h2>
            <dl className="sal-info">
              <div>
                <dt>주소</dt>
                <dd>서울 서초구 주흥길 12, 2층</dd>
              </div>
              <div>
                <dt>전화</dt>
                <dd>
                  <a href={TEL}>{TEL_TEXT}</a>
                </dd>
              </div>
              <div>
                <dt>오시는 길</dt>
                <dd>9호선·신분당선 신논현역 1번 출구 도보 4분</dd>
              </div>
              <div>
                <dt>주차</dt>
                <dd>언구비공영주차장 도보 1분 (1시간 1,800원)</dd>
              </div>
              <div>
                <dt>수업 시간</dt>
                <dd>수 19:00 · 일 17:00 · 월 11:30</dd>
              </div>
              <div>
                <dt>상담</dt>
                <dd>수업 중에는 카톡이 가장 빠릅니다</dd>
              </div>
            </dl>
            <div className="sal-act sal-act-left">
              <a className="sal-btn ghost" href={PLACE} target="_blank" rel="noopener noreferrer">
                네이버 지도에서 보기
              </a>
              <a className="sal-btn ghost" href={KAKAO} target="_blank" rel="noopener noreferrer">
                카톡으로 물어보기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 자주 묻는 것 ───────────── */}
      <section className="sal-sec sal-sec-soft">
        <div className="sal-wrap sal-faq-wrap">
          <h2 className="sal-h2 sal-center">처음 오시는 분들이 많이 물어보는 것</h2>
          <div className="sal-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="sal-act">
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 대신 <a> 로 건다. */}
            <a className="sal-btn" href={GUIDE}>
              첫 수업 안내서 보기
            </a>
            <a className="sal-btn ghost" href={TEL}>
              {TEL_TEXT}
            </a>
          </div>
        </div>
      </section>

      <footer className="sal-foot">
        <div className="sal-wrap">
          <p className="sal-foot-by">
            글쓴이 이인경 · 엘땅고 강남본점 원장 · 탱고 24년차 · 2023 로마 파라부테 부부 챔피언
            <span>마지막 수정 2026년 12월 12일</span>
          </p>
          <p className="sal-foot-brand">EL TANGO · 엘땅고 강남본점</p>
          <p>
            서울 서초구 주흥길 12, 2층 · {TEL_TEXT} · 2009년 개원 17년 · 아르헨티나 탱고 한 장르
          </p>
        </div>
      </footer>
    </main>
  );
}
