import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import "./checkup.css";

/**
 * /checkup — 카스페이스 신차검수 리포트의 형식을 엘땅고 「첫 90분 자세·걷기 검수」로.
 *
 * 첫 수업을 마친 분께 카톡으로 링크만 보내면 열리는 모바일 우선 리포트.
 * `?name=수강생명` 으로 이름만 바꿔 보낼 수 있고, 값이 없으면 ‘샘플’로 연다.
 *
 * ⚠️ 이 화면은 **항목과 기준을 미리 보여 주는 샘플**이다. 실제 수강생의 검수 결과를
 *    지어내지 않는다. 개인별 결과는 수업 뒤 원장이 표의 칸을 직접 채워 보낸다.
 *
 * 사실 기준(2026-12-12): 원데이 90분 30,000원 · 정규 초급 4주
 * 100,000원 · 원데이 후 당일 등록 시 1만 원 할인(90,000원) · 리뷰 남기면 1만 원 추가 할인(80,000원) · 수 19:00 / 일 17:00 / 월 11:30 · 24년차 부부 원장
 * (이인경·길태호) · 안심번호 0507-1404-9899 · 신논현역 1번 출구 도보 4분.
 */

const TEL = "tel:0507-1404-9899";
const TEL_TEXT = "0507-1404-9899";
const KAKAO = "https://open.kakao.com/o/sVeY3gPi";
const PLACE = "https://m.place.naver.com/place/20526245";
const GUIDE = "/guide?source=checkup";

export const metadata: Metadata = {
  title: "첫 90분 자세·걷기 검수 리포트 · 엘땅고 강남본점",
  description:
    "중심·밸런스, 걷기(까미나르), 안기(아브라소), 음악과 멈춤 — 4영역 12항목으로 첫 90분을 정리한 검수 리포트. 무엇을 고치고 무엇은 그대로 두는지, 다음 주에 볼 것까지.",
  robots: { index: false, follow: false },
};

type Status = "안정" | "교정 포인트" | "다음 주 집중";

type Item = { no: string; title: string; base: string; status: Status; memo: string };

const GROUPS: { area: string; hanja: string; items: Item[] }[] = [
  {
    area: "중심 · 밸런스",
    hanja: "①",
    items: [
      {
        no: "01",
        title: "무게중심",
        base: "양발 5:5로 30초 서기",
        status: "안정",
        memo: "무게가 한쪽으로 쏠리지 않습니다.",
      },
      {
        no: "02",
        title: "골반 · 허리 정렬",
        base: "허리 꺾임 없이 세우기",
        status: "교정 포인트",
        memo: "허리가 살짝 꺾여 등이 먼저 나옵니다.",
      },
      {
        no: "03",
        title: "시선과 턱",
        base: "정면 응시, 턱 당김",
        status: "안정",
        memo: "고개가 좌우로 흔들리지 않습니다.",
      },
    ],
  },
  {
    area: "걷기 (까미나르)",
    hanja: "②",
    items: [
      {
        no: "04",
        title: "무게 싣기",
        base: "뒤꿈치가 먼저 들지 않기",
        status: "교정 포인트",
        memo: "발을 내디딜 때 뒤꿈치부터 올라갑니다.",
      },
      {
        no: "05",
        title: "발 모으기",
        base: "다음 발을 붙여 서기",
        status: "안정",
        memo: "다음 발이 올 자리를 이미 알고 있습니다.",
      },
      {
        no: "06",
        title: "상체 흔들림",
        base: "어깨 좌우 3cm 이내",
        status: "다음 주 집중",
        memo: "걸을 때 어깨가 좌우로 흔들립니다.",
      },
    ],
  },
  {
    area: "안기 (아브라소)",
    hanja: "③",
    items: [
      {
        no: "07",
        title: "팔 힘",
        base: "손으로 당기지 않기",
        status: "교정 포인트",
        memo: "손가락에 힘이 들어가 상대를 잡습니다.",
      },
      {
        no: "08",
        title: "등 · 가슴 연결",
        base: "등으로 기대기",
        status: "안정",
        memo: "가슴이 상대를 향해 열려 있습니다.",
      },
      {
        no: "09",
        title: "거리 유지",
        base: "팔 길이 그대로 유지",
        status: "다음 주 집중",
        memo: "걷는 동안 가까워졌다 멀어집니다.",
      },
    ],
  },
  {
    area: "음악 · 멈춤",
    hanja: "④",
    items: [
      {
        no: "10",
        title: "박자 세기",
        base: "한 마디에 네 걸음",
        status: "안정",
        memo: "소리로 세지 않고 걸음으로 맞춥니다.",
      },
      {
        no: "11",
        title: "멈추는 순간",
        base: "무게 실은 채 멈추기",
        status: "교정 포인트",
        memo: "멈출 때 발이 살짝 미끄러집니다.",
      },
      {
        no: "12",
        title: "방향 바꾸기",
        base: "돌 때 상체가 먼저",
        status: "다음 주 집중",
        memo: "발이 먼저 돌아 상체가 늦게 따라옵니다.",
      },
    ],
  },
];

