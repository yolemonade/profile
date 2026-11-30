import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { toneClass } from "@/content/categories";
import { L } from "./l";
import { CategoryTag } from "./category-tag";
import { coverSteps, hasPeriod } from "./project-card";

/**
 * Selected Projects를 하나의 큰 그리드 안에 배치합니다.
 *
 * 1구역: 경계선을 공유하는 12열 그리드. 큰 영역 하나(7열, 2행)와 작은 영역 둘(5열)
 * 2구역: 간격을 둔 12열 그리드. 독립 영역 하나(5열)와 내부 그리드가 있는 영역(7열)
 *
 * featuredProjects 순서대로 아래 자리에 들어갑니다. 큰 자리에는 내용이 많은 프로젝트를 앞에 두세요.
 */

const label = {
  period: { ko: "기간", en: "Period" },
  team: { ko: "형태", en: "Team" },
  stack: "Stack",
};

/** 각 영역 윗선 왼쪽에 상징색을 짧게 얹습니다. 영역을 채우지 않고 이 선에만 씁니다. */
function ToneMark() {
  return <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-cat" />;
}

function Title({ p, size }: { p: Project; size: "lg" | "md" | "sm" }) {
  const cls = size === "lg" ? "text-2xl sm:text-[28px]" : size === "md" ? "text-xl" : "text-lg";
  return (
    <div className="flex items-start justify-between gap-4">
      <h3 className={`${cls} font-semibold leading-snug tracking-tight decoration-1 underline-offset-4 group-hover:underline`}>
        <L v={p.title} />
      </h3>
      <ArrowUpRight
        size={18}
        strokeWidth={1.5}
        aria-hidden
        className="mt-1.5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
      />
    </div>
  );
}

