import type { ReactNode } from "react";
import type { Loc } from "@/content/types";

/**
 * 다국어 텍스트.
 * 두 언어를 모두 HTML에 렌더링하고 <html data-lang>에 따라 CSS로 하나만 보여 줍니다.
 * 그래서 정적 생성(SSG)을 유지하면서도 새로고침 없이 언어를 바꿀 수 있습니다.
 */

export function pick(v: Loc, lang: "ko" | "en"): string {
  return typeof v === "string" ? v : v[lang];
}

/** `code`와 **굵게**만 지원하는 작은 인라인 서식 */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

type As = "span" | "p" | "div" | "li";

export function L({ v, as = "span", className }: { v: Loc; as?: As; className?: string }) {
  if (typeof v === "string") {
    const Tag = as;
    return (
      <Tag className={className}>
        <Inline text={v} />
      </Tag>
    );
  }
  const Tag = as;
  return (
    <>
      <Tag data-l="ko" lang="ko" className={className}>
        <Inline text={v.ko} />
      </Tag>
      <Tag data-l="en" lang="en" className={className}>
        <Inline text={v.en} />
      </Tag>
    </>
  );
}

/** 언어별로 서로 다른 노드를 보여 줄 때 */
export function Both({ ko, en }: { ko: ReactNode; en: ReactNode }) {
  return (
    <>
      <span data-l="ko" lang="ko">
        {ko}
      </span>
      <span data-l="en" lang="en">
        {en}
      </span>
    </>
  );
}
