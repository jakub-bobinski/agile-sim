import type { Route } from "./+types/home";
import { fetchBacklogItems } from "~/features/backlog/api-client";
import { Game } from "~/features/game/Game";
import { createInitialGameState } from "~/features/game/game-reducer";
import { loadGameProgress } from "~/features/game/game-storage";

export function meta() {
  return [{ title: "Agile Sim" }];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const backlog = await fetchBacklogItems(request.url);
  return { initialState: createInitialGameState(backlog, loadGameProgress()) };
}

export function HydrateFallback() {
  return (
    <p className="py-12 text-center text-sm text-stone-500">Loading game…</p>
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <h1 className="sr-only">Agile Sim game</h1>
      <Game initialState={loaderData.initialState} />
    </>
  );
}
