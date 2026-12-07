/**
 * @file logger.ts
 * @description Robust structural application error monitoring and diagnostics funnel.
 * @version 1.0.4
 * @author Rayyan Ahmed
 */

export const ERROR_EVENT = "portfolio:error";

export interface ErrorEventDetail {
  scope: string;
  message: string;
  error: unknown;
}

const BADGE_STYLE =
  "background: linear-gradient(100deg in oklch, #ef476f, #8b5cf6); color: #fff; padding: 3px 7px; border-radius: 4px; font-weight: 700;";
const SCOPE_STYLE = "color: #8b5cf6; font-weight: 700;";

/**
 * Determines if the current environment is set to development.
 * @returns True if development flag is active in environmental meta.
 */
const isDev = (): boolean => {
  try {
    return Boolean(import.meta.env?.DEV);
  } catch {
    return false;
  }
};

/**
 * Normalizes unknown values safely into standard Error instances.
 * @param value Raw incoming data layer requiring validation.
 * @returns Concrete Error object structure.
 */
export const toError = (value: unknown): Error =>
  value instanceof Error ? value : new Error(typeof value === "string" ? value : JSON.stringify(value));

/**
 * Logs debug entries to the console strictly in development mode.
 * @param scope Module contextual identifier tracking the source block.
 * @param args Variadic data payload parameters to output.
 */
export const debug = (scope: string, ...args: unknown[]): void => {
  if (isDev()) console.debug("%cPORTFOLIO%c", BADGE_STYLE, SCOPE_STYLE, `[${scope}]`, ...args);
};

/**
 * Dispatches warning messages safely to the console tracker.
 * @param scope Module tracking code boundary zone.
 * @param message Structural status flag content note.
 * @param error Optional secondary diagnostic failure layer.
 */
export const warn = (scope: string, message: string, error?: unknown): void => {
  console.warn(
    "%cPORTFOLIO%c",
    BADGE_STYLE,
    SCOPE_STYLE,
    `[${scope}] ${message}`,
    ...(error === undefined ? [] : [error]),
  );
};

/**
 * Reports errors to console and fires a global diagnostic DOM event.
 * @param scope Operational layout system block code.
 * @param message Error description context string.
 * @param error Raw caught execution exception element.
 */
export const reportError = (scope: string, message: string, error: unknown): void => {
  console.error("%cPORTFOLIO%c", BADGE_STYLE, SCOPE_STYLE, `[${scope}] ${message}`, error);
  try {
    document.dispatchEvent(
      new CustomEvent<ErrorEventDetail>(ERROR_EVENT, {
        detail: { scope, message, error: toError(error) },
      }),
    );
  } catch {
    console.error("%cPORTFOLIO%c [logger] Failed to dispatch the error event.", BADGE_STYLE, SCOPE_STYLE);
  }
};

export const printConsoleWelcome = (): void => {
  console.info(
    "%c RAYYAN AHMED %c FRONTEND DEVELOPER\n%cThoughtful interfaces. Useful little details. A better web, one experience at a time.\n%cYou found the console easter egg 🎉. Thanks for being here!",
    "background: #111827; color: #fff; padding: 7px 10px; border-radius: 6px 0 0 6px; font-weight: 800; letter-spacing: .08em;",
    "background: linear-gradient(100deg, #ef476f, #8b5cf6); color: #fff; padding: 7px 10px; border-radius: 0 6px 6px 0; font-weight: 800; letter-spacing: .08em;",
    "color: #64748b; font-size: 12px; line-height: 1.7; padding-top: 8px;",
    "color: #10b981; font-weight: 700;",
  );
  console.info("%cGITHUB%c %s", BADGE_STYLE, SCOPE_STYLE, "https://github.com/Rayyan-ahmed-coder");
};

/**
 * Executes a synchronous module task inside a fail-safe try/catch block.
 * @template T Implicit runtime return type of the wrapped task.
 * @param scope Isolation boundary target tracking key.
 * @param message Descriptive message string fallback on failure.
 * @param task Code function logic block sequence to evaluate.
 * @returns Result of the task run execution loop, or undefined if faulted.
 */
export const guard = <T>(scope: string, message: string, task: () => T): T | undefined => {
  try {
    return task();
  } catch (error) {
    reportError(scope, message, error);
    return undefined;
  }
};

/**
 * Executes an asynchronous task inside a fail-safe try/catch boundary.
 * @template T Expected underlying target completion data structure.
 * @param scope Asynchronous isolation boundary tag key.
 * @param message Logging context text tracking descriptor.
 * @param task Promise-returning background worker function wrapper.
 * @returns Promise resolving to the inner task result, or undefined on exceptions.
 */
export const guardAsync = async <T>(scope: string, message: string, task: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await task();
  } catch (error) {
    reportError(scope, message, error);
    return undefined;
  }
};

/**
 * Installs global event interception boundaries for uncaught rejections.
 * @returns Automated teardown cancellation method handle.
 */
export const installGlobalErrorHandlers = (): (() => void) => {
  if (typeof window === "undefined") return () => undefined;

  const onRejection = (e: PromiseRejectionEvent) => warn("global", "Unhandled rejection", e.reason);
  const onError = (e: ErrorEvent) => warn("global", `Uncaught: ${e.message}`, e.error);

  window.addEventListener("unhandledrejection", onRejection);
  window.addEventListener("error", onError);

  return () => {
    window.removeEventListener("unhandledrejection", onRejection);
    window.removeEventListener("error", onError);
  };
};
