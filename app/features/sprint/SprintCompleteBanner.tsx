import type { CompletedSprint } from "./sprint-complete";

export function SprintCompleteBanner({
  sprintNumber,
  reward,
  message,
}: CompletedSprint) {
  const rewardText = reward > 0 ? `+${reward}` : `${reward}`;
  const rewardStyles =
    reward > 0
      ? "bg-emerald-100 text-emerald-800"
      : reward < 0
        ? "bg-rose-100 text-rose-800"
        : "bg-stone-100 text-stone-700";

  return (
    <section
      role="status"
      aria-label="Sprint completed"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 shadow-sm motion-safe:animate-pop-in"
    >
      <div>
        <h2 className="text-lg font-bold text-brand-800">
          Sprint Completed!{" "}
          <span className="font-medium text-brand-600">#{sprintNumber}</span>
        </h2>
        <p className="text-sm text-stone-600 italic">{message}</p>
      </div>
      <span
        className={`rounded px-2 py-0.5 text-xs font-medium tabular-nums ${rewardStyles}`}
      >
        Reward: {rewardText}
      </span>
    </section>
  );
}
