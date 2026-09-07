import { Fragment } from "react";

import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/i18n/types";

type ResearchModelProps = {
  content: Dictionary["research"]["model"];
};

export function ResearchModel({ content }: ResearchModelProps) {
  return (
    <section id="research-model" className="scroll-mt-16 bg-background">
      <Container className="py-16 sm:py-20">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 sm:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-extrabold tracking-wider text-primary">
                {content.badge}
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-zinc-800">
                {content.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-500">
              {content.desc}
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            {content.steps.map((step, index) => (
              <Fragment key={step.title}>
                <div className="flex-1 rounded-xl border border-zinc-200 bg-white px-5 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <strong className="block text-lg font-extrabold text-zinc-800">
                    {step.title}
                  </strong>
                  <span className="mt-1 block text-sm text-zinc-500">
                    {step.body}
                  </span>
                </div>
                {index < content.steps.length - 1 ? (
                  <span className="rotate-90 text-center text-xl text-zinc-400 sm:rotate-0">
                    →
                  </span>
                ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
