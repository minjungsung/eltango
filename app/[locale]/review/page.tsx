import type { Metadata } from "next";
import { cookies } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReviewLock } from "@/components/review-lock";
import { ReviewRelock } from "@/components/review-relock";
import {
  REVIEW_COOKIE_NAME,
  REVIEW_NOTICE,
  REVIEW_VIDEOS,
  isReviewUnlocked,
} from "@/lib/review-room";

/**
 * /review — 엘땅고 수강생 전용 복습실
 * 비밀번호(이달의 비밀번호)를 넣어야 복습 영상이 열린다.
 * · 검색엔진·AI 크롤러에 노출하지 않는다(noindex + robots.ts disallow, 사이트맵/메뉴 제외)
 * · 비밀번호·영상 목록은 lib/review-room.ts 한 파일에서 관리한다
 * · 잠금 여부는 서버에서 httpOnly 쿠키로 판단하므로, 잠금 전에는 영상 주소가
 *   HTML·JS 어디에도 실리지 않는다.
 * · 스타일은 app/review-room.css (.rv 스코프) — globals.css 의 h1/h2 clamp 와
 *   섞이지 않도록 유틸리티 클래스를 쓰지 않는다.
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "엘땅고 수강생 전용 복습실",
  description: "엘땅고 수강생 전용 복습 영상 페이지입니다.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

const CONTACT_TEL = "tel:0507-1404-9899";

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const cookieStore = await cookies();
  const unlocked = isReviewUnlocked(cookieStore.get(REVIEW_COOKIE_NAME)?.value);

  return (
    <div className="rv">
      <main className="rv-wrap">
        <p className="rv-eyebrow">EL TANGO · SINCE 2009</p>
        <div className="rv-rule" />

        {unlocked ? (
          <ReviewRoom />
        ) : (
          <>
            <h1 className="rv-title">🔒 엘땅고 수강생 전용 복습실</h1>
            <p className="rv-lead">
              수강생분들께 안내드린 이달의 비밀번호를 입력하시면 복습 영상을 보실
              수 있어요.
            </p>

            <ReviewLock />

            <p className="rv-help">
              비밀번호를 잊으셨다면 학원으로 문의해 주세요.
              <br />
              <a href={CONTACT_TEL}>0507-1404-9899</a>
            </p>
          </>
        )}
      </main>
    </div>
  );
}

function ReviewRoom() {
  return (
    <div className="rv-room">
      <h1 className="rv-title">이번 주 복습실</h1>
      <p className="rv-lead">
        잠금이 풀렸어요. 수업에서 배운 몸의 순서를 영상으로 한 번 더 확인해
        보세요.
      </p>

      {REVIEW_VIDEOS.map((video) => (
        <article className="rv-card" key={video.youtubeId}>
          <div className="rv-card-head">
            <span className="rv-badge">{video.badge}</span>
            <h2 className="rv-card-title">{video.title}</h2>
          </div>

          <div className="rv-video-wrap">
            <div className="rv-video">
              <iframe
                src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>

          <div className="rv-points-wrap">
            <p className="rv-points-label">오늘의 핵심 3</p>
            <ol className="rv-points">
              {video.points.map((point, index) => (
                <li className="rv-point" key={point}>
                  <span className="rv-point-num">{index + 1}</span>
                  <span className="rv-point-text">{point}</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="rv-notice">{REVIEW_NOTICE}</p>
        </article>
      ))}

      <div className="rv-foot">
        <Link className="rv-link" href="/">
          ← 엘땅고 홈
        </Link>
        <ReviewRelock />
      </div>
    </div>
  );
}
