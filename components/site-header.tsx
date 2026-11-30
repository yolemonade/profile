"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { L } from "./l";
import { LangToggle, ThemeToggle } from "./toggles";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const links = (
    <>
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(item.href) ? "page" : undefined}
          className={`text-sm transition-colors duration-150 ${
            isActive(item.href) ? "text-fg" : "text-muted hover:text-fg"
          }`}
        >
          <L v={item.label} />
        </Link>
      ))}
      {site.links.github && (
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted transition-colors duration-150 hover:text-fg"
        >
          GitHub
        </a>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-[2px]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="text-sm font-medium tracking-tight">
          <L v={site.name} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {links}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center text-muted hover:text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="flex flex-col gap-4 border-t border-line px-5 py-5 sm:px-8 md:hidden"
        >
          {links}
        </nav>
      )}
    </header>
  );
}
