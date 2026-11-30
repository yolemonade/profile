import type { Project } from "../types";

export const disclosureAgent: Project = {
  slug: "disclosure-agent",
  title: { ko: "공시 분석 AI 에이전트", en: "Financial Disclosure Analysis Agent" },
  summary: {
    ko: "기업 공시를 구조화해 재무 수치 조회와 계산, 공시 원문 근거 분석, 기업·기간 비교에 답하고, 생성된 답변의 수치와 출처를 검증하는 에이전트입니다.",
    en: "An agent that structures corporate disclosures to answer financial lookups, calculations, document questions and cross-company comparisons, then verifies the numbers and sources in each generated answer.",
  },
  oneLiner: { ko: "수치는 코드가, 설명은 LLM이 맡는 공시 질의응답", en: "Disclosure Q&A where code does the math and the LLM explains" },
  glance: {
    problem: { ko: "같은 재무 항목도 기준과 정정 여부에 따라 값이 달라, LLM이 그럴듯하지만 틀린 수치를 답할 수 있었습니다.", en: "The same line item changes with basis and corrections, so an LLM could give a fluent but wrong number." },
    approach: { ko: "질문을 5개 경로로 나누고, 조회·계산·형식은 코드에, 근거 기반 설명만 HyperCLOVA X에 맡긴 뒤 답변의 수치와 출처를 검증했습니다.", en: "Split questions into 5 routes; code handles lookup, math and format, HyperCLOVA X only explains from evidence, and every answer is checked." },
    result: { ko: "고정 평가 60문항에서 오답 0건, 지원 범위 밖 15건은 추측 대신 한계를 밝혔습니다. 회귀 테스트 308개.", en: "0 wrong answers on a fixed 60-question set; 15 out-of-scope questions were declined instead of guessed. 308 regression tests." },
  },
  period: "2026.08 – 2026.09",
  category: "agent",
  team: { ko: "개인", en: "Solo" },
  role: {
    ko: "데이터 전처리부터 질의응답 API, 검증, 테스트, 배포 준비까지 전체",
    en: "Everything from data preprocessing to the QA API, verification, tests and deployment prep",
  },
  stack: ["Python", "SQLite", "HyperCLOVA X HCX-005", "Naver Cloud Platform", "HTTP API"],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "미래에셋증권 AI 페스티벌의 공시 부문에 개인으로 참가해 만든 시스템입니다. 일반적인 문서 검색 챗봇과 달리, 재무 수치의 조회와 계산, 유효한 공시의 선택, 근거 추적, 답변 검증은 프로그램이 처리하고, LLM은 확보된 근거를 바탕으로 자연어 설명과 복합 분석을 쓰는 역할을 맡도록 설계했습니다.",
            en: "Built solo for the disclosure track of the Mirae Asset Securities AI Festival. Unlike a typical document-search chatbot, the program handles financial lookups and calculation, selection of the valid filing, evidence tracking and answer verification. The LLM only writes explanations and multi-part analysis from the evidence the program has already gathered.",
          },
        },
      ],
    },
    {
      id: "problem",
      title: "Background & Problem",
      blocks: [
        {
          type: "p",
          text: {
            ko: "공시는 단순한 텍스트 문서가 아니었습니다. 같은 재무 항목이라도 회계연도, 보고서 종류, 연결·별도 기준에 따라 값이 달라지고, 정정 공시가 나오면 어떤 자료를 써야 하는지도 판단해야 했습니다. 질문에 맞는 자료를 잘못 고르면 이후의 계산과 LLM 답변까지 모두 틀어집니다.",
            en: "Disclosures are not plain text. The same line item can differ by fiscal year, report type and consolidated versus separate basis, and when a correction is filed the system has to decide which version applies. Picking the wrong source breaks every calculation and LLM answer that follows.",
          },
        },
        {
          type: "p",
          text: {
            ko: "또 공시 분석에서는 자연스럽게 쓰인 문장이 곧 올바른 답변이 아니었습니다. 근거에 없는 숫자나 잘못 연결된 기업·기간이 그대로 사용자에게 전달되지 않게 하는 것이 가장 중요했습니다.",
            en: "A fluent sentence is not a correct answer here. The main goal was to keep numbers that are not in the evidence, or a mismatched company or period, from ever reaching the user.",
          },
        },
      ],
    },
    {
      id: "architecture",
      title: "System Architecture",
      blocks: [
        {
          type: "pipeline",
          steps: [
            { label: { ko: "질문 수신", en: "Receive question" } },
            {
              label: { ko: "조건 추출", en: "Extract conditions" },
              detail: { ko: "기업, 회계연도, 지표, 보고서 조건, 분석 의도", en: "Company, fiscal year, metric, report, intent" },
            },
            { label: { ko: "실행 경로 선택", en: "Route" }, detail: { ko: "5개 경로", en: "5 routes" } },
            {
              label: { ko: "조회·계산·근거 수집", en: "Lookup, compute, collect evidence" },
              detail: { ko: "SQLite, 공시 원문, Python Decimal", en: "SQLite, filings, Python Decimal" },
            },
            { label: { ko: "HCX 호출", en: "Call HCX" }, detail: { ko: "필요할 때만", en: "Only when needed" }, tag: "LLM" },
            {
              label: { ko: "답변 검증", en: "Verify answer" },
              detail: { ko: "수치, 기업, 기간, 출처", en: "Numbers, company, period, source" },
            },
            { label: { ko: "응답과 근거 반환", en: "Return answer + evidence" } },
          ],
          caption: {
            ko: "단순 재무 수치 조회는 LLM을 호출하지 않고 처리합니다.",
            en: "Simple numeric lookups are answered without calling the LLM.",
          },
        },
        {
          type: "table",
          head: [
            { ko: "경로", en: "Route" },
            { ko: "처리 대상", en: "Handles" },
            { ko: "방식", en: "Method" },
          ],
          rows: [
            ["`STRUCTURED`", { ko: "재무 수치, 증가율, 비교", en: "Figures, growth, comparisons" }, { ko: "SQLite 조회, Python 계산", en: "SQLite lookup, Python calculation" }],
            ["`EVENT`", { ko: "공시 이벤트와 정정 관계", en: "Disclosure events and corrections" }, { ko: "구조화된 이벤트 데이터 조회", en: "Structured event lookup" }],
            ["`DOCUMENT_DIRECT`", { ko: "특정 공시 문서와 항목", en: "A specific filing and section" }, { ko: "문서 조건 확정 후 원문 구간 조회", en: "Fix document conditions, then read the passage" }],
            ["`GENERAL_DOCUMENT`", { ko: "투자 계획, R&D, 사업 현황", en: "Investment plans, R&D, business status" }, { ko: "여러 문서 구간의 근거 수집과 설명", en: "Gather evidence across passages and explain" }],
            ["`ANALYSIS`", { ko: "기업·기간별 복합 비교", en: "Multi-company, multi-period comparison" }, { ko: "분석 계획 작성, 근거 결합, HCX 종합", en: "Plan, combine evidence, HCX synthesis" }],
          ],
          caption: {
            ko: "새 분석 기능을 넣어도 단순한 질문은 기존 경로에서 처리되도록 경로를 나눴습니다.",
            en: "Routes are separate so new analysis features never change how simple questions are handled.",
          },
        },
      ],
    },
    {
      id: "data",
      title: { ko: "데이터 구조화와 출처 관리", en: "Structuring Data and Tracking Sources" },
      blocks: [
        {
          type: "p",
          text: {
            ko: "공시 원문을 파싱·정규화해 구조화할 수 있는 재무 정보와 이벤트를 SQLite에 저장하고, 원문은 따로 관리했습니다. 수치만 저장하지 않고, 그 수치가 어느 공시의 어느 위치에서 왔는지 함께 남겼습니다.",
            en: "Filings were parsed and normalized; structured financials and events went into SQLite while the original text was kept separately. Every value is stored together with the filing and location it came from.",
          },
        },
        {
          type: "table",
          head: [{ ko: "필드", en: "Field" }, { ko: "역할", en: "Purpose" }],
          rows: [
            ["`corp_code`", { ko: "기업 식별자", en: "Company identifier" }],
            ["`fiscal_year`", { ko: "회계연도", en: "Fiscal year" }],
            ["`scope`", { ko: "연결·별도 구분", en: "Consolidated or separate" }],
            ["`metric`", { ko: "재무 지표", en: "Financial metric" }],
            ["`normalized_value`", { ko: "정규화된 수치", en: "Normalized value" }],
            ["`rcept_no`", { ko: "공시 접수번호", en: "Filing receipt number" }],
            ["`section_path`", { ko: "문서 내부 섹션", en: "Section inside the filing" }],
            ["`source_locator`", { ko: "원본 데이터 위치", en: "Location in the source" }],
          ],
        },
        {
          type: "p",
          text: {
            ko: "정정 공시는 가장 최근에 저장된 파일을 고르는 방식이 아니라 원본과 정정본의 관계와 유효성을 판단해 선택하도록 했습니다. 개발 중 조사 단계 기록 기준으로 약 70개 기업, 896개의 공시 원문 소스를 다뤘습니다.",
            en: "Corrections are resolved by judging validity and the original–correction relationship, not by taking the newest file. At one survey stage during development the data covered about 70 companies and 896 filing sources.",
          },
        },
      ],
    },
    {
      id: "decisions",
      title: "Engineering Decisions",
      blocks: [
        {
          type: "decision",
          items: [
            {
              title: { ko: "LLM을 얼마나 쓸 것인가", en: "How much to use the LLM" },
              before: {
                ko: "서버 비용과 처리 시간을 고려해 HCX 호출을 최대한 줄이는 방향으로 설계했습니다.",
                en: "I first designed to minimize HCX calls because of server cost and latency.",
              },
              observed: {
                ko: "처리 시간, 비용, 실제 응답을 비교해 보니 복합 해석이 필요한 질문에서는 HCX를 쓰는 편이 더 적합했습니다.",
                en: "Comparing latency, cost and actual answers showed HCX was the better fit for questions needing interpretation.",
              },
              after: {
                ko: "확정할 수 있는 조회와 계산은 코드가, 근거를 엮는 설명은 HCX가 맡도록 역할 중심으로 바꿨습니다.",
                en: "Switched to a role-based split: code does deterministic lookups and math, HCX writes the explanation that ties evidence together.",
              },
            },
            {
              title: { ko: "JSON 형식 오류", en: "JSON format failures" },
              before: {
                ko: "답변 내용과 JSON 형식을 모두 HCX에 요청했습니다.",
                en: "HCX was asked for both the answer and the JSON format.",
              },
              observed: {
                ko: "HCX가 내용은 맞게 쓰면서도 형식을 지키지 않고 자연스러운 한국어 문장을 돌려줘 시스템이 오류로 처리했습니다.",
                en: "HCX often wrote the right content but returned plain Korean prose instead of JSON, which the system treated as an error.",
              },
              after: {
                ko: "HCX는 답변 내용만 생성하고, 최종 JSON 응답은 프로그램이 조립하도록 분리했습니다.",
                en: "HCX now generates only the content; the program assembles the final JSON response.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "analysis",
      title: { ko: "복합 분석 (Phase 6B)", en: "Multi-part Analysis (Phase 6B)" },
      blocks: [
        {
          type: "p",
          text: {
            ko: "두 기업의 연도별 매출 조회, 성장률 계산, 설비 투자와 R&D 근거 수집, 비교와 종합 설명을 한 질문에서 처리하도록 확장했습니다. 복합 질문을 그대로 LLM에 넘기지 않고 `AnalysisPlan`으로 만들고, 필요한 작업을 `AnalysisLeg` 단위로 나눴습니다.",
            en: "Extended the system to handle, in one question, revenue lookups for two companies across years, growth calculation, evidence on capex and R&D, then comparison and synthesis. Instead of passing the question to the LLM, it becomes an `AnalysisPlan` split into `AnalysisLeg` units.",
          },
        },
        {
          type: "table",
          head: [{ ko: "근거 객체", en: "Evidence object" }, { ko: "용도", en: "Purpose" }],
          rows: [
            ["`StructuredEvidence`", { ko: "재무 수치 등 구조화된 사실", en: "Structured facts such as figures" }],
            ["`GDEvidence`", { ko: "공시 원문의 정성적 근거", en: "Qualitative evidence from filings" }],
            ["`CalculatedEvidence`", { ko: "계산 결과와 입력값의 관계", en: "Calculated values linked to their inputs" }],
            ["`ComparisonEvidence`", { ko: "기업·기간 간 비교 결과", en: "Comparisons across companies or periods" }],
            ["`AnalysisEvidenceBundle`", { ko: "최종 분석에 쓸 근거 통합", en: "All evidence passed to the final analysis" }],
          ],
        },
        {
          type: "p",
          text: {
            ko: "매출 성장률 같은 값은 HCX가 아니라 Python `Decimal`로 계산하고, 계산된 값과 실제 문서 근거를 함께 HCX에 넘겼습니다. 일부 근거만 확보된 경우에는 항목별로 `SUPPORTED`, `PARTIAL`, `INSUFFICIENT`를 구분해, 확보한 범위까지만 답하고 빠진 항목은 밝히도록 했습니다.",
            en: "Values such as revenue growth are calculated with Python `Decimal`, not by HCX, and passed to HCX alongside the document evidence. When evidence is incomplete, each item is marked `SUPPORTED`, `PARTIAL` or `INSUFFICIENT`; the answer covers what is supported and names what is missing.",
          },
        },
      ],
    },
    {
      id: "verification",
      title: { ko: "답변 검증", en: "Answer Verification" },
      blocks: [
        {
          type: "list",
          items: [
            { ko: "근거에 없는 숫자를 썼는지", en: "Numbers not present in the evidence" },
            { ko: "기업과 수치의 대응 관계", en: "Company-to-number mapping" },
            { ko: "회계연도와 기간, 연결·별도 기준", en: "Fiscal year, period and consolidation basis" },
            { ko: "출처 태그(`[G1]`, `[G2]` 등)와 실제 근거의 일치", en: "Source tags (`[G1]`, `[G2]`, …) match the evidence" },
            { ko: "요청한 분석 항목이 모두 들어갔는지", en: "All requested analysis items are covered" },
          ],
        },
        {
          type: "p",
          text: {
            ko: "정상 분석에서는 HCX를 한 번 호출하고, 검증에 실패하면 근거는 바꾸지 않은 채 한 번 더 생성합니다. 두 번 모두 실패하면 프로그램이 구성한 대체 응답으로 전환합니다. 테스트 기록에는 HCX가 허용되지 않은 계산 값을 써서 첫 답변이 `FAIL(CALCULATED_VALUE)`로 거절되고, 재시도한 답변이 통과한 사례가 있습니다.",
            en: "A normal analysis calls HCX once; on a failed check it regenerates once without changing the evidence, and after a second failure it falls back to a program-built answer. In one test, the first answer was rejected as `FAIL(CALCULATED_VALUE)` for using a value it was not allowed to compute, and the retry passed.",
          },
        },
      ],
    },
    {
      id: "testing",
      title: "Testing & Evaluation",
      blocks: [
        {
          type: "p",
          text: {
            ko: "기능을 추가하거나 구조를 바꿀 때마다 기존 질문이 그대로 동작하는지 확인해야 했습니다. 그래서 고정 평가셋과 회귀 테스트를 만들고, 명령어 하나로 반복 실행할 수 있게 했습니다. 아래는 Phase 6A 평가 단계의 결과입니다.",
            en: "Every feature or structural change had to leave existing questions working, so I built a fixed evaluation set and regression tests that run with a single command. The table shows the Phase 6A evaluation.",
          },
        },
        {
          type: "table",
          head: [{ ko: "항목", en: "Item" }, { ko: "결과", en: "Result" }],
          rows: [
            [{ ko: "고정 평가 질문", en: "Fixed evaluation questions" }, "60"],
            [{ ko: "근거 기반 정답", en: "Evidence-based correct" }, "44"],
            [{ ko: "안전한 부분 응답", en: "Safe partial answer" }, "1"],
            [{ ko: "지원 한계 명시", en: "Stated as out of scope" }, "15"],
            [{ ko: "오답·근거 없는 종합", en: "Wrong or unsupported synthesis" }, "0"],
            [{ ko: "통과한 회귀 테스트", en: "Regression tests passed" }, "308"],
          ],
          caption: {
            ko: "해당 단계의 고정 데이터에 대한 결과이며, 이후 버전이나 임의의 질문에서 같은 정확도를 보장한다는 뜻은 아닙니다.",
            en: "These results are for the fixed data at that stage; they do not guarantee the same accuracy for later versions or arbitrary questions.",
          },
        },
      ],
    },
    {
      id: "deployment",
      title: { ko: "실행 환경과 API", en: "Runtime and API" },
      blocks: [
        {
          type: "table",
          head: [{ ko: "모듈", en: "Module" }, { ko: "역할", en: "Role" }],
          rows: [
            ["`deployment/prepare_runtime.py`", { ko: "실행 데이터와 파일 준비", en: "Prepare runtime data and files" }],
            ["`deployment/preflight.py`", { ko: "데이터 무결성과 실행 가능 상태 검사", en: "Check data integrity and readiness" }],
            ["`deployment/run_runtime.py`", { ko: "서버 실행", en: "Run the server" }],
          ],
        },
        {
          type: "code",
          lang: "http",
          code: "GET /answer?question_id=Q001&question=...\n\n{\n  \"question_id\": \"...\",\n  \"question\": \"...\",\n  \"retrieved_context\": [...],\n  \"think_trace\": [...],\n  \"answer\": \"...\"\n}",
          caption: {
            ko: "`retrieved_context`는 공시 근거, `think_trace`는 검색 경로와 검증 결과 같은 관측 가능한 실행 기록입니다. LLM의 내부 사고 과정이 아닙니다.",
            en: "`retrieved_context` holds the filing evidence; `think_trace` is an observable execution log (routes taken, verification results), not the LLM's internal reasoning.",
          },
        },
        {
          type: "p",
          text: {
            ko: "Preflight 검사를 통과해야 서버가 실행되도록 했고, NCP 서버와 HCX를 연결한 호출과 localhost HTTP 종단 간 테스트까지 진행했습니다.",
            en: "The server only starts after the preflight check passes. I tested calls from the NCP server to HCX and ran end-to-end HTTP tests on localhost.",
          },
        },
      ],
    },
    {
      id: "learnings",
      title: "Learnings & Limitations",
      blocks: [
        {
          type: "list",
          items: [
            {
              ko: "명시적 회계연도, 최대 두 기업, 구조화 재무 지표가 포함된 분석처럼 지원 범위를 정의한 시스템입니다. 모든 금융 질문을 자유롭게 처리하는 범용 에이전트는 아닙니다.",
              en: "The system has a defined scope (explicit fiscal years, at most two companies, analyses that include structured metrics). It is not a general agent for any financial question.",
            },
            {
              ko: "숫자와 출처가 근거와 일치한다고 해서 정성적 해석의 타당성까지 증명되지는 않습니다. 시스템이 검증하는 범위와 의미적 정확성은 구분해야 합니다.",
              en: "Matching numbers and sources does not prove the qualitative interpretation is sound. What the system verifies and semantic correctness are different things.",
            },
            {
              ko: "LLM이 잘하는 일과 프로그램이 확정적으로 처리할 수 있는 일을 나누는 것, 그리고 테스트를 개발 과정 안에 넣는 것이 이 프로젝트에서 가장 크게 남은 기준입니다.",
              en: "The main takeaways: separate what the LLM is good at from what code can do deterministically, and make testing part of the development loop.",
            },
          ],
        },
      ],
    },
  ],
};
