import {
  isTaskClosed,
  WONT_DO_PENALTY_WEIGHT,
} from "~/features/board/task-rules";
import type { Task } from "~/features/board/types";

export function getSprintClicks(tasks: Task[]) {
  const counted = tasks.filter((task) => task.status !== "wont-do");
  return {
    done: counted.reduce((sum, task) => sum + task.progress, 0),
    required: counted.reduce((sum, task) => sum + task.requiredProgress, 0),
  };
}

export function getSprintProgress(tasks: Task[]): number {
  const { done, required } = getSprintClicks(tasks);
  if (required === 0) return 0;
  return Math.min(100, (done / required) * 100);
}

export function isSprintComplete(tasks: Task[]): boolean {
  return tasks.length > 0 && tasks.every(isTaskClosed);
}

const CLICKS_PER_POINT = 50;

export function getBaseSprintReward(tasks: Task[]): number {
  return Math.ceil(getSprintClicks(tasks).required / CLICKS_PER_POINT);
}

export function getWontDoPenalty(tasks: Task[]): number {
  const weightedClicks = tasks
    .filter((task) => task.status === "wont-do")
    .reduce(
      (sum, task) =>
        sum + WONT_DO_PENALTY_WEIGHT[task.priority] * task.requiredProgress,
      0,
    );
  return Math.ceil(weightedClicks / CLICKS_PER_POINT);
}

export function getSprintReward(tasks: Task[]): number {
  return getBaseSprintReward(tasks) - getWontDoPenalty(tasks);
}
