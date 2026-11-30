
import { assetPath } from "@/lib/asset-path";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { education, programs, awards, activities } from "@/content/experience";
import { L } from "@/components/l";
import { Timeline } from "@/components/timeline";

export const metadata: Metadata = {
  title: "Resume",
  description: "이력서",
};

export default function ResumePage() {
  return (
    <div className="pt-16 md:pt-24">
      <header className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Resume</h1>
        {site.resumePdf && (
          <a href={assetPath(site.resumePdf)} download className="inline-flex items-center gap-1.5 border-b border-fg pb-0.5 text-sm">
            <Download size={14} strokeWidth={1.5} aria-hidden /> PDF
          </a>
        )}
      </header>

      {site.resumePdf && (
        <object
          data={site.resumePdf}
          type="application/pdf"
          className="mb-16 hidden h-[80vh] w-full border border-line md:block"
          aria-label="Resume PDF"
        >
          <a href={assetPath(site.resumePdf)}>Resume PDF</a>
        </object>
      )}

      <div className="space-y-12">
        <section aria-labelledby="r-edu">
          <h2 id="r-edu" className="mb-3 text-lg font-semibold">Education</h2>
          <Timeline items={education} />
        </section>
        <section aria-labelledby="r-prog">
          <h2 id="r-prog" className="mb-3 text-lg font-semibold">
            <L v={{ ko: "대회·프로그램", en: "Competitions & Programs" }} />
          </h2>
          <Timeline items={programs} />
        </section>
        <section aria-labelledby="r-awards">
          <h2 id="r-awards" className="mb-3 text-lg font-semibold">
            <L v={{ ko: "수상", en: "Awards" }} />
          </h2>
          <Timeline items={awards} />
        </section>
        <section aria-labelledby="r-act">
          <h2 id="r-act" className="mb-3 text-lg font-semibold">
            <L v={{ ko: "활동", en: "Activities" }} />
          </h2>
          <Timeline items={activities} />
        </section>
      </div>
    </div>
  );
}
