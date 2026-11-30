import type { Project } from "../types";
import { disclosureAgent } from "./disclosure-agent";
import { respondai } from "./respondai";
import { exaoneQuantization } from "./exaone-quantization";
import { aiTop100 } from "./ai-top-100";
import { bureau } from "./bureau";
import { systemsProgramming } from "./systems";
import {
  specbridge,
  curseTranslator,
  spatialAudio,
  sentimentAnalysis,
  demandForecast,
  runnerthon,
} from "./archive";

/**
 * 새 프로젝트를 추가하려면 파일을 하나 만들고 이 배열에 넣기만 하면 됩니다.
 * 배열 순서가 화면에 나오는 순서입니다.
 */
export const projects: Project[] = [
  disclosureAgent,
  respondai,
  exaoneQuantization,
  bureau,
  aiTop100,
  systemsProgramming,
  specbridge,
  curseTranslator,
  spatialAudio,
  sentimentAnalysis,
  runnerthon,
  demandForecast,
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
