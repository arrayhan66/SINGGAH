// SLIDEUP-START
import { useLayoutEffect, useRef } from "react";

function reducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useSlideUp({ staggerCols = 0 } = {}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return undefined;

    if (reducedMotion()) {
      el.classList.add("slideup", "is-in", "is-settled");
      return undefined;
    }

    el.classList.add("slideup");

    const cols = staggerCols > 0 ? Array.from(el.querySelectorAll(".sf-col")).slice(0, staggerCols) : [];
    for (let i = 0; i < cols.length; i++) {
      cols[i].style.setProperty("--sl-d", i * 60 + "ms");
    }

    let revealed = false;
    let touchTimer = 0;
    let loadTimer = 0;
    let settleTimer = 0;
    let io = null;

    const clearTimers = () => {
      if (touchTimer) { clearTimeout(touchTimer); touchTimer = 0; }
      if (loadTimer) { clearTimeout(loadTimer); loadTimer = 0; }
      if (settleTimer) { clearTimeout(settleTimer); settleTimer = 0; }
    };

    const settle = () => {
      el.classList.add("is-settled");
      for (const col of cols) col.classList.add("is-settled");
    };

    const doReveal = (immediate) => {
      if (revealed) return;
      revealed = true;
      clearTimers();
      if (io) { io.disconnect(); io = null; }

      if (immediate || reducedMotion()) {
        el.classList.add("is-in", "is-settled");
        for (const col of cols) col.classList.add("is-in", "is-settled");
        return;
      }

      el.classList.add("is-in");
      for (const col of cols) col.classList.add("is-in");

      const onEnd = (e) => {
        if (e.target === el && e.propertyName === "translate") settle();
      };
      el.addEventListener("transitionend", onEnd, { once: false });
      const maxDelay = cols.length > 0 ? (cols.length - 1) * 60 : 0;
      settleTimer = setTimeout(() => {
        settle();
        el.removeEventListener("transitionend", onEnd);
      }, 900 + maxDelay);
    };

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;

    // already scrolled past
    if (r.bottom <= 0) {
      doReveal(true);
      return undefined;
    }

    const inViewAtLoad = r.top < vh && r.bottom > 0;

    if (inViewAtLoad) {
      touchTimer = setTimeout(() => { if (!revealed) doReveal(true); }, 1500);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!revealed) doReveal(false);
        });
      });
    } else {
      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && !revealed) doReveal(false);
            }
          },
          { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
        );
        io.observe(el);
      } else {
        doReveal(false);
      }
      loadTimer = setTimeout(() => {
        if (revealed) return;
        const rr = el.getBoundingClientRect();
        const vhh = window.innerHeight || document.documentElement.clientHeight || 0;
        if (rr.top < vhh && rr.bottom > 0) doReveal(true);
      }, 4000);
    }

    const onCheck = () => {
      if (revealed) return;
      const rr = el.getBoundingClientRect();
      const vhh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (rr.bottom <= 0) { doReveal(true); return; }
      if (rr.top < vhh - vhh * 0.08 && rr.bottom > 0) doReveal(false);
      else if (rr.top < vhh && rr.bottom > 0) {
        if (!touchTimer) touchTimer = setTimeout(() => { if (!revealed) doReveal(true); }, 1500);
      }
    };

    const onFirstScroll = () => {
      onCheck();
    };

    window.addEventListener("load", onCheck);
    window.addEventListener("pageshow", onCheck);
    window.addEventListener("resize", onCheck);
    window.addEventListener("scroll", onFirstScroll, { passive: true });

    requestAnimationFrame(onCheck);
    setTimeout(onCheck, 0);
    setTimeout(onCheck, 120);

    return () => {
      clearTimers();
      if (io) { io.disconnect(); io = null; }
      window.removeEventListener("load", onCheck);
      window.removeEventListener("pageshow", onCheck);
      window.removeEventListener("resize", onCheck);
      window.removeEventListener("scroll", onFirstScroll);
    };
  }, [staggerCols]);

  return ref;
}
// SLIDEUP-END
