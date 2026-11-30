import type { Loc } from "./types";

/** 기술 스택. 숙련도 대신 실제로 쓴 프로젝트를 연결합니다. */
export const skills: { group: Loc; items: { name: string; projects: string[]; note?: Loc }[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", projects: ["disclosure-agent", "respondai", "exaone-quantization", "multilingual-sentiment"] },
      { name: "C", projects: ["systems-programming"] },
      { name: "C++", projects: [] },
      { name: "JavaScript / TypeScript", projects: ["bureau-of-unreturned-nights", "specbridge"] },
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      { name: "PyTorch", projects: ["respondai", "menu-demand-forecast"], note: { ko: "Decoder-only Transformer 직접 구현", en: "Implemented a decoder-only Transformer" } },
      { name: "vLLM · llmcompressor · GPTQ · FP8", projects: ["exaone-quantization"] },
      { name: "HyperCLOVA X", projects: ["disclosure-agent"] },
      { name: "Gemini API", projects: ["specbridge", "ai-top-100-agent"] },
      { name: "LangChain", projects: ["langchain-agent"] },
      { name: "LightGBM", projects: ["menu-demand-forecast"] },
      { name: "transformers", projects: ["multilingual-sentiment"] },
      { name: "PESTO · pYIN", projects: ["respondai"], note: { ko: "허밍 음정 추정", en: "Pitch estimation for humming" } },
    ],
  },
  {
    group: "Backend & API",
    items: [
      { name: "SQLite", projects: ["disclosure-agent"] },
      { name: "HTTP API", projects: ["disclosure-agent"] },
      { name: "MIDI processing", projects: ["respondai"] },
      { name: "pthread · select · signals", projects: ["systems-programming"] },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", projects: ["specbridge"] },
      { name: "Three.js · Canvas · WebAudio", projects: ["bureau-of-unreturned-nights"] },
      { name: "Figma", projects: [], note: { ko: "팀 프로젝트 홈 화면 프로토타입 (진행 중)", en: "Home screen prototype for a team project (in progress)" } },
    ],
  },
  {
    group: "Cloud & Infrastructure",
    items: [
      { name: "Linux", projects: ["exaone-quantization", "systems-programming"] },
      { name: "RunPod · remote GPU servers", projects: ["exaone-quantization", "respondai"] },
      { name: "Naver Cloud Platform", projects: ["disclosure-agent"] },
      { name: "Hugging Face Spaces", projects: ["respondai"] },
    ],
  },
  {
    group: "Development & Collaboration",
    items: [
      { name: "Claude Code · Codex", projects: ["ai-top-100-agent"] },
      { name: "Agent Skills", projects: ["ai-top-100-agent"] },
      { name: "Regression tests · Preflight checks", projects: ["disclosure-agent"] },
      { name: "Git · Git LFS", projects: ["respondai"] },
    ],
  },
];
