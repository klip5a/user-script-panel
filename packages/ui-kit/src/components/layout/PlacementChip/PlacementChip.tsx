import type { JSX } from "preact";

type PlacementChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export function PlacementChip({ label, active, onClick }: PlacementChipProps): JSX.Element {
  const base = "btn btn-sm flex-1 normal-case font-medium transition-colors";
  const activeClass = "btn-primary text-white";
  const inactiveClass = "btn-ghost bg-neutral-700/50 hover:bg-neutral-600/50 text-neutral-200";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${base} ${active ? activeClass : inactiveClass}`}
    >
      {label}
    </button>
  );
}
