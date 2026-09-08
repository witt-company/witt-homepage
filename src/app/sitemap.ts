import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";
import { siteConfig } from "@/lib/site";

// 사이트맵에 포함할 라우트. 페이지를 추가하면 여기에도 등록한다.
const routes = [
  { path: "", priority: 1 },
  { path: "/research", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      // 영문은 한 단계 낮게
      priority: locale === "ko" ? priority : priority - 0.2,
      alternates: {
        languages: {
          ko: `${siteConfig.url}/ko${path}`,
          en: `${siteConfig.url}/en${path}`,
        },
      },
    })),
  );
}
