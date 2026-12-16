import { PROFILE } from "@/lib/v7/profile";
import type { StageDef } from "./engine";

export interface Skill {
  readonly label: string;
  readonly value: number;
}

export const SKILLS: readonly Skill[] = [
  { label: "WEB", value: 92 },
  { label: "ANDROID", value: 84 },
  { label: "BACKEND", value: 78 },
  { label: "GAMEDEV", value: 45 },
];

export const ARCADE_BIO = `Currently questing at ${PROFILE.company}, ${PROFILE.companyNote}. Ships storefronts, Android apps, SDKs, and lately, games.`;

/** Stage order matches the scroll order of the page and the world props. */
export const STAGES: readonly StageDef[] = [
  { kind: "title", color: "#ff2e88", label: "Title screen" },
  { kind: "stats", color: "#4df2ff", label: "Player stats" },
  ...PROFILE.projects.map((p) => ({ kind: "project" as const, color: p.color, label: p.title })),
  { kind: "quest", color: "#ffe14d", label: "Quest log" },
  { kind: "boss", color: "#ff2e88", label: "Final stage, continue" },
];

export const STAGE_INDEX = {
  title: 0,
  stats: 1,
  firstProject: 2,
  quest: 2 + PROFILE.projects.length,
  boss: 3 + PROFILE.projects.length,
} as const;
