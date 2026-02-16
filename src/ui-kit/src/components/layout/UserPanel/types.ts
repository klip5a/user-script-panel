import type { ComponentChildren, VNode } from "preact";
import type { ActiveWindow } from "@workspace/shared";

/** Конфигурация кнопки в PanelShell */
export interface ShellButtonConfig {
  id: ActiveWindow;
  icon: VNode<unknown>;
  label: string;
}

/** Конфигурация окна */
export interface WindowConfig {
  id: ActiveWindow;
  title: string;
  content: ComponentChildren;
}

/** Props для UserPanel */
export interface UserPanelProps {
  /** Скрыть секцию "Улучшения" */
  hideEnhancements?: boolean;

  /** Дополнительные кнопки в PanelShell (после стандартных) */
  extraShellButtons?: ShellButtonConfig[];

  /** Дополнительные окна */
  extraWindows?: WindowConfig[];

  /** Дополнительный контент в окно "Стили" */
  stylesExtraContent?: ComponentChildren;

  /** Дополнительный контент в окно "Настройки" */
  settingsExtraContent?: ComponentChildren;

  /** Ключ хранения для enabled */
  enabledStorageKey?: string;

  /** Ключ хранения для placement */
  placementStorageKey?: string;

  /** Дефолтное расположение */
  defaultPlacement?: "left" | "bottom" | "right";
}
