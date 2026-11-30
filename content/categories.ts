import type { CategoryKey, Loc, Tone } from "./types";

/** 분야 이름. 색만으로 구분하지 않도록 화면에는 항상 이 이름을 함께 표시합니다. */
export const categories: { key: CategoryKey; label: Loc }[] = [
  { key: "agent", label: "AI Agent" },
  { key: "ml", label: "Machine Learning" },
  { key: "swe", label: "Software Engineering" },
  { key: "personal", label: { ko: "개인·창작 프로젝트", en: "Personal & Creative" } },
];

export function categoryLabel(key: CategoryKey): Loc {
  return categories.find((c) => c.key === key)?.label ?? key;
}

/** 톤 클래스: --cat(작은 글자용 짙은 색), --cat-bg(배경용 옅은 색)를 설정합니다. */
export const toneClass = (t: Tone) => `tone-${t}`;
