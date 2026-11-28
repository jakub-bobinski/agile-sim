import { useEffect, useReducer } from "react";
import { INTERN_TICK_MS } from "~/features/skills/ai-intern";
import { getClickPower, getSkillOptions } from "~/features/skills/skill-rules";
import type { SkillId } from "~/features/skills/types";
import { SPRINT_BANNER_MS } from "~/features/sprint/sprint-complete";
import {
  getSprintProgress,
  getSprintReward,
} from "~/features/sprint/sprint-rules";
import { type GameState, gameReducer } from "./game-reducer";
import { saveGameProgress } from "./game-storage";

export function useGame(initialState: GameState) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const hasInterns = state.skillLevels.aiIntern > 0;

  useEffect(() => {
    saveGameProgress(state);
  }, [state]);

  useEffect(() => {
    if (!hasInterns) return;

    const intervalId = setInterval(() => {
      dispatch({ type: "internsWorked" });
    }, INTERN_TICK_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, [hasInterns]);

  useEffect(() => {
    if (!state.completedSprint) return;

    const timeoutId = setTimeout(() => {
      dispatch({ type: "sprintBannerDismissed" });
    }, SPRINT_BANNER_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [state.completedSprint]);

  function clickTask(taskId: string) {
    dispatch({ type: "taskClicked", taskId });
  }

  function dropTaskToWontDo(taskId: string) {
    dispatch({ type: "taskDroppedToWontDo", taskId });
  }

  function upgradeSkill(skillId: SkillId) {
    dispatch({ type: "skillUpgraded", skillId });
  }

  return {
    tasks: state.tasks,
    sprintNumber: state.sprintNumber,
    completedSprint: state.completedSprint,
    points: state.points,
    clickPower: getClickPower(state.skillLevels),
    sprintProgress: getSprintProgress(state.tasks),
    sprintReward: getSprintReward(state.sprintNumber, state.tasks),
    skillOptions: getSkillOptions(state.skillLevels, state.points),
    clickTask,
    dropTaskToWontDo,
    upgradeSkill,
  };
}
