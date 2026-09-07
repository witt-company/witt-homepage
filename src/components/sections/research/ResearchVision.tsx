import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/types";

type ResearchVisionProps = {
  content: Dictionary["research"]["vision"];
};

export function ResearchVision({ content }: ResearchVisionProps) {
  return (
    <section id="research-vision" className="scroll-mt-16 bg-background">
      <Container className="py-16 sm:py-20">
        <div className="rounded-r-2xl border-l-[5px] border-primary bg-primary/5 px-6 py-8 sm:px-10">
          <h2 className="text-xl font-bold text-primary-strong sm:text-2xl">
            {content.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-zinc-700 sm:text-lg">
            {content.body}
          </p>
        </div>
      </Container>
    </section>
  );
}