/** 영역 맨 아래의 내부 그리드. 영역 좌우 끝까지 닿아 바깥 선과 이어집니다. */
function MetaGrid({ p, cols }: { p: Project; cols: 2 | 3 }) {
  const items: { k: ReactNode; v: ReactNode; mono?: boolean }[] = [];
  if (hasPeriod(p)) items.push({ k: <L v={label.period} />, v: <L v={p.period} /> });
  if (cols === 3) items.push({ k: <L v={label.team} />, v: <L v={p.team} /> });
  if (p.stack.length) items.push({ k: label.stack, v: p.stack.slice(0, cols === 3 ? 4 : 3).join(", "), mono: true });
  return (
    <dl
      className={`mt-auto grid grid-cols-1 border-t border-line ${
        items.length === 3 ? "sm:grid-cols-[1fr_1fr_2fr]" : items.length === 2 ? "sm:grid-cols-[1fr_2fr]" : ""
      } sm:divide-x sm:divide-line`}
    >
      {items.map((it, i) => (
        <div key={i} className="border-b border-line px-6 py-3.5 last:border-b-0 sm:border-b-0">
          <dt className="meta">{it.k}</dt>
          <dd className={`mt-0.5 text-sm leading-5 ${it.mono ? "font-mono text-sm text-fg-2" : ""}`}>{it.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 큰 영역: 설명, 처리 흐름, 3칸 메타 그리드 */
function LargeCell({ p, className = "" }: { p: Project; className?: string }) {
  const steps = coverSteps(p);
  return (
    <Link href={`/projects/${p.slug}`} className={`${toneClass(p.category)} project-cell group relative flex min-w-0 flex-col ${className}`}>
      <ToneMark />
      <div className="px-6 pb-7 pt-6 sm:px-8 sm:pt-7">
        <CategoryTag category={p.category} />
        <div className="mt-2">
          <Title p={p} size="lg" />
        </div>
        <L v={p.oneLiner} as="p" className="mt-2 text-base leading-7 text-fg-2" />
        <L v={p.summary} as="p" className="mt-4 max-w-xl text-base leading-7 text-muted" />
      </div>
      {steps && (
        <div className="flex flex-1 items-center border-t border-line px-6 py-6 sm:px-8">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-sm leading-5" aria-label="Flow">
            {steps.map((s, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="border border-line px-2 py-1 text-fg-2">
                  <L v={s} />
                </span>
                {!p.cover && i < steps.length - 1 && (
                  <span aria-hidden className="text-muted">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      <MetaGrid p={p} cols={3} />
    </Link>
  );
}

/** 중간 영역: 설명, 한 줄 흐름, 2칸 메타 그리드 */
function MediumCell({ p, className = "" }: { p: Project; className?: string }) {
  const steps = coverSteps(p);
  return (
    <Link href={`/projects/${p.slug}`} className={`${toneClass(p.category)} project-cell group relative flex min-w-0 flex-col ${className}`}>
      <ToneMark />
      <div className="px-6 pb-6 pt-6">
        <CategoryTag category={p.category} />
        <div className="mt-2">
          <Title p={p} size="md" />
        </div>
        <L v={p.oneLiner} as="p" className="mt-2 text-base leading-7 text-fg-2" />
        {steps && (
          <p className="mt-4 font-mono text-sm leading-5 text-muted">
            {steps.map((s, i) => (
              <span key={i}>
                {i > 0 && <span aria-hidden>{p.cover ? " · " : " → "}</span>}
                <L v={s} />
              </span>
            ))}
          </p>
        )}
      </div>
      <MetaGrid p={p} cols={2} />
    </Link>
  );
}

/** 작은 영역: 제목, 설명, 한 줄 메타 */
function SmallCell({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`${toneClass(p.category)} project-cell group relative flex min-w-0 flex-col px-6 pb-6 pt-6 ${className}`}>
      <ToneMark />
      <CategoryTag category={p.category} />
      <div className="mt-2">
        <Title p={p} size="sm" />
      </div>
      <L v={p.oneLiner} as="p" className="mt-2 text-base leading-7 text-fg-2" />
      <p className="meta mt-auto pt-5">
        {hasPeriod(p) && (
          <>
            <L v={p.period} />
            {" · "}
          </>
        )}
        {p.stack.slice(0, 3).join(", ")}
      </p>
    </Link>
  );
}

/** 영역 밖으로 살짝 나가는 선. 데스크톱에서만 보입니다. */
function Ext({ className }: { className: string }) {
  return <span aria-hidden className={`pointer-events-none absolute hidden bg-line lg:block ${className}`} />;
}

export function FeaturedGrid({ projects, allLink }: { projects: Project[]; allLink: ReactNode }) {
  const [a, b, c, d, e1, e2] = projects;
  const rest = projects.slice(6);

  return (
    <div className="relative">
      {/* 1구역: 경계선 공유 */}
      <div className="relative">
        <Ext className="-left-6 -right-6 top-0 h-px" />
        <Ext className="-top-4 h-4 w-px left-[calc(100%*7/12)]" />
        <Ext className="-bottom-4 h-4 w-px left-[calc(100%*7/12)]" />
        <Ext className="-right-6 bottom-0 h-px w-6" />
        <div className="grid grid-cols-1 border-l border-t border-line lg:grid-cols-12">
          {a && <LargeCell p={a} className="border-b border-r border-line lg:col-span-7 lg:row-span-2" />}
          {b && <MediumCell p={b} className="border-b border-r border-line lg:col-span-5" />}
          {c && <MediumCell p={c} className="border-b border-r border-line lg:col-span-5" />}
        </div>
      </div>

      {/* 2구역: 간격을 둔 배치 */}
      {(d || e1) && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {d && <MediumCell p={d} className="border border-line lg:col-span-5" />}

          {/* 내부 그리드: 두 영역이 선을 공유하고, 아래에 전체 보기 줄 */}
          {e1 && (
            <div className="relative lg:col-span-7">
              <Ext className="-right-6 top-0 h-px w-6" />
              <div className="grid h-full grid-cols-1 border-l border-t border-line sm:grid-cols-2 sm:grid-rows-[1fr_auto]">
                <SmallCell p={e1} className="border-b border-r border-line" />
                {e2 ? (
                  <SmallCell p={e2} className="border-b border-r border-line" />
                ) : (
                  <div className="border-b border-r border-line" />
                )}
                <div className="flex items-center justify-end border-b border-r border-line px-6 py-3.5 text-sm sm:col-span-2">
                  {allLink}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 자리보다 프로젝트가 많으면 아래에 작은 영역으로 이어 붙입니다. */}
      {rest.length > 0 && (
        <div className="mt-6 grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <SmallCell key={p.slug} p={p} className="border-b border-r border-line" />
          ))}
        </div>
      )}
    </div>
  );
}
