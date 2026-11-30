import type { ReactNode } from "react";

export function SectionHeading({
  children,
  aside,
  sub,
  rule = true,
}: {
  children: ReactNode;
  aside?: ReactNode;
  sub?: ReactNode;
  /** false면 아래 구분선을 그리지 않습니다(아래 그리드가 선을 대신할 때). */
  rule?: boolean;
}) {
  return (
    <div className={`flex items-end justify-between gap-4 ${rule ? "mb-10 border-b border-line pb-4" : "mb-12"}`}>
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
        {sub && <p className="mt-1.5 text-[15px] text-muted">{sub}</p>}
      </div>
      {aside && <div className="shrink-0 text-sm text-muted">{aside}</div>}
    </div>
  );
}
