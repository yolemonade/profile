import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { featuredProjects, projects } from "@/content/projects";
import { ProjectRow } from "@/components/project-card";
import { FeaturedGrid } from "@/components/featured-grid";
import { SectionHeading } from "@/components/section-heading";
import { L } from "@/components/l";

export default function HomePage() {
  const others = projects.filter((p) => !p.featured).slice(0, 4);

  return (
    <>
      {/* Hero: 화면을 다 채우지 않고, 바로 아래 프로젝트 목록이 보이도록 */}
      <section className="grid grid-cols-1 gap-8 pb-14 pt-14 md:grid-cols-12 md:pb-16 md:pt-20">
        <div className="md:col-span-8">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <L v={site.name} />
          </h1>
          <L v={site.role} as="p" className="mt-2 text-[15px] text-muted" />
          <L v={site.intro[0]} as="p" className="mt-6 max-w-2xl text-lg leading-8 text-fg-2" />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/projects" className="inline-flex items-center gap-1.5 border-b border-fg pb-0.5">
              View Projects <ArrowRight size={14} strokeWidth={1.5} aria-hidden />
            </Link>
            <Link href="/resume" className="border-b border-line pb-0.5 text-muted transition-colors duration-150 hover:border-fg hover:text-fg">
              Resume
            </Link>
            {site.links.github && (
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
                className="border-b border-line pb-0.5 text-muted transition-colors duration-150 hover:border-fg hover:text-fg"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
        <aside className="self-start border-l border-line pl-5 md:col-span-4 md:mt-2">
          <p className="meta mb-2">
            <L v={{ ko: "관심 분야", en: "Interests" }} />
          </p>
          <L v={site.interests} as="p" className="text-sm leading-7" />
        </aside>
      </section>

      <section aria-labelledby="selected" className="pb-24">
        <SectionHeading
          rule={false}
          sub={<L v={{ ko: "문제를 어떻게 보고 무엇을 직접 만들었는지 정리한 대표 프로젝트입니다.", en: "Main projects: how I saw the problem and what I built myself." }} />}
        >
          <span id="selected">Selected Projects</span>
        </SectionHeading>
        <FeaturedGrid
          projects={featuredProjects}
          allLink={
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg">
              <L v={{ ko: "전체 프로젝트 보기", en: "All projects" }} /> <ArrowRight size={14} strokeWidth={1.5} aria-hidden />
            </Link>
          }
        />
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more">
          <SectionHeading>
            <span id="more">
              <L v={{ ko: "그 밖의 프로젝트", en: "More Projects" }} />
            </span>
          </SectionHeading>
          <div className="border-b border-line">
            {others.map((p) => (
              <ProjectRow key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
