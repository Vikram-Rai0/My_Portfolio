"use client";

// Applies the saved or system theme before first paint, so there is no flash.
const themeScript = `(function () {
  try {
    var theme = null;
    try { theme = localStorage.getItem("portfolio-theme"); } catch (e) {}
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    var root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#111714" : "#ffffff");
  } catch (e) {}
})();`;

/**
 * The script only needs to run from the server-rendered HTML. Rendering it on
 * the client as well triggers React 19's dev warning about <script> tags in
 * components, so the client render returns nothing.
 */
export default function ThemeScript() {
  if (typeof window !== "undefined") return null;

  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}