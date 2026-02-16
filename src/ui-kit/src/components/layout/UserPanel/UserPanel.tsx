import { useState, useEffect, useRef } from "preact/hooks";
import { GearIcon, LightningBoltIcon, MagicWandIcon } from "@radix-ui/react-icons";
import {
  useFeaturesList,
  useInjectedStyle,
  useStoredFlag,
  useStoredPlacement,
  type ActiveWindow,
} from "@workspace/shared";
import { sortHighlight, selectHelper } from "@workspace/features";
import { FeaturesList, MiniLauncher, PanelShell, WindowWrapper } from "..";
import { IconButton } from "../../primitives/IconButton";
import type { UserPanelProps, ShellButtonConfig, WindowConfig } from "./types";

// CSS для скрытия виджета соцсетей
const HIDE_SOCIAL_WIDGET_CSS = `
  .cback, .cback .mes, .cback .open_form {
    opacity: 0 !important;
    pointer-events: none !important;
  }
`;

// CSS для скрытия виджетов
const HIDE_BITRIX_WIDGETS_CSS = `
  .b24-widget-button-popup,
  .b24-widget-button-social,
  .b24-widget-button-inner-container {
    display: none !important;
  }
`;

// CSS для скрытия кнопок "Заказать звонок" и "Задать вопрос"
const HIDE_CALLBACK_BUTTONS_CSS = `
  .wrap_cont .opener {
    display: none !important;
  }
`;

// CSS для скрытия involveo-widget
const HIDE_INVOLVEO_WIDGET_CSS = `
  involveo-widget {
    display: none !important;
  }
`;

