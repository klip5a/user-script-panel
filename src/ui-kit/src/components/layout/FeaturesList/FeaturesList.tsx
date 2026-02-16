import { type JSX } from "preact";
import { type FeatureToggleItem } from "@workspace/shared";
import { Toggle } from "@workspace/ui-kit";

type FeaturesListProps = {
  itemsList: FeatureToggleItem[];
};

export function FeaturesList({ itemsList }: FeaturesListProps): JSX.Element {
  return (
    <div className="flex flex-col gap-2 bg-panel-surface rounded-lg p-3 border border-panel-subtle">
      {itemsList.map((item) => (
        <label key={item.id} className="flex items-center justify-between cursor-pointer">
          <div className="flex flex-col">
            <span className="text-panel-primary">{item.title}</span>
            {item.description && (
              <span className="text-[10px] text-panel-muted">{item.description}</span>
            )}
          </div>
          <Toggle checked={item.enabled} onChange={item.onToggle} />
        </label>
      ))}
    </div>
  );
}
