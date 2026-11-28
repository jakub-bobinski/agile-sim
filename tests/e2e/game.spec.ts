import { expect, test, type Page } from "@playwright/test";

const STORAGE_KEY = "agile-sim:progress:v1";

function makeTask(
  id: string,
  title: string,
  requiredProgress: number,
  priority = "medium",
) {
  return {
    id,
    title,
    description: "Test task.",
    status: "todo",
    priority,
    difficulty: "easy",
    requiredProgress,
    progress: 0,
  };
}

async function startGame(
  page: Page,
  progress: {
    tasks: ReturnType<typeof makeTask>[];
    points?: number;
    clickPower?: number;
    aiIntern?: number;
  },
) {
  const savedGame = {
    tasks: progress.tasks,
    sprintNumber: 1,
    points: progress.points ?? 0,
    skillLevels: {
      clickPower: progress.clickPower ?? 0,
      aiIntern: progress.aiIntern ?? 0,
    },
    interns: [],
  };

  await page.addInitScript(
    ({ key, value }) => {
      localStorage.setItem(key, value);
    },
    { key: STORAGE_KEY, value: JSON.stringify(savedGame) },
  );
  await page.goto("/");
}

test("clicking a task adds progress", async ({ page }) => {
  await startGame(page, { tasks: [makeTask("t1", "Task A", 3)] });

  const task = page.getByTestId("task-card-id-t1");
  await task.click();

  await expect(task).toContainText("1 / 3");
});

test("finishing all tasks completes the sprint and gives a reward", async ({
  page,
}) => {
  await startGame(page, {
    tasks: [makeTask("t1", "Task A", 1), makeTask("t2", "Task B", 1)],
  });

  await page.getByTestId("task-card-id-t1").click();
  await page.getByTestId("task-card-id-t2").click();

  const banner = page.getByRole("status", { name: "Sprint completed" });
  await expect(banner).toContainText("Sprint Completed!");
  await expect(banner).toContainText("Reward: +1");
  await expect(page.getByTestId("stat-points")).toHaveText("1");

  await expect(page.getByRole("heading", { name: "Sprint 2" })).toBeVisible({
    timeout: 10_000,
  });
});

test("upgrade is disabled without enough points", async ({ page }) => {
  await startGame(page, { tasks: [makeTask("t1", "Task A", 5)], points: 1 });

  await expect(
    page.getByRole("button", { name: /Upgrade Click Power/ }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: /Upgrade AI Intern/ }),
  ).toBeDisabled();
});

test("upgrading Click Power spends points and clicks do more", async ({
  page,
}) => {
  await startGame(page, { tasks: [makeTask("t1", "Task A", 10)], points: 10 });

  await page.getByRole("button", { name: /Upgrade Click Power/ }).click();

  await expect(page.getByTestId("stat-power")).toHaveText("2");
  await expect(page.getByTestId("stat-points")).toHaveText("8");

  const task = page.getByTestId("task-card-id-t1");
  await task.click();
  await expect(task).toContainText("2 / 10");
});

test("AI Intern works on tasks without clicking", async ({ page }) => {
  await startGame(page, { tasks: [makeTask("t1", "Task A", 50)], points: 5 });

  await page.getByRole("button", { name: /Upgrade AI Intern/ }).click();
  await expect(page.getByTestId("stat-points")).toHaveText("0");

  await expect(page.getByTestId("task-card-id-t1")).toContainText(
    /[1-9]\d* \/ 50/,
    { timeout: 5_000 },
  );
});

test("AI Intern shows max level", async ({ page }) => {
  await startGame(page, {
    tasks: [makeTask("t1", "Task A", 5)],
    points: 1000,
    aiIntern: 5,
  });

  await expect(
    page.getByRole("button", { name: /Max level for AI Intern/ }),
  ).toBeDisabled();
});

test("dropping a high priority task to Won't Do lowers the reward", async ({
  page,
}) => {
  await startGame(page, {
    tasks: [
      makeTask("t1", "Task A", 10, "high"),
      makeTask("t2", "Task B", 10, "low"),
    ],
  });
  await expect(page.getByTestId("sprint-reward")).toHaveText("Reward: +1");

  await page
    .getByTestId("task-card-id-t1")
    .dragTo(page.getByRole("heading", { name: /Won't Do/ }));

  const wontDo = page.getByRole("region", { name: /Won't Do/ });
  await expect(wontDo.getByTestId("task-card-id-t1")).toBeVisible();
  await expect(page.getByTestId("sprint-reward")).toHaveText("Reward: 0");
});

test("game progress is kept after reloading the page", async ({ page }) => {
  await page.goto("/");

  const firstTask = page.getByTestId(/^task-card-id-/).first();
  await firstTask.click();
  await expect(firstTask.getByText(/^1 \/ \d+$/)).toBeVisible();
  const taskId = await firstTask.getAttribute("data-testid");

  await page.reload();

  await expect(
    page.getByTestId(taskId ?? "").getByText(/^1 \/ \d+$/),
  ).toBeVisible();
});
