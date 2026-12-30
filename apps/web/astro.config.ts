import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://andrewmazariegos.dev",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Keeps scripts and styles in files, because public/_headers blocks inline ones.
    build: { assetsInlineLimit: 0 },
  },
});
