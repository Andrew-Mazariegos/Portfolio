import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([
    "**/dist/",
    "**/.astro/",
    "**/.wrangler/",
    "**/playwright-report/",
    "**/test-results/",
  ]),
  eslint.configs.recommended,
  tseslint.configs.strict,
  astro.configs["flat/recommended"],
  astro.configs["flat/jsx-a11y-strict"],
  {
    files: ["**/*.{jsx,tsx}"],
    ...jsxA11y.configs.strict,
  },
);
