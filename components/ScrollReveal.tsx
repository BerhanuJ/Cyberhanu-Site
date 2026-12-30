"use client";

import { useEffect } from "react";

/**
 * Eases in everything marked `data-reveal` as it scrolls into view.
 *
 * Only content still below the screen is hidden first, so nothing flashes on arrival and
 * the page stays complete without JavaScript or with reduced motion.
 */
export function ScrollReveal() {
  useEffect(() => {
    // Safari on iPhone shows :active styles only when the page listens for touches.
    const onTouch = () => {};
    document.addEventListener("touchstart", onTouch, { passive: true });
    const stopTouch = () => document.removeEventListener("touchstart", onTouch);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return stopTouch;

    // Next.js keeps recently visited pages hidden in the document. Those have no boxes.
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (item) =>
        item.dataset.reveal !== "shown" &&
        item.getClientRects().length > 0 &&
        item.getBoundingClientRect().top > window.innerHeight,
    );
    const views = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also show what was jumped past, such as after pressing End.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.setAttribute("data-reveal", "shown");
          views.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const item of waiting) {
      item.setAttribute("data-reveal", "waiting");
      views.observe(item);
    }

    return () => {
      stopTouch();
      views.disconnect();
      // What was already shown stays shown when the visitor comes back.
      for (const item of waiting) {
        if (item.dataset.reveal === "waiting") item.setAttribute("data-reveal", "");
      }
    };
  }, []);

  return null;
}
