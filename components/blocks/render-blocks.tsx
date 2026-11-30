
import { assetPath } from "@/lib/asset-path";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Block } from "@/content/types";
import { L, pick } from "../l";
import { CodeBlock } from "./code-block";
import { ZoomFigure } from "./zoom-figure";

/** 상세 페이지 본문 블록 렌더러. 블록 종류를 추가하려면 content/types.ts와 여기만 고치면 됩니다. */
export function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <RenderBlock key={i} block={b} />
      ))}
    </>
  );
}

function RenderBlock({ block: b }: { block: Block }) {
  switch (b.type) {
    case "p":
      return <L v={b.text} as="p" className="my-4 text-[15.5px] leading-[1.85]" />;

    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <Tag className={`my-4 space-y-2 pl-5 text-[15.5px] leading-[1.8] ${b.ordered ? "list-decimal" : "list-disc"} marker:text-muted`}>
          {b.items.map((it, i) => (
            <L key={i} v={it} as="li" className="pl-1" />
          ))}
        </Tag>
      );
    }

    case "table":
      return (
        <figure className="my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-fg">
                {b.head.map((h, i) => (
                  <th key={i} scope="col" className="px-3 py-2.5 align-bottom font-semibold">
                    <L v={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r} className="border-b border-line">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-3 align-top leading-6 ${c === 0 ? "font-medium" : "text-fg-2"}`}>
                      <L v={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.caption && <L v={b.caption} as="p" className="mt-2 text-sm leading-6 text-muted" />}
        </figure>
      );

    case "code":
      return <CodeBlock code={b.code} lang={b.lang} caption={b.caption ? <L v={b.caption} /> : undefined} />;

    case "pipeline": {
      // 단계가 많으면 가로로 늘어놓을 때 너무 좁아져 세로로만 표시합니다.
      const h = b.steps.length <= 5;
      return (
        <figure className="my-8">
          <ol className={`flex flex-col ${h ? "lg:flex-row lg:items-stretch" : "max-w-md"}`} aria-label="Process">
            {b.steps.map((s, i) => (
              <li key={i} className={`flex flex-col ${h ? "lg:flex-1 lg:flex-row" : ""}`}>
                <div className="flex-1 border border-line px-3 py-3">
                  <div className="meta flex items-center justify-between gap-2">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {s.tag && (
                      <span className="text-cat">
                        <L v={s.tag} />
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-sm font-medium leading-5">
                    <L v={s.label} />
                  </div>
                  {s.detail && <L v={s.detail} as="div" className="mt-1 text-xs leading-5 text-muted" />}
                </div>
                {i < b.steps.length - 1 && (
                  <div aria-hidden className={`flex items-center justify-center py-1 text-muted ${h ? "lg:px-1 lg:py-0" : ""}`}>
                    <ArrowDown size={14} strokeWidth={1.5} className={h ? "lg:hidden" : ""} />
                    {h && <ArrowRight size={14} strokeWidth={1.5} className="hidden lg:block" />}
                  </div>
                )}
              </li>
            ))}
          </ol>
          {b.caption && <L v={b.caption} as="p" className="mt-3 text-sm leading-6 text-muted" />}
        </figure>
      );
    }

    case "decision":
      return (
        <div className="my-6 space-y-8">
          {b.items.map((d, i) => (
            <div key={i}>
              <h4 className="text-[17px] font-semibold">
                <L v={d.title} />
              </h4>
              <dl className="mt-3 grid gap-px border border-line bg-line text-sm leading-6 md:grid-cols-3">
                {(
                  [
                    [{ ko: "처음 판단", en: "Initial approach" }, d.before],
                    [{ ko: "관찰", en: "What I observed" }, d.observed],
                    [{ ko: "바꾼 방식", en: "What changed" }, d.after],
                  ] as const
                ).map(([label, text], j) => (
                  <div key={j} className="bg-bg p-4">
                    <dt className={`mb-1.5 text-[12.5px] font-semibold ${j === 2 ? "text-fg" : "text-muted"}`}>
                      <L v={label} />
                    </dt>
                    <dd>
                      <L v={text} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      );

    case "figure":
      return (
        <ZoomFigure
          src={b.src}
          alt={pick(b.alt, "ko")}
          width={b.width}
          height={b.height}
          caption={b.caption ? <L v={b.caption} /> : undefined}
        />
      );

    case "embed":
      return (
        <figure className="my-8">
          <div className="border border-line bg-black">
            <iframe
              src={assetPath(b.src)}
              title={b.title}
              loading="lazy"
              className="block w-full"
              style={{ height: b.height ?? 520 }}
              allow="fullscreen"
              allowFullScreen
            />
          </div>
          {b.caption && <L v={b.caption} as="p" className="mt-2 text-sm leading-6 text-muted" />}
        </figure>
      );

    case "note":
      return (
        <div className="my-6 border-l-2 border-fg px-4 py-1">
          <L v={b.text} as="p" className="text-sm leading-6 text-fg-2" />
        </div>
      );
  }
}
