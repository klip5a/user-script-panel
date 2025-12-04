import type { JSX } from "preact";
import { Toggle } from "@workspace/ui-kit";

type StylesWindowProps = {
  disableWidgets: boolean;
  onToggleWidgets: () => void;
  seoSortEnabled: boolean;
  onToggleSeoSort: () => void;
};

export function StylesWindow({
  disableWidgets,
  onToggleWidgets,
  seoSortEnabled,
  onToggleSeoSort,
}: StylesWindowProps): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-neutral-300">
        Отключение плавающих виджетов чатов или кнопок обратного звонка.
      </p>
      {/* Список в стиле Настроек iOS */}
      <div className="flex flex-col gap-2 bg-neutral-700/50 rounded-lg p-3 border border-neutral-600/50">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-neutral-100">Скрыть виджеты</span>
          {/* Используем DaisyUI 'toggle' */}
          <Toggle checked={disableWidgets} onChange={onToggleWidgets} />
        </label>
      </div>
      <div className="h-px bg-neutral-700/50 mx-1" /> {/* Разделитель */}
      {/* SEO инструменты */}
      <p className="text-sm text-neutral-300">Инструменты SEO специалиста</p>
      <div className="flex flex-col gap-2 bg-neutral-700/50 rounded-lg p-3 border border-neutral-600/50">
        <label className="flex items-center justify-between cursor-pointer">
          <div className="flex flex-col">
            <span className="text-neutral-100">Подсветка сортировки</span>
            <span className="text-[10px] text-neutral-400">
              Показывает seo_sort и выделяет `&gt;` 5000
            </span>
          </div>
          <Toggle checked={seoSortEnabled} onChange={onToggleSeoSort} />
        </label>
      </div>
    </div>
  );
}
