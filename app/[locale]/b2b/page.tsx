import type { Metadata } from "next";
import "./b2b.css";

/**
 * /b2b — 기업 워크샵 1페이지 웹 제안서.
 *
 * `?company=기업명` 을 읽어 제목·본문을 그 기업 이름으로 바꿔 보여 준다.
 * (예: /b2b?company=웹젠 → "웹젠 임직원을 위한 90분 …")
 * 기업명이 없으면 "귀사"로 표기한다.
 *
 * 기존 페이지·컴포넌트·문구를 쓰지 않고, b2b.css 안에서만 스타일을 완결한다.
 * 사실 기준(2026-12-11): 2009년 개원 17년째 · 24년차 부부 원장 · 2023 로마 부부 챔피언 ·
 * 누적 수강생 1만 명 · 강남본점(서초구 주흥길 12, 2층 · 신논현역 1번 출구 도보 4분).
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const EMAIL = "fishlove0@daum.net";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** 쿼리로 들어온 기업명을 화면에 쓰기 좋은 형태로만 다듬는다(태그·제어문자 제거, 길이 제한). */
function readCompany(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 30);
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const company = readCompany((await searchParams).company);
  const who = company ? `${company} 임직원` : "귀사 임직원";
  return {
    title: `${who}을 위한 90분 탱고 워크샵 · 엘땅고`,
    description:
      "말로 하는 소통 이전에, 몸으로 맞추는 90분. 2023 로마 부부 챔피언, 17년 한 장르, 누적 1만 명의 부부 원장이 직접 진행하는 기업 워크샵. 강남 홀 방문 또는 귀사 출강.",
    robots: { index: false, follow: false },
  };
}

const WHY = [
  {
    no: "01",
    title: "굳은 어깨를 먼저 풉니다",
    body: "회의실에 오래 앉아 있던 몸은 어깨가 올라가고 호흡이 짧아집니다. 워크샵은 스트레칭처럼 시작해서, 음악에 맞춰 걷는 것부터 합니다.",
  },
  {
    no: "02",
    title: "눈치가 아니라 신호",
    body: "탱고의 리드와 팔로우는 상대를 끌어당기는 힘이 아니라 손끝과 중심으로 보내는 신호입니다. 말이 없어도 통하는 감각을 90분 동안 몸으로 익힙니다.",
  },
  {
    no: "03",
    title: "처음 보는 동료와도 걷습니다",
    body: "파트너를 바꿔 가며 걷다 보면 부서가 다른 동료와도 자연스럽게 연결됩니다. 웃음이 먼저 나오는 팀빌딩입니다.",
  },
];

const RECORD = [
  { k: "2009", v: "강남에서 개원, 같은 자리에서 17년째 탱고 한 장르만" },
  { k: "2023", v: "로마 FARABUTE Tango Fest 부부 챔피언" },
  { k: "24년차", v: "원장 이인경(피쉬) 탱고 경력 · 부에노스아이레스 유학 10회" },
  { k: "1만 명+", v: "지금까지 엘땅고를 다녀간 누적 수강생" },
  { k: "2인", v: "부부 원장이 직접 진행 — 강사 섭외·중간 전달 없이" },
];

const PROGRAM = [
  { part: "도입 · 몸 풀기", m60: "10분", m90: "15분" },
  { part: "걷기 기초 (무게 옮기기)", m60: "15분", m90: "25분" },
  { part: "파트너 연결 · 비언어 신호", m60: "20분", m90: "30분" },
  { part: "음악에 맞춰 미니 밀롱가", m60: "10분", m90: "15분" },
  { part: "마무리 · 소감 나누기", m60: "5분", m90: "5분" },
];

