import { defineConfig } from "vite";

export default defineConfig({
  base: "/poitx3d-site/",
  build: {
    target: "es2022",
    sourcemap: false
  }
});