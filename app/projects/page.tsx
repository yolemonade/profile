import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { categories } from "@/content/categories";
import { ProjectRow } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { L } from "@/components/l";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI 에이전트, 모델 경량화, 음악 AI, 게임, 시스템 프로그래밍 프로젝트 목록",
};

export default function ProjectsPage() {
  return (
    <div className="pt-16 md:pt-24">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
        <L
          v={{
            ko: "각 프로젝트에서 어떤 문제를 봤고, 무엇을 직접 설계하고 구현했는지 정리했습니다. 팀 프로젝트는 제가 맡은 부분을 따로 적었습니다.",
            en: "What problem each project tackled, and what I designed and built myself. For team projects, my own part is listed separately.",
          }}
          as="p"
          className="mt-3 text-[15px] leading-7 text-muted"
        />
      </header>

      <ProjectFilter
        allLabel={<L v={{ ko: "전체", en: "All" }} />}
        categories={categories.map((c) => ({ key: c.key, label: <L v={c.label} /> }))}
        items={projects.map((p) => ({ key: p.slug, category: p.category, node: <ProjectRow p={p} /> }))}
      />
    </div>
  );
}
