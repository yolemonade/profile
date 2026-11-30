import type { Metadata } from "next";
import { site } from "@/content/site";
import { L } from "@/components/l";

export const metadata: Metadata = {
  title: "Contact",
  description: "연락처",
};

export default function ContactPage() {
  const rows = [
    site.links.email && { label: "Email", href: `mailto:${site.links.email}`, text: site.links.email },
    site.links.github && { label: "GitHub", href: site.links.github, text: site.links.github.replace(/^https?:\/\//, "") },
    site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin, text: site.links.linkedin.replace(/^https?:\/\//, "") },
  ].filter(Boolean) as { label: string; href: string; text: string }[];

  return (
    <div className="pt-16 md:pt-24">
      <h1 className="mb-10 text-2xl font-medium tracking-tight">Contact</h1>
      {rows.length > 0 ? (
        <dl className="max-w-xl border-b border-line">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[6rem_1fr] gap-4 border-t border-line py-4">
              <dt className="meta pt-0.5">{r.label}</dt>
              <dd>
                <a
                  href={r.href}
                  target={r.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="underline decoration-line hover:decoration-fg"
                >
                  {r.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <L
          v={{ ko: "연락처는 준비 중입니다.", en: "Contact details coming soon." }}
          as="p"
          className="text-muted"
        />
      )}
    </div>
  );
}
