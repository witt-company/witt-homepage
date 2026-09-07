"use client";

import { useEffect, useState } from "react";

import type { Dictionary } from "@/i18n/types";

type ResearchTabsProps = {
  tabs: Dictionary["research"]["tabs"];
};

export function ResearchTabs({ tabs }: ResearchTabsProps) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    const ids = tabs.map((tab) => tab.id);

    const onScroll = () => {
      // 앵커 이동 시 섹션 상단은 scroll-padding-top(64) + scroll-mt-16(64) = 128px에 멈춘다.
      // 그보다 약간 아래를 기준선으로 잡아 해당 섹션이 활성으로 잡히게 한다.
      const offset = 150;
      let current = ids[0] ?? "";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      // 페이지 최하단에서는 마지막 탭 활성화
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1] ?? current;

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tabs]);

  return (
    <div className="sticky top-16 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={`shrink-0 border-b-[3px] py-4 text-sm font-semibold whitespace-nowrap transition ${
              active === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-zinc-500 hover:text-primary"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>
    </div>
  );
}
