import type { PanelPlacement } from "@workspace/shared";
import type { JSX } from "preact";

type MiniLauncherProps = {
  open: boolean;
  onToggle: () => void;
  placement: PanelPlacement;
};

export function MiniLauncher({ open, onToggle, placement }: MiniLauncherProps): JSX.Element {
  const baseClasses =
    "fixed z-50 inline-flex items-center justify-center bg-neutral-900/80 backdrop-blur-lg " +
    "border border-neutral-700/70 text-neutral-300 shadow-lg transition-all duration-300 " +
    "cursor-pointer hover:bg-neutral-900/100 hover:text-neutral-100";

  const placementClasses: Record<PanelPlacement, string> = {
    bottom: "bottom-0 left-1/2 -translate-x-1/2 rounded-t-lg border-b-0 h-5 w-10",
    left: "left-0 top-1/2 -translate-y-1/2 rounded-r-lg border-l-0 w-5 h-14",
    right: "right-0 top-1/2 -translate-y-1/2 rounded-l-lg border-r-0 w-5 h-14",
  };

  const pulseClass = !open ? "animate-pulse-ring" : "";

  console.log("MiniLauncher");

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`${baseClasses} ${placementClasses[placement]} ${pulseClass}`}
      aria-label="Открыть панель userScriptPanel"
    >
      <div className={`flex gap-0.5 ${placement === "bottom" ? "flex-col" : "flex-row"}`}>
        <span
          className={`h-0.5 w-3 rounded-full transition-all ${
            open ? "bg-sky-500" : "bg-neutral-500"
          }`}
        />
        <span className="h-0.5 w-3 rounded-full bg-neutral-500" />
      </div>
    </button>
  );
}
