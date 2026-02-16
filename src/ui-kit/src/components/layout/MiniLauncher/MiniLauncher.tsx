import type { PanelPlacement } from "@workspace/shared";
import type { JSX } from "preact";

type MiniLauncherProps = {
  open: boolean;
  onToggle: () => void;
  placement: PanelPlacement;
};

export function MiniLauncher({ open, onToggle, placement }: MiniLauncherProps): JSX.Element {
  const baseClasses =
    "fixed z-50 inline-flex items-center justify-center bg-panel-base backdrop-blur-lg " +
    "border border-panel text-panel-secondary shadow-lg transition-all duration-300 " +
    "cursor-pointer hover:bg-panel-base-solid hover:text-panel-primary";

  const placementClasses: Record<PanelPlacement, string> = {
    bottom: "bottom-0 left-1/2 -translate-x-1/2 rounded-t-lg border-b-0 h-5 w-14",
    left: "left-0 top-1/2 -translate-y-1/2 rounded-r-lg border-l-0 w-5 h-14",
    right: "right-0 top-1/2 -translate-y-1/2 rounded-l-lg border-r-0 w-5 h-14",
  };

  const pulseClass = !open ? "animate-pulse-ring" : "";

  // Поворот полоски: для left/right - вертикальная, для bottom - горизонтальная
  const rotationClass = placement === "bottom" ? "rotate-0" : "rotate-90";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`${baseClasses} ${placementClasses[placement]} ${pulseClass}`}
    >
      <div
        className={`h-1 w-8 rounded-full transition-all ${
          open ? "bg-accent" : "bg-panel-inverted"
        } ${rotationClass}`}
      ></div>
    </button>
  );
}
