import { useEffect } from "react";

/**
 * dvh ignores the on-screen keyboard, which would cover the prompt. Publish the
 * visible height as --terminal-height (read by the layout in root.tsx) instead.
 */
export function useKeyboardHeight() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;

    const update = () => {
      const zoomed = Math.abs(viewport.scale - 1) > 0.01;
      const keyboardOpen = !zoomed && window.innerHeight - viewport.height > 100;
      if (keyboardOpen) {
        root.style.setProperty("--terminal-height", `${viewport.height}px`);
        // iOS pans the page to reveal the input; the resized layout already fits.
        if (viewport.offsetTop > 0) window.scrollTo(0, 0);
      } else {
        root.style.removeProperty("--terminal-height");
      }
    };

    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      root.style.removeProperty("--terminal-height");
    };
  }, []);
}
