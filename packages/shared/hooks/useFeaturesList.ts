import type { FeatureToggleItem } from "../types";
import { useStoredFlag } from "./useStoredFlag";
import {} from "@workspace/features"

export function useFeaturesList() {
  const [disableWidgets, setDisableWidgets] = useStoredFlag(
    "userScriptPanel.widgets.disabled",
    false
  );

  const sortHighlight = useSort

  return {
    styles: [
      {
        id: "hideWidgets",
        title: "Скрыть виджеты",
        description: "Отключение плавающих чатов и кнопок обратного звонка",
        enabled: disableWidgets,
        onToggle: setDisableWidgets,
      },
    ] as FeatureToggleItem[],

    enhancements: [
      {
        id: "sort-Highlight",
        title: "Подсветка seo_sort",
        description: "Показывает seo_sort и выделяет `> 5000`",
        enabled: sortHighlightEnable,
        onToggle: setSortHighlightEnable,
      },
    ] as FeatureToggleItem[],
  };
}
