"use client";

import { useEffect, useState, type ReactNode } from "react";

/** 데스크톱 상세 페이지의 섹션 목차. 현재 읽고 있는 섹션을 표시합니다. */
export function Toc({ items }: { items: { id: string; label: ReactNode }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="meta mb-3">Contents</p>
      <ul className="space-y-2 border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={`-ml-px block border-l py-0.5 pl-3 text-[13px] leading-5 transition-colors duration-150 ${
                active === i.id ? "border-fg text-fg" : "border-transparent text-muted hover:text-fg"
              }`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
