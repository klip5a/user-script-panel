import type { SelectInfo } from "@workspace/shared";
import { IconButton } from "../../primitives/IconButton";
import { ArrowUpIcon, EyeOpenIcon } from "@radix-ui/react-icons";

interface Props {
  info: SelectInfo;
  onSort: (id: string) => void;
  onHighlight: (id: string) => void;
  onClick: (info: SelectInfo) => void;
}

export function SelectItem({ info, onSort, onHighlight, onClick }: Props) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-200 cursor-pointer group">
      {/* Основная информация - кликабельная */}
      <div className="flex-1 min-w-0" onClick={() => onClick(info)}>
        <div className="flex items-center gap-2">
          <span className="badge badge-sm badge-ghost">[{info.index}]</span>
          <span className="text-sm font-medium truncate">{info.label || info.name}</span>
        </div>
        {info.label && <p className="text-xs text-base-content/60 truncate mt-0.5">{info.name}</p>}
        <p className="text-xs text-base-content/40">{info.optionsCount} опций</p>
      </div>

      {/* Кнопки действий */}
      <div
        className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      >
        <IconButton icon={<ArrowUpIcon />} label="Сортировать" onClick={() => onSort(info.id)} />
        <IconButton icon={<EyeOpenIcon />} label="Показать" onClick={() => onHighlight(info.id)} />
      </div>
    </div>
  );
}
