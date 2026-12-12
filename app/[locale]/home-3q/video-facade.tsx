"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * 유튜브 영상 클릭 재생 카드.
 *
 * /home-3q 처럼 첫 화면에서 영상이 바로 보이는 페이지는 iframe 을 처음부터 붙이면
 * 유튜브 스크립트를 미리 받아 느려지고, 스크린샷·인쇄에서도 빈 검은 사각형으로 남는다.
 * 썸네일과 재생 버튼만 두고, 누른 순간에만 iframe(자동재생)으로 바꾼다.
 */
export function VideoFacade({
  id,
  poster,
  title,
}: {
  id: string;
  poster: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="hq-frame">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="hq-facade"
      onClick={() => setPlaying(true)}
      aria-label={`${title} — 영상 재생`}
    >
      <Image src={poster} alt="" fill sizes="(max-width: 899px) 100vw, 1040px" priority={false} />
      <span className="hq-facade-shade" aria-hidden="true" />
      <span className="hq-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M8 5.5v13l11-6.5-11-6.5z" />
        </svg>
      </span>
      <span className="hq-facade-meta">
        <b>부부 원장 인터뷰 · 10분 30초</b>
        <span>누르면 유튜브에서 재생됩니다</span>
      </span>
    </button>
  );
}
