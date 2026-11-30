import type { Project } from "../types";

/** 메인 화면에는 나오지 않고 Projects 목록에만 나오는 프로젝트 */

export const specbridge: Project = {
  slug: "specbridge",
  title: "SpecBridge",
  summary: {
    ko: "회의 중 직무마다 다른 용어를 사용자의 직무 기준으로 비유해 설명하고, 회의록에 반영해 진행도까지 보여 주는 도구입니다.",
    en: "A meeting tool that explains unfamiliar terms through analogies from the user's own role, then writes them into the minutes and tracks progress.",
  },
  oneLiner: { ko: "직무마다 다른 회의 용어를 풀어 주는 도구", en: "Translating jargon between roles in meetings" },
  glance: {
    problem: { ko: "팀 회의에서 직무별 용어 차이로 소통이 끊겼습니다.", en: "Meetings stalled over role-specific jargon." },
    approach: { ko: "모르는 용어를 사용자의 직무 기준으로 비유해 설명하고 회의록에 반영하는 도구를 해커톤에서 혼자 만들었습니다.", en: "Built solo at a hackathon: explain terms through the user's own role and write them into the minutes." },
    result: { ko: "배포까지 마쳤고, 지금은 비용을 줄이려 로컬 모델 기반으로 옮기고 있습니다.", en: "Deployed; now moving to a local model to cut cost." },
  },
  period: { ko: "진행 중", en: "Ongoing" },
  category: "agent",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "기획, 프론트엔드, 백엔드, AI 연동, 배포", en: "Concept, front end, back end, AI integration, deployment" },
  stack: ["React 19", "TypeScript", "Gemini API", "MCP"],
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "팀 회의에서 직무별 용어 차이로 소통이 끊기는 문제를 풀기 위해 만들었습니다. 마감 이틀 전에 해커톤에 도전해 백엔드, AI, 데이터, 프론트엔드를 혼자 자료를 찾아 공부하며 진행했고, Anthropic이 공개한 MCP를 활용해 구현했습니다.",
            en: "Built to stop meetings from stalling over role-specific jargon. I entered the hackathon two days before the deadline and learned back end, AI, data and front end on my own as I went, using Anthropic's open MCP.",
          },
        },
      ],
    },
    {
      id: "challenges",
      title: "Challenges & Solutions",
      blocks: [
        {
          type: "p",
          text: {
            ko: "API 호출 한도와 응답 지연 문제가 있었지만, 완전한 해결보다 빠른 우회를 택해 다음 단계로 넘어갔고 처음 다뤄 보는 환경에서 배포까지 마쳤습니다. 이후 비용 문제를 줄이기 위해 같은 기능을 로컬 모델 기반으로 옮기며 호출 구조부터 단계적으로 리팩터링하고 있습니다.",
            en: "API rate limits and latency got in the way; I chose a quick workaround over a full fix to keep moving, and deployed in an environment new to me. To cut cost I am now moving the same features to a local model, refactoring the call structure step by step.",
          },
        },
      ],
    },
  ],
};

export const curseTranslator: Project = {
  slug: "curse-translator",
  title: { ko: "저주 번역기 — 생성형 AI 인터랙티브 스토리 게임", en: "Curse Translator — Generative AI Story Game" },
  summary: {
    ko: "사용자의 말을 정반대로 번역해 공주를 설득하는 채팅형 스토리 게임입니다. 사용자의 대답에 따라 결말이 달라집니다.",
    en: "A chat-based story game where your words are translated into their opposite as you try to persuade a princess. The ending depends on your answers.",
  },
  oneLiner: { ko: "말을 반대로 번역하는 채팅형 스토리 게임", en: "A chat story game that translates you backwards" },
  glance: {
    problem: { ko: "웹캠으로 개입하는 처음 기획이 비용, 속도, 몰입 모두에서 문제였습니다.", en: "The original webcam design hurt cost, speed and immersion." },
    approach: { ko: "피드백을 받아 대답에 따라 결말이 달라지는 채팅형 구조로 전체를 다시 설계했습니다.", en: "Redesigned it as a chat structure with branching endings." },
    result: { ko: "시나리오를 미리 생성해 실시간 API 비용을 줄였습니다.", en: "Pre-generated scenarios removed real-time API cost." },
  },
  period: "—",
  category: "personal",
  team: { ko: "팀 프로젝트", en: "Team project" },
  role: { ko: "피드백을 받아 전체 구조를 다시 설계", en: "Redesigned the whole structure after feedback" },
  stack: ["Claude", "Suno", "Midjourney", "JSON"],
  sections: [
    {
      id: "decisions",
      title: "Engineering Decisions",
      blocks: [
        {
          type: "decision",
          items: [
            {
              title: { ko: "웹캠 개입에서 채팅형 구조로", en: "From webcam to chat" },
              before: { ko: "입력한 단어로 스토리를 생성하고 웹캠으로 사용자가 직접 개입하는 기획이었습니다.", en: "The plan generated a story from input words and let the player intervene by webcam." },
              observed: { ko: "팀 피드백에서 API 비용, 응답 속도, 그리고 웹캠 개입이 오히려 몰입을 해친다는 의견이 나왔습니다.", en: "Team feedback raised API cost, latency, and that the webcam actually broke immersion." },
              after: { ko: "마감이 가까웠지만 사용자의 대답에 따라 결말이 달라지는 채팅형 구조로 전체를 바꿨고, 처음 주제였던 \"사용자마다 다른 경험\"은 유지했습니다.", en: "Close to the deadline, I rebuilt it as a chat structure with branching endings, keeping the original theme of a different experience for every player." },
            },
          ],
        },
        {
          type: "list",
          items: [
            { ko: "실시간 API 호출 비용을 줄이기 위해 시나리오를 미리 생성해 JSON으로 두었습니다.", en: "Scenarios were pre-generated and stored as JSON to avoid real-time API cost." },
            { ko: "이미지 일관성을 위해 스타일 설정을 JSON으로 구조화하고 배경부터 인물까지 단계적으로 생성했습니다.", en: "For visual consistency, style settings were structured in JSON and images generated in stages from background to characters." },
          ],
        },
      ],
    },
  ],
};

