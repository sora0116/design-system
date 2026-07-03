import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  resolve: {
    alias: [
      {
        find: "@personal-ds/react/example",
        replacement: resolve(__dirname, "../../packages/react/src/example.tsx")
      },
      {
        find: "@personal-ds/react/tokens",
        replacement: resolve(__dirname, "../../packages/react/src/tokens.ts")
      },
      {
        find: "@personal-ds/react",
        replacement: resolve(__dirname, "../../packages/react/src/index.tsx")
      }
    ]
  },
  plugins: [react()]
});
