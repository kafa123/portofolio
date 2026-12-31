"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { eclipseBurst } from "./eclipse-burst";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readStored(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

function resolveTheme(): Theme {
  const stored = readStored();
  if (stored) {
    return stored;
  }

  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const media = window.matchMedia(DARK_QUERY);
  const onMediaChange = (event: MediaQueryListEvent) => {
    if (readStored() === null) {
      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
    }
    listener();
  };

  const onStorage = () => {
    document.documentElement.dataset.theme = resolveTheme();
    listener();
  };

  media.addEventListener("change", onMediaChange);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onMediaChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

const CRATERS = [
  [74, 27, 6],
  [69, 36, 3],
  [28, 55, 4.5],
  [42, 60, 2],
  [39, 80, 3.5],
  [52, 87, 5],
  [80, 66, 2.5],
  [76, 72, 2],
  [58, 57, 1.5],
  [35, 27, 2],
];

function Moon() {
  const id = useId();

  return (
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id={`${id}-base`} cx="72%" cy="32%" r="80%">
          <stop offset="0" stopColor="#f6f4ef" />
          <stop offset="0.5" stopColor="#c2c1be" />
          <stop offset="1" stopColor="#77777a" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <circle cx="50" cy="50" r="50" fill={`url(#${id}-base)`} />
        <g fill="#6f7076" opacity="0.45" filter={`url(#${id}-soft)`}>
          <path d="M20 22q16-12 30-2t2 20q-6 8-18 6t-18-8q-4-10 4-16z" />
          <path d="M52 48q14-6 18 8t-4 26q-12 8-16-4t-6-18q0-9 8-12z" />
          <path d="M8 52q10-6 18 4t4 18q-12 6-18-4t-4-18z" />
        </g>
        {CRATERS.map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} fill="#8d8d90" opacity="0.55" />
            <circle
              cx={x - r * 0.2}
              cy={y + r * 0.2}
              r={r * 0.75}
              fill="#d8d6d2"
              opacity="0.6"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const sunRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  // React resets <html> attributes on the development remount; re-apply.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolveTheme();
    notify();
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      delete document.documentElement.dataset.themeAnim;
    },
    [],
  );

  const toggle = useCallback(() => {
    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset.theme = next;
    root.dataset.themeAnim = next;

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      delete root.dataset.themeAnim;
    }, 2000);

    if (sunRef.current) {
      eclipseBurst(sunRef.current, next);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private modes.
    }

    notify();
  }, []);

  const dark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="theme-switch"
    >
      <span  className="theme-switch-sun" aria-hidden="true" />
      <span ref={sunRef} className="theme-switch-moon" aria-hidden="true">
        <Moon />
      </span>
    </button>
  );
}
