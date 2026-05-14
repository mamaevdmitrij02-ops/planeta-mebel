import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages: сайт открывается как https://USER.github.io/REPO/
// В GitHub Actions заданы GITHUB_ACTIONS и GITHUB_REPOSITORY — подставляем /REPO/
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = process.env.GITHUB_ACTIONS === "true" && repo ? `/${repo}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    open: false,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
    strictPort: false,
  },
});
