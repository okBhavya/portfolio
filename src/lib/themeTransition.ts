import type { DeskTheme } from "@/components/ThemeProvider";

export function switchTheme(
  nextTheme: DeskTheme,
  applyThemeToDom: (theme: DeskTheme) => void
): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    applyThemeToDom(nextTheme);
    return;
  }

  const root = document.documentElement;
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const commit = () => {
    root.classList.add("theme-switching");
    applyThemeToDom(nextTheme);
    // Flush CSS custom property inheritance once cleanly before re-enabling transitions
    void window.getComputedStyle(root).opacity;
    window.requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  };

  if ("startViewTransition" in document && !prefersReducedMotion) {
    (
      document as Document & {
        startViewTransition: (cb: () => void) => unknown;
      }
    ).startViewTransition(commit);
    return;
  }

  commit();
}
