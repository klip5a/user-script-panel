import { render } from "preact";
import { App } from "./App";

// Импорт стилей из ui-kit как строку
import styleText from "@workspace/ui-kit/style.css?inline";

const MOUNT_ID = "userScriptPanel-root";

function injectPanel() {
  const host = document.createElement("div");
  host.id = MOUNT_ID;
  host.style.position = "fixed";
  host.style.top = "0";
  host.style.left = "0";
  host.style.width = "0";
  host.style.height = "0";
  host.style.zIndex = "5000";
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  // Инъекция стилей в Shadow DOM
  const style = document.createElement("style");
  style.textContent = styleText;
  shadow.appendChild(style);

  // Монтирование приложения
  const root = document.createElement("div");
  root.setAttribute("data-theme", "dark");
  shadow.appendChild(root);

  render(<App />, root);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM ready, injecting panel...");
    injectPanel();
  });
} else {
  console.log("DOM already ready, injecting panel...");
  injectPanel();
}
