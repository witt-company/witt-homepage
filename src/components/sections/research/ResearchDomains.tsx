import { ChevronDownIcon } from "@heroicons/react/24/outline";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/types";

type ResearchDomainsProps = {
  content: Dictionary["research"]["domains"];
  locale: string;
};

export function ResearchDomains({ content, locale }: ResearchDomainsProps) {
  const openLabel = locale === "ko" ? "연구항목 더보기" : "See research areas";
  const closeLabel = locale === "ko" ? "접기" : "Close";

  return (
    <section id="research-domains" className="scroll-mt-16 bg-zinc-50">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          title={content.heading}
          subtitle={content.subtitle}
          align="center"
        />

        <div className="mt-14 space-y-4">
          {content.items.map((item, index) => (
            <details
              key={item.title}
              open={index === 0}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-background shadow-sm transition-colors open:border-zinc-300"
            >
              <summary className="flex cursor-pointer list-none items-start gap-4 p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:p-8 [&::-webkit-details-marker]:hidden">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs tracking-wide text-primary">
                    {item.category}
                  </p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-zinc-600">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 pt-1 text-sm font-semibold text-primary">
                  <span className="hidden sm:inline">
                    <span className="group-open:hidden">{openLabel}</span>
                    <span className="hidden group-open:inline">
                      {closeLabel}
                    </span>
                  </span>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="size-5 transition-transform duration-200 group-open:rotate-180"
                  />
                </div>
              </summary>

              <div className="border-t border-zinc-100 bg-primary/[0.04] px-6 pt-6 pb-6 sm:px-8 sm:pb-8">
                <ul className="columns-1 gap-x-8 sm:columns-2 lg:columns-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="mb-3 break-inside-avoid border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-zinc-700"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
