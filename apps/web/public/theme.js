/* global document, localStorage */

// Runs before the page appears, so a saved theme or look doesn't flash the wrong one.
try {
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
  const look = localStorage.getItem("look");
  if (look === "expressive" || look === "accessible") {
    document.documentElement.dataset.look = look;
  }
} catch {
  // Storage is blocked, so the page uses the system theme and the expressive look.
}
