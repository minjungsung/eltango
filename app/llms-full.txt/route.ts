import { getBlogPosts } from "@/lib/blog-data";
import { SCHOOL } from "@/lib/school-info";
import { SITE_URL } from "@/lib/site";
import { TIMETABLE_LABEL, timetablePlainLines } from "@/lib/timetable";

/**
 * /llms-full.txt — 모든 발행 글의 본문까지 평문으로 합본한 파일.
 * AI가 개별 페이지를 여러 번 크롤링하지 않고도 우리 사이트의 맥락 전체를 읽게 합니다.
 * (글이 늘어나면 파일도 커집니다. 20편 기준 100KB 내외.)
 */
export const dynamic = "force-static";

/** 마크다운 기호만 가볍게 걷어내 읽기 좋은 평문으로 만듭니다. */
function toPlain(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "· ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function GET() {
  const posts = await getBlogPosts("ko");

  const parts: string[] = [
    `# ${SCHOOL.name} — 전체 텍스트`,
    "",
    `> ${SITE_URL} 의 학원 정보와 발행 글 전문을 AI 검색·답변 엔진이 한 번에 읽을 수 있도록 평문으로 모은 것입니다.`,
    "",
    "## 학원 정보",
    "",
    `- 이름: ${SCHOOL.name} (${SCHOOL.alternateName})`,
    `- ${SCHOOL.description}`,
    "- 주소: 서울 서초구 주흥길 12, 2층 — 1층 GS25 편의점 건물 2층, 골드 EL TANGO 간판",
    `- 위치 구분: ${SCHOOL.location.disambiguation}`,
    `- 원데이 운영: ${SCHOOL.oneday.oneLine}`,
    "- 오시는 길: 9호선 신논현역 1번 출구 도보 4분 / 7호선 논현역 3번 출구에서 강남대로 따라 남쪽으로",
    `- 전화: ${SCHOOL.telephoneText} (안심번호)`,
    "- 주차: 건물 내 주차 가능(차량번호를 강사에게 알려주세요) · 언구비공영주차장 도보 1분 · 반포동 방음언덕형 공영주차장 도보 4분",
    "- 원데이 체험: 90분 30,000원 · 원데이 후 당일 정규 초급반 등록 시 1만 원 할인 · 리뷰 남기면 1만 원 추가 할인",
    "- 정규 초급반: 4주 100,000원 (원데이 후 당일 등록 시 1만 원 할인 90,000원, 리뷰 남기면 1만 원 추가 할인 80,000원)",
    "- 시니어 탱고 전문가 과정: 수 11:30–12:30 · 6개월 150만 원 (크루즈 인텐시브 포함 · 50·60대)",
    `- 수업 시간: ${SCHOOL.hoursText.join(" / ")}`,
    "",
    `## ${TIMETABLE_LABEL} 전체 시간표`,
    "",
    "시각은 수업 시작 시간입니다. 날짜가 적힌 반은 그 기간에만 진행합니다.",
    "",
    ...timetablePlainLines(),
    "",
    "## 자주 묻는 질문",
    "",
    "Q. 탱고를 한 번도 배워본 적이 없는데 괜찮을까요?",
    "A. 네, 괜찮습니다. 오시는 분 대부분이 처음이고, 첫 90분은 걷기부터 시작합니다. 실내에서 갈아신을 깨끗한 운동화만 가져오시면 됩니다.",
    "",
    "Q. 정규 초급반 수강료와 시간은 어떻게 되나요?",
    "A. 4주 100,000원입니다. 원데이 후 당일 등록하시면 1만 원 할인으로 첫 4주를 90,000원에 시작하고, 리뷰를 남기면 1만 원 추가 할인으로 80,000원입니다. 수요일 19:00 평일 직장인반, 일요일 17:00 주말반(12/6~12/27), 월요일 11:30 웰니스탱고 Lv.1 낮반이 있습니다.",
    "",
    "Q. 시니어 탱고 전문가 과정은 무엇인가요?",
    "A. 수요일 11:30–12:30에 60분씩, 6개월 동안 이어지는 과정입니다. 수강료는 6개월 150만 원이고, 크루즈 인텐시브(2027년 선상 파티에서 추는 한 곡 완성)를 함께 배웁니다. 50·60대와 왕초보를 기준으로 진행합니다.",
    "",
    "Q. 파트너가 없어도 배울 수 있나요?",
    "A. 네. 처음 오시는 분의 80%가 혼자 오고, 수업 중 파트너를 바꿔 가며 진행합니다. 인원이 홀수면 강사가 짝을 채웁니다.",
    "",
    "Q. 주소와 주차는 어떻게 되나요?",
    "A. 서울 서초구 주흥길 12, 2층(1층 GS25 건물)이고 신논현역 1번 출구에서 도보 4분입니다. 바로 옆건물 언구비공영주차장은 도보 1분, 1시간 1,800원에 24시간 운영합니다.",
    "",
    "Q. 홍대에 있는 학원인가요?",
    `A. ${SCHOOL.location.mainBranch} ${SCHOOL.location.hongdae}`,
    "",
    "Q. 원데이 체험은 매월 첫째 주에만 하나요?",
    `A. ${SCHOOL.oneday.oneLine} 그 주 자리는 네이버 예약이나 ${SCHOOL.telephoneText}로 확인하시면 정확합니다.`,
    "",
    "Q. 12월 초급반은 언제 개강하나요?",
    "A. 수요일 19:00 반이 12월 9일(수) 저녁 7시에 개강해 12/9~12/30 진행합니다. 일요일 17:00 반은 12/6~12/27이고, 월요일 11:30 웰니스탱고 Lv.1 낮반은 12월 내내 이어집니다.",
    "",
    "Q. 목요 웰니스 쁘락과 일요 뿌락은 회원만 참석할 수 있나요?",
    "A. 아닙니다. 누구나 참석할 수 있습니다. 목요 웰니스 쁘락은 11:30–14:30, 일요일은 둘리쁘락 11:00과 불꽃쁘락 18:00에 시작합니다.",
    "",
    "## 발행 글",
    "",
  ];

  for (const post of posts) {
    parts.push(
      `### ${post.title}`,
      "",
      `URL: ${SITE_URL}/blog/${post.slug}`,
      `게시: ${post.date} · 분류: ${post.category}`,
      "",
      post.description,
      "",
      toPlain(post.content),
      "",
      ...(post.faq.length
        ? [
            "자주 묻는 질문",
            "",
            ...post.faq.flatMap((f) => [`Q. ${f.question}`, `A. ${f.answer}`, ""]),
          ]
        : []),
    );
  }

  return new Response(parts.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
