import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { aboutText, activities, awards, education, programs } from "@/content/experience";
import { skills } from "@/content/skills";
import { getProject } from "@/content/projects";
import { L } from "@/components/l";
import { toneClass } from "@/content/categories";
import type { Tone } from "@/content/types";
import { Timeline } from "@/components/timeline";

export const metadata: Metadata = {
  title: "About",
  description: "학력, 대회·교육 프로그램, 활동, 기술 스택",
};

/** tone: 섹션 제목 옆 작은 색 표시와 분류 글자에만 상징색을 씁니다. */
function Block({ id, title, tone = "about", children }: { id: string; title: ReactNode; tone?: Tone; children: ReactNode }) {
  const kicker = tone === "activities" ? "Activities & Awards" : "About & Experience";
  return (
    <section aria-labelledby={id} className={`${toneClass(tone)} grid grid-cols-1 gap-6 border-t border-line py-12 md:grid-cols-12`}>
      <div className="md:col-span-3">
        <p className="mb-1 text-[12.5px] font-medium text-cat">{kicker}</p>
        <h2 id={id} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-24">
      <header className="mb-12 grid grid-cols-1 md:grid-cols-12">
        <div className="tone-about md:col-span-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">About</h1>
        </div>
        <div className="max-w-2xl space-y-4 text-base leading-8 md:col-span-9">
          {aboutText.map((t, i) => (
            <L key={i} v={t} as="p" />
          ))}
        </div>
      </header>

      <Block id="education" title="Education">
        <Timeline items={education} />
      </Block>

      <Block id="programs" tone="activities" title={<L v={{ ko: "대회·프로그램", en: "Competitions & Programs" }} />}>
        <Timeline items={programs} />
      </Block>

      <Block id="awards" tone="activities" title={<L v={{ ko: "수상", en: "Awards" }} />}>
        <Timeline items={awards} />
      </Block>

      <Block id="activities" tone="activities" title={<L v={{ ko: "활동", en: "Activities" }} />}>
        <Timeline items={activities} />
      </Block>

      <Block id="skills" title="Technical Skills">
        <div className="space-y-10">
          {skills.map((g, gi) => (
            <div key={gi}>
              <h3 className="meta mb-3">
                <L v={g.group} />
              </h3>
              <ul className="border-b border-line">
                {g.items.map((it) => (
                  <li key={it.name} className="grid grid-cols-1 gap-1 border-t border-line py-3 sm:grid-cols-12 sm:gap-6">
                    <div className="text-[15px] sm:col-span-4">{it.name}</div>
                    <div className="text-sm leading-6 text-muted sm:col-span-8">
                      {it.projects.length > 0 &&
                        it.projects.map((slug, i) => {
                          const p = getProject(slug);
                          if (!p) return null;
                          return (
                            <span key={slug}>
                              {i > 0 && ", "}
                              <Link href={`/projects/${slug}`} className="underline decoration-line hover:text-fg hover:decoration-fg">
                                <L v={p.title} />
                              </Link>
                            </span>
                          );
                        })}
                      {it.note && (
                        <span>
                          {it.projects.length > 0 && " — "}
                          <L v={it.note} />
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}
