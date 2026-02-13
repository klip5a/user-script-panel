import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [preact(), tailwindcss()],

  root: "./playground",

  resolve: {
    alias: {
      "@workspace/ui-kit/components": path.resolve(__dirname, "./src/components"),
      "@workspace/shared": path.resolve(__dirname, "../shared"),
      "@workspace/features": path.resolve(__dirname, "../features"),
    },
  },
  optimizeDeps: {
    include: ["@workspace/shared", "@workspace/features"],
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    strictPort: false,
    open: false,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
});
