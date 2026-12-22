"use client";

import { useEffect } from "react";

const LERP = 0.09;

// Wheel events inside these keep native scrolling (modals, chat, menus).
const NATIVE_SCROLL_SELECTOR = '[role="dialog"], .chatbot-window, .mobile-menu, [data-native-scroll]';

/* Lenis-style smooth wheel scrolling: wheel input moves a target, and each
 * frame the page glides toward it. Keyboard, scrollbar, touch and anchor
 * jumps stay native — the target re-syncs whenever we're not gliding. */
export default function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let gliding = false;
    let raf = 0;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    const tick = () => {
      current += (target - current) * LERP;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        gliding = false;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      if (gliding) raf = requestAnimationFrame(tick);
    };

    const onWheel = e => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target instanceof Element && e.target.closest(NATIVE_SCROLL_SELECTOR)) return;

      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (!gliding) {
        target = current = window.scrollY;
        gliding = true;
        raf = requestAnimationFrame(tick);
      }
      target = Math.max(0, Math.min(maxScroll(), target + delta));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);
}
