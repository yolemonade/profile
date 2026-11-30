"use client";

import { Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";

export function CodeBlock({ code, lang, caption }: { code: string; lang: string; caption?: ReactNode }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <figure className="my-6">
      <div className="border border-line">
        <div className="flex items-center justify-between border-b border-line px-4 py-2">
          <span className="meta">{lang}</span>
          <button
            type="button"
            onClick={copy}
            className="meta inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-fg"
            aria-label="Copy code"
          >
            {copied ? <Check size={13} strokeWidth={1.5} /> : <Copy size={13} strokeWidth={1.5} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6">
          <code>{code}</code>
        </pre>
      </div>
      {caption && <figcaption className="mt-2 text-sm leading-6 text-muted">{caption}</figcaption>}
    </figure>
  );
}
