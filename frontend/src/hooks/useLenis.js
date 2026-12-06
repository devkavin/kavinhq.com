import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";
import useReducedMotion from "./useReducedMotionPreference";

export default function useLenis(enabled = true) {
  const reduced = useReducedMotion();
  const location = useLocation();
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const lenis = reduced ? null : new Lenis({ duration: 1.1, smoothWheel: true });
    ref.current = lenis;
    let frame;
    const loop = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    const backToTop = () => {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "auto" });
      document.querySelector(".site-nav > a")?.focus({ preventScroll: true });
    };

    window.addEventListener("kavinhq:scroll-top", backToTop);
    if (lenis) frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("kavinhq:scroll-top", backToTop);
      cancelAnimationFrame(frame);
      lenis?.destroy();
      ref.current = null;
    };
  }, [enabled, reduced]);

  useEffect(() => {
    const hash = location.hash.slice(1);
    let observer;
    let timeout;
    const scroll = () => {
      const lenis = ref.current;
      const target = hash ? document.getElementById(hash) : null;
      if (hash && !target) return false;

      if (target) {
        target.focus({ preventScroll: true });
        if (lenis) lenis.scrollTo(target);
        else target.scrollIntoView();
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      return true;
    };

    const frame = requestAnimationFrame(() => {
      if (scroll()) return;
      observer = new MutationObserver(() => {
        if (scroll()) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      timeout = window.setTimeout(() => observer.disconnect(), 1500);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      observer?.disconnect();
    };
  }, [location.pathname, location.hash, location.key]);

  return ref;
}
