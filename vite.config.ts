import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Tauri 2 推荐配置：固定端口 1420，不清屏，方便看 Rust 报错
export default defineConfig({
  plugins: [vue()],
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: "127.0.0.1",
  },
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
  },
});
