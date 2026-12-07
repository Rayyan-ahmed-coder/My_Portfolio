import { Sparkles, X } from "lucide-react";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { warn } from "../core/logger.js";
import { prefersReducedMotion } from "../core/utilities.js";

const PORTFOLIO_VERSION = "v7.1";
const VISIBLE_DURATION_MS = 6_500;
const FADE_DURATION_MS = 280;

export default function UpdateNotification(): React.JSX.Element | null {
  const [shouldRender, setShouldRender] = useState(false);
  const toastRef = useRef<HTMLDivElement | null>(null);
  const dismissTimerRef = useRef<number | null>(null);
  const fadeAnimationRef = useRef<Animation | null>(null);

  const markVersionSeen = useCallback((): void => {
    try {
      localStorage.setItem("portfolio_version_key", PORTFOLIO_VERSION);
    } catch (error) {
      warn("update-notification", "Could not save the dismissed update", error);
    }
  }, []);

  const dismiss = useCallback((): void => {
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }

    const toast = toastRef.current;
    if (!toast) {
      markVersionSeen();
      setShouldRender(false);
      return;
    }

    if (prefersReducedMotion()) {
      markVersionSeen();
      setShouldRender(false);
      return;
    }

    fadeAnimationRef.current?.cancel();
    fadeAnimationRef.current = toast.animate(
      [
        { opacity: 1, transform: "translate3d(-50%, 0, 0)" },
        { opacity: 0, transform: "translate3d(-50%, -10px, 0)" },
      ],
      {
        duration: FADE_DURATION_MS,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "forwards",
      },
    );
    fadeAnimationRef.current.onfinish = () => {
      markVersionSeen();
      setShouldRender(false);
    };
  }, [markVersionSeen]);

  useEffect(() => {
    let mounted = true;
    let showFrame = 0;

    try {
      if (localStorage.getItem("portfolio_version_key") !== PORTFOLIO_VERSION) {
        showFrame = requestAnimationFrame(() => {
          if (!mounted) return;
          setShouldRender(true);
          dismissTimerRef.current = window.setTimeout(dismiss, VISIBLE_DURATION_MS);
        });
      }
    } catch (error) {
      warn("update-notification", "Update notification unavailable", error);
    }

    return () => {
      mounted = false;
      if (showFrame) cancelAnimationFrame(showFrame);
      if (dismissTimerRef.current !== null) window.clearTimeout(dismissTimerRef.current);
      fadeAnimationRef.current?.cancel();
    };
  }, [dismiss]);

  if (!shouldRender) return null;

  return (
    <div className="update-toast" ref={toastRef}>
      <Sparkles className="update-toast-icon" size={16} aria-hidden="true" />
      <div className="update-toast-copy" role="status" aria-live="polite" aria-atomic="true">
        <strong className="update-toast-title">Portfolio updated</strong>
        <span className="update-toast-version">{PORTFOLIO_VERSION}</span>
      </div>
      <button className="update-toast-dismiss" type="button" aria-label="Dismiss update notification" onClick={dismiss}>
        <X size={17} aria-hidden="true" />
      </button>
    </div>
  );
}
