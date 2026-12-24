(function () {
  "use strict";

  const THEME_STORAGE_KEY = "trpg-scenario-tool-theme";
  const THEMES = new Set(["light", "dark"]);

  function systemTheme() {
    const mediaQuery = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
    return mediaQuery?.matches ? "dark" : "light";
  }

  function storedTheme() {
    try {
      const theme = window.localStorage.getItem(THEME_STORAGE_KEY);
      return THEMES.has(theme) ? theme : null;
    } catch (error) {
      return null;
    }
  }

  function applyTheme(root, theme) {
    const nextTheme = THEMES.has(theme) ? theme : systemTheme();
    root.dataset.theme = nextTheme;
    return nextTheme;
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // Theme switching still works when browser storage is unavailable.
    }
  }

  function syncToggleButton(button, theme) {
    if (!button) return;
    const isDark = theme === "dark";
    const icon = button.querySelector("i");
    if (icon) {
      icon.className = `fa-solid ${isDark ? "fa-sun" : "fa-moon"}`;
    }
    const nextLabel = isDark ? "ライトモードに切り替え" : "ダークモードに切り替え";
    button.setAttribute("aria-label", nextLabel);
    button.dataset.tooltip = nextLabel;
    button.setAttribute("aria-pressed", String(isDark));
  }

  function applyInitialTheme(root = document.documentElement) {
    return applyTheme(root, storedTheme() || systemTheme());
  }

  function initializeThemeUi({ root = document.documentElement, toggleButton } = {}) {
    let activeTheme = applyTheme(root, root.dataset.theme || storedTheme() || systemTheme());
    syncToggleButton(toggleButton, activeTheme);

    toggleButton?.addEventListener("click", () => {
      activeTheme = applyTheme(root, activeTheme === "dark" ? "light" : "dark");
      saveTheme(activeTheme);
      syncToggleButton(toggleButton, activeTheme);
    });

    const mediaQuery = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
    mediaQuery?.addEventListener?.("change", () => {
      if (storedTheme()) return;
      activeTheme = applyTheme(root, systemTheme());
      syncToggleButton(toggleButton, activeTheme);
    });
  }

  window.TrpgThemeUi = {
    applyInitialTheme,
    initializeThemeUi
  };

  applyInitialTheme();
}());
