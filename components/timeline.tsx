import Link from "next/link";
import type { TimelineItem } from "@/content/types";
import { L } from "./l";

/** 날짜와 설명을 정렬한 목록 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="border-b border-line">
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-1 gap-1 border-t border-line py-4 sm:grid-cols-12 sm:gap-6">
          <div className="meta sm:col-span-3">{it.period === "—" ? "" : it.period}</div>
          <div className="sm:col-span-9">
            <p className="text-[15px] font-medium leading-6">
              {it.project ? (
                <Link href={`/projects/${it.project}`} className="underline decoration-line hover:decoration-fg">
                  <L v={it.title} />
                </Link>
              ) : (
                <L v={it.title} />
              )}
              {it.org && (
                <span className="ml-2 text-sm font-normal text-muted">
                  <L v={it.org} />
                </span>
              )}
            </p>
            {it.detail && <L v={it.detail} as="p" className="mt-0.5 text-sm leading-6 text-muted" />}
          </div>
        </li>
      ))}
    </ul>
  );
}
