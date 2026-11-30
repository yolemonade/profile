import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "박시현 — Portfolio",
    template: "%s — 박시현",
  },
  description:
    "AI 에이전트, 모델 경량화, 시스템 프로그래밍 프로젝트를 정리한 개인 기술 아카이브입니다.",
  openGraph: {
    type: "website",
    siteName: "박시현 Portfolio",
    locale: "ko_KR",
    alternateLocale: ["en_US"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

/** 첫 화면이 그려지기 전에 저장된 테마와 언어를 적용해 깜빡임을 막습니다. */
const initScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark') document.documentElement.classList.add('dark');
    var l = localStorage.getItem('lang');
    if (l === 'en' || l === 'ko') {
      document.documentElement.dataset.lang = l;
      document.documentElement.lang = l;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ko"
      data-lang="ko"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        {/* overflow-clip: 그리드의 연장선이 가로 스크롤을 만들지 않게 하면서 sticky 헤더는 유지 */}
        <div className="relative overflow-clip">
          <SiteHeader />
          <main id="main" className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
