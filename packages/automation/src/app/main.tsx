import { render } from "preact";
import { App } from "./App";

// 🔥 Импорт стилей из ui-kit как строку
import styleText from "../../../ui-kit/src/style.css?inline";

console.log("Injected Styles:", styleText);

const MOUNT_ID = "userScriptPanel-root";

function injectPanel() {
  const host = document.createElement("div");
  host.id = MOUNT_ID;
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
