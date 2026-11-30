"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-8 w-8 items-center justify-center text-muted transition-colors duration-150 hover:text-fg"
    >
      {dark ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
    </button>
  );
}

export function LangToggle() {
  const [lang, setLang] = useState<"ko" | "en">("ko");

  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "ko");
  }, []);

  function set(next: "ko" | "en") {
    setLang(next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {}
  }

  return (
    <div className="meta flex items-center" role="group" aria-label="Language">
      <button
        type="button"
        onClick={() => set("ko")}
        aria-pressed={lang === "ko"}
        className={`px-1 transition-colors duration-150 ${lang === "ko" ? "text-fg" : "hover:text-fg"}`}
      >
        KR
      </button>
      <span aria-hidden>/</span>
      <button
        type="button"
        onClick={() => set("en")}
        aria-pressed={lang === "en"}
        className={`px-1 transition-colors duration-150 ${lang === "en" ? "text-fg" : "hover:text-fg"}`}
      >
        EN
      </button>
    </div>
  );
}
