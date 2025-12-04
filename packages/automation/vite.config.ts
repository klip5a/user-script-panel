import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import monkey from "vite-plugin-monkey";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    preact(),
    tsconfigPaths(),
    monkey({
      entry: "src/app/main.tsx",
      userscript: {
        name: "userScriptPanel",
        namespace: "workspace.automation",
        match: ["https://cnc1.ru/*", "https://www.cnc1.ru/*"],
        description: "utility panel",
        author: "Your Name",
        "run-at": "document-idle",
        grant: [],
      },
      server: {
        open: true,
      },
    }),
  ],
  optimizeDeps: {
    include: ["@workspace/shared", "@workspace/features", "@workspace/ui-kit"],
  },
  server: {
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
