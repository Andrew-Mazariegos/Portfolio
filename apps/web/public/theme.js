/* global document, localStorage */

// Runs before the page appears, so a saved theme doesn't flash the wrong colors.
try {
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {
  // Storage is blocked, so the page follows the system setting.
}
