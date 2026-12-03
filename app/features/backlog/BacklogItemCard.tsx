import { Link } from "react-router";
import { PriorityBadge, priorityStripe } from "~/components/ui/PriorityBadge";
import type { BacklogItem } from "./types";

export function BacklogItemCard({ item }: { item: BacklogItem }) {
  return (
    <Link
      to={`/backlog/${item.id}`}
      className={`block h-full rounded-lg border border-l-4 border-stone-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${priorityStripe[item.priority]}`}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="font-semibold text-stone-900">{item.title}</span>
        <PriorityBadge priority={item.priority} />
      </span>
      <span className="mt-1 block text-sm text-stone-600">
        {item.description}
      </span>
    </Link>
  );
}
