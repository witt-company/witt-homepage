import Link from "next/link";

import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/types";

type ResearchHeroProps = {
  content: Dictionary["research"]["hero"];
  locale: string;
};

export function ResearchHero({ content, locale }: ResearchHeroProps) {
  const home = locale === "ko" ? "홈" : "Home";

  return (
    <section className="bg-gradient-to-br from-[#0a3b34] to-[#0c6c60] text-white">
      <Container className="py-16 text-center sm:py-20">
        <nav aria-label={locale === "ko" ? "현재 위치" : "Breadcrumb"}>
          <ol className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm text-white/60">
            <li>
              <Link
                href={`/${locale}`}
                className="rounded-sm transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {home}
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="font-semibold text-white/90">
              {content.breadcrumb}
            </li>
          </ol>
        </nav>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-5xl text-base leading-relaxed text-balance text-white/80 sm:text-lg">
          “{content.tagline}”
        </p>
      </Container>
    </section>
  );
}
