
import { assetPath } from "@/lib/asset-path";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Loc, Project } from "@/content/types";
import { L } from "./l";
import { CategoryTag } from "./category-tag";
import { toneClass } from "@/content/categories";

/** 기간이 확인되지 않은 프로젝트("—")는 기간을 표시하지 않습니다. */
export const hasPeriod = (p: Project) => p.period !== "—" && p.period !== "";

/** 카드 상단에 보여 줄 처리 흐름: 직접 지정한 cover, 없으면 본문의 첫 pipeline */
export function coverSteps(p: Project): Loc[] | undefined {
  if (p.cover) return p.cover;
  for (const s of p.sections) {
    for (const b of s.blocks) {
      if (b.type === "pipeline") return b.steps.map((x) => x.label);
    }
  }
  return undefined;
}

function Cover({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className={`${toneClass(p.category)} overflow-hidden border border-line`}>
        <Image
          src={assetPath(p.image.src)}
          alt={typeof p.image.alt === "string" ? p.image.alt : p.image.alt.ko}
          width={p.image.width}
          height={p.image.height}
          className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]"
          sizes="(min-width: 768px) 560px, 100vw"
        />
      </div>
    );
  }
  const steps = coverSteps(p);
  if (!steps) return null;
  // 직접 지정한 cover는 나열, pipeline에서 온 것은 흐름(→)으로 표시
  const flow = !p.cover;
  return (
    <div className={`${toneClass(p.category)} flex min-h-[128px] items-center border border-line px-6 py-7`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[12.5px] leading-5" aria-label="Flow">
        {steps.map((s, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="border border-line px-2 py-1 text-fg-2">
              <L v={s} />
            </span>
            {flow && i < steps.length - 1 && (
              <span aria-hidden className="text-muted">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 대표 프로젝트 카드: 흐름(또는 이미지), 제목, 한 줄 설명, 기간·형태, 스택만 */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`${toneClass(p.category)} group flex h-full flex-col`}>
      <Cover p={p} />
      <CategoryTag category={p.category} className="mt-4" />
      <div className="mt-1.5 flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold leading-snug tracking-tight decoration-1 underline-offset-4 group-hover:underline">
          <L v={p.title} />
        </h3>
        <ArrowUpRight
          size={18}
          strokeWidth={1.5}
          aria-hidden
          className="mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
        />
      </div>
      <L v={p.oneLiner} as="p" className="mt-1.5 text-[15px] leading-7 text-fg-2" />
      <div className="meta mt-3 flex flex-wrap gap-x-3">
        {hasPeriod(p) && (
          <>
            <L v={p.period} />
            <span aria-hidden>·</span>
          </>
        )}
        <L v={p.team} />
        <span aria-hidden>·</span>
        <span>{p.stack.slice(0, 3).join(", ")}</span>
      </div>
    </Link>
  );
}

/** Projects 목록용 한 줄 항목 */
export function ProjectRow({ p }: { p: Project }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="group grid grid-cols-1 items-baseline gap-1 border-t border-line py-5 md:grid-cols-12 md:gap-6"
    >
      <div className="md:col-span-5">
        <h3 className="flex items-center gap-2 text-[17px] font-semibold tracking-tight decoration-1 underline-offset-4 group-hover:underline">
          <L v={p.title} />
          <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden className="text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
        </h3>
      </div>
      <L v={p.oneLiner} as="p" className="text-[15px] leading-6 text-fg-2 md:col-span-4" />
      <div className="flex flex-wrap items-center gap-x-3 md:col-span-3 md:justify-end">
        <CategoryTag category={p.category} />
        {hasPeriod(p) && (
          <span className="meta">
            <L v={p.period} />
          </span>
        )}
      </div>
    </Link>
  );
}
