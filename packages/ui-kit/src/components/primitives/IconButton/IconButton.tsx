import type { JSX } from "preact";

type IconButtonProps = {
  icon: JSX.Element;
  label: string;
  onClick: () => void;
  active?: boolean;
};

export function IconButton({ icon, label, onClick, active }: IconButtonProps) {
  const activeClass = active
    ? "bg-sky-500/30 text-sky-400"
    : "text-neutral-300 hover:bg-neutral-700/50 hover:text-neutral-100";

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
