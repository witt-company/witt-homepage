import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/types";

type ResearchDomainsProps = {
  content: Dictionary["research"]["domains"];
};

const ACCENTS = [
  { bar: "border-t-primary-soft", text: "text-primary-soft" },
  { bar: "border-t-link", text: "text-link" },
  { bar: "border-t-accent", text: "text-accent" },
];

export function ResearchDomains({ content }: ResearchDomainsProps) {
  return (
    <section id="research-domains" className="scroll-mt-16 bg-zinc-50">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          title={content.heading}
          subtitle={content.subtitle}
          align="center"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {content.items.map((item, index) => {
            const accent = ACCENTS[index % ACCENTS.length];
            return (
              <div
                key={item.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
              >
                <div className={`border-t-4 ${accent.bar} p-6`}>
                  <span
                    className={`text-xs font-bold tracking-wide uppercase ${accent.text}`}
                  >
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-zinc-800">
                    {item.title}
                  </h3>
                </div>
                <ul className="flex-1 space-y-2.5 bg-zinc-50/60 p-6">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-sm leading-relaxed text-zinc-600 before:absolute before:left-0 before:text-zinc-400 before:content-['•']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
