import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ResearchCTA } from "@/components/sections/research/ResearchCTA";
import { ResearchDomains } from "@/components/sections/research/ResearchDomains";
import { ResearchHero } from "@/components/sections/research/ResearchHero";
import { ResearchModel } from "@/components/sections/research/ResearchModel";
import { ResearchOrgChart } from "@/components/sections/research/ResearchOrgChart";
import { ResearchTabs } from "@/components/sections/research/ResearchTabs";
import { ResearchVision } from "@/components/sections/research/ResearchVision";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const r = dict.research;

  return {
    title: r.meta.title,
    description: r.meta.description,
    alternates: {
      canonical: `/${locale}/research`,
      languages: {
        ko: "/ko/research",
        en: "/en/research",
        "x-default": "/ko/research",
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: r.meta.title,
      description: r.meta.description,
      url: `/${locale}/research`,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [{ url: "/opengraph-image.jpg", width: 997, height: 630 }],
    },
  };
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const r = dict.research;

  return (
    <main className="flex-1">
      <ResearchHero content={r.hero} locale={locale} />
      <ResearchTabs tabs={r.tabs} />
      <ResearchVision content={r.vision} />
      <ResearchOrgChart content={r.org} />
      <ResearchDomains content={r.domains} locale={locale} />
      <ResearchModel content={r.model} />
      <ResearchCTA content={r.cta} locale={locale} />
    </main>
  );
}
