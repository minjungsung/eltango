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
    <div className="ww">
      <main className="mx-auto w-full max-w-[430px] px-5 pb-16 pt-12 sm:pt-16">
        <p className="font-serif text-[10.5px] uppercase tracking-[0.3em] text-[#A87F38]">
          EL TANGO · SINCE 2009
        </p>
        <div className="mt-5 h-px w-10 bg-[#0F3D31]/20" />

        {unlocked ? (
          <ReviewRoom />
        ) : (
          <div className="mt-6">
            <h1 className="text-[23px] font-bold leading-[1.4] text-[#0F3D31]">
              🔒 엘땅고 수강생 전용 복습실
            </h1>
            <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5D5B54]">
              수강생분들께 안내드린 이달의 비밀번호를 입력하시면 복습 영상을
              보실 수 있어요.
            </p>

            <ReviewLock />

            <p className="mt-8 border-t border-[#E8E3D9] pt-5 text-[12.5px] leading-[1.8] text-[#8A877F]">
              비밀번호를 잊으셨다면 학원으로 문의해 주세요.
              <br />
              <a
                href={CONTACT_TEL}
                className="text-[#0F3D31] underline decoration-[#D8D2C4] underline-offset-4"
              >
                0507-1404-9899
              </a>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

function ReviewRoom() {
  return (
    <div className="mt-6">
      <h1 className="text-[23px] font-bold leading-[1.4] text-[#0F3D31]">
        이번 주 복습실
      </h1>
      <p className="mt-3 text-[14px] leading-[1.75] text-[#5D5B54]">
        잠금이 풀렸어요. 수업에서 배운 몸의 순서를 영상으로 한 번 더 확인해
        보세요.
      </p>

      <div className="mt-7 space-y-8">
        {REVIEW_VIDEOS.map((video) => (
          <article
            key={video.youtubeId}
            className="overflow-hidden rounded-2xl border border-[#E8E3D9] bg-white"
          >
            <div className="px-5 pb-2 pt-6">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F7F4] px-3 py-1.5 text-[11.5px] font-semibold tracking-[0.02em] text-[#0F3D31]">
                {video.badge}
              </span>
              <h2 className="mt-4 text-[17px] font-bold leading-[1.5] text-[#1C1C1A] [word-break:keep-all]">
                {video.title}
              </h2>
            </div>

            <div className="mt-4 px-5">
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-xl bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="px-5 pb-6 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A87F38]">
                오늘의 핵심 3
              </p>
              <ol className="mt-3 space-y-3">
                {video.points.map((point, index) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F3D31] text-[11px] font-bold text-[#FBF9F5]">
                      {index + 1}
                    </span>
                    <span className="text-[14px] leading-[1.7] text-[#3B3A35] [word-break:keep-all]">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="border-t border-[#F0ECE2] bg-[#FCFAF6] px-5 py-4 text-[12px] leading-[1.7] text-[#8A877F]">
              {REVIEW_NOTICE}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#E8E3D9] pt-5">
        <Link
          href="/"
          className="text-[13px] text-[#0F3D31] underline decoration-[#D8D2C4] underline-offset-4"
        >
          ← 엘땅고 홈
        </Link>
        <ReviewRelock />
      </div>
    </div>
  );
}
