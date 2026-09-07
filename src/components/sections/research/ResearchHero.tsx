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
        <p className="text-sm text-white/60">
          {home}
          <span className="px-1.5">›</span>
          {content.breadcrumb}
          <span className="px-1.5">›</span>
          <span className="font-semibold text-white/90">{content.title}</span>
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          “{content.tagline}”
        </p>
      </Container>
    </section>
  );
}
