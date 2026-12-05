"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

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

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // React resets <html> attributes on the development remount; re-apply.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolveTheme();
    notify();
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;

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
      <span className="theme-switch-icons" aria-hidden="true">
        <Sun strokeWidth={2} />
        <Moon strokeWidth={2} />
      </span>
      <span className="theme-switch-knob" aria-hidden="true">
        <Sun className="theme-switch-icon-sun" strokeWidth={2.25} />
        <Moon className="theme-switch-icon-moon" strokeWidth={2.25} />
      </span>
    </button>
  );
}
