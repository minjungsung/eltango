import type { Metadata } from "next";
import "../globals.css";
import "../warmwhite.css";
import "../review-room.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { MobileCTA } from "@/components/mobile-cta";
import { WarmWhiteNav } from "@/components/warmwhite-nav";
import { WarmWhiteCTA } from "@/components/warmwhite-cta";
import { HideOnReview } from "@/components/hide-on-review";
import { JsonLd } from "@/components/json-ld";
import { MetaPixel } from "@/components/meta-pixel";
import { Ga4 } from "@/components/ga4";
import { ConversionTracker } from "@/components/conversion-tracker";
import { routing } from "@/i18n/routing";
import { SITE_URL, localizedAlternates, localizedUrl } from "@/lib/site";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "metadata" });

  // 한국어 홈은 웜화이트 리뉴얼 화면이라 웜화이트 OG 이미지를 쓴다. (영문은 기존 화면 유지)
  const ogImage =
    locale === "ko"
      ? { url: "/images/warmwhite/og-cover.jpg", width: 1200, height: 630, alt: t("title") }
      : { url: "/images/main.png", width: 2000, height: 3000, alt: t("title") };

  return {
    title: t("title"),
    description: t("description"),
    keywords: [
      "tango studio",
      "argentine tango",
      "learn tango",
      "gangnam tango",
      "seoul tango academy",
      "eltango",
      "탱고학원",
      "아르헨티나탱고",
      "강남탱고",
    ],
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      url: localizedUrl(locale),
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [ogImage],
    },
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: localizedUrl(locale),
      languages: localizedAlternates(),
    },
    // 네이버 서치어드바이저 사이트 소유확인 — 루트 레이아웃이라 모든 페이지(/ 포함) <head> 에
    // <meta name="naver-site-verification" content="..." /> 한 줄로 나간다.
    verification: {
      other: {
        "naver-site-verification": ["48420c693acf07c275031a32261d60e5bd8946d3"],
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  // 한국어는 웜화이트 헤더/하단바, 영문은 기존 헤더/플로팅 CTA를 그대로 쓴다.
  const isKo = locale === "ko";

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <JsonLd locale={locale} />
      </head>
      <body className={`${playfair.variable} font-sans antialiased`}>
        {/* 메타 픽셀 · GA4 — 환경변수가 비어 있으면 기본 ID(데이터셋 1755151798087402 · G-0GSVQHS3YE)로 켜진다. */}
        <MetaPixel />
        <Ga4 />
        {/* 클릭 전환(Lead·InitiateCheckout·Contact) + 체류(engaged_30s) + 스크롤(scroll_50·scroll_80) */}
        <ConversionTracker />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" forcedTheme="dark">
            <HideOnReview>{isKo ? <WarmWhiteNav /> : <Navbar />}</HideOnReview>
            {children}
            <HideOnReview>{isKo ? <WarmWhiteCTA /> : <MobileCTA />}</HideOnReview>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
