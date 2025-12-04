import type { JSX } from "preact";

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function Toggle({ checked, onChange }: ToggleProps): JSX.Element {
  return (
    <input
      type="checkbox"
      className="toggle toggle-primary toggle-sm"
      checked={checked}
      onChange={(e) => onChange(e.currentTarget.checked)}
    />
  );
}
