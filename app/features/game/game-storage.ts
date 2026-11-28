import { isRecord } from "~/features/backlog/types";
import type { GameProgress } from "./game-reducer";

const STORAGE_KEY = "agile-sim:progress:v1";

export function loadGameProgress(): GameProgress | null {
  try {
    const data: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "null",
    );
    return isGameProgress(data) ? data : null;
  } catch {
    return null;
  }
}

export function saveGameProgress(progress: GameProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    return;
  }
}

function isGameProgress(value: unknown): value is GameProgress {
  return (
    isRecord(value) &&
    typeof value.sprintNumber === "number" &&
    typeof value.points === "number" &&
    isRecord(value.skillLevels) &&
    Array.isArray(value.tasks) &&
    Array.isArray(value.interns)
  );
}