export const spatialAudio: Project = {
  slug: "spatial-audio",
  title: { ko: "공간 음향 프로젝트", en: "Spatial Audio Project" },
  summary: {
    ko: "소리만으로 지금 어떤 공간에 있는지, 이동하면 어떤 물체가 있는지 느낄 수 있게 하는 음악 생성 프로젝트입니다. Best Project로 선정됐습니다.",
    en: "A music-generation project that lets you sense, through sound alone, what space you are in and what objects are nearby as you move. Selected as a Best Project.",
  },
  oneLiner: { ko: "소리만으로 공간을 느끼게 하는 음악 생성", en: "Sensing space through sound alone" },
  glance: {
    problem: { ko: "6명 모두 바쁜 상황에서 결과물을 완성해야 했습니다.", en: "Six busy people had to ship a finished piece." },
    approach: { ko: "팀장으로서 생성 로직은 AI 도구에 익숙한 두 명이 맡고, 나머지가 소리 소스와 발표를 맡도록 역할을 나눴습니다.", en: "As lead, I had two of us own the generation logic and the rest handle sound sources and the presentation." },
    result: { ko: "Best Project로 선정됐습니다.", en: "Selected as Best Project." },
  },
  period: "—",
  category: "ml",
  team: { ko: "6인 팀 · 팀장", en: "Team of 6 · Team lead" },
  role: { ko: "팀장, 생성 로직 작성·수정", en: "Team lead; wrote and revised the generation logic" },
  stack: [],
  sections: [
    {
      id: "role",
      title: "My Role & Contribution",
      blocks: [
        {
          type: "p",
          text: {
            ko: "팀원 모두가 바쁜 상황이었기 때문에, AI 도구를 잘 다루는 두 명(본인 포함)이 생성 로직을 전부 작성하고 수정하고, 나머지 팀원이 소리 소스, 발표 자료, 발표를 나눠 맡도록 역할을 나눴습니다.",
            en: "Everyone was busy, so two of us comfortable with AI tools (including me) wrote and revised all the generation logic, while the others split sound sources, slides and the presentation.",
          },
        },
      ],
    },
  ],
};

export const sentimentAnalysis: Project = {
  slug: "multilingual-sentiment",
  title: { ko: "다국어 댓글 감정 분석과 시각화", en: "Multilingual Comment Sentiment Analysis" },
  summary: {
    ko: "API로 댓글을 수집해 같은 형식으로 정리하고, 언어모델 4개를 교차 비교해 감정 분포를 계산한 뒤 시각화했습니다.",
    en: "Collected comments via API, normalized them, cross-checked four language models to compute sentiment distributions, and visualized the results.",
  },
  oneLiner: { ko: "언어모델 4개로 교차 검증한 다국어 감정 분석", en: "Multilingual sentiment, cross-checked by 4 models" },
  glance: {
    problem: { ko: "언어마다 감정 표현이 달라 라벨 기준을 세우기 어려웠습니다.", en: "Sentiment is expressed differently across languages, making labels hard to define." },
    approach: { ko: "모델 4개의 결과를 비교해 튀는 결과는 빼고, 외국어권 팀원에게 유행어를 물어 기준에 넣었습니다.", en: "Compared four models, dropped outliers, and asked native-speaking teammates about slang." },
    result: { ko: "4개 대분류, 16개 세부 카테고리로 시각화했습니다.", en: "Visualized in 4 groups and 16 categories." },
  },
  period: "—",
  category: "ml",
  team: { ko: "팀 프로젝트", en: "Team project" },
  role: { ko: "데이터 수집·전처리, 분석, 시각화", en: "Data collection and preprocessing, analysis, visualization" },
  stack: ["Python", "pandas", "transformers", "matplotlib"],
  sections: [
    {
      id: "implementation",
      title: "Technical Implementation",
      blocks: [
        {
          type: "pipeline",
          steps: [
            { label: { ko: "댓글 수집", en: "Collect" }, detail: "API" },
            { label: { ko: "개인정보 제거, 형식 통일", en: "Anonymize, normalize" } },
            { label: { ko: "언어모델 4개 분류", en: "4-model classification" } },
            { label: { ko: "교차 비교", en: "Cross-check" }, detail: { ko: "한 모델만 튀면 제외, 모두 갈리면 직접 확인", en: "Drop outliers; review full disagreements by hand" } },
            { label: { ko: "시각화", en: "Visualize" }, detail: { ko: "4개 대분류, 16개 세부 카테고리", en: "4 groups, 16 categories" } },
          ],
        },
      ],
    },
    {
      id: "challenges",
      title: "Challenges & Solutions",
      blocks: [
        {
          type: "list",
          items: [
            { ko: "한국어, 영어, 그 외 언어의 감정 표현 차이로 라벨링 기준을 세우기 어려워, 외국어권 팀원에게 자주 쓰이는 유행어를 물어 판단 기준에 넣었습니다.", en: "Sentiment is expressed differently across Korean, English and other languages, so I asked teammates who speak those languages about common slang and added it to the labeling criteria." },
            { ko: "전처리, 모델 선정, 시각화 방식에 의견이 갈리면 각자 베타 버전을 만들어 와 비교하고 좋은 부분을 합쳤습니다.", en: "When we disagreed on preprocessing, model choice or visualization, each of us built a beta version and we merged the best parts." },
          ],
        },
        {
          type: "note",
          text: { ko: "교차 비교로 정확도가 얼마나 달라졌는지는 측정하지 않았습니다.", en: "I did not measure how much cross-checking changed accuracy." },
        },
      ],
    },
  ],
};

