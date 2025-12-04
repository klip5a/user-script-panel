import { useEffect, useMemo, useState } from "preact/hooks";
import { GearIcon, LightningBoltIcon, MagicWandIcon } from "@radix-ui/react-icons";
import {
  FeaturesList,
  IconButton,
  MiniLauncher,
  PanelShell,
  Toggle,
  WindowWrapper,
} from "@workspace/ui-kit";
import {
  detectAuth,
  readCookie,
  useFeaturesList,
  useInjectedStyle,
  useStoredFlag,
  useStoredPlacement,
  type ActiveWindow,
  type PanelPlacement,
} from "@workspace/shared";
import { sortHighlight } from "@workspace/features";

export function AppDev() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [enabled] = useStoredFlag("userScriptPanel.enabled", true);
  const [placement, setPlacement] = useStoredPlacement("userScriptPanel.placement", "bottom");
  const [activeWindow, setActiveWindow] = useState<ActiveWindow>(null);

  const features = useFeaturesList();

  useEffect(() => {
    if (enabled && features.enhancements) {
      sortHighlight.start();
    } else {
      sortHighlight.stop();
    }
  }, [enabled]);

  const auth = useMemo(detectAuth, []);
  const userName = useMemo(() => {
    const w = window as typeof window & { BX?: any };
    const bx = w.BX;
    const name = readCookie("BITRIX_SM_NAME");
    const last = readCookie("BITRIX_SM_LAST_NAME");
    const login = readCookie("BITRIX_SM_LOGIN");
    const base = [last, name].filter(Boolean).join(" ");
    const bxName = bx && bx.message ? bx.message("USER_NAME") : undefined;
    return base || login || bxName || undefined;
  }, []); // CSS-инъекция

  useInjectedStyle(
    "userScriptPanel-hide-widgets",
    `
      .cback, .cback .mes, .cback .open_form {
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `,
    enabled && disableWidgets
  );

  const handleOpenWindow = (w: ActiveWindow) => {
    if (!enabled) return;
    setPanelOpen(true);
    setActiveWindow((current) => (current === w ? null : w));
  };

  const closeAllWindows = () => setActiveWindow(null);

  useEffect(() => {
    if (!panelOpen) setActiveWindow(null);
  }, [panelOpen]);

  return (
    <>
      <MiniLauncher
        open={panelOpen}
        onToggle={() => setPanelOpen((v) => !v)}
        placement={placement}
      />

      {panelOpen && (
        <PanelShell placement={placement}>
          <IconButton
            icon={<LightningBoltIcon />}
            label="Улучшения"
            onClick={() => setActiveWindow("enhancements")}
            active={activeWindow === "enhancements"}
          />
          <IconButton
            icon={<GearIcon />}
            label="Настройки"
            onClick={() => setActiveWindow("settings")}
            active={activeWindow === "settings"}
          />
          <IconButton
            icon={<MagicWandIcon />}
            label="Стили"
            onClick={() => setActiveWindow("styles")}
            active={activeWindow === "styles"}
          />
        </PanelShell>
      )}

      {activeWindow === "enhancements" && (
        <WindowWrapper
          title="Настройки"
          onClose={() => setActiveWindow(null)}
          placement={placement}
        >
          <FeaturesList itemsList={features.enhancements} />
        </WindowWrapper>
      )}

      {activeWindow === "settings" && (
        <WindowWrapper
          title="Настройки"
          onClose={() => setActiveWindow(null)}
          placement={placement}
        >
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
          </div>
        </WindowWrapper>
      )}

      {activeWindow === "styles" && (
        <WindowWrapper title="Стили" onClose={() => setActiveWindow(null)} placement={placement}>
          <div className="flex flex-col gap-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span>Скрыть виджеты</span>
              <Toggle checked={disableWidgets} onChange={setDisableWidgets} />
            </label>
          </div>
        </WindowWrapper>
      )}
    </>
  );
}

// Updated after fixing import