export function UserPanel({
  hideEnhancements = false,
  extraShellButtons = [],
  extraWindows = [],
  stylesExtraContent,
  settingsExtraContent,
  enabledStorageKey = "userScriptPanel.enabled",
  placementStorageKey = "userScriptPanel.placement",
  defaultPlacement = "bottom",
}: UserPanelProps) {
  // === Состояние панели ===
  const [panelOpen, setPanelOpen] = useState(false);
  const [enabled] = useStoredFlag(enabledStorageKey, true);
  const [placement, setPlacement] = useStoredPlacement(placementStorageKey, defaultPlacement);
  const [activeWindow, setActiveWindow] = useState<ActiveWindow>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // === Фичи из useFeaturesList ===
  const features = useFeaturesList();

  // Находим состояния скрытия виджетов
  const hideSocialWidgetFeature = features.styles.find((f) => f.id === "hideSocialWidget");
  const disableSocialWidget = hideSocialWidgetFeature?.enabled ?? false;

  const hideBitrixWidgetsFeature = features.styles.find((f) => f.id === "hideBitrixWidgets");
  const disableBitrixWidgets = hideBitrixWidgetsFeature?.enabled ?? false;

  const hideCallbackButtonsFeature = features.styles.find((f) => f.id === "hideCallbackButtons");
  const disableCallbackButtons = hideCallbackButtonsFeature?.enabled ?? false;

  const hideInvolveoWidgetFeature = features.styles.find((f) => f.id === "hideInvolveoWidget");
  const disableInvolveoWidget = hideInvolveoWidgetFeature?.enabled ?? false;

  // === CSS инъекция (раздельная) ===
  useInjectedStyle(
    "userPanel-hide-social-widget",
    HIDE_SOCIAL_WIDGET_CSS,
    enabled && disableSocialWidget,
  );
  useInjectedStyle(
    "userPanel-hide-bitrix-widgets",
    HIDE_BITRIX_WIDGETS_CSS,
    enabled && disableBitrixWidgets,
  );
  useInjectedStyle(
    "userPanel-hide-callback-buttons",
    HIDE_CALLBACK_BUTTONS_CSS,
    enabled && disableCallbackButtons,
  );
  useInjectedStyle(
    "userPanel-hide-involveo-widget",
    HIDE_INVOLVEO_WIDGET_CSS,
    enabled && disableInvolveoWidget,
  );

  // === Эффекты ===
  useEffect(() => {
    if (!panelOpen) setActiveWindow(null);
  }, [panelOpen]);

  // Закрытие панели при клике вне её области
  useEffect(() => {
    if (!panelOpen) return;

    const handleClickOutside = () => {
      // Просто закрываем панель - клики внутри панели остановят всплытие
      setPanelOpen(false);
    };

    // Небольшая задержка, чтобы не закрыть сразу при открытии
    const timeoutId = setTimeout(() => {
      document.addEventListener("click", handleClickOutside);
    }, 10);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [panelOpen]);

  // Остановка всплытия кликов внутри панели
  const handlePanelClick = (e: Event) => {
    e.stopPropagation();
  };

  // === Sort Highlight Effect ===
  const sortHighlightFeature = features.enhancements.find((f) => f.id === "sort-Highlight");
  const sortHighlightEnabled = sortHighlightFeature?.enabled ?? false;

  useEffect(() => {
    if (sortHighlightEnabled) {
      sortHighlight.start();
    } else {
      sortHighlight.stop();
    }
  }, [sortHighlightEnabled]);

  // === Select Helper Effect ===
  const selectHelperFeature = features.enhancements.find((f) => f.id === "selectHelper");
  const selectHelperEnabled = selectHelperFeature?.enabled ?? false;

  useEffect(() => {
    if (selectHelperEnabled) {
      selectHelper.injectButtons();
    } else {
      selectHelper.removeButtons();
    }
  }, [selectHelperEnabled]);

  // === Конфигурация кнопок ===
  const shellButtons: ShellButtonConfig[] = [
    ...(hideEnhancements
      ? []
      : [
          {
            id: "enhancements" as ActiveWindow,
            icon: <LightningBoltIcon />,
            label: "Улучшения",
          },
        ]),
    {
      id: "settings" as ActiveWindow,
      icon: <GearIcon />,
      label: "Настройки",
    },
    {
      id: "styles" as ActiveWindow,
      icon: <MagicWandIcon />,
      label: "Стили",
    },
    ...extraShellButtons,
  ];

  // === Конфигурация окон ===
  const windows: WindowConfig[] = [
    ...(hideEnhancements
      ? []
      : [
          {
            id: "enhancements" as ActiveWindow,
            title: "Улучшения",
            content: <FeaturesList itemsList={features.enhancements} />,
          },
        ]),
    {
      id: "settings" as ActiveWindow,
      title: "Настройки",
      content: (
        <div className="flex flex-col gap-4">
          <p className="text-sm">Выберите расположение:</p>
          <div className="btn-group w-full">
            {(["left", "bottom", "right"] as const).map((pos) => (
              <button
                key={pos}
                className={`btn btn-sm flex-1 ${placement === pos ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setPlacement(pos)}
              >
                {pos === "left" ? "Слева" : pos === "bottom" ? "Снизу" : "Справа"}
              </button>
            ))}
          </div>
          {settingsExtraContent}
        </div>
      ),
    },
    {
      id: "styles" as ActiveWindow,
      title: "Стили",
      content: (
        <div className="flex flex-col gap-4">
          <FeaturesList itemsList={features.styles} />
          {stylesExtraContent}
        </div>
      ),
    },
    ...extraWindows,
  ];

  // === Рендер ===
  return (
    <div ref={panelRef} onClick={handlePanelClick}>
      <MiniLauncher
        open={panelOpen}
        onToggle={() => setPanelOpen((v) => !v)}
        placement={placement}
      />

      {panelOpen && (
        <PanelShell placement={placement}>
          {shellButtons.map((btn) => (
            <IconButton
              key={btn.id}
              icon={btn.icon}
              label={btn.label}
              onClick={() => setActiveWindow(btn.id)}
              active={activeWindow === btn.id}
            />
          ))}
        </PanelShell>
      )}

      {windows.map(
        (win) =>
          activeWindow === win.id && (
            <WindowWrapper
              key={win.id}
              title={win.title}
              onClose={() => setActiveWindow(null)}
              placement={placement}
            >
              {win.content}
            </WindowWrapper>
          ),
      )}
    </div>
  );
}