const EYES = [
  {
    no: "01",
    title: "중심 · 밸런스",
    body: "서 있을 때 무게가 어느 발에 실려 있는지 봅니다. 발바닥이 아니라 골반과 등으로 서 있는지가 먼저입니다.",
  },
  {
    no: "02",
    title: "걷기 (까미나르)",
    body: "무게를 한 발에 싣고, 다른 발을 붙이는 순서를 봅니다. 탱고의 절반이 이 걷기입니다.",
  },
  {
    no: "03",
    title: "안기 (아브라소)",
    body: "손이 아니라 등으로 이어지는 거리를 봅니다. 팔에 힘이 들어가면 상대가 먼저 불편해집니다.",
  },
  {
    no: "04",
    title: "음악 · 멈춤",
    body: "박자 위에서 멈추고 방향을 바꾸는 것까지 봅니다. 멈출 줄 알면 마음이 먼저 편해집니다.",
  },
];

const DIAGNOSIS = [
  {
    no: "1",
    title: "이미 잘 잡힌 강점",
    body: "무게를 한 발에 싣는 감각이 벌써 잡혔습니다. 서 있을 때 시선과 턱도 흔들리지 않았어요. 처음 90분에 이 셋이 잡히면 4주가 훨씬 편합니다.",
  },
  {
    no: "2",
    title: "집에서 5분이면 바뀌는 것",
    body: "발을 내디딜 때 뒤꿈치부터 들지 않기, 그리고 허리를 세우고 서 있기. 벽 잡고 30초씩 세 번, 하루 두 번이면 다음 주에 눈에 띄게 달라집니다.",
  },
  {
    no: "3",
    title: "다음 수업에서 원장이 직접 잡는 것",
    body: "아브라소의 팔 힘 빼기와 걸을 때의 어깨 흔들림. 다음 수업 첫 10분에 같이 보고, 그날 걸음에 바로 얹어 봅니다.",
  },
];

const COMPARE = [
  { label: "시간", alone: "유튜브 영상 몇 분", ours: "첫 90분 수업 내내" },
  { label: "보는 사람", alone: "영상 속 사람", ours: "탱고 24년차 부부 원장" },
  { label: "기준", alone: "눈대중", ours: "4영역 12항목과 항목별 기준" },
  { label: "기록", alone: "머리로 기억", ours: "이 리포트 링크로 남김" },
];

const RULES = [
  "12항목 모두를 다음 주 숙제로 드리지는 않습니다.",
  "이미 잡힌 것은 손대지 않습니다. 다시 배우면 오히려 몸에 굳습니다.",
  "집에서 5분이면 바뀌는 것만 숙제로 남깁니다.",
  "나머지는 다음 수업에서 원장이 직접 잡아 드립니다.",
];

const CLASSES = [
  { day: "수", time: "19:00 – 20:30", name: "평일 직장인반", who: "퇴근하고 오시는 분들이 가장 많은 반" },
  { day: "일", time: "17:00 – 18:30", name: "주말반", who: "주말에 한 번, 제대로 배우고 싶은 분" },
  { day: "월", time: "11:30 – 12:20", name: "웰니스 낮반", who: "낮 시간이 편하신 분, 은퇴 후 시작하시는 분" },
];

