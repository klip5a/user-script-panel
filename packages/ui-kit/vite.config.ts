import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import path from "node:path";

export default defineConfig({
  plugins: [preact()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "UIKit",
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format}.js`,
    },
    rollupOptions: {
      external: ["preact", "@workspace/shared", "@workspace/features"],
      output: {
        globals: {
          preact: "Preact",
          "@workspace/shared": "Shared",
          "@workspace/features": "Features",
        },
      },
    },
    outDir: "dist",
    sourcemap: true,
  },
  resolve: {
    alias: {
      "@workspace/shared": path.resolve(__dirname, "../shared"),
      "@workspace/features": path.resolve(__dirname, "../features"),
    },
  },
});
