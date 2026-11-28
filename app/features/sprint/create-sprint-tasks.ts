import type { BacklogInput } from "~/features/backlog/types";
import { getDifficulty } from "~/features/board/difficulty";
import type { Task } from "~/features/board/types";
import { randomInt, shuffle } from "~/lib/random";

export const DEFAULT_TASK_CONTENT: BacklogInput[] = [
  {
    title: "Fix login bug",
    description: "Users can't log in with SSO.",
    priority: "high",
  },
  {
    title: "Write unit tests",
    description: "Cover the payment module.",
    priority: "medium",
  },
  {
    title: "Update dependencies",
    description: "Bump outdated npm packages.",
    priority: "low",
  },
  {
    title: "Refactor API client",
    description: "Remove duplicated fetch logic.",
    priority: "medium",
  },
  {
    title: "Add dark mode",
    description: "Support the system color scheme.",
    priority: "low",
  },
  {
    title: "Improve page load",
    description: "Lazy-load heavy components.",
    priority: "medium",
  },
  {
    title: "Fix flaky E2E test",
    description: "Checkout test fails randomly on CI.",
    priority: "high",
  },
  {
    title: "Write release notes",
    description: "Summarise changes for v2.0.",
    priority: "low",
  },
  {
    title: "Yeet Cursed Memory Leak",
    description: "It only leaks on Fridays. Nobody knows why.",
    priority: "high",
  },
  {
    title: "Hotfix Production CORS Error",
    description: "Works on localhost. Production disagrees.",
    priority: "high",
  },
  {
    title: "Un-break Load-bearing data-testid",
    description: "Someone renamed it and 40 E2E tests fell over.",
    priority: "high",
  },
  {
    title: "LGTM AI-generated PR Review",
    description: "2000 changed lines. Approved in 12 seconds.",
    priority: "high",
  },
  {
    title: "Gaslight Flaky Unit Tests xd",
    description: "Convince CI the tests were green all along.",
    priority: "medium",
  },
  {
    title: "Revive Haunted Microservice",
    description: "It was turned off in 2019. It still answers requests.",
    priority: "medium",
  },
  {
    title: "Nuke Overengineered Cache",
    description: "Five layers of caching for a list of 12 items.",
    priority: "medium",
  },
  {
    title: "Google Undocumented TypeScript Error",
    description: "The error is 47 lines long. Top answer says: just use any.",
    priority: "medium",
  },
  {
    title: "Touch Spaghetti Codebase",
    description: "Nobody has opened this file since 2017. Good luck.",
    priority: "medium",
  },
  {
    title: "Bootstrap Undocumented Side Effects",
    description: "Changing a button color broke the payment flow.",
    priority: "medium",
  },
  {
    title: "Rewrite Legacy Docker Image",
    description: "The base image is older than the whole team.",
    priority: "medium",
  },
  {
    title: "Blame Legacy Race Condition",
    description: "git blame points at an intern who left three years ago.",
    priority: "low",
  },
  {
    title: "Estimate Existential Tech Debt",
    description: "Is it 3 story points or the meaning of life?",
    priority: "low",
  },
  {
    title: "Vibecheck Half-baked Dark Mode",
    description: "Black text on a dark grey background. Bold choice.",
    priority: "low",
  },
  {
    title: "Close Deprecated npm Audit",
    description: "1337 vulnerabilities, 1336 of them in dev dependencies.",
    priority: "low",
  },
  {
    title: "Rewrite Existential Standup Notes",
    description: "Yesterday: stuff. Today: more stuff. Blockers: the stuff.",
    priority: "low",
  },
  {
    title: "Hotfix Flaky Race Condition",
    description: "Fails once in 1000 runs. Always during the demo.",
    priority: "high",
  },
  {
    title: "Un-break Cursed Docker Image",
    description: "Builds on every machine except the one that matters.",
    priority: "high",
  },
  {
    title: "LGTM Half-baked CORS Error",
    description: "Access-Control-Allow-Origin: *. Ship it.",
    priority: "high",
  },
  {
    title: "Bootstrap Load-bearing Cache",
    description: "Clearing it takes down the whole app.",
    priority: "high",
  },
  {
    title: "Touch Undocumented npm Audit",
    description: "npm audit fix --force. What could go wrong?",
    priority: "high",
  },
  {
    title: "Hotfix Haunted Cache",
    description: "Users see yesterday's prices. Only on Tuesdays.",
    priority: "high",
  },
  {
    title: "Nuke Haunted Side Effects",
    description: "useEffect runs three times and nobody knows who asked.",
    priority: "medium",
  },
  {
    title: "Blame AI-generated TypeScript Error",
    description: "The code compiles, but only in a parallel universe.",
    priority: "medium",
  },
  {
    title: "Estimate Overengineered Microservice",
    description: "It returns the current date. It has 14 dependencies.",
    priority: "medium",
  },
  {
    title: "Vibecheck Spaghetti PR Review",
    description: "184 comments. Three of them are about the code.",
    priority: "medium",
  },
  {
    title: "Google Existential Memory Leak",
    description: "Is the leak in the app, or is it in me?",
    priority: "medium",
  },
  {
    title: "Rewrite Flaky data-testid",
    description: "The selectors are based on CSS class names. Again.",
    priority: "medium",
  },
  {
    title: "Revive AI-generated Unit Tests xd",
    description: "100% coverage. Zero assertions.",
    priority: "medium",
  },
  {
    title: "Yeet Deprecated Standup Notes",
    description: "Nobody read them anyway.",
    priority: "low",
  },
  {
    title: "Gaslight Legacy Codebase",
    description: "Call it battle-tested in the next planning meeting.",
    priority: "low",
  },
  {
    title: "Revive Deprecated Dark Mode",
    description: "Users want it back. Design wants it gone forever.",
    priority: "low",
  },
  {
    title: "Close Production Tech Debt",
    description: "Mark it as won't fix and move on with your life.",
    priority: "low",
  },
];

export const TASKS_PER_SPRINT = 5;
const MIN_REQUIRED_CLICKS = 3;
const MAX_REQUIRED_CLICKS = 15;
const DIFFICULTY_GROWTH = 1.06;

function getDifficultyMultiplier(sprintNumber: number): number {
  return DIFFICULTY_GROWTH ** (sprintNumber - 1);
}

function createTask(
  content: BacklogInput,
  sprintNumber: number,
  index: number,
): Task {
  const baseClicks = randomInt(MIN_REQUIRED_CLICKS, MAX_REQUIRED_CLICKS);

  return {
    title: content.title,
    description: content.description,
    priority: content.priority,
    id: `s${sprintNumber}-${index}`,
    difficulty: getDifficulty(baseClicks),
    requiredProgress: Math.round(
      baseClicks * getDifficultyMultiplier(sprintNumber),
    ),
    status: "todo",
    progress: 0,
  };
}

export function createSprintTasks(
  sprintNumber: number,
  pool: BacklogInput[],
): Task[] {
  const source = pool.length > 0 ? pool : DEFAULT_TASK_CONTENT;
  const taskCount = TASKS_PER_SPRINT + sprintNumber - 1;
  return shuffle(source)
    .slice(0, taskCount)
    .map((content, index) => createTask(content, sprintNumber, index));
}
