import type { JSX } from "preact";

type IconButtonProps = {
  icon: JSX.Element;
  label: string;
  onClick: () => void;
  active?: boolean;
};

export function IconButton({ icon, label, onClick, active }: IconButtonProps) {
  const activeClass = active
    ? "bg-accent-muted text-accent"
    : "text-panel-secondary hover:bg-panel-surface hover:text-panel-primary";

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`btn btn-ghost btn-square btn-sm transition-colors ${activeClass}`}
    >
      {icon}
    </button>
  );
}
