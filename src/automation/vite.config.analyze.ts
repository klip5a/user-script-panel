import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import monkey from "vite-plugin-monkey";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";
import path from "node:path";
import { existsSync } from "node:fs";

// Загрузка локальной конфигурации (не в git)
let localMatch: string[] = ["*://*/*"]; // Значение по умолчанию
try {
  if (existsSync("./userscript.config.local.ts")) {
    const { userscriptConfig } = await import("./userscript.config.local.ts");
    localMatch = [...userscriptConfig.match];
  }
} catch {
  // Игнорируем ошибки загрузки
}

export default defineConfig({
  plugins: [
    preact(),
    tailwindcss(),
    monkey({
      entry: "src/app/main.tsx",
      userscript: {
        name: "UserPanel",
        namespace: "workspace.automation",
        version: "1.0.0",
        description: "UserPanel",
        match: localMatch,
        author: "Klip5a",
        "run-at": "document-idle",
        grant: [],
      },
      server: {
        open: true,
      },
    }),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: "dist/stats.html",
    }),
  ],
  resolve: {
    alias: {
      "@workspace/ui-kit": path.resolve(__dirname, "../ui-kit/src"),
      "@workspace/ui-kit/style.css": path.resolve(__dirname, "../ui-kit/src/style.css"),
      "@workspace/shared": path.resolve(__dirname, "../shared"),
      "@workspace/features": path.resolve(__dirname, "../features"),
    },
    dedupe: ["preact", "preact/hooks"],
  },
  optimizeDeps: {
    include: ["@workspace/shared", "@workspace/features", "@workspace/ui-kit"],
    force: true,
  },
  server: {
    origin: "http://127.0.0.1:5173",
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  build: {
    outDir: "dist",
    minify: "terser",
    sourcemap: true,
  },
});
