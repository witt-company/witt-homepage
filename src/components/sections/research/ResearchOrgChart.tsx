import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/types";

type ResearchOrgChartProps = {
  content: Dictionary["research"]["org"];
};

export function ResearchOrgChart({ content }: ResearchOrgChartProps) {
  const last = content.branches.length - 1;

  return (
    <section id="research-org" className="scroll-mt-16 bg-background">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          title={content.heading}
          subtitle={content.subtitle}
          align="center"
        />

        <div className="mt-12 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-12 text-center">
          {/* 대표이사 */}
          <div className="inline-block rounded-lg bg-primary-strong px-8 py-3 font-bold text-white shadow-sm">
            {content.ceo}
          </div>
          <div className="mx-auto h-6 w-0.5 bg-zinc-300" />

          {/* 연구소장 */}
          <div className="inline-block rounded-lg bg-ink px-8 py-3 font-bold text-white shadow-sm">
            {content.director}
          </div>

          {/* 연구소장 → 3센터 트리 커넥터 (데스크톱 전용) */}
          <div className="hidden sm:block">
            <div className="mx-auto h-6 w-0.5 bg-zinc-300" />
            <div className="grid grid-cols-3 gap-6">
              {content.branches.map((branch, index) => (
                <div key={branch} className="relative h-6">
                  {/* 열 중심으로 내려가는 세로선 */}
                  <span className="absolute top-0 left-1/2 h-6 w-0.5 -translate-x-1/2 bg-zinc-300" />
                  {/* 가로 연결바 (열 사이 gap을 넘어 이어지도록 좌우로 확장) */}
                  <span
                    className={`absolute top-0 h-0.5 bg-zinc-300 ${
                      index === 0
                        ? "left-1/2 -right-3"
                        : index === last
                          ? "-left-3 right-1/2"
                          : "-left-3 -right-3"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 센터 카드 */}
          <div className="mt-6 grid gap-6 sm:mt-0 sm:grid-cols-3">
            {content.branches.map((branch) => (
              <div
                key={branch}
                className="rounded-lg border border-zinc-200 bg-white px-6 py-4 text-center font-bold text-zinc-800 shadow-sm"
              >
                {branch}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
