import type { ReactNode } from "react";

/** 페이지를 이동할 때마다 다시 마운트되어 짧은 페이드가 적용됩니다. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
