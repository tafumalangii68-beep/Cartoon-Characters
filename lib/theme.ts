/**
 * Light/dark theme. The theme is applied as `data-theme` on <html> by an inline
 * script in app/layout.tsx before first paint (no flash). A choice made with the
 * toggle is saved in localStorage; without one, the system preference is used.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "cc-theme";

/** Runs in <head> before the page renders. Keep it small and dependency-free. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the theme still applies for this page view.
  }
}

/** Notifies when data-theme changes (from any toggle instance). */
export function subscribeToTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