export default async function B2BPage({ searchParams }: PageProps) {
  const company = readCompany((await searchParams).company);
  const who = company || "귀사";
  const title = company
    ? `${company} 임직원을 위한 90분 자세·비언어 소통 탱고 워크샵`
    : "귀사 임직원을 위한 90분 자세·비언어 소통 탱고 워크샵";
  const mailSubject = encodeURIComponent(
    `[기업 워크샵 문의] ${company || "회사명"} · 90분 탱고 워크샵`,
  );

  return (
    <main className="b2">
      {/* ───────────── 표지 ───────────── */}
      <section className="b2-hero">
        <div className="b2-wrap">
          <div className="b2-top">
            <span className="b2-brand">EL TANGO · 강남본점</span>
            <span className="b2-doc">기업 워크샵 제안 · 1 PAGE</span>
          </div>

          <h1>{title}</h1>
          <p className="b2-lead">
            말로 하는 소통 이전에, 몸으로 맞추는 90분. 회의실 밖에서 {who} 임직원의 어깨를
            펴고, 말 없이도 통하는 신호를 함께 익히는 시간입니다.
          </p>

          <div className="b2-facts">
            <div>
              <span>프로그램</span>
              <b>60분 · 90분</b>
            </div>
            <div>
              <span>진행</span>
              <b>부부 원장 직접</b>
            </div>
            <div>
              <span>장소</span>
              <b>강남 홀 · 귀사 출강</b>
            </div>
          </div>

          <div className="b2-act">
            <a className="b2-btn" href={TEL}>
              전화 문의 {TEL_TEXT}
            </a>
            <a className="b2-btn ghost" href={`mailto:${EMAIL}?subject=${mailSubject}`}>
              이메일로 문의
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── 왜 탱고인가 ───────────── */}
      <section className="b2-sec">
        <div className="b2-wrap">
          <header className="b2-head">
            <p className="b2-label">Why tango</p>
            <h2>회의실에서는 잘 안 풀리는 세 가지</h2>
          </header>

          <div className="b2-why">
            {WHY.map((w) => (
              <article key={w.no}>
                <span className="b2-num">{w.no}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 검증 ───────────── */}
      <section className="b2-sec b2-sec-cream">
        <div className="b2-wrap">
          <header className="b2-head">
            <p className="b2-label">Track record</p>
            <h2>강사 소개, 숫자로만</h2>
            <p className="b2-sub">
              워크샵은 섭외한 강사가 아니라, 이 홀을 17년째 운영하는 부부 원장이 직접 진행합니다.
            </p>
          </header>

          <dl className="b2-record">
            {RECORD.map((r) => (
              <div key={r.k}>
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── 프로그램 ───────────── */}
      <section className="b2-sec">
        <div className="b2-wrap">
          <header className="b2-head">
            <p className="b2-label">Program</p>
            <h2>60분과 90분, 이렇게 구성합니다</h2>
            <p className="b2-sub">
              탱고를 모르시는 분이 대부분입니다. 구두나 힐 대신 편한 신발, 정장 대신 편한 옷으로
              오시면 됩니다.
            </p>
          </header>

          <div className="b2-table-wrap">
            <table className="b2-table">
              <thead>
                <tr>
                  <th scope="col">구성</th>
                  <th scope="col">60분</th>
                  <th scope="col">90분</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAM.map((p) => (
                  <tr key={p.part}>
                    <th scope="row">{p.part}</th>
                    <td>{p.m60}</td>
                    <td>{p.m90}</td>
                  </tr>
                ))}
                <tr className="total">
                  <th scope="row">합계</th>
                  <td>60분</td>
                  <td>90분</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="b2-small">
            인원과 공간, 시작 시간에 맞춰 순서와 시간을 조정합니다. 90분 구성은 미니 밀롱가
            (파티 형식)까지 포함한 버전입니다.
          </p>
        </div>
      </section>

      {/* ───────────── 장소 ───────────── */}
      <section className="b2-sec b2-sec-green">
        <div className="b2-wrap">
          <header className="b2-head">
            <p className="b2-label">Venue</p>
            <h2>강남 홀에서, 또는 귀사에서</h2>
          </header>

          <div className="b2-venue">
            <div>
              <h3>강남 홀 방문</h3>
              <p>
                서울 서초구 주흥길 12, 2층. 신논현역 1번 출구 도보 4분, 언구비공영주차장 도보
                1분입니다. 원목 마루와 딥그린 벽의 홀에서 진행합니다.
              </p>
            </div>
            <div>
              <h3>귀사 출강</h3>
              <p>
                회의실·연수원·행사장으로 원장 부부가 직접 찾아갑니다. 필요한 공간 조건과 준비물은
                상담 때 맞춰 안내드립니다.
              </p>
            </div>
          </div>

          <p className="b2-venue-note">
            일정과 인원, 예산을 알려주시면 그에 맞춰 구성과 견적을 회신드립니다.
          </p>
        </div>
      </section>

      {/* ───────────── 문의 ───────────── */}
      <section className="b2-sec">
        <div className="b2-wrap b2-contact">
          <h2>
            {who}의 다음 워크샵,
            <br />
            90분이면 충분합니다
          </h2>
          <p>
            회사명과 인원, 희망하시는 날짜를 함께 알려주세요. 전화는 수업 중이면 잠시 뒤에
            받습니다.
          </p>

          <div className="b2-contacts">
            <a href={TEL}>
              <span>전화</span>
              <b>{TEL_TEXT}</b>
            </a>
            <a href={`mailto:${EMAIL}?subject=${mailSubject}`}>
              <span>이메일</span>
              <b>{EMAIL}</b>
            </a>
          </div>

          <p className="b2-small">
            이 페이지는 2026년 12월 기준 안내입니다. 회사명을 주소에 담아 보내시면 이 페이지
            제목이 그 회사 이름으로 바뀝니다. (예: /b2b?company=회사명)
          </p>
        </div>
      </section>

      <footer className="b2-foot">
        <div className="b2-wrap">
          <span className="b2-brand">EL TANGO</span>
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
