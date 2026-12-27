const THEME_KEY = "theme";

function readSavedTheme() {
  try {
    return window.localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // The theme still works for this visit when storage is unavailable.
  }
}

function updateThemeButton(button, isDark) {
  if (!button) return;
  button.innerHTML = `<i class="fas ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
  button.setAttribute("aria-label", isDark ? "Use light theme" : "Use dark theme");
  button.setAttribute("title", isDark ? "Use light theme" : "Use dark theme");
}

export function initTheme() {
  const buttons = [
    document.getElementById("theme-toggle"),
    document.getElementById("theme-toggle-desktop"),
  ].filter(Boolean);
  const root = document.documentElement;
  const applyTheme = (isDark) => {
    root.classList.toggle("dark", isDark);
    buttons.forEach((button) => updateThemeButton(button, isDark));
  };

  applyTheme(readSavedTheme() === "dark");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const isDark = !root.classList.contains("dark");
      applyTheme(isDark);
      saveTheme(isDark ? "dark" : "light");
    });
  });
}
