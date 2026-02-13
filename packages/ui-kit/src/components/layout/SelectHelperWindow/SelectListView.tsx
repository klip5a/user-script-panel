import type { SelectInfo } from "@workspace/shared";
import { SelectItem } from "./SelectItem";

interface Props {
  selects: SelectInfo[];
  onScan: () => void;
  onSelect: (info: SelectInfo) => void;
  onSort: (id: string) => void;
  onHighlight: (id: string) => void;
  isScanning: boolean;
}

export function SelectListView({
  selects,
  onScan,
  onSelect,
  onSort,
  onHighlight,
  isScanning,
}: Props) {
  return (
    <div className="flex flex-col gap-3">
      {/* Кнопка сканирования */}
      <button className="btn btn-primary btn-sm" onClick={onScan} disabled={isScanning}>
        {isScanning ? (
          <>
            <span className="loading loading-spinner loading-xs" />
            Сканирование...
          </>
        ) : (
          <>🔍 Сканировать страницу</>
        )}
      </button>

      {/* Список select'ов */}
      {selects.length > 0 ? (
        <div className="flex flex-col gap-1">
          <p className="text-xs text-base-content/60 mb-1">Найдено: {selects.length} select'ов</p>
          <div className="divider my-0" />
          <div className="flex flex-col gap-1 max-h-[300px] overflow-y-auto">
            {selects.map((info) => (
              <SelectItem
                key={info.id}
                info={info}
                onSort={onSort}
                onHighlight={onHighlight}
                onClick={onSelect}
              />
            ))}
          </div>
        </div>
      ) : (
        !isScanning && (
          <p className="text-sm text-base-content/60 text-center py-4">
            Нажмите «Сканировать» для поиска select'ов на странице
          </p>
        )
      )}
    </div>
  );
}
