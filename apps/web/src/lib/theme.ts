export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/**
 * A saved choice wins; otherwise follow the visitor's system setting.
 *
 * BaseLayout copies this function's source into an inline script, so it must
 * not use anything from outside its own body.
 */
export function resolveTheme(
  saved: string | null,
  systemPrefersDark: boolean,
): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return systemPrefersDark ? "dark" : "light";
}
