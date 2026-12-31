import type { Look, Theme } from "@/data/appearance";

interface Choices {
  look: Look;
  theme: Theme;
}

/** Remembers a choice for the visitor's next page. public/theme.js reads it back. */
export function saveChoice<Name extends keyof Choices>(
  name: Name,
  value: Choices[Name],
) {
  try {
    localStorage.setItem(name, value);
  } catch {
    // Storage is blocked, so the choice lasts until the page is reloaded.
  }
}
