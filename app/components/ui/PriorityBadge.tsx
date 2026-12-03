import type { Priority } from "~/features/board/types";

const priorityStyles: Record<Priority, string> = {
  low: "bg-stone-100 text-stone-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-red-100 text-red-800",
};

export const priorityStripe: Record<Priority, string> = {
  low: "border-l-stone-300",
  medium: "border-l-amber-400",
  high: "border-l-red-500",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium ${priorityStyles[priority]}`}
    >
      {priority}
    </span>
  );
}
