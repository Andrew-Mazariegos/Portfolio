import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://andrewmazariegos.dev",
  vite: {
    plugins: [tailwindcss()],
    // Keeps scripts and styles in files, because public/_headers blocks inline ones.
    build: { assetsInlineLimit: 0 },
  },
});
