"use client";

import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";

const BOOK_ONEDAY = "https://m.booking.naver.com/booking/6/bizes/1663050/items/8200234";
const BOOK_BEGINNER = "https://m.booking.naver.com/booking/6/bizes/1663050/items/7711384";

const LINKS = [
  { href: "#steps", label: "처음이라면" },
  { href: "#timetable", label: "시간표" },
  { href: "#reviews", label: "후기" },
  { href: "#director", label: "원장" },
  { href: "#space", label: "공간" },
  { href: "#visit", label: "오시는 길" },
  /** /guide — 첫 수업 안내서(public/guide.html). 로케일 없는 단일 주소라 반드시 <a href> 로 건다. */
  { href: "/guide?source=nav", label: "안내서" },
  { href: "/blog", label: "칼럼" },
];

/** 웜화이트 에디토리얼 헤더 (한국어 홈 전용) */
export function WarmWhiteNav() {
  const [open, setOpen] = useState(false);
  // 홈이 아닌 화면(/blog · /privacy)에서는 섹션 링크를 홈 주소로 보낸다.
  // 그대로 두면 /privacy#steps 처럼 없는 앵커로 이동해 아무 일도 일어나지 않는다.
  // "/guide"·"/blog" 처럼 경로로 시작하는 링크는 앞에 "/"를 붙이지 않는다(//blog 가 되어 다른 사이트로 나간다).
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionHref = (hash: string) =>
    hash.startsWith("/") ? hash : isHome ? hash : `/${hash}`;

  return (
    <header className="ww-head">
      <div className="ww-wrap ww-head-in">
        <Link href="/" className="ww-brand" aria-label="엘땅고 홈">
          <b>EL TANGO</b>
          <span>강남 탱고학원 · SINCE 2009</span>
        </Link>

        <nav aria-label="주요 메뉴">
          {LINKS.map((l) => (
            <a key={l.href} href={sectionHref(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ww-head-right">
          <a className="ww-book" href={BOOK_BEGINNER} target="_blank" rel="noopener noreferrer">
            초급반 신청 ↗
          </a>
          <button
            type="button"
            className="ww-burger"
            aria-label="메뉴"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>

      {open && (
        <div className="ww-drawer">
          <div className="ww-wrap">
            {LINKS.map((l) => (
              <a key={l.href} href={sectionHref(l.href)} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href={BOOK_BEGINNER} target="_blank" rel="noopener noreferrer">
              초급반 신청하기 ↗
            </a>
            <a href={BOOK_ONEDAY} target="_blank" rel="noopener noreferrer">
              원데이 예약하기 ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
