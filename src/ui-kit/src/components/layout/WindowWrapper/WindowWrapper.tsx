import type { JSX } from "preact/compat";
import type { PanelPlacement } from "@workspace/shared";

type WindowWrapperProps = {
  title: string;
  onClose: () => void;
  children: preact.ComponentChildren;
  placement: PanelPlacement;
};

export function WindowWrapper({
  title,
  onClose,
  children,
  placement,
}: WindowWrapperProps): JSX.Element {
  const placementClasses: Record<PanelPlacement, string> = {
    bottom: "bottom-20 left-1/2 -translate-x-1/2",
    left: "left-20 top-1/2 -translate-y-1/2",
    right: "right-20 top-1/2 -translate-y-1/2",
  };

  return (
    <>
      <div className="fixed inset-0 z-4650 pointer-events-none bg-transparent" onClick={onClose} />
      <div className={`fixed z-4600 pointer-events-auto ${placementClasses[placement]}`}>
        <div
          className="w-64 rounded-xl border border-panel-subtle bg-panel-elevated backdrop-blur-xl shadow-2xl
flex flex-col"
        >
          <div className="flex items-center justify-between p-3 border-b border-panel-subtle">
            <h2 className="text-sm font-semibold text-panel-primary">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-panel-muted bg-transparent border-none cursor-pointer p-1 rounded-md 
 hover:bg-panel-surface hover:text-panel-primary transition-colors"
              aria-label="Закрыть"
            >
              ✕
            </button>
          </div>
          <div className="p-3 text-sm text-panel-secondary">{children}</div>
        </div>
      </div>
    </>
  );
}
