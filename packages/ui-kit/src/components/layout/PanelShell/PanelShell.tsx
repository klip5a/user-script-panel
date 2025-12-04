import type { PanelPlacement } from "@workspace/shared";
import type { ComponentChildren, JSX } from "preact";

type PanelShellProps = {
  placement: PanelPlacement;
  children: ComponentChildren;
};

export function PanelShell({ placement, children }: PanelShellProps): JSX.Element {
  const baseClasses =
    "pointer-events-auto absolute inline-flex rounded-xl border border-neutral-700/70 " +
    "bg-neutral-900/80 shadow-2xl backdrop-blur-lg p-1.5 transition-all duration-300";

  const placementClasses: Record<PanelPlacement, string> = {
    // Отступы от лаунчера (h-5/w-5 + 2 = 7)
    bottom: "bottom-7 left-1/2 -translate-x-1/2 flex-row items-center gap-1.5",
    left: "left-7 top-1/2 -translate-y-1/2 flex-col items-center gap-1.5",
    right: "right-7 top-1/2 -translate-y-1/2 flex-col items-center gap-1.5",
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[90]">
      <div className={`${baseClasses} ${placementClasses[placement]}`}>{children}</div>
    </div>
  );
}