const FAQ = [
  {
    q: "검수 리포트는 무엇을 보나요?",
    a: "중심·밸런스, 걷기, 안기, 음악과 멈춤 4영역 12항목입니다. 첫 90분에 실제로 한 동작만 봅니다. 못 하는 동작을 억지로 시키지 않습니다.",
  },
  {
    q: "따로 비용을 내야 하나요?",
    a: "아니요. 원데이 체험 30,000원에 포함입니다. 정규반에 이미 다니고 계신 분은 수업 중에 본 내용으로 받으실 수 있습니다.",
  },
  {
    q: "잘 못하는데 지적만 받는 건 아닌가요?",
    a: "먼저 잘 잡힌 것을 찾아 적습니다. 고칠 것은 세 가지를 넘기지 않고, 그중 집에서 할 수 있는 것은 하나만 남깁니다.",
  },
  {
    q: "리포트는 언제 받나요?",
    a: "수업이 끝나고 원장이 정리한 뒤 카톡으로 이 페이지 링크를 보내 드립니다. 다음 수업 전까지 받으시면 됩니다.",
  },
  {
    q: "다음 주에 못 오면요?",
    a: "같은 초급 과정이 열리는 다른 요일 반에서 보강하실 수 있습니다. 그 주 자리가 있는지는 전화로 먼저 확인해 주세요.",
  },
];

/** ?name= 값 정리 — 태그·제어문자를 지우고 12자로 자른다 */
function cleanName(raw?: string | string[]): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return "";
  return value
    .replace(/[\u0000-\u001f\u007f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 12);
}

