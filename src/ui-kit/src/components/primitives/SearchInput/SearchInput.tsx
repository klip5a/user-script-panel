import { useState, useEffect, useCallback } from "preact/hooks";
import { debounce } from "@workspace/shared";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Поиск...",
  debounceMs = 300,
  className = "",
}: Props) {
  // Локальное состояние для мгновенного отображения ввода
  const [localValue, setLocalValue] = useState(value);

  // Синхронизация с внешним value
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounced callback
  const debouncedOnChange = useCallback(
    debounce((newValue: string) => {
      onChange(newValue);
    }, debounceMs),
    [onChange, debounceMs],
  );

  const handleChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const newValue = target.value;
    setLocalValue(newValue);
    debouncedOnChange(newValue);
  };

  const handleClear = () => {
    setLocalValue("");
    onChange("");
  };

  return (
    <div className={`relative ${className}`}>
      <input
        type="text"
        value={localValue}
        onInput={handleChange}
        placeholder={placeholder}
        className="input input-sm input-bordered w-full pr-8"
        autoComplete="off"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-ghost btn-xs btn-circle"
        >
          ✕
        </button>
      )}
    </div>
  );
}
