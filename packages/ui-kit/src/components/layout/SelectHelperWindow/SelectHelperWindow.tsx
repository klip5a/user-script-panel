import { useState, useCallback } from "preact/hooks";
import type { SelectInfo } from "@workspace/shared";
import { selectHelper } from "@workspace/features";
import { SelectListView } from "./SelectListView";
import { OptionsSearchView } from "./OptionsSearchView";

interface Props {
  /** Паттерн для поиска select'ов */
  namePattern?: RegExp;
  /** Минимальное количество опций */
  minOptions?: number;
}

type ViewMode = "list" | "search";

export function SelectHelperWindow({ namePattern, minOptions }: Props) {
  // Состояние
  const [mode, setMode] = useState<ViewMode>("list");
  const [selects, setSelects] = useState<SelectInfo[]>([]);
  const [selectedSelect, setSelectedSelect] = useState<SelectInfo | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // Сканирование страницы
  const handleScan = useCallback(() => {
    setIsScanning(true);

    // Небольшая задержка для UI
    setTimeout(() => {
      const result = selectHelper.scan({
        namePattern,
        minOptions,
      });
      setSelects(result);
      setIsScanning(false);
    }, 100);
  }, [namePattern, minOptions]);

  // Выбор select для поиска опций
  const handleSelect = useCallback((info: SelectInfo) => {
    setSelectedSelect(info);
    setMode("search");
  }, []);

  // Сортировка select
  const handleSort = useCallback((id: string) => {
    const selectElement = selectHelper.getSelectElement(id);
    if (selectElement) {
      selectHelper.sortSelect(selectElement);

      // Обновляем список (количество опций могло измениться)
      setSelects((prev) =>
        prev.map((s) => (s.id === id ? { ...s, optionsCount: selectElement.options.length } : s)),
      );
    }
  }, []);

  // Подсветка select на странице
  const handleHighlight = useCallback((id: string) => {
    const selectElement = selectHelper.getSelectElement(id);
    if (selectElement) {
      selectHelper.highlightSelect(selectElement);
    }
  }, []);

  // Возврат к списку
  const handleBack = useCallback(() => {
    setMode("list");
    setSelectedSelect(null);
  }, []);

  // Выбор опции
  const handleSelectOption = useCallback(
    (/*_value: string*/) => {
      // Можно добавить уведомление или закрытие окна
      // Пока просто остаёмся в режиме поиска
    },
    [],
  );

  return (
    <div className="w-80">
      {mode === "list" ? (
        <SelectListView
          selects={selects}
          onScan={handleScan}
          onSelect={handleSelect}
          onSort={handleSort}
          onHighlight={handleHighlight}
          isScanning={isScanning}
        />
      ) : selectedSelect ? (
        <OptionsSearchView
          selectInfo={selectedSelect}
          onBack={handleBack}
          onSelectOption={handleSelectOption}
        />
      ) : null}
    </div>
  );
}
