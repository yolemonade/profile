import type { Project } from "../types";

export const bureau: Project = {
  slug: "bureau-of-unreturned-nights",
  title: { ko: "미반납 밤 관리국 — 사건 03:17", en: "The Bureau of Unreturned Nights — Case 03:17" },
  summary: {
    ko: "반납되지 못한 밤이 쌓인 폐업 편의점을 관리국 조사관이 공식 절차로 처리하는 1인칭 조사 게임입니다. 단일 HTML 파일에서 Three.js로 동작합니다.",
    en: "A first-person investigation game in which a bureau investigator processes a closed convenience store full of unreturned nights through official procedure. Runs from a single HTML file with Three.js.",
  },
  oneLiner: { ko: "괴담을 공식 절차로 처리하는 1인칭 조사 게임", en: "A first-person game about filing a haunting" },
  glance: {
    problem: { ko: "무서운 장소를 탐험하는 게임이 아니라, 괴담 하나를 관청 절차로 처리하는 경험을 만들고 싶었습니다.", en: "Not exploring a scary place, but processing a haunting through bureaucratic procedure." },
    approach: { ko: "증거 등록, 규칙 추출, 기억 재구성의 7단계 루프와 4개 구역을 설계하고, 화살표 대신 조명과 장치로 안내했습니다.", en: "Designed a 7-step loop and 4 zones, guiding the player with light and devices instead of arrows." },
    result: { ko: "단일 HTML 파일, Three.js, 외부 에셋 없이 브라우저에서 바로 플레이됩니다. 한영 전환 지원.", en: "Plays in the browser from one HTML file with Three.js and no external assets. Korean and English." },
  },
  period: "—",
  category: "personal",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "기획, 레벨·시스템 설계, 구현, UI", en: "Concept, level and systems design, implementation, UI" },
  stack: ["HTML", "JavaScript", "Three.js r128", "Canvas", "WebAudio", "CSS"],
  featured: true,
  links: [{ label: { ko: "전체 화면으로 플레이", en: "Play full screen" }, href: "https://yolemonade.github.io/bureau-of-unreturned-nights/" }],
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "아침이 오면 사람들은 밤을 반납합니다. 너무 아프거나 끝맺지 못한 밤은 주인에게서 떨어져 나와 도시의 빈 장소에 쌓이고, 플레이어는 이 밤을 처리하는 관리국 조사관입니다. 현장은 수년 전 폐업한 편의점으로, 매일 밤 03:17에 불이 켜지고 밖에는 늘 비가 오며 이름 없는 손님이 매일 같은 도시락을 삽니다.",
            en: "When morning comes, people return their nights. Nights too painful or unfinished break away and pile up in empty places in the city; the player is the bureau investigator who processes them. The site is a convenience store closed years ago, where the lights come on at 03:17, it always rains, and a nameless customer buys the same lunchbox every night.",
          },
        },
        {
          type: "p",
          text: {
            ko: "핵심 문장은 \"괴담은 발생하지 않습니다. 접수될 뿐입니다.\"입니다. 무서운 장소를 탐험하는 게임이 아니라 괴담 하나를 공식 절차로 처리하는 게임으로 설계했습니다.",
            en: "The core line is \"Hauntings do not occur. They are filed.\" It is designed not as exploring a scary place, but as processing one haunting through procedure.",
          },
        },
        {
          type: "embed",
          src: "https://yolemonade.github.io/bureau-of-unreturned-nights/",
          title: "The Bureau of Unreturned Nights — Case 03:17",
          height: 560,
          caption: {
            ko: "클릭하면 포인터가 잠기고 WASD로 이동, E로 조사합니다. Esc로 포인터를 풉니다. 데스크톱 브라우저를 권장합니다.",
            en: "Click to lock the pointer, move with WASD, investigate with E, press Esc to release. Desktop browser recommended.",
          },
        },
      ],
    },
    {
      id: "design",
      title: { ko: "게임 구조", en: "Game Structure" },
      blocks: [
        {
          type: "pipeline",
          steps: [
            { label: { ko: "사건 접수", en: "Case filed" } },
            { label: { ko: "현장 진입", en: "Enter site" } },
            { label: { ko: "증거 등록", en: "Register evidence" } },
            { label: { ko: "규칙 추출", en: "Extract rules" } },
            { label: { ko: "기억 재구성", en: "Reconstruct memory" } },
            { label: { ko: "최종 처리", en: "Final disposition" } },
            { label: { ko: "종결 보고", en: "Closing report" } },
          ],
          caption: {
            ko: "HUD의 절차 표시가 이 7단계를 그대로 따라갑니다. 목표 문구도 관청 말투로 씁니다.",
            en: "The HUD's procedure indicator follows these seven steps, and objectives are written in bureaucratic language.",
          },
        },
        {
          type: "table",
          head: [{ ko: "구역", en: "Zone" }, { ko: "역할", en: "Role" }, { ko: "던지는 질문", en: "Question it asks" }],
          rows: [
            [{ ko: "01 본 매장", en: "01 Sales floor" }, { ko: "불가능한 현장 증거", en: "Impossible evidence" }, { ko: "이곳은 무엇이 잘못됐는가?", en: "What is wrong here?" }],
            [{ ko: "02 직원실", en: "02 Staff room" }, { ko: "개인 잔류물, 보내지 못한 메시지", en: "Personal residue, an unsent message" }, { ko: "누가 메시지를 보내지 못했는가?", en: "Who never sent the message?" }],
            [{ ko: "03 작업용 복도", en: "03 Service corridor" }, { ko: "개인 기억이 사건 서류로 바뀌는 곳", en: "Where memory becomes case paperwork" }, { ko: "이 밤은 왜 끝나지 않았는가?", en: "Why did this night never end?" }],
            [{ ko: "04 기록소 문턱", en: "04 Archive threshold" }, { ko: "공식 처리와 결과 배정", en: "Official processing and outcome" }, { ko: "관리국은 끝나지 않은 밤을 어떻게 하는가?", en: "What does the bureau do with an unfinished night?" }],
          ],
          caption: {
            ko: "공개 매장에서 사적 공간, 운영 공간, 공식 처리 구역으로 들어갈수록 개인의 밤이 사건 파일로 바뀝니다. 각 문은 증거 수나 재구성 같은 조건으로 열립니다.",
            en: "Moving from public floor to private, operational and official spaces, a personal night turns into a case file. Doors open on conditions such as evidence count or reconstruction.",
          },
        },
        {
          type: "list",
          items: [
            {
              ko: "**증거 등록:** 모든 증거는 사건 기록 양식으로 남고, 진행 단계에 따라 초기·중기·후기 설명이 갱신됩니다.",
              en: "**Evidence:** every item is logged in a case-record format; descriptions update across early, mid and late stages.",
            },
            {
              ko: "**규칙 추출과 검증:** 증거가 쌓이면 괴담의 규칙 6개가 추출되고, 각각 직접 시험해 볼 수 있습니다. 현장은 모든 시험을 통과하는데, 그것이 불안의 원천입니다.",
              en: "**Rules:** six rules of the haunting are extracted as evidence builds, and each can be tested. The site passes every test, which is what makes it unsettling.",
            },
            {
              ko: "**기억 재구성:** 잔류 문장 조각 8개 중 6개를 모으면 보내지 못한 메시지를 재구성할 수 있습니다.",
              en: "**Memory:** collecting 6 of 8 residual fragments reconstructs the unsent message.",
            },
            {
              ko: "**잔류 주체 03:17-A:** 처음엔 2~4초 비치는 노이즈 덩어리였다가 점점 윤곽과 도시락을 든 손이 선명해지지만 얼굴은 끝까지 보이지 않습니다. 알수록 안전해지는 게 아니라 슬퍼지도록 설계했습니다.",
              en: "**Subject 03:17-A:** starts as a 2–4 second noise mass and gradually gains an outline and hands holding a lunchbox, but never a face. Understanding it is meant to make you sadder, not safer.",
            },
            { ko: "**엔딩 3종:** 반납, 보존, 기록소 이관. 모두 종결 보고서 형식으로 끝납니다.", en: "**Three endings:** Return, Preserve, Transfer to Archive — each ends as a closing report." },
          ],
        },
        {
          type: "code",
          lang: "text",
          code: "[REC-0317-04] / 유형: CCTV 모순 / 위치 / 신뢰도 / 비고",
          caption: { ko: "증거 기록 양식", en: "Evidence record format" },
        },
      ],
    },
    {
      id: "ui",
      title: { ko: "UI와 안내 설계", en: "UI and Guidance" },
      blocks: [
        {
          type: "list",
          items: [
            { ko: "**색상 언어:** 청록은 현장 단서, 호박색은 기억과 개인 잔류, 붉은색은 이상 현상, 연녹색은 관리국 장치", en: "**Color language:** teal for site clues, amber for memory and personal residue, red for anomalies, pale green for bureau devices" },
            { ko: "**디제틱 안내:** 화살표나 미니맵 대신 바닥 빛, 증거물의 은은한 반짝임, 문 상태등, 목표가 바뀐 지형지물만 7초간 맥동", en: "**Diegetic guidance:** instead of arrows or a minimap — floor light pools, a faint glint on evidence, door status lights, and only the relevant landmark pulsing for 7 seconds when the objective changes" },
            { ko: "**알림 큐:** 토스트 최대 2개, 중복 억제, 목표 알림끼리는 교체, 주요 오버레이가 열려 있으면 대기", en: "**Notification queue:** at most two toasts, duplicates suppressed, objective toasts replace each other, and toasts wait while a major overlay is open" },
            { ko: "**힌트 패널과 현장 모형:** 화면에는 짧게, 긴 내용은 중앙 패널로. 등각 투영 3D 모형으로 구역 연결과 현재 위치, 봉인 상태를 표시", en: "**Hint panel and site model:** short text on screen, full text in a central panel; an isometric 3D model shows zone links, current position and seal states" },
            { ko: "**조작 판정:** 작은 물체에는 보이지 않는 확대 히트박스를 붙여 정밀 조준 없이도 조사 가능(기본 2.8m, 문 3.2m)", en: "**Interaction:** small objects get invisible enlarged hitboxes so precise aiming isn't needed (2.8 m default, 3.2 m for doors)" },
          ],
        },
      ],
    },
    {
      id: "tech",
      title: "Technical Implementation",
      blocks: [
        {
          type: "list",
          items: [
            { ko: "단일 HTML 파일, Three.js r128(CDN), 외부 에셋 없음", en: "One HTML file, Three.js r128 from a CDN, no external assets" },
            { ko: "모든 텍스처를 캔버스로 절차 생성하고, 저해상도 렌더 타깃과 최근접 필터링으로 PSX 질감 구현", en: "All textures generated procedurally on canvas; a low-resolution render target and nearest-neighbor filtering give the PSX look" },
            { ko: "VHS·CCTV 오버레이는 CSS, 빗소리는 WebAudio로 생성", en: "VHS/CCTV overlay in CSS; rain synthesized with WebAudio" },
            { ko: "포인터 락 1인칭 이동, 축 분리 AABB 충돌, 구역별 충돌 경계와 스폰 지점", en: "Pointer-lock first-person movement, per-axis AABB collision, per-zone bounds and spawn points" },
            { ko: "문자열 테이블 기반 한영 전환, 진행 중에도 즉시 갱신", en: "Korean/English switch from string tables, updating live mid-game" },
            { ko: "WebGL 안정성: 노이즈 텍스처는 한 번만 만들고 UV 오프셋으로만 움직이며, 매 프레임 텍스처를 다시 만들지 않고, 컨텍스트 손실에 대응", en: "WebGL stability: noise textures are created once and animated only by UV offset, never regenerated per frame, with context-loss handling" },
          ],
        },
      ],
    },
    {
      id: "process",
      title: { ko: "개발 과정", en: "Development Process" },
      blocks: [
        {
          type: "table",
          head: [{ ko: "단계", en: "Stage" }, { ko: "내용", en: "What changed" }],
          rows: [
            [{ ko: "초기", en: "Early" }, { ko: "CSS 2.5D 장면 → Three.js PSX 로우폴리 → 3막 스토리와 재구성 → 자유 시점 → WASD 1인칭 이동", en: "CSS 2.5D scene → Three.js PSX low-poly → three-act story and reconstruction → free camera → WASD first-person" }],
            [{ ko: "분기", en: "Branch" }, { ko: "Unity C# 패키지(스크립트 31개와 설정 가이드)를 만들었다가 보류하고 HTML로 복귀", en: "Built a Unity C# package (31 scripts plus setup guide), then shelved it and returned to HTML" }],
            [{ ko: "확장", en: "Expansion" }, { ko: "3구역 맵과 문 진행 → 가독성 패스(색상 언어, 표지, 상태 배지) → 관리국 정체성 패스(절차, 기록 양식, 규칙, 문서)", en: "Three-zone map and door progression → readability pass (color language, signage, status badges) → bureau identity pass (procedure, record forms, rules, documents)" }],
            [{ ko: "정제", en: "Refinement" }, { ko: "알림 큐와 한영 전환 → 직원실 장 → 규칙 검증 → 힌트 패널과 잔류 주체 가독성 단계", en: "Notification queue and KR/EN → staff-room chapter → rule testing → hint panel and staged visibility of the subject" }],
            ["v4", { ko: "a: 로컬라이제이션, 컴팩트 HUD, 진행 체인 수리 / b: 잔류 주체 간헐화 / c: 작업용 복도와 3D 현장 모형 / d: 히트박스와 HUD 겹침 수리", en: "a: localization, compact HUD, progression fixes / b: intermittent subject / c: service corridor and 3D site model / d: hitbox and HUD overlap fixes" }],
          ],
        },
        {
          type: "p",
          text: {
            ko: "매번 처음부터 다시 쓰지 않고, 직전 버전 위에 정확한 문자열 일치 패치를 얹은 뒤 문법 검사를 거쳐 새 파일명으로 저장했습니다. 덕분에 언제든 이전 버전으로 돌아갈 수 있습니다. Unity로 옮기려던 작업은 보류했지만, 각 시스템이 Unity의 어떤 Manager나 ScriptableObject에 대응하는지 코드 주석으로 남겨 이식의 출발점으로 쓸 수 있게 했습니다.",
            en: "Instead of rewriting from scratch, each version applied exact-match patches on top of the previous one, passed a syntax check and was saved under a new name, so any earlier version can be restored. The Unity port is on hold, but code comments map each system to a Unity Manager or ScriptableObject as a starting point.",
          },
        },
      ],
    },
    {
      id: "limitations",
      title: "Learnings & Limitations",
      blocks: [
        {
          type: "list",
          items: [
            { ko: "증거물의 중기·후기 설명은 아직 영어로만 작성돼 있습니다.", en: "Mid- and late-stage evidence descriptions exist only in English so far." },
            { ko: "작업용 복도는 서술 중심 공간이라 자체 진행 조건이 가볍습니다.", en: "The service corridor is mainly narrative, with only light progression conditions." },
            { ko: "공포를 괴이 자체보다 관료제의 차분한 문체에서 만들고, 안내를 하되 게임처럼 보이지 않게 하는 것이 설계에서 가장 신경 쓴 부분입니다.", en: "The main design goals were making the bureaucracy's calm voice the source of dread, and guiding the player without it feeling like a game UI." },
          ],
        },
      ],
    },
  ],
};
