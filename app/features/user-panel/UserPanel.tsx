export type UserPanelProps = {
  clickPower: number;
  points: number;
};

export function UserPanel({ clickPower, points }: UserPanelProps) {
  return (
    <aside
      aria-labelledby="user-panel-heading"
      className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
    >
      <h2
        id="user-panel-heading"
        className="mb-3 text-sm font-semibold tracking-wide text-stone-700 uppercase"
      >
        Stats
      </h2>
      <dl className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between rounded-lg bg-stone-50 px-3 py-2">
          <dt className="text-sm text-stone-600">Power</dt>
          <dd
            data-testid="stat-power"
            className="text-lg font-semibold text-stone-900 tabular-nums"
          >
            {clickPower}
          </dd>
        </div>
        <div className="flex items-baseline justify-between rounded-lg bg-stone-50 px-3 py-2">
          <dt className="text-sm text-stone-600">Points</dt>
          <dd
            data-testid="stat-points"
            className={`text-lg font-semibold tabular-nums ${points < 0 ? "text-rose-600" : "text-stone-900"}`}
          >
            {points}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
