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
      <div className="fixed inset-0 z-[98] pointer-events-auto bg-transparent" onClick={onClose} />
      <div className={`fixed z-[99] pointer-events-auto ${placementClasses[placement]}`}>
        <div
          className="w-64 rounded-xl border border-neutral-700/60 bg-neutral-800/80 backdrop-blur-xl shadow-2xl 
flex flex-col"
        >
          <div className="flex items-center justify-between p-3 border-b border-neutral-700/60">
            <h2 className="text-sm font-semibold text-neutral-100">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-neutral-400 bg-transparent border-none cursor-pointer p-1 rounded-md 
hover:bg-neutral-700/50 hover:text-neutral-100 transition-colors"
              aria-label="Закрыть"
            >
              ✕
            </button>
          </div>
          <div className="p-3 text-sm text-neutral-200">{children}</div>
        </div>
      </div>
    </>
  );
}
