import { useEffect, useState } from "preact/hooks";
import { GearIcon, MagicWandIcon } from "@radix-ui/react-icons";
import { IconButton, MiniLauncher, PanelShell, Toggle, WindowWrapper } from "@workspace/ui-kit";
import {
  useInjectedStyle,
  useStoredFlag,
  useStoredPlacement,
  type ActiveWindow,
} from "@workspace/shared";
import { sortHighlight } from "@workspace/features";

export function App() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [enabled] = useStoredFlag("userScriptPanel.enabled", true);
  const [placement, setPlacement] = useStoredPlacement("userScriptPanel.placement", "left");
  const [activeWindow, setActiveWindow] = useState<ActiveWindow>(null);

  const [disableWidgets, setDisableWidgets] = useStoredFlag("userScriptPanel..disabled", false);
  const [sortHighlightEnabled, setSortHighlightEnabled] = useStoredFlag(
    "userScriptPanel.seo.enabled",
    false
  );

  console.log("app");

  // Логика SEO
  useEffect(() => {
    if (enabled && sortHighlightEnabled) {
      sortHighlight.start();
    } else {
      sortHighlight.stop();
    }
  }, [enabled, sortHighlightEnabled]);

  // Логика скрытия виджетов
  useInjectedStyle(
    "hide-widgets",
    `.cback { opacity: 0 !important; pointer-events: none !important; }`,
    enabled && disableWidgets
  );

  return (
    <>
      <MiniLauncher
        open={panelOpen}
        onToggle={() => setPanelOpen((v) => !v)}
        placement={placement}
      />

      {enabled && panelOpen && (
        <PanelShell placement={placement}>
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

      {activeWindow === "settings" && (
        <WindowWrapper
          title="Настройки"
          onClose={() => setActiveWindow(null)}
          placement={placement}
        >
          <div className="flex flex-col gap-4">
            <p className="text-sm">Расположение:</p>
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
            <label className="flex items-center justify-between">
              <span>Скрыть виджеты</span>
              <Toggle checked={disableWidgets} onChange={setDisableWidgets} />
            </label>
            <label className="flex items-center justify-between">
              <span>SEO подсветка</span>
              <Toggle checked={sortHighlightEnabled} onChange={setSortHighlightEnabled} />
            </label>
          </div>
        </WindowWrapper>
      )}
    </>
  );
}
