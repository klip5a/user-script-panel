import type { PanelPlacement } from "@workspace/shared";
import type { JSX } from "preact";
import { PlacementChip } from "@workspace/ui-kit";

type SettingsWindowProps = {
  placement: PanelPlacement;
  onChangePlacement: (p: PanelPlacement) => void;
};

export function SettingsWindow({ placement, onChangePlacement }: SettingsWindowProps): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-2">
        <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wide px-1">
          Расположение
        </h3>
        {/* Используем DaisyUI btn-group для стиля кнопок iOS */}
        <div className="btn-group w-full">
          <PlacementChip
            label="Слева"
            active={placement === "left"}
            onClick={() => onChangePlacement("left")}
          />
          <PlacementChip
            label="Снизу"
            active={placement === "bottom"}
            onClick={() => onChangePlacement("bottom")}
          />
          <PlacementChip
            label="Справа"
            active={placement === "right"}
            onClick={() => onChangePlacement("right")}
          />
        </div>
      </section>
    </div>
  );
}
