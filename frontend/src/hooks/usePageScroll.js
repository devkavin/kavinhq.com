import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useReducedMotion from "./useReducedMotionPreference";

export default function usePageScroll(enabled) {
  const reduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    if (!enabled) return;
    const backToTop = () => {
      window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
      document.querySelector(".site-nav > a")?.focus({ preventScroll: true });
    };
    window.addEventListener("kavinhq:scroll-top", backToTop);
    return () => window.removeEventListener("kavinhq:scroll-top", backToTop);
  }, [enabled, reduced]);

  useEffect(() => {
    const hash = location.hash.slice(1);
    let observer;
    let timeout;
    const scroll = () => {
      if (!hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return true;
      }
      const target = document.getElementById(hash);
      if (!target) return false;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
      return true;
    };

    const frame = requestAnimationFrame(() => {
      if (scroll()) return;
      observer = new MutationObserver(() => {
        if (!scroll()) return;
        observer.disconnect();
        clearTimeout(timeout);
      });
      observer.observe(document.getElementById("site-content") ?? document.body, { childList: true, subtree: true });
      timeout = window.setTimeout(() => observer.disconnect(), 10000);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      observer?.disconnect();
    };
  }, [location.pathname, location.hash, location.key, reduced]);
}
