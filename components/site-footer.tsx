import { site } from "@/content/site";
import { L } from "./l";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="meta">
          © {year} <L v={site.name} />
        </p>
        <p className="meta">
          <L v={{ ko: "개인 기술 아카이브", en: "Personal technical archive" }} />
        </p>
      </div>
    </footer>
  );
}
