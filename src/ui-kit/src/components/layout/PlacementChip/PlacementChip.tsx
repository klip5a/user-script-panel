import type { JSX } from "preact";

type PlacementChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export function PlacementChip({ label, active, onClick }: PlacementChipProps): JSX.Element {
  const base = "btn btn-sm flex-1 normal-case font-medium transition-colors";
  const activeClass = "btn-primary text-white";
  const inactiveClass =
    "btn-ghost bg-panel-surface hover:bg-panel-surface-solid text-panel-secondary";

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
