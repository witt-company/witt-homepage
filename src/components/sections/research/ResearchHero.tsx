import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/types";

type ResearchHeroProps = {
  content: Dictionary["research"]["hero"];
};

export function ResearchHero({ content }: ResearchHeroProps) {
  return (
    <section className="bg-gradient-to-br from-[#0a3b34] to-[#0c6c60] text-white">
      <Container className="py-16 text-center sm:py-20">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-5xl text-base leading-relaxed text-balance text-white/80 sm:text-lg">
          “{content.tagline}”
        </p>
      </Container>
    </section>
  );
}