export default async function CheckupPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string | string[] }>;
}) {
  const sp = await searchParams;
  const name = cleanName(sp.name);
  const today = new Date().toLocaleDateString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="chk">
      <div className="chk-wrap">
        <nav className="chk-crumb" aria-label="위치">
          <Link href="/">엘땅고 강남본점</Link>
          <span>›</span>
          <span>첫걸음 검수 리포트</span>
        </nav>

        <ul className="chk-chips" aria-label="검수 요약">
          <li>4영역 12항목</li>
          <li>첫 90분</li>
          <li>원장 직접</li>
          <li>리포트 링크</li>
          <li>다음 주 보강</li>
        </ul>

        <h1>
          눈으로 한 번,
          <br />
          리듬으로 한 번 더
        </h1>
        <p className="chk-lead">
          첫 90분 자세·걷기 검수 리포트. 90분 동안 원장이 본 것을 4영역 12항목으로 정리했습니다.
        </p>

        {/* ───────────── 리포트 머리 ───────────── */}
        <section className="chk-card chk-head">
          <div className="chk-head-top">
            <span>EL TANGO · FIRST-STEP CHECKUP</span>
            <span className="chk-stamp">{name ? "첫 수업" : "샘플"}</span>
          </div>
          <p className="chk-name">
            {name ? `${name}님` : "첫 90분"}
            <span>{name ? "의 첫걸음 검수표" : " 검수표 샘플"}</span>
          </p>

          <dl className="chk-meta">
            <div>
              <dt>수업</dt>
              <dd>원데이 체험 90분 · 걷기와 멈추기</dd>
            </div>
            <div>
              <dt>날짜</dt>
              <dd>{today}</dd>
            </div>
            <div>
              <dt>검수</dt>
              <dd>이인경 · 길태호 부부 원장 (탱고 24년차)</dd>
            </div>
            <div>
              <dt>기록</dt>
              <dd>4영역 12항목 · 이 페이지 링크</dd>
            </div>
          </dl>

          <p className="chk-notice">
            <b>먼저 알려 드립니다.</b> 이 페이지는 첫 수업에서 보는 항목과 기준을 미리 보여 드리는
            샘플입니다. 실제 검수 결과는 수업이 끝난 뒤 원장이 표의 칸을 직접 채워 보내 드립니다.
          </p>
        </section>

        {/* ───────────── 한눈에 보기 ───────────── */}
        <section className="chk-sec">
          <h2 className="chk-h2">한눈에 보기</h2>
          <dl className="chk-summary">
            <div>
              <dt>무엇을</dt>
              <dd>중심·밸런스, 걷기(까미나르), 안기(아브라소), 음악·멈춤 — 4영역 12항목</dd>
            </div>
            <div>
              <dt>어떻게</dt>
              <dd>눈으로 한 번 본 뒤, 음악에 맞춰 한 번 더 걸어 보며 확인합니다</dd>
            </div>
            <div>
              <dt>누가</dt>
              <dd>탱고 24년차 부부 원장이 처음부터 끝까지 직접 봅니다</dd>
            </div>
            <div>
              <dt>결과</dt>
              <dd>본 내용을 이 리포트 링크로 보내 드립니다</dd>
            </div>
            <div>
              <dt>비용</dt>
              <dd>원데이 체험 30,000원에 포함입니다 (따로 받지 않습니다)</dd>
            </div>
          </dl>

          <figure className="chk-figure">
            <Image
              src="/images/warmwhite/step-03.jpg"
              alt="아브라소로 이어진 부부 원장 — 손이 아니라 등으로 이어지는 거리"
              width={577}
              height={511}
            />
            <figcaption>아브라소 — 손이 아니라 등으로 이어지는 거리를 봅니다</figcaption>
          </figure>
        </section>

        {/* ───────────── 방법 ───────────── */}
        <section className="chk-sec">
          <p className="chk-label">검수 방법</p>
          <h2 className="chk-h2">눈으로 한 번, 리듬으로 한 번 더</h2>
          <p className="chk-sub">
            서 있는 자세를 먼저 보고, 같은 동작을 음악에 얹어 한 번 더 봅니다. 서 있을 때와 걸을
            때가 다르기 때문입니다.
          </p>

          <ul className="chk-eyes">
            {EYES.map((e) => (
              <li key={e.no}>
                <span className="chk-eyes-no">{e.no}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────────── 검수표 ───────────── */}
        <section className="chk-sec">
          <p className="chk-label">4대 영역 · 12개 세부 항목</p>
          <h2 className="chk-h2">첫 90분 검수표</h2>
          <p className="chk-sub">
            ‘기준’은 원장이 보는 최소 기준입니다. 잘하고 못하고를 가르는 표가 아니라, 다음에 무엇을
            볼지 정하는 표입니다.
          </p>

          <div className="chk-table-wrap">
            <table className="chk-table" aria-label="첫 90분 검수표 — 영역, 항목, 기준, 상태, 원장 메모">
              <thead>
                <tr>
                  <th scope="col">항목</th>
                  <th scope="col">기준</th>
                  <th scope="col">상태</th>
                </tr>
              </thead>
              {GROUPS.map((g) => (
                <tbody key={g.area}>
                  <tr className="chk-area-row">
                    <th scope="colgroup" colSpan={3}>
                      <span>{g.hanja}</span> {g.area}
                    </th>
                  </tr>
                  {g.items.map((it) => (
                    <tr key={it.no}>
                      <th scope="row">
                        <span className="chk-item-no">{it.no}</span>
                        <b>{it.title}</b>
                        <em>{it.memo}</em>
                      </th>
                      <td data-label="기준">{it.base}</td>
                      <td data-label="상태">
                        <span
                          className={
                            it.status === "안정"
                              ? "chk-badge ok"
                              : it.status === "교정 포인트"
                                ? "chk-badge fix"
                                : "chk-badge next"
                          }
                        >
                          {it.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="chk-small">
            실제 검수에서는 이 표의 상태·메모를 원장이 그 자리에서 채웁니다. 위 표의 값은 항목과
            기준을 보여 드리기 위한 예시입니다.
          </p>
        </section>

        {/* ───────────── 진단 요약 ───────────── */}
        <section className="chk-sec chk-sec-soft">
          <p className="chk-label">세 갈래 진단</p>
          <h2 className="chk-h2">고칠 것과 그대로 둘 것을 나눠 드립니다</h2>
          <ol className="chk-diag">
            {DIAGNOSIS.map((d) => (
              <li key={d.no}>
                <span className="chk-diag-no">{d.no}</span>
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── 혼자 볼 때와 비교 ───────────── */}
        <section className="chk-sec">
          <p className="chk-label">혼자 영상으로 보면 안 되나요?</p>
          <h2 className="chk-h2">보실 수는 있습니다. 다만 조건이 다릅니다</h2>
          <div className="chk-table-wrap">
            <table className="chk-compare" aria-label="혼자 영상으로 볼 때와 원장 검수의 차이">
              <thead>
                <tr>
                  <th scope="col" />
                  <th scope="col">혼자 영상으로</th>
                  <th scope="col">엘땅고 검수</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((c) => (
                  <tr key={c.label}>
                    <th scope="row">{c.label}</th>
                    <td data-label="혼자 영상으로">{c.alone}</td>
                    <td data-label="엘땅고 검수">{c.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="chk-h3">모든 교정이 다음 주 숙제는 아닙니다</h3>
          <ol className="chk-rules">
            {RULES.map((r, i) => (
              <li key={r}>
                <span>{i + 1}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── 비용 ───────────── */}
        <section className="chk-sec chk-sec-soft">
          <p className="chk-label">비용</p>
          <h2 className="chk-h2">검수는 원데이 체험에 포함입니다</h2>
          <p className="chk-sub">
            리포트 값을 따로 받지 않습니다. 원데이 90분 30,000원에 검수와 리포트가 함께 들어갑니다.
          </p>

          <div className="chk-calc">
            <div className="chk-calc-row">
              <span>정규 초급반 4주</span>
              <b>100,000원</b>
            </div>
            <div className="chk-calc-row minus">
              <span>원데이 후 당일 등록 할인</span>
              <b>− 10,000원</b>
            </div>
            <div className="chk-calc-row total">
              <span>오늘 등록하면</span>
              <b>90,000원</b>
            </div>
          </div>
          <p className="chk-small">
            네이버 리뷰를 남겨 주시면 10,000원을 추가 할인해 드립니다(주 3회 중 1회, 최대 80,000원). 정규 초급반은
            주 1회 90분, 4주 과정입니다.
          </p>

          <div className="chk-classes">
            {CLASSES.map((c) => (
              <div className="chk-class" key={c.name}>
                <div className="chk-class-day">{c.day}</div>
                <div className="chk-class-time">{c.time}</div>
                <h3>{c.name}</h3>
                <p>{c.who}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────── 자주 묻는 것 ───────────── */}
        <section className="chk-sec">
          <h2 className="chk-h2">첫 수업 검수, 많이 물어보시는 것</h2>
          <div className="chk-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ───────────── 다음 주 ───────────── */}
        <section className="chk-last">
          <p className="chk-label">다음 주에 뵙겠습니다</p>
          <h2>
            오늘의 90분이
            <br />
            다음 주의 걸음이 됩니다
          </h2>
          <p className="chk-sub">
            궁금한 게 있으면 언제든 전화 주세요. 수업 중에는 카톡이 가장 빠릅니다.
          </p>
          <div className="chk-act">
            <a className="chk-btn" href={TEL}>
              {TEL_TEXT}
            </a>
            <a className="chk-btn ghost" href={KAKAO} target="_blank" rel="noopener noreferrer">
              카톡 문의
            </a>
            {/* /guide 는 rewrite 주소(public/guide.html)라 next/link 대신 <a> 로 건다. */}
            <a className="chk-btn ghost" href={GUIDE}>
              첫 수업 안내서
            </a>
          </div>
        </section>

        <footer className="chk-foot">
          <p className="chk-foot-by">
            글쓴이 이인경 · 엘땅고 강남본점 원장 · 탱고 24년차 · 2023 로마 파라부테 부부 챔피언
            <span>마지막 수정 {today}</span>
          </p>
          <p className="chk-foot-brand">EL TANGO · 엘땅고 강남본점</p>
          <p>
            서울 서초구 주흥길 12, 2층 · <a href={TEL}>{TEL_TEXT}</a> · 신논현역 1번 출구 도보 4분
          </p>
          <p>
            <a href={PLACE} target="_blank" rel="noopener noreferrer">
              네이버 지도에서 보기 →
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
