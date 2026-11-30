/**
 * 콘텐츠 타입 정의.
 * 화면 로직(components, app)과 내용(content)을 분리하기 위해
 * 모든 페이지는 이 타입의 데이터만 읽어서 렌더링합니다.
 */

/** 한국어/영어 문자열. 문자열 하나만 쓰면 두 언어에 같은 값이 쓰입니다. */
export type Loc = string | { ko: string; en: string };

/** 프로젝트 분야. 분야마다 globals.css의 상징색 토큰(--tone-*)이 연결됩니다. */
export type CategoryKey = "agent" | "ml" | "swe" | "personal";

/** 상징색 톤. 프로젝트 분야 4개 + 페이지 단위 2개(활동·수상, 소개·경력) */
export type Tone = CategoryKey | "activities" | "about";

/** 상세 페이지 본문을 이루는 블록. 새 블록 종류는 components/blocks에 추가합니다. */
export type Block =
  | { type: "p"; text: Loc }
  | { type: "list"; items: Loc[]; ordered?: boolean }
  | { type: "table"; head: Loc[]; rows: Loc[][]; caption?: Loc }
  | { type: "code"; lang: string; code: string; caption?: Loc }
  | {
      /** 처리 흐름, 데이터 파이프라인, 시스템 구조 */
      type: "pipeline";
      steps: { label: Loc; detail?: Loc; tag?: Loc }[];
      caption?: Loc;
    }
  | {
      /** 판단이 바뀐 과정: 처음 생각 → 관찰 → 바꾼 방식 */
      type: "decision";
      items: { title: Loc; before: Loc; observed: Loc; after: Loc }[];
    }
  | {
      type: "figure";
      src: string;
      alt: Loc;
      width: number;
      height: number;
      caption?: Loc;
    }
  | { type: "embed"; src: string; title: string; height?: number; caption?: Loc }
  | { type: "note"; text: Loc };

export type Section = {
  id: string;
  title: Loc;
  blocks: Block[];
};

export type ProjectLink = { label: Loc; href: string };

export type Project = {
  slug: string;
  title: Loc;
  summary: Loc;
  /** 카드에 쓰는 한 줄 설명 */
  oneLiner: Loc;
  /** 상세 페이지 맨 위 요약: 문제, 한 일, 결과를 각각 한두 문장으로 */
  glance: { problem: Loc; approach: Loc; result: Loc };
  period: Loc;
  category: CategoryKey;
  team: Loc;
  role: Loc;
  stack: string[];
  /** 메인 화면 Selected Projects에 노출 */
  featured?: boolean;
  /** 카드 상단에 보여 줄 처리 흐름. 없으면 본문의 첫 pipeline 블록에서 가져옵니다. */
  cover?: Loc[];
  /** 카드 대표 이미지. 있으면 cover 대신 표시합니다. */
  image?: { src: string; alt: Loc; width: number; height: number };
  links?: ProjectLink[];
  sections: Section[];
};

export type TimelineItem = {
  period: string;
  title: Loc;
  org?: Loc;
  detail?: Loc;
  /** 연결된 프로젝트 slug */
  project?: string;
};
