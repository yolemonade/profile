import type { Project } from "../types";

export const systemsProgramming: Project = {
  slug: "systems-programming",
  title: { ko: "시스템 프로그래밍 — Shell과 동시성 주식 서버", en: "Systems Programming — Shell and Concurrent Stock Server" },
  summary: {
    ko: "Linux 환경에서 C로 자료구조 라이브러리, Unix Shell, 동시성 주식 거래 서버를 구현했습니다. 서버는 같은 기능을 이벤트 루프와 스레드 풀 두 구조로 만들어 비교했습니다.",
    en: "C on Linux: a data-structure library, a Unix shell, and a concurrent stock-trading server built twice — as an event loop and as a thread pool — and compared.",
  },
  oneLiner: { ko: "C로 만든 Shell과 두 구조의 동시성 서버", en: "A shell and a server built two ways, in C" },
  glance: {
    problem: { ko: "프로세스, 시그널, 동시성을 직접 구현하며 동작을 확인해야 했습니다.", en: "Implement processes, signals and concurrency by hand and see how they behave." },
    approach: { ko: "Shell의 Race Condition을 시그널 차단 순서로 고치고, 같은 서버를 이벤트 루프와 스레드 풀로 만들어 비교했습니다.", en: "Fixed a shell race via signal-blocking order; built the same server as an event loop and a thread pool." },
    result: { ko: "두 구조의 처리율 차이는 예상보다 작았고, 원인은 측정과 추정을 나눠 정리했습니다.", en: "The throughput gap was smaller than expected; I recorded measurements and hypotheses separately." },
  },
  period: { ko: "수업 과제", en: "Coursework" },
  category: "swe",
  team: { ko: "개인", en: "Solo" },
  role: { ko: "구현과 성능 측정 전체", en: "Implementation and measurement" },
  stack: ["C", "Linux", "pthread", "select", "Semaphore", "Signals"],
  featured: true,
  cover: ["MyShell", { ko: "select 이벤트 루프", en: "select event loop" }, { ko: "스레드 풀", en: "Thread pool" }],
  sections: [
    {
      id: "mylib",
      title: "MyLib",
      blocks: [
        {
          type: "p",
          text: {
            ko: "List, Hash Table, Bitmap 자료구조와 이를 조작하는 명령어 파서를 구현했습니다.",
            en: "Implemented List, Hash Table and Bitmap structures with a command parser that manipulates them.",
          },
        },
      ],
    },
    {
      id: "myshell",
      title: "MyShell",
      blocks: [
        {
          type: "p",
          text: {
            ko: "명령어 토큰화와 Built-in 명령어부터 시작해 `pipe`와 `dup2`를 이용한 파이프라인, 백그라운드 실행, `jobs`·`bg`·`fg`·`kill`을 통한 Job Control까지 구현했습니다.",
            en: "Built up from tokenization and built-ins to pipelines with `pipe` and `dup2`, background execution, and job control via `jobs`, `bg`, `fg` and `kill`.",
          },
        },
        {
          type: "p",
          text: {
            ko: "마지막 단계에서는 `fork`와 `SIGCHLD` 처리 사이에서 생길 수 있는 Race Condition, Foreground Job을 기다리는 중 발생하는 Hang, 종료된 Job의 상태가 올바르게 유지되지 않는 문제를 다뤘습니다. 시그널을 차단하는 순서와 Foreground Job의 대기 방식을 고치면서, 운영체제 수업에서 배운 프로세스와 시그널 개념을 실제 실행 흐름과 연결해 이해할 수 있었습니다.",
            en: "The last stage dealt with a race between `fork` and `SIGCHLD` handling, hangs while waiting on a foreground job, and job state not being kept correctly after exit. Fixing the signal-blocking order and the foreground wait tied the process and signal concepts from my OS course to real execution.",
          },
        },
      ],
    },
    {
      id: "stock-server",
      title: { ko: "동시성 주식 서버", en: "Concurrent Stock Server" },
      blocks: [
        {
          type: "table",
          head: [{ ko: "구조", en: "Design" }, { ko: "구현", en: "Implementation" }],
          rows: [
            [{ ko: "이벤트 기반", en: "Event-driven" }, { ko: "`select`로 하나의 이벤트 루프에서 여러 클라이언트 처리", en: "One event loop serving many clients with `select`" }],
            [{ ko: "스레드 풀", en: "Thread pool" }, { ko: "Master 스레드가 공유 버퍼에 연결을 넣고 Worker 스레드가 꺼내 처리. 세마포어로 Producer-Consumer 버퍼 동기화, 주식 데이터 BST에 Readers-Writers Lock 적용", en: "A master thread pushes connections into a shared buffer that workers consume; semaphores synchronize the producer–consumer buffer and a readers–writers lock protects the stock BST" }],
          ],
        },
      ],
    },
    {
      id: "evaluation",
      title: "Testing & Evaluation",
      blocks: [
        {
          type: "p",
          text: {
            ko: "클라이언트 수와 요청 유형을 바꿔 가며 두 서버의 처리율을 측정했습니다. 불필요한 출력과 대기 시간을 줄이고, 반복 측정한 뒤 중앙값으로 비교했습니다.",
            en: "Measured throughput of both servers while varying client count and request type, removing unnecessary output and waits, and comparing medians over repeated runs.",
          },
        },
        {
          type: "p",
          text: {
            ko: "두 서버 모두 클라이언트가 늘수록 처리율이 오르다가 일정 수준에서 포화됐습니다. 스레드 기반이 일부 조건에서 조금 높았지만 전체 차이는 크지 않았고, 조회 요청이 많은 조건에서는 오히려 낮게 측정됐습니다. 공유 실습 환경의 부하나 스케줄링 지연을 가능한 원인으로 검토했지만, 측정만으로는 확정할 수 없어 결과와 추정을 나눠 정리했습니다.",
            en: "Both servers' throughput rose with more clients and then saturated. The threaded server was slightly higher in some conditions, but the overall gap was small, and it measured lower when reads dominated. I considered load on the shared lab machine and scheduling delay as possible causes, but measurements alone could not confirm them, so I recorded results and hypotheses separately.",
          },
        },
        {
          type: "note",
          text: {
            ko: "현재 Pintos 운영체제 프로젝트를 진행하고 있습니다.",
            en: "I am currently working on the Pintos operating-system project.",
          },
        },
      ],
    },
  ],
};
