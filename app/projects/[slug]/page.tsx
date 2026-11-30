
import { assetPath } from "@/lib/asset-path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { categoryLabel, toneClass } from "@/content/categories";
import { L, pick } from "@/components/l";
import { Toc } from "@/components/toc";
import { hasPeriod } from "@/components/project-card";
import { CategoryTag } from "@/components/category-tag";
import { RenderBlocks } from "@/components/blocks/render-blocks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = pick(p.title, "ko");
  const description = pick(p.summary, "ko");
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={`${toneClass(p.category)} pt-12 md:pt-16`}>
      <Link href="/projects" className="meta inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-fg">
        <ArrowLeft size={13} strokeWidth={1.5} aria-hidden /> Projects
      </Link>

      <header className="mt-8 grid grid-cols-1 gap-8 border-b border-line pb-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <CategoryTag category={p.category} className="mb-3" />
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            <L v={p.title} />
          </h1>
          <L v={p.summary} as="p" className="mt-4 text-base leading-8 text-fg-2" />
          {p.links && p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={assetPath(l.href)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-fg pb-0.5"
                >
                  <L v={l.label} /> <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden />
                </a>
              ))}
            </div>
          )}
        </div>
        <dl className="grid grid-cols-[4.5rem_1fr] content-start gap-x-4 gap-y-2.5 text-sm md:col-span-4 md:border-l md:border-line md:pl-6">
          {hasPeriod(p) && (
            <>
              <dt className="meta">Period</dt>
              <dd>
                <L v={p.period} />
              </dd>
            </>
          )}
          <dt className="meta">Field</dt>
          <dd>
            <L v={categoryLabel(p.category)} />
          </dd>
          <dt className="meta">Team</dt>
          <dd>
            <L v={p.team} />
          </dd>
          <dt className="meta">Role</dt>
          <dd>
            <L v={p.role} />
          </dd>
          {p.stack.length > 0 && (
            <>
              <dt className="meta">Stack</dt>
              <dd className="font-mono text-[13px] leading-6 text-muted">{p.stack.join(" · ")}</dd>
            </>
          )}
        </dl>
      </header>

      <section aria-label="At a glance" className="grid grid-cols-1 gap-8 border-b border-line py-10 md:grid-cols-3 md:gap-10">
        {(
          [
            [{ ko: "문제", en: "Problem" }, p.glance.problem],
            [{ ko: "한 일", en: "What I did" }, p.glance.approach],
            [{ ko: "결과", en: "Result" }, p.glance.result],
          ] as const
        ).map(([label, text], i) => (
          <div key={i}>
            <p className="mb-2 text-[12.5px] font-medium text-cat">
              {String(i + 1).padStart(2, "0")} <L v={label} />
            </p>
            <L v={text} as="p" className="text-[15.5px] leading-7" />
          </div>
        ))}
      </section>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {p.sections.length > 2 && (
          <aside className="hidden lg:col-span-3 lg:block">
            <Toc items={p.sections.map((s) => ({ id: s.id, label: <L v={s.title} /> }))} />
          </aside>
        )}
        <div className={`max-w-[720px] ${p.sections.length > 2 ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8"}`}>
          {p.sections.map((s, si) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mb-16 scroll-mt-24">
              <h2 id={`${s.id}-h`} className="mb-5 flex items-baseline gap-3 border-b border-line pb-3 text-xl font-semibold tracking-tight">
                <span className="font-mono text-sm font-normal text-muted">{String(si + 1).padStart(2, "0")}</span>
                <L v={s.title} />
              </h2>
              <RenderBlocks blocks={s.blocks} />
            </section>
          ))}
        </div>
      </div>

      {next && next.slug !== p.slug && (
        <nav aria-label="Next project" className="mt-8 border-t border-line pt-6">
          <Link href={`/projects/${next.slug}`} className="group flex items-baseline justify-between gap-4">
            <span className="meta">Next</span>
            <span className="text-right font-medium tracking-tight transition-colors duration-150 group-hover:text-muted">
              <L v={next.title} />
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
}