export const demandForecast: Project = {
  slug: "menu-demand-forecast",
  title: { ko: "LG Aimers 7기 — 메뉴별 수요 예측", en: "LG Aimers 7 — Menu Demand Forecasting" },
  summary: {
    ko: "리조트 식음업장의 실제 판매 데이터로 메뉴별 일주일 판매량을 예측하는 모델을 만들었습니다.",
    en: "Built models that forecast one week of sales per menu item from a resort's real food-and-beverage sales data.",
  },
  oneLiner: { ko: "메뉴별 일주일 판매량 예측", en: "Weekly sales forecasting per menu item" },
  glance: {
    problem: { ko: "실제 판매 데이터로 메뉴별 수요를 예측해야 했습니다.", en: "Forecast per-item demand from real sales data." },
    approach: { ko: "LSTM, LightGBM, 어텐션 Seq2Seq를 차례로 바꿔 가며 비교했습니다.", en: "Compared LSTM, LightGBM and attention Seq2Seq in turn." },
    result: { ko: "모델마다 잘 잡는 패턴과 놓치는 패턴을 비교했습니다.", en: "Mapped which patterns each model caught and missed." },
  },
  period: "2025.07 – 2025.08",
  category: "ml",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "모델링과 비교 실험", en: "Modeling and comparisons" },
  stack: ["PyTorch", "LightGBM", "pandas"],
  sections: [
    {
      id: "implementation",
      title: "Technical Implementation",
      blocks: [
        {
          type: "p",
          text: {
            ko: "LSTM에서 시작해 LightGBM, 어텐션 기반 Seq2Seq 모델로 바꿔 가며 각 모델이 어떤 패턴을 잘 잡고 못 잡는지 비교했습니다.",
            en: "Moved from LSTM to LightGBM and an attention-based Seq2Seq model, comparing which patterns each one captured and missed.",
          },
        },
      ],
    },
  ],
};

export const runnerthon: Project = {
  slug: "langchain-agent",
  title: { ko: "서강 러너톤 — LangChain 에이전트", en: "Sogang Runnerthon — LangChain Agent" },
  summary: {
    ko: "LangChain으로 에이전트를 설계·구현하고 발표했습니다. 단일 에이전트에서 시작해 여러 에이전트가 의견을 주고받는 구조로 확장했습니다.",
    en: "Designed, built and presented an agent with LangChain, growing from a single agent to several agents exchanging opinions.",
  },
  oneLiner: { ko: "LangChain 단일 에이전트에서 멀티 에이전트로", en: "From one LangChain agent to several" },
  glance: {
    problem: { ko: "에이전트 구조를 직접 설계해 보는 것이 목표였습니다.", en: "The goal was to design an agent structure myself." },
    approach: { ko: "코드 구조를 기획하고, 여러 에이전트가 의견을 주고받는 구조로 확장했습니다.", en: "Planned the code structure and extended it to agents that exchange opinions." },
    result: { ko: "러너톤에서 발표했습니다.", en: "Presented at the Runnerthon." },
  },
  period: "2026.01 – 2026.02",
  category: "agent",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "구조 기획, 구현, 발표", en: "Structure, implementation, presentation" },
  stack: ["Python", "LangChain"],
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "코드프레소가 주관한 서강 러너톤에서 코드 구조 기획부터 실습과 제작까지 진행했습니다.",
            en: "At the Sogang Runnerthon run by Codepresso, I went from planning the code structure through hands-on build.",
          },
        },
      ],
    },
  ],
};
