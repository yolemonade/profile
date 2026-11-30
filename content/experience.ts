import type { Loc, TimelineItem } from "./types";

export const education: TimelineItem[] = [
  {
    period: "2024.03 –",
    title: { ko: "서강대학교 컴퓨터공학과", en: "Sogang University, Computer Science & Engineering" },
    detail: { ko: "아트앤테크놀로지 복수전공, 재학 중", en: "Double major in Art & Technology, enrolled" },
  },
];

/** 대회·교육 프로그램 (최근 순) */
export const programs: TimelineItem[] = [
  {
    period: "2026.10",
    title: "AI TOP 100",
    detail: { ko: "이미지·PDF 기반 AI 에이전트 개발", en: "Built an image and PDF based AI agent" },
    project: "ai-top-100-agent",
  },
  {
    period: "2026.08 – 09",
    title: { ko: "미래에셋증권 AI 페스티벌 — 공시 부문", en: "Mirae Asset Securities AI Festival — Disclosure track" },
    org: { ko: "미래에셋증권, 네이버클라우드", en: "Mirae Asset Securities, NAVER Cloud" },
    detail: { ko: "HyperCLOVA X 기반 공시 분석 에이전트 개발", en: "Built a disclosure analysis agent on HyperCLOVA X" },
    project: "disclosure-agent",
  },
  {
    period: "2026.01 – 02",
    title: { ko: "LG Aimers 8기", en: "LG Aimers, 8th cohort" },
    org: "LG AI Research",
    detail: { ko: "EXAONE 4.0 1.2B 경량화 해커톤", en: "EXAONE 4.0 1.2B quantization hackathon" },
    project: "exaone-quantization",
  },
  {
    period: "2026.01 – 02",
    title: { ko: "서강 러너톤", en: "Sogang Runnerthon" },
    org: { ko: "코드프레소", en: "Codepresso" },
    detail: { ko: "LangChain 에이전트 설계·구현·발표", en: "Designed, built and presented a LangChain agent" },
    project: "langchain-agent",
  },
  {
    period: "2025.07 – 08",
    title: { ko: "LG Aimers 7기", en: "LG Aimers, 7th cohort" },
    org: "LG AI Research",
    detail: { ko: "메뉴별 수요 예측", en: "Menu demand forecasting" },
    project: "menu-demand-forecast",
  },
];

export const awards: TimelineItem[] = [
  {
    period: "2026",
    title: { ko: "Best Project 선정 — RespondAI", en: "Best Project — RespondAI" },
    detail: { ko: "수업 2인 프로젝트", en: "Two-person course project" },
    project: "respondai",
  },
  {
    period: "—",
    title: { ko: "Best Project 선정 — 공간 음향 프로젝트", en: "Best Project — Spatial Audio Project" },
    detail: { ko: "6인 팀, 팀장", en: "Team of 6, team lead" },
    project: "spatial-audio",
  },
];

export const activities: TimelineItem[] = [
  {
    period: "2026.02 –",
    title: { ko: "AI 서강 학회", en: "AI Sogang (student society)" },
    detail: { ko: "학회원", en: "Member" },
  },
  {
    period: "2025.09 –",
    title: { ko: "기초인공지능프로그래밍(파이썬) 조교", en: "Teaching Assistant, Intro to AI Programming (Python)" },
    detail: { ko: "시험·과제 채점, 수업 내용과 디버깅 질의응답", en: "Grading, and answering questions on course material and debugging" },
  },
  {
    period: "2025.02 – 2026.01",
    title: { ko: "프로젝트 학회 '릴리즈' 부학회장", en: "Vice President, project society 'Release'" },
    detail: {
      ko: "스터디 관리, SQL을 새로 배워 스터디 운영, 인수인계용 소통 매뉴얼 작성",
      en: "Managed study groups, learned SQL to run a new study, wrote a handover communication manual",
    },
  },
  {
    period: "2025.02 – 2026.02",
    title: { ko: "컴퓨터공학과 학생회 홍보국장", en: "Head of PR, CSE student council" },
    detail: { ko: "카드뉴스·포스터 제작, 시험 기간 간식 행사 기획", en: "Card news and posters, exam-period snack events" },
  },
];

export const aboutText: Loc[] = [
  {
    ko: "모델을 직접 만드는 일에서 시작해, 모델을 시스템 안에서 믿고 쓸 수 있게 만드는 일로 관심이 넓어졌습니다. 음악 생성 Transformer를 구현하고 EXAONE 모델을 경량화하면서 모델 자체를 다뤘고, 공시 분석 에이전트와 이미지·PDF 에이전트에서는 LLM이 맡을 일과 프로그램이 맡을 일을 나누고 결과를 검증하는 구조를 만들었습니다.",
    en: "My interest started with building models and has widened to making models trustworthy inside systems. I worked on models directly by implementing a music-generation Transformer and quantizing EXAONE, and in the disclosure and image/PDF agents I designed how work is split between the LLM and code and how outputs are verified.",
  },
  {
    ko: "지금은 AI가 일하는 환경, 즉 평가 기준, Skill, 테스트, 개발 환경을 어떻게 설계하고 검증할지에 관심이 있습니다. 동시에 Shell, 동시성 서버, Pintos처럼 시스템이 실제로 어떻게 동작하는지 직접 구현하며 확인하는 일을 좋아합니다.",
    en: "Right now I am interested in the environment AI works in — evaluation criteria, Skills, tests and tooling — and how to design and verify it. I also enjoy implementing systems such as a shell, a concurrent server and Pintos to see how they really behave.",
  },
];
