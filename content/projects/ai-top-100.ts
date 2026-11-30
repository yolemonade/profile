import type { Project } from "../types";

export const aiTop100: Project = {
  slug: "ai-top-100-agent",
  title: { ko: "AI TOP 100 — 이미지·PDF 기반 AI 에이전트", en: "AI TOP 100 — Image & PDF Agent" },
  summary: {
    ko: "이미지와 PDF 자료를 텍스트로 바꿔 구조화하고 검색해 질문에 답하는 챗봇입니다. AI 코딩 도구가 기존 코드를 재사용하고 아키텍처를 따르도록 Skill을 작성해 개발에 적용했습니다.",
    en: "A chatbot that turns images and PDFs into structured text and answers questions by searching it. I wrote an Agent Skill so AI coding tools reuse existing code and follow the architecture.",
  },
  oneLiner: { ko: "이미지·PDF로 답하는 에이전트와 코드 재사용 Skill", en: "An image/PDF agent and a code-reuse Skill" },
  glance: {
    problem: { ko: "형식이 다른 자료를 에이전트가 쓸 수 있어야 했고, AI 코딩 도구가 기존 코드를 중복해 만들 위험이 있었습니다.", en: "Mixed-format documents had to be usable by the agent, and AI coding tools risked duplicating existing code." },
    approach: { ko: "자료를 텍스트로 바꿔 구조화·검색하고, 기존 모듈 확인과 재사용을 먼저 하게 하는 Skill을 작성해 적용했습니다.", en: "Turned documents into structured, searchable text and wrote a Skill that makes the agent check and reuse existing modules first." },
    result: { ko: "적용 후 이전에 못 하던 데이터 구조 관계 질문에 답한 사례가 있었습니다. 효과를 정량 비교하지는 못했습니다.", en: "Afterwards it answered a relationship question it had failed before; the effect was not measured quantitatively." },
  },
  period: "2026.10.28 – 2026.10.31",
  category: "agent",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "데이터 처리, 에이전트 구현, 코드 재사용 Skill 작성", en: "Data processing, agent implementation, code-reuse Skill" },
  stack: ["Claude Code", "Codex", "Agent Skills", "Gemini", "Python"],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "나흘 동안 진행한 대회에서 두 가지를 다뤘습니다. 첫째는 형식이 다른 이미지와 PDF를 에이전트가 검색하고 쓸 수 있는 형태로 바꾸는 일이고, 둘째는 AI 코딩 도구로 개발할 때 기존 코드가 불필요하게 중복되지 않도록 작업 기준을 만드는 일이었습니다.",
            en: "In a four-day competition I worked on two things: turning images and PDFs into a form the agent could search and use, and setting working rules so AI coding tools would not duplicate existing code.",
          },
        },
      ],
    },
    {
      id: "pipeline",
      title: { ko: "데이터 처리 흐름", en: "Data Pipeline" },
      blocks: [
        {
          type: "pipeline",
          steps: [
            { label: { ko: "이미지·PDF 입력", en: "Images & PDFs" } },
            { label: { ko: "텍스트 추출", en: "Extract text" } },
            { label: { ko: "구조와 관계 분석", en: "Structure & relations" }, tag: "Gemini" },
            { label: { ko: "검색", en: "Search" } },
            { label: { ko: "답변 생성", en: "Answer" } },
          ],
          caption: {
            ko: "자료 사이의 구조와 관계 분석은 Gemini에, 서버 구현은 Claude에 맡겨 도구별로 역할을 나눴습니다.",
            en: "Gemini handled structure and relationships between documents; Claude was used for the server implementation.",
          },
        },
      ],
    },
    {
      id: "skill",
      title: { ko: "코드 재사용 Skill", en: "The Code-Reuse Skill" },
      blocks: [
        {
          type: "p",
          text: {
            ko: "기능을 추가할수록 에이전트가 이미 있는 기능을 비슷하게 다시 만들거나, 정해 둔 구조와 다르게 구현할 수 있다고 봤습니다. 문제는 코드 길이가 아니라 기존 코드와 새 기능의 관계였습니다. 그래서 바로 구현을 시키는 대신, 먼저 기존 구조를 확인하게 하는 지침을 Skill로 작성했습니다.",
            en: "As features grew, the agent could rebuild something that already existed or implement it outside the agreed structure. The issue was not code length but how new code related to old. So instead of asking for features directly, I wrote a Skill that makes the agent check the existing structure first.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            { ko: "새 기능 구현 전에 기존 코드와 모듈 확인", en: "Check existing code and modules before implementing" },
            { ko: "이미 구현된 기능은 우선 재사용", en: "Reuse what is already implemented" },
            { ko: "정해진 아키텍처 준수", en: "Follow the defined architecture" },
            { ko: "새 기능은 기존 구조에 맞게 추가", en: "Fit new features into the existing structure" },
          ],
        },
      ],
    },
    {
      id: "learnings",
      title: "Learnings & Limitations",
      blocks: [
        {
          type: "p",
          text: {
            ko: "Skill을 적용한 뒤 이전에 답하지 못하던, 데이터 구조 사이의 관계를 묻는 질문에 답한 사례가 있었습니다. 다만 같은 시기에 데이터 처리도 바뀌었을 수 있어 이것을 Skill만의 효과라고 보지는 않습니다. 적용 전후를 정량적으로 비교하지는 못했습니다.",
            en: "After applying the Skill, there was a case where the agent answered a question about relationships between data structures that it had failed before. Data processing may have changed at the same time, so I do not attribute this to the Skill alone; I did not compare before and after quantitatively.",
          },
        },
        {
          type: "p",
          text: {
            ko: "이 경험으로 AI에게 개발을 맡길 때도 작업 기준과 기존 구조를 명확히 전달해야 한다는 점, 그리고 그 기준이 실제로 효과가 있는지 재는 방법에 관심을 갖게 됐습니다.",
            en: "It left me convinced that AI-assisted development needs explicit working rules and context about existing structure, and interested in how to measure whether those rules actually work.",
          },
        },
      ],
    },
  ],
};
