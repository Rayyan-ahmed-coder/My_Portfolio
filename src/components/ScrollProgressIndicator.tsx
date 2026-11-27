import React, { useEffect, useRef } from "react";

export default function ScrollProgressIndicator(): React.JSX.Element {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()")) {
      return;
    }

    const indicator = indicatorRef.current;
    if (!indicator) return;

    let maxScroll = 0;
    let rafId = 0;
    let pendingTrailing = false;
    let lastProgress = -1;

    const update = (): void => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      const rounded = Math.round(progress * 10000) / 10000;
      if (rounded !== lastProgress) {
        lastProgress = rounded;
        indicator.style.setProperty("--scroll-progress", String(rounded));
      }
    };

    const onFrame = (): void => {
      rafId = 0;
      if (pendingTrailing) {
        pendingTrailing = false;
        update();
        rafId = requestAnimationFrame(onFrame);
      }
    };

    // Leading-edge rAF throttle: updates immediately on first event,
    // then caps subsequent updates to 1 per display frame
    const scheduleUpdate = (): void => {
      if (rafId === 0) {
        update();
        rafId = requestAnimationFrame(onFrame);
      } else {
        pendingTrailing = true;
      }
    };

    const measure = (): void => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      update();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(document.documentElement);
    }

    measure();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={indicatorRef} className="scroll-progress-indicator" aria-hidden="true" />;
}
