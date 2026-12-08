import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPrivacyDoc, type PrivacyBlock } from "@/lib/privacy-policy";
import { OG_DEFAULT, OG_SIZE } from "@/lib/og-images";
import { localizedAlternates, localizedUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const doc = getPrivacyDoc(locale);
  const url = localizedUrl(locale, "/privacy");

  return {
    title: `${doc.title} · EL TANGO`,
    description: doc.intro,
    alternates: {
      canonical: url,
      languages: localizedAlternates("/privacy"),
    },
    openGraph: {
      title: doc.title,
      description: doc.intro,
      type: "website",
      url,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [{ url: OG_DEFAULT, ...OG_SIZE, alt: doc.title }],
    },
    robots: { index: true, follow: true },
  };
}

function Block({ block }: { block: PrivacyBlock }) {
  if (block.kind === "p") {
    return <p className="ww-pp-p">{block.text}</p>;
  }

  if (block.kind === "bullets") {
    return (
      <ul className="ww-pp-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <dl className="ww-pp-rows">
      {block.rows.map((row) => (
        <div key={row.label} className="ww-pp-row">
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const doc = getPrivacyDoc(locale);

  return (
    <main className="ww">
      <article className="ww-wrap ww-pp">
        <p className="ww-eyebrow">{doc.eyebrow}</p>
        <h1>{doc.title}</h1>
        <p className="ww-pp-updated">{doc.updated}</p>
        <p className="ww-pp-intro">{doc.intro}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className="ww-pp-sec">
            <h2>{section.heading}</h2>
            {section.blocks.map((block, index) => (
              <Block key={`${section.heading}-${index}`} block={block} />
            ))}
          </section>
        ))}

        <section className="ww-pp-sec ww-pp-officer">
          <h2>{doc.officerTitle}</h2>
          <dl className="ww-pp-rows">
            {doc.officerRows.map((row) => (
              <div key={row.label} className="ww-pp-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ww-pp-sec">
          <h2>{doc.reliefTitle}</h2>
          <p className="ww-pp-p">{doc.reliefText}</p>
        </section>

        <p className="ww-pp-back">
          <Link href="/">{doc.backHome}</Link>
        </p>
      </article>
    </main>
  );
}
