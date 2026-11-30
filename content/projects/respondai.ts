import type { Project } from "../types";

export const respondai: Project = {
  slug: "respondai",
  title: { ko: "RespondAI — 재즈 Call & Response 음악 AI", en: "RespondAI — Jazz Call & Response Music AI" },
  summary: {
    ko: "사용자가 연주하거나 허밍한 멜로디에 재즈 멜로디와 반주로 응답하는 게임입니다. 음악 생성 모델을 직접 설계·학습하고, 생성과 오디오 처리 과정을 게임에 연결했습니다.",
    en: "A game that answers a melody the player plays or hums with a jazz melody and accompaniment. I designed and trained the generation model and connected generation and audio processing to the game.",
  },
  oneLiner: { ko: "내 멜로디에 재즈로 받아치는 음악 AI 게임", en: "A game where AI answers your melody in jazz" },
  glance: {
    problem: { ko: "모델이 새 멜로디 대신 사용자의 입력을 따라 하는 문제가 있었습니다.", en: "The model kept copying the player's input instead of answering it." },
    approach: { ko: "입력, 모델 출력, 후보 선택, 후처리를 나눠 확인해 겹친 원인 세 가지를 찾고, 평가식과 처리 과정, 디코딩을 고쳤습니다.", en: "Checked input, model output, reranking and post-processing separately, found three overlapping causes, and fixed scoring, processing and decoding." },
    result: { ko: "후보들이 서로 다르게 전개되고 새 음과 쉼표가 나타났습니다. 후보 생성은 4.2초에서 약 0.75초로 줄였습니다. Best Project 선정.", en: "Candidates now diverge with new notes and rests; generation went from 4.2 s to about 0.75 s. Selected as Best Project." },
  },
  period: "2026.04 – 2026.06",
  category: "ml",
  team: { ko: "2인 · 수업 프로젝트", en: "Team of 2 · Course project" },
  role: {
    ko: "프론트엔드를 제외한 데이터 수집·전처리, 모델 설계·학습, 생성 알고리즘, 오디오 처리, 백엔드·게임 연동",
    en: "Everything except the front end: data collection and preprocessing, model design and training, generation logic, audio processing, backend and game integration",
  },
  stack: ["Python", "PyTorch", "MIDI", "NumPy", "PESTO", "pYIN", "RunPod", "Hugging Face Spaces", "Git LFS"],
  featured: true,
  sections: [
    {
      id: "overview",
      title: "Project Overview",
      blocks: [
        {
          type: "p",
          text: {
            ko: "재즈 잼 세션처럼 사용자가 한 소절을 부르면 AI가 다음 소절로 받아치는 게임입니다. 수업 2인 프로젝트로 진행했고 Best Project로 선정됐습니다.",
            en: "Like a jazz jam session, the player plays a phrase and the AI answers with the next one. It was a two-person course project and was selected as a Best Project.",
          },
        },
      ],
    },
    {
      id: "role",
      title: "My Role & Contribution",
      blocks: [
        {
          type: "table",
          head: [{ ko: "영역", en: "Area" }, { ko: "담당", en: "Owner" }],
          rows: [
            [{ ko: "데이터 수집, MIDI 전처리, Call/Response 학습 데이터 구성", en: "Data collection, MIDI preprocessing, call/response pairs" }, { ko: "본인", en: "Me" }],
            [{ ko: "모델 설계·구현·학습, 체크포인트 관리", en: "Model design, implementation, training, checkpoints" }, { ko: "본인", en: "Me" }],
            [{ ko: "후보 생성, Reranking, 후처리 등 생성 알고리즘", en: "Candidate generation, reranking, post-processing" }, { ko: "본인", en: "Me" }],
            [{ ko: "오디오 렌더링과 소리 조정", en: "Audio rendering and sound tuning" }, { ko: "본인", en: "Me" }],
            [{ ko: "앱 프론트엔드, 모델 데이터 수신·출력", en: "App front end, receiving and displaying model output" }, { ko: "팀원", en: "Teammate" }],
          ],
        },
      ],
    },
    {
      id: "architecture",
      title: { ko: "생성 파이프라인", en: "Generation Pipeline" },
      blocks: [
        {
          type: "pipeline",
          steps: [
            { label: { ko: "입력", en: "Input" }, detail: { ko: "연주 또는 허밍 → MIDI (음높이, 음 길이, 쉼표 보존)", en: "Playing or humming → MIDI (pitch, duration, rests kept)" } },
            { label: { ko: "후보 생성", en: "Candidates" }, detail: { ko: "Transformer, 온도를 달리한 4개 배치 생성", en: "Transformer, 4 candidates at different temperatures" }, tag: "Model" },
            { label: "Reranking", detail: { ko: "복사, 이전 응답 중복, 재즈 리듬 등 7개 기준", en: "7 criteria incl. copying, repetition, jazz rhythm" } },
            { label: { ko: "반주 조합", en: "Accompaniment" }, detail: { ko: "조성에 맞는 코드·베이스·컴핑 패턴을 규칙 기반으로 조합", en: "Rule-based chords, bass and comping in key" }, tag: "Rule" },
            { label: { ko: "오디오 렌더링", en: "Audio rendering" }, detail: { ko: "NumPy 기반 합성기", en: "NumPy synthesizer" } },
            { label: { ko: "게임 재생", en: "Play in game" } },
          ],
          caption: {
            ko: "멜로디는 모델이, 반주는 규칙이 맡습니다. 모델 구조는 그대로 두고 추론과 생성 과정을 다시 짠 결과입니다.",
            en: "The model writes the melody; rules write the accompaniment. The model architecture stayed the same; the inference and generation pipeline was rebuilt.",
          },
        },
        {
          type: "table",
          head: [{ ko: "모델", en: "Model" }, { ko: "값", en: "Value" }],
          rows: [
            [{ ko: "구조", en: "Architecture" }, { ko: "PyTorch로 직접 구현한 Decoder-only Transformer", en: "Decoder-only Transformer implemented in PyTorch" }],
            [{ ko: "규모", en: "Size" }, "19.1M parameters · 6 layers · 8 heads"],
            [{ ko: "학습", en: "Training" }, "20,000 steps · val loss 0.357"],
            [{ ko: "반주 패턴", en: "Accompaniment patterns" }, { ko: "코드 진행, 베이스, 컴핑 각 10개 조합", en: "10 each of progressions, bass lines and comping" }],
          ],
          caption: { ko: "최종 발표 자료 기준", en: "From the final presentation" },
        },
      ],
    },
    {
      id: "challenge",
      title: { ko: "Challenges: 입력을 따라 하는 모델", en: "Challenges: A Model That Copied the Input" },
      blocks: [
        {
          type: "p",
          text: {
            ko: "처음에는 후보 4개를 만들어 조성, 리듬, 모티프를 기준으로 고르는 Reranking을 넣었습니다. 중간 평가에서 입력 복사율은 0.353에서 0.267로 줄었지만, 팀원과 제가 직접 들어 보면 여전히 비슷한 멜로디가 반복돼 재즈 잼 세션 느낌이 부족했습니다. 마감이 가까워 재학습보다 원인부터 찾기로 했습니다.",
            en: "My first fix generated four candidates and reranked them on key, rhythm and motif. At the midterm the input copy rate fell from 0.353 to 0.267, but when my teammate and I listened, the answers still repeated and did not feel like a jam session. With the deadline close, I chose to find the cause before retraining.",
          },
        },
        {
          type: "table",
          head: [{ ko: "확인한 단계", en: "Stage" }, { ko: "발견한 것", en: "Finding" }, { ko: "수정", en: "Fix" }],
          rows: [
            [
              { ko: "모델 출력", en: "Model output" },
              { ko: "원시 출력부터 입력을 따라 했고, 온도가 다른 후보가 똑같이 나올 만큼 확률이 한쪽에 몰려 있었습니다.", en: "The raw output already copied the input; candidates at different temperatures came out identical." },
              { ko: "일정 길이 이상 입력을 그대로 따라가지 못하게 하는 디코딩 제약(echo-break)", en: "A decoding constraint (echo-break) that stops following the input beyond a set length" },
            ],
            [
              { ko: "입력", en: "Input" },
              { ko: "모든 음을 같은 길이로 저장해 리듬이 평평했습니다.", en: "Every note was stored with the same length, flattening rhythm." },
              { ko: "음 길이와 쉼표를 받는 입력으로 변경", en: "Input now keeps note lengths and rests" },
            ],
            [
              { ko: "후처리", en: "Post-processing" },
              { ko: "모델이 만든 쉼표와 시작 위치를 지우고 있었습니다.", en: "It erased rests and onsets the model produced." },
              { ko: "리듬을 보존하는 후처리", en: "Rhythm-preserving post-processing" },
            ],
            [
              { ko: "후보 평가식", en: "Reranker" },
              { ko: "입력과 비슷할수록 점수를 줘서 복사본이 선택됐습니다(복사본 2.08점, 변형 1.92점).", en: "It rewarded similarity to the input, so copies won (copy 2.08 vs. variation 1.92)." },
              { ko: "적당한 관련성을 목표로 바꾸고 복사·중복 감점, 재즈 리듬 점수 추가(재즈 리듬 기준은 직접 추가)", en: "Target moderate relatedness; add copy and repetition penalties and a jazz-rhythm score (which I added)" },
            ],
          ],
        },
        {
          type: "p",
          text: {
            ko: "수정 후에는 후보들이 앞의 세 음 정도 이후 서로 다른 방향으로 전개됐고, 입력에 없던 음과 쉼표, 싱코페이션이 나타났습니다. 이 과정에서 AI 코딩 도구를 함께 활용했습니다.",
            en: "After the changes, candidates diverged after roughly the first three notes, and new pitches, rests and syncopation appeared. I used AI coding tools during this work.",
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
              title: { ko: "반주를 모델로 만들지 않은 이유", en: "Why the accompaniment is not generated" },
              before: { ko: "멜로디와 반주를 모두 모델로 생성하려 했습니다.", en: "I planned to generate both melody and accompaniment with the model." },
              observed: { ko: "여러 번 주고받는 게임에서는 응답 시간이 늘어나는 것을 감당할 수 없었습니다.", en: "A game with many back-and-forth turns could not afford the extra latency." },
              after: { ko: "멜로디는 모델이, 반주는 조성에 맞는 패턴을 규칙으로 조합하도록 역할을 나눴습니다.", en: "The model writes the melody; rules combine key-appropriate patterns for the accompaniment." },
            },
            {
              title: { ko: "합성기 선택", en: "Choosing a synthesizer" },
              before: { ko: "SoundFont와 FluidSynth를 검토했습니다.", en: "I evaluated SoundFont with FluidSynth." },
              observed: { ko: "두 방식을 재 보니 FluidSynth 쪽이 게임 응답에 쓰기에는 느렸습니다.", en: "Measured side by side, FluidSynth was too slow for in-game responses." },
              after: { ko: "더 빠른 NumPy 기반 합성기를 선택하고, 기계음 같던 피아노 소리는 데이터를 가져와 교체했습니다.", en: "Chose the faster NumPy synthesizer, and replaced the mechanical piano sound using sample data." },
            },
          ],
        },
      ],
    },
    {
      id: "performance",
      title: { ko: "속도와 지연 분석", en: "Speed and Latency" },
      blocks: [
        {
          type: "p",
          text: {
            ko: "후보 4개를 배치로 생성하는 데 4.2초가 걸렸습니다. 원인은 반복 패널티를 루프로 처리하면서 생긴 GPU 동기화였고, 이 부분을 벡터화해 약 0.75초로 줄였습니다. 단일 생성(약 1.2초)보다도 빨라졌습니다.",
            en: "Batch-generating four candidates took 4.2 s. The cause was GPU synchronization from a repetition-penalty loop; vectorizing it brought generation to about 0.75 s, faster than a single generation (about 1.2 s).",
          },
        },
        {
          type: "p",
          text: {
            ko: "게임에서 느껴지는 지연은 약 3초였습니다. 구간별로 시간을 재 보니 백엔드 처리 합계는 0.37초였고, 주원인은 재생을 기다리는 `time.sleep`이었습니다. 대기 시간을 줄이고 오디오 합성을 병렬화하는 방향으로 대응했지만, 대응 후 다시 측정한 기록은 없습니다.",
            en: "Perceived in-game latency was about 3 s. Timing each stage showed the backend took 0.37 s in total; the main cause was a `time.sleep` waiting for playback. I shortened the wait and parallelized audio synthesis, but did not re-measure afterwards.",
          },
        },
      ],
    },
    {
      id: "collaboration",
      title: { ko: "협업", en: "Collaboration" },
      blocks: [
        {
          type: "list",
          items: [
            {
              ko: "모델 학습을 기다리는 동안 팀원이 맡은 앱을 여러 입력으로 테스트해, 16박자 안에 음이 4개 이상 들어가지 않는 오류, 허밍이 인식되지 않아 출력이 이상해지는 오류 등을 찾아 전달했습니다.",
              en: "While models trained, I tested my teammate's app with varied inputs and reported bugs, such as no more than four notes fitting into 16 beats and humming not being recognized.",
            },
            {
              ko: "서로 다른 컴퓨터에서 개발하며 의존성 차이로 실행 결과가 달라지는 문제가 있어, 실행 조건과 의존성을 미리 맞추고 README에 정리했습니다.",
              en: "Because our machines had different dependencies, we agreed on run conditions up front and documented them in the README.",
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
          type: "list",
          items: [
            { ko: "모델이 왜 입력 쪽으로 치우쳤는지는 검증하거나 재학습으로 확인하지 못했습니다.", en: "I did not verify, or retrain to test, why the model leaned toward the input." },
            {
              ko: "0.267은 중간 평가 단계의 수치입니다. 이후 수정은 같은 기준으로 다시 수치화하지 못했고, 여러 수정을 한 번에 넣어 각각의 효과도 나누지 못했습니다. 지금은 하나씩 바꾸고 기록하려고 합니다.",
              en: "0.267 is a midterm figure. Later changes were not re-measured on the same metric, and because several changes went in at once their individual effects are unknown. I now change one thing at a time and record it.",
            },
            {
              ko: "수치가 좋아져도 실제로 들었을 때의 결과를 다시 확인해야 한다는 것, 그리고 문제를 한 가지 원인으로 단정하지 않고 단계별로 나눠 보는 것이 남은 기준입니다.",
              en: "Lessons kept: check what the result actually sounds like even when the metric improves, and split a problem into stages instead of assuming one cause.",
            },
          ],
        },
      ],
    },
  ],
};
