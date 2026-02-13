import type { FeatureToggleItem } from "../types";
import { useStoredFlag } from "./useStoredFlag";

export function useFeaturesList() {
  const [disableSocialWidget, setDisableSocialWidget] = useStoredFlag(
    "userScriptPanel.widgets.social.disabled",
    false,
  );
  const [disableBitrixWidgets, setDisableBitrixWidgets] = useStoredFlag(
    "userScriptPanel.widgets.bitrix.disabled",
    false,
  );
  const [disableCallbackButtons, setDisableCallbackButtons] = useStoredFlag(
    "userScriptPanel.widgets.callback.disabled",
    false,
  );
  const [sortHighlightEnable, setSortHighlightEnable] = useStoredFlag(
    "userScriptPanel.seo.enabled",
    false,
  );
  const [selectHelperEnable, setSelectHelperEnable] = useStoredFlag(
    "userScriptPanel.selectHelper.enabled",
    false,
  );

  return {
    sortHighlightEnable,
    selectHelperEnable,
    styles: [
      {
        id: "hideSocialWidget",
        title: "Скрыть виджет соцсетей",
        description: "Отключение плавающей кнопки соцсетей (.cback)",
        enabled: disableSocialWidget,
        onToggle: setDisableSocialWidget,
      },
      {
        id: "hideBitrixWidgets",
        title: "Скрыть Битрикс24",
        description: "Отключение CRM-виджетов Битрикс24",
        enabled: disableBitrixWidgets,
        onToggle: setDisableBitrixWidgets,
      },
      {
        id: "hideCallbackButtons",
        title: "Скрыть кнопки связи",
        description: "Отключение кнопок 'Заказать звонок' и 'Задать вопрос'",
        enabled: disableCallbackButtons,
        onToggle: setDisableCallbackButtons,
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
      {
        id: "selectHelper",
        title: "Поиск по select",
        description: "Добавляет кнопку поиска рядом с select'ами свойств товара",
        enabled: selectHelperEnable,
        onToggle: setSelectHelperEnable,
      },
    ] as FeatureToggleItem[],
  };
}
