import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist/", "**/.*/"]),
  eslint.configs.recommended,
  tseslint.configs.strict,
  astro.configs["flat/recommended"],
  astro.configs["flat/jsx-a11y-strict"],
);
