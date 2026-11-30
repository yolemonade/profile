import type { CategoryKey } from "@/content/types";
import { categoryLabel, toneClass } from "@/content/categories";
import { L } from "./l";

/** 분야 이름을 해당 상징색의 짙은 톤으로 작게 표시합니다. 색과 함께 항상 이름을 보여 줍니다. */
export function CategoryTag({ category, className = "" }: { category: CategoryKey; className?: string }) {
  return (
    <span className={`${toneClass(category)} inline-block text-[12.5px] font-medium tracking-tight text-cat ${className}`}>
      <L v={categoryLabel(category)} />
    </span>
  );
}
