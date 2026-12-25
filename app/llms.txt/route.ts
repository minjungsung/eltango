import { getBlogPosts } from "@/lib/blog-data";
import { SCHOOL } from "@/lib/school-info";
import { SITE_URL } from "@/lib/site";
import { TIMETABLE_LABEL, timetablePlainLines } from "@/lib/timetable";

/**
 * /llms.txt — llmstxt.org 표준 형식 (AEO v5)
 * AI 검색·답변 엔진이 "우리 사이트의 사실"만 정확히 읽고 인용하도록 만드는 파일입니다.
 *
 * 규칙
 * - H1(학원명) → 인용문(한 문단 요약) → 불릿(사실) → ## 페이지 → ## 글
 * - 개인 휴대폰 번호 금지. 안심번호만 표기.
 * - 확인되지 않은 수치(수강생 수 등)는 쓰지 않습니다.
 */
export const dynamic = "force-static";

export async function GET() {
  const posts = await getBlogPosts("ko");

  const lines = [
    `# ${SCHOOL.name}`,
    "",
    `> ${SCHOOL.description}`,
    "",
    "- 업종: 아르헨티나 탱고 전문 학원(서울탱고아카데미)",
    "- 지역: 서울 서초구(강남권) · 9호선 신논현역 1번 출구 도보 4분",
    "- 주소: 서울 서초구 주흥길 12, 2층 (1층 GS25 편의점 건물 2층)",
    `- 위치 구분: ${SCHOOL.location.disambiguation}`,
    `- 원데이 운영: ${SCHOOL.oneday.oneLine}`,
    `- 전화: ${SCHOOL.telephoneText} (안심번호)`,
    `- 공식 홈페이지: ${SITE_URL}`,
    "- 대표 원장: 이인경 (활동명 피쉬 · Fish) — 탱고 24년차, 2023 로마 Farabute 탱고대회 부부 챔피언",
    "- 공동 원장: 길태호 (활동명 태봉) — 2017·2019 아르헨티나 문디알 준결승",
    "- 원데이 체험 클래스: 90분 30,000원 (원데이 후 당일 정규 등록 시 1만 원 할인, 리뷰 남기면 1만 원 추가 할인)",
    "- 정규 초급반: 4주 100,000원 (원데이 후 당일 등록 시 1만 원 할인 90,000원, 리뷰 남기면 1만 원 추가 할인 80,000원)",
    "- 정규 초급반 혜택: 등록 후 1년간 초급 무료 재수강 (정원 내 사전 신청 시)",
    "- 정규 초급반 4개 반 (2027년 1월 개강):",
    "  - 일 17:00–18:30 (90분 · 3040 추천 · 주말반) — 1월 3일(일) 개강",
    "  - 수 19:00–20:30 (90분 · 3040 추천 · 평일 저녁반) — 1월 6일(수) 개강",
    "  - 수 11:30–12:30 (60분 · 5060 추천 · 수요일 낮반) — 1월 6일(수) 개강",
    "  - 월 11:30–12:20 (50분 · 웰니스 Lv.1 · 5060 추천 · 낮반) — 1월 4일(월) 개강",
    "- 시니어 탱고 전문가 과정: 수 11:30–12:30 · 6개월 150만 원 (크루즈 인텐시브 포함 · 50·60대)",
    "- 수 11:30–12:30 병행 안내: 수요일 낮반 Lv.1(60분)과 시니어 탱고 전문가 과정(6개월)이 같은 시간에 열리며 A·B홀 병행 운영(홀 배정은 상황에 따라)합니다.",
    `- 수업 시간: ${SCHOOL.hoursText.join(" / ")}`,
    "- 주차: 건물 내 주차 가능(오실 때 차량번호를 강사에게 알려주세요) · 언구비공영주차장 도보 1분 · 반포동 방음언덕형 공영주차장 도보 4분",
    "- 같은 곳에서 운영하는 채널: 네이버 플레이스 20526245 · 인스타그램 @gangnamtango · 유튜브 @seoultango · 네이버 카페 eltango2009",
    "",
    `## ${TIMETABLE_LABEL} 전체 시간표`,
    "",
    ...timetablePlainLines(),
    "",
    "## 주요 페이지",
    "",
    `- [학원 소개](${SITE_URL}/): 17년째 한 장르만 가르치는 강남 탱고학원, 수업 안내와 시간표`,
    `- [초급반 4주 신청](${SITE_URL}/beginner): 2027년 1월 개강 정규 초급반 4개 반 시간표·수강료·바로 신청`,
    `- [원데이·초급 신청](${SITE_URL}/oneday): 원데이 체험 90분 30,000원과 연령대별 초급반 30초 신청`,
    `- [칼럼 ${posts.length}편 전체](${SITE_URL}/blog): 강남·서초에서 탱고를 처음 시작할 때 실제로 궁금한 것들`,
    `- [첫 수업 안내서](${SITE_URL}/guide): 처음 배우는 탱고, 첫 수업 안내서`,
    `- [원데이·초급 신청](${SITE_URL}/#contact): 원데이 체험과 정규 초급반 신청`,
    "",
    "## 글",
    "",
    ...posts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`),
    `- [강남 탱고 배우기, 첫 달에 실제로 얼마가 들까?](${SITE_URL}/columns/gangnam-tango-first-month-cost.html): 원데이 30,000원과 정규 4주 100,000원, 당일 등록 1만 원 할인·리뷰 남기면 1만 원 추가 할인, 탱고화·의상 없이 시작하는 방법`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
