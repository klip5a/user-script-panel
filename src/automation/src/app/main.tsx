import { render } from "preact";
import { App } from "./App";

// Импорт стилей из ui-kit как строку
import styleText from "@workspace/ui-kit/style.css?inline";

const MOUNT_ID = "userScriptPanel-root";

/**
 * Определяет тему панели на основе темы сайта (инвертированная)
 * Если сайт светлый — панель тёмная (контрастная)
 * Если сайт тёмный — панель светлая
 */
function detectTheme(): "theme-light" | "theme-dark" {
  if (document.body.classList.contains("theme-light")) {
    // Сайт светлый → панель тёмная
    return "theme-dark";
  }
  // Сайт тёмный → панель светлая
  return "theme-light";
}

/**
 * Обновляет CSS переменные внутри Shadow DOM на основе темы
 */
function updateThemeVariables(root: HTMLElement, theme: "theme-light" | "theme-dark") {
  // Удаляем старый класс темы и добавляем новый
  root.classList.remove("theme-light", "theme-dark");
  root.classList.add(theme);

  // Устанавливаем data-theme для DaisyUI компонентов
  const daisyTheme = theme === "theme-dark" ? "dark" : "light";
  root.setAttribute("data-theme", daisyTheme);
}

function injectPanel() {
  const host = document.createElement("div");
  host.id = MOUNT_ID;
  host.style.position = "fixed";
  host.style.top = "0";
  host.style.left = "0";
  host.style.width = "0";
  host.style.height = "0";
  host.style.zIndex = "10000";
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  // Инъекция стилей в Shadow DOM
  const style = document.createElement("style");
  style.textContent = styleText;
  shadow.appendChild(style);

  // Монтирование приложения
  const root = document.createElement("div");

  // Определяем начальную тему
  const initialTheme = detectTheme();
  root.classList.add(initialTheme);
  // Устанавливаем data-theme для DaisyUI компонентов
  root.setAttribute("data-theme", initialTheme === "theme-dark" ? "dark" : "light");
  shadow.appendChild(root);

  render(<App />, root);

  // MutationObserver для отслеживания изменений класса на body
  // Используем нативный MutationObserver через window для избежания конфликтов с полифилами
  try {
    const NativeMutationObserver = (
      window as unknown as { MutationObserver: typeof MutationObserver }
    ).MutationObserver;
    const observer = new NativeMutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes" && mutation.attributeName === "class") {
          const newTheme = detectTheme();
          updateThemeVariables(root, newTheme);
        }
      }
    });

    // Начинаем наблюдение за изменениями класса на body
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
  } catch (error) {
    // Fallback: периодическая проверка темы
    let lastTheme = initialTheme;
    setInterval(() => {
      const newTheme = detectTheme();
      if (newTheme !== lastTheme) {
        lastTheme = newTheme;
        updateThemeVariables(root, newTheme);
      }
    }, 1000);
  }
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
