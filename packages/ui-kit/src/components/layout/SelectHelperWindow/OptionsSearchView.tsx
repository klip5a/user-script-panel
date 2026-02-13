import { useState, useEffect } from "preact/hooks";
import type { SelectInfo, SelectOption } from "@workspace/shared";
import { selectHelper } from "@workspace/features";
import { SearchInput } from "../../primitives/SearchInput";
import { ArrowLeftIcon } from "@radix-ui/react-icons";

interface Props {
  selectInfo: SelectInfo;
  onBack: () => void;
  onSelectOption: (value: string) => void;
}

export function OptionsSearchView({ selectInfo, onBack, onSelectOption }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [filteredOptions, setFilteredOptions] = useState<SelectOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Загружаем опции при монтировании
  useEffect(() => {
    const selectElement = selectHelper.getSelectElement(selectInfo.id);
    if (selectElement) {
      const opts = selectHelper.getOptions(selectElement);
      setOptions(opts);
      setFilteredOptions(opts);
    }
    setIsLoading(false);
  }, [selectInfo.id]);

  // Фильтрация при изменении поискового запроса
  useEffect(() => {
    const selectElement = selectHelper.getSelectElement(selectInfo.id);
    if (!selectElement) return;

    const filtered = selectHelper.filterOptions(selectElement, searchQuery);
    setFilteredOptions(filtered);
  }, [searchQuery, selectInfo.id]);

  const handleSelectOption = (value: string) => {
    const selectElement = selectHelper.getSelectElement(selectInfo.id);
    if (selectElement) {
      selectHelper.selectOption(selectElement, value);
      onSelectOption(value);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Заголовок с кнопкой назад */}
      <div className="flex items-center gap-2">
        <button className="btn btn-ghost btn-sm btn-square" onClick={onBack} title="Назад к списку">
          <ArrowLeftIcon />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{selectInfo.label || selectInfo.name}</p>
          {selectInfo.label && (
            <p className="text-xs text-base-content/60 truncate">{selectInfo.name}</p>
          )}
        </div>
      </div>

      <div className="divider my-0" />

      {/* Поиск */}
      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Поиск опции..."
        debounceMs={200}
      />

      {/* Результаты */}
      {isLoading ? (
        <div className="flex justify-center py-4">
          <span className="loading loading-spinner loading-sm" />
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <p className="text-xs text-base-content/60">
            {searchQuery ? (
              <>
                Найдено: {filteredOptions.length} из {options.length} опций
              </>
            ) : (
              <>Всего: {options.length} опций</>
            )}
          </p>

          <div className="divider my-0" />

          <div className="flex flex-col gap-1 max-h-[250px] overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, idx) => (
                <button
                  key={`${opt.value}-${idx}`}
                  className="btn btn-ghost btn-sm justify-start text-left whitespace-normal h-auto py-2"
                  onClick={() => handleSelectOption(opt.value)}
                >
                  <span className="truncate">
                    {opt.text || <em className="text-base-content/40">(пусто)</em>}
                  </span>
                </button>
              ))
            ) : (
              <p className="text-sm text-base-content/60 text-center py-4">Ничего не найдено</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
