import { onMount } from "solid-js";

export type GameSystem = "starfinder" | "pathfinder";

interface GameSystemToggleProps {
  gameSystem: GameSystem;
  onChange: (gameSystem: GameSystem) => void;
}

export default function GameSystemToggle(props: GameSystemToggleProps) {
  onMount(() => {
    const stored = localStorage.getItem("gameSystem");
    if (stored === "starfinder" || stored === "pathfinder") {
      props.onChange(stored);
    }
  });

  const isStarfinder = () => props.gameSystem === "starfinder";
  const label = () =>
    `Switch to ${isStarfinder() ? "Pathfinder" : "Starfinder"} 2e`;

  const toggleGameSystem = () => {
    const nextSystem: GameSystem = isStarfinder()
      ? "pathfinder"
      : "starfinder";
    localStorage.setItem("gameSystem", nextSystem);
    props.onChange(nextSystem);
  };

  return (
    <button
      type="button"
      class="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      onClick={toggleGameSystem}
      title={label()}
      aria-label={label()}
    >
      <span aria-hidden="true">{isStarfinder() ? "🚀" : "⚔️"}</span>
    </button>
  );
}
