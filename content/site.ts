import type { Loc } from "./types";

/**
 * 기본 정보와 외부 링크.
 * 값이 비어 있는("") 링크는 화면에 표시되지 않습니다. 실제 주소가 생기면 채워 주세요.
 */
export const site = {
  /** 배포 후 실제 도메인으로 바꿔 주세요. SEO, Open Graph, sitemap에 쓰입니다. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.vercel.app").replace(/\/$/, ""),
  name: { ko: "박시현", en: "Sihyun Park" } satisfies Loc,
  role: {
    ko: "서강대학교 컴퓨터공학과 · 아트앤테크놀로지 복수전공",
    en: "Computer Science & Engineering, Sogang University · Double major in Art & Technology",
  } satisfies Loc,
  interests: {
    ko: "AI 에이전트와 LLM 응용, 모델 평가와 추론 최적화, 시스템 프로그래밍",
    en: "AI agents and LLM applications, model evaluation and inference optimization, systems programming",
  } satisfies Loc,
  intro: [
    {
      ko: "AI 모델을 직접 만들고 경량화해 본 경험을 바탕으로, LLM과 프로그램의 역할을 나누고 결과를 검증하는 AI 시스템을 만들어 왔습니다.",
      en: "I have built and quantized models myself, and I use that experience to build AI systems that split work between the LLM and deterministic code and verify what the model returns.",
    },
    {
      ko: "공시 분석 에이전트에서는 수치 계산과 응답 형식은 코드가, 근거 기반 설명은 HyperCLOVA X가 맡도록 설계했고, 음악 생성 프로젝트에서는 직접 구현한 Transformer를 게임에 연결했습니다. 결과가 좋아 보일 때도 그 숫자가 무엇을 쟀는지부터 확인하려고 합니다.",
      en: "In a financial-disclosure agent, code handles calculation and response format while HyperCLOVA X writes evidence-based explanations. In a music project, I connected a Transformer I implemented to a game. When a result looks good, I first check what the number actually measured.",
    },
  ] satisfies Loc[],
  links: {
    github: "https://github.com/yolemonade",
    email: "starsleepy04@gmail.com",
    linkedin: "",
  },
  /** public/ 아래에 이력서 PDF를 넣고 경로를 적어 주세요. 예: "/resume.pdf" */
  resumePdf: "",
};

export const nav = [
  { href: "/", label: { ko: "Home", en: "Home" } },
  { href: "/projects", label: { ko: "Projects", en: "Projects" } },
  { href: "/about", label: { ko: "About", en: "About" } },
  { href: "/resume", label: { ko: "Resume", en: "Resume" } },
  { href: "/contact", label: { ko: "Contact", en: "Contact" } },
] as const;
