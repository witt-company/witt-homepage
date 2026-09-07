import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/lib/site";

import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import "../globals.css";

import { Toaster } from "sonner";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0c846c",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ko: "/ko",
        en: "/en",
        "x-default": "/ko",
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [{ url: "/opengraph-image.jpg", width: 997, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/opengraph-image.jpg"],
    },
    verification: {
      google: "fq90lIjdOGDTYsOGmED9qpXaG-xEw84F7RtGB_vCatg",
      other: {
        "naver-site-verification": "bc001bc3fdd0c9e947dd3feb9c27d4369f12d536",
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <Header nav={dict.nav} locale={locale} />
        {children}
        <Footer contact={dict.contact} footer={dict.footer} locale={locale} />
        <ScrollToTop label={locale === "ko" ? "맨 위로" : "Back to top"} />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
