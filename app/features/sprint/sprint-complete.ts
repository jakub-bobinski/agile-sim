import { pickRandom } from "~/lib/random";

export const SPRINT_BANNER_MS = 4000;

export const SPRINT_COMPLETE_MESSAGES = [
  "Deployed to prod at 4:58 PM on Friday. Good luck, future us.",
  "All tickets done. Nobody knows how. Nobody is asking questions.",
  "Sprint completed. The tests are green. We do not know why.",
  "The PM already added 3 stories to the next sprint.",
];

export type CompletedSprint = {
  sprintNumber: number;
  reward: number;
  message: string;
};

export function createCompletedSprint(
  sprintNumber: number,
  reward: number,
): CompletedSprint {
  return {
    sprintNumber,
    reward,
    message: pickRandom(SPRINT_COMPLETE_MESSAGES),
  };
}
