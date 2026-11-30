import type { Project } from "../types";

export const exaoneQuantization: Project = {
  slug: "exaone-quantization",
  title: { ko: "LG Aimers 8기 — EXAONE 4.0 경량화", en: "LG Aimers 8 — EXAONE 4.0 Quantization" },
  summary: {
    ko: "제한된 GPU에서 EXAONE 4.0 1.2B 모델의 크기를 줄이면서 응답 품질과 추론 속도를 함께 고려하는 양자화 전략을 비교했습니다.",
    en: "Compared quantization strategies for EXAONE 4.0 1.2B on a limited GPU, balancing model size, answer quality and inference speed.",
  },
  oneLiner: { ko: "EXAONE 4.0 1.2B 양자화 전략 비교", en: "Comparing quantization strategies for EXAONE 4.0 1.2B" },
  glance: {
    problem: { ko: "모델을 줄이면서 품질과 속도를 함께 지켜야 했고, 방식마다 실제 GPU에서 동작하는지도 달랐습니다.", en: "Shrink the model while keeping quality and speed, on a GPU where not every method actually ran." },
    approach: { ko: "GPTQ, FP8 등 5가지 방식과 캘리브레이션 데이터 구성을 바꿔 가며 로컬과 서버 평가를 비교했습니다.", en: "Compared five methods (GPTQ, FP8, …) and calibration mixes across local and server evaluation." },
    result: { ko: "로컬 점수가 오른 구성이 서버에서는 떨어지는 것을 보고, 속도 수치가 처리량이었다는 오류도 찾아 측정 기준부터 다시 세웠습니다.", en: "A config that improved locally dropped on the server, and a speed figure turned out to be throughput — so I reset how I measure." },
  },
  period: "2026.01 – 2026.02",
  category: "ml",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "실험 설계, 양자화, 캘리브레이션 데이터 구성, 평가 전체", en: "Experiment design, quantization, calibration data and evaluation" },
  stack: ["Python", "vLLM", "llmcompressor", "GPTQ", "FP8", "NVIDIA L4", "RunPod", "Linux"],
  featured: true,
  cover: ["W8A8 GPTQ", "W4A16 GPTQ", "W8A16", "FP8 Dynamic", "FP8 Static"],
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "LG AI연구원의 EXAONE 4.0 1.2B 모델을 경량화하는 과제에 개인으로 참가했습니다. 저장 용량을 줄이는 것뿐 아니라, 실제 GPU와 추론 엔진에서 정상적으로 실행되는지와 평가 결과가 어떻게 달라지는지를 함께 확인해야 했습니다.",
            en: "A solo entry to the LG AI Research challenge of compressing EXAONE 4.0 1.2B. Beyond shrinking the model, I had to confirm it actually ran on the target GPU and inference engine and see how evaluation results changed.",
          },
        },
        {
          type: "table",
          head: [{ ko: "환경", en: "Environment" }, { ko: "내용", en: "Details" }],
          rows: [
            ["GPU", "NVIDIA L4 24GB (Ada, SM 8.9)"],
            [{ ko: "실행 환경", en: "Runtime" }, "Linux, RunPod, Python 3.11"],
            [{ ko: "추론·경량화", en: "Inference & compression" }, "vLLM 0.14.1, llmcompressor"],
          ],
        },
      ],
    },
    {
      id: "implementation",
      title: "Technical Implementation",
      blocks: [
        {
          type: "list",
          items: [
            { ko: "**양자화 방식 비교:** W8A8 GPTQ, W4A16 GPTQ, W8A16, FP8 Dynamic·Static", en: "**Methods compared:** W8A8 GPTQ, W4A16 GPTQ, W8A16, FP8 Dynamic and Static" },
            {
              ko: "**캘리브레이션 데이터:** GSM8K와 MANTA-1M을 바탕으로 한국어, 영어, 수학, 코드 데이터 비율을 바꿔 가며 여러 버전 생성. 샘플 수뿐 아니라 토큰 길이가 활성값 통계에 주는 영향도 검토",
              en: "**Calibration data:** several versions built from GSM8K and MANTA-1M with different Korean, English, math and code ratios; also considered how token length affects activation statistics, not only sample count",
            },
            {
              ko: "**실행 가능성 확인:** 방식마다 실제 GPU와 vLLM에서 동작하는지 확인하고, 정상 적용되지 않은 방식은 라이브러리 호환성, 데이터 타입, 커널 경로를 검토해 시도한 것과 성공한 것을 나눠 기록",
              en: "**Runnability:** checked each method on the real GPU and vLLM; for methods that failed, reviewed library compatibility, dtypes and kernel paths, and logged attempts separately from successes",
            },
          ],
        },
      ],
    },
    {
      id: "results",
      title: "Testing & Evaluation",
      blocks: [
        {
          type: "table",
          head: [
            { ko: "실험", en: "Run" },
            { ko: "로컬 GSM8K", en: "Local GSM8K" },
            { ko: "서버 종합 점수", en: "Server score" },
          ],
          rows: [
            [{ ko: "W8A8 초기 구성", en: "W8A8 initial" }, "≈81%", "0.6130"],
            [{ ko: "W8A8 v2 — 데이터 구성 다양화", en: "W8A8 v2 — more varied data" }, "≈84%", "0.5068"],
            [{ ko: "W8A8 v3 — 한국어 비중 조정", en: "W8A8 v3 — Korean ratio adjusted" }, "≈81%", "0.4910"],
            ["W4A16", "≈80%", "0.4546"],
          ],
          caption: {
            ko: "서버에는 총 6회 제출했습니다. 서버 점수에는 품질과 속도가 함께 반영돼 로컬 GSM8K와는 다른 지표입니다.",
            en: "Six server submissions in total. The server score combines quality and speed, so it is a different metric from local GSM8K.",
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
              title: { ko: "로컬 평가와 서버 평가의 불일치", en: "Local vs. server evaluation" },
              before: { ko: "로컬 평가에서 좋은 결과가 나온 구성이 서버에서도 유리할 것으로 예상했습니다.", en: "I expected the configuration that scored best locally to win on the server too." },
              observed: { ko: "캘리브레이션 데이터를 다양하게 바꾼 v2는 로컬 GSM8K가 올랐지만 서버 점수는 0.6130에서 0.5068로 떨어졌습니다.", en: "v2 improved local GSM8K, but the server score fell from 0.6130 to 0.5068." },
              after: {
                ko: "직접 만든 테스트에 맞추면 전체를 잘못 판단할 수 있다고 보고, 평가 데이터 구성과 실행 조건을 함께 검토했습니다. 공개되지 않은 서버 평가 구성까지 원인을 단정하지는 않았습니다.",
                en: "Tuning to my own test can mislead, so I reviewed evaluation data and run conditions together. I did not claim a cause inside the unpublished server evaluation.",
              },
            },
            {
              title: { ko: "추론 속도 수치의 의미", en: "What the speed number meant" },
              before: { ko: "약 0.55ms/token을 토큰당 지연 시간으로 기록했습니다.", en: "I recorded about 0.55 ms/token as per-token latency." },
              observed: { ko: "측정 코드를 다시 보니 배치 전체 경과 시간을 생성 토큰 수로 나눈 처리량 기반 값이었습니다.", en: "Re-reading the code showed it was batch elapsed time divided by total tokens — a throughput figure." },
              after: { ko: "개별 요청 지연, 배치 처리량, 첫 토큰 시간을 구분하고, 수치를 비교하기 전에 측정 조건부터 확인하도록 기록을 고쳤습니다.", en: "Separated per-request latency, batch throughput and time to first token, and now check measurement conditions before comparing numbers." },
            },
          ],
        },
      ],
    },
    {
      id: "compatibility",
      title: { ko: "적용하지 못한 기술과 정정한 이해", en: "What Did Not Work, and What I Corrected" },
      blocks: [
        {
          type: "list",
          items: [
            {
              ko: "**AWQ:** 당시 라이브러리·모델·실행 환경의 호환성 문제로 정상 실험을 하지 못했습니다. EXAONE 계열 전체가 AWQ를 지원하지 않는다는 뜻은 아닙니다.",
              en: "**AWQ:** could not run properly due to library, model and environment compatibility at the time. That does not mean the EXAONE family cannot use AWQ.",
            },
            {
              ko: "**2:4 구조적 희소성:** 하드웨어 지원 범위를 잘못 이해했던 부분을 바로잡았습니다. 하드웨어가 지원해도 데이터 타입, 양자화 형식, 커널 경로에 따라 실제 가속은 달라질 수 있습니다.",
              en: "**2:4 structured sparsity:** corrected my earlier misunderstanding of hardware support. Even with hardware support, actual speedup depends on dtype, quantization format and kernel path.",
            },
            {
              ko: "**모델 구조:** EXAONE 4.0을 일반 Llama와 같은 구조로 설명했던 부분을 QK-Reorder-Norm 등을 확인해 고쳤습니다.",
              en: "**Architecture:** I had described EXAONE 4.0 as identical to Llama; after checking details such as QK-Reorder-Norm I corrected that.",
            },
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
            ko: "더 작은 모델이나 더 좋은 로컬 점수가 더 좋은 종합 결과로 이어지지는 않았습니다. 이 프로젝트 이후로는 실험 기록에 실제로 관찰한 것과 추정한 원인을 나눠 적고, 고칠 때 보는 데이터와 확인하는 데이터를 나누려고 합니다. 양자화 후 추가 학습이나 지식 증류는 검토만 했고 수행하지는 않았습니다.",
            en: "A smaller model or a better local score did not lead to a better overall result. Since then I separate observations from guessed causes in my notes, and keep the data I tune on apart from the data I check with. Post-quantization fine-tuning and distillation were considered but not done.",
          },
        },
      ],
    },
  ],
};
