import { Board } from "~/features/board/Board";
import { SkillShop } from "~/features/skills/SkillShop";
import { SprintBar } from "~/features/sprint/SprintBar";
import { SprintCompleteBanner } from "~/features/sprint/SprintCompleteBanner";
import { UserPanel } from "~/features/user-panel/UserPanel";
import type { GameState } from "./game-reducer";
import { useGame } from "./useGame";

export type GameProps = {
  initialState: GameState;
};

export function Game({ initialState }: GameProps) {
  const {
    tasks,
    sprintNumber,
    completedSprint,
    points,
    clickPower,
    sprintProgress,
    sprintReward,
    skillOptions,
    clickTask,
    dropTaskToWontDo,
    upgradeSkill,
  } = useGame(initialState);

  return (
    <div className="flex flex-col gap-6">
      {completedSprint ? (
        <SprintCompleteBanner {...completedSprint} />
      ) : (
        <SprintBar
          sprintNumber={sprintNumber}
          progress={sprintProgress}
          reward={sprintReward}
        />
      )}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[16rem_1fr]">
        <div className="flex flex-col gap-6">
          <UserPanel clickPower={clickPower} points={points} />
          <SkillShop options={skillOptions} onUpgrade={upgradeSkill} />
        </div>
        <Board
          tasks={tasks}
          onTaskClick={clickTask}
          onTaskWontDo={dropTaskToWontDo}
        />
      </div>
    </div>
  );
}
