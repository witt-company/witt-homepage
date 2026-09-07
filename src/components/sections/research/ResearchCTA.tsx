import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/types";

type ResearchCTAProps = {
  content: Dictionary["research"]["cta"];
  locale: string;
};

export function ResearchCTA({ content, locale }: ResearchCTAProps) {
  return (
    <section id="research-cta" className="scroll-mt-16 bg-background">
      <Container className="py-16 sm:py-20">
        <div className="rounded-2xl bg-[#0a3b34] px-6 py-14 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{content.heading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
            {content.body}
          </p>
          <div className="mt-8">
            <Button href={`/${locale}#contact`} variant="inverse">
              {content.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
