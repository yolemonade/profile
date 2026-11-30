"use client";

import { useState, type ReactNode } from "react";
import type { CategoryKey } from "@/content/types";

type Item = { key: string; category: CategoryKey; node: ReactNode };
type Cat = { key: CategoryKey; label: ReactNode };

/** 카테고리 필터. 카드 자체는 서버에서 렌더링하고, 여기서는 보여 줄 항목만 고릅니다. */
export function ProjectFilter({
  items,
  categories,
  allLabel,
}: {
  items: Item[];
  categories: Cat[];
  allLabel: ReactNode;
}) {
  const [active, setActive] = useState<CategoryKey | "all">("all");
  const used = categories.filter((c) => items.some((i) => i.category === c.key));
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  const btn = (selected: boolean) =>
    `text-sm transition-colors duration-150 ${selected ? "text-fg underline" : "text-muted hover:text-fg"}`;

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-x-5 gap-y-2">
        <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")} className={btn(active === "all")}>
          {allLabel}
        </button>
        {used.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c.key}
            onClick={() => setActive(c.key)}
            className={btn(active === c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="border-b border-line">
        {visible.map((i) => (
          <div key={i.key}>{i.node}</div>
        ))}
      </div>
    </div>
  );
}
