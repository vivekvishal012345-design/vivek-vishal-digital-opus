import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "vv-theme";

function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let savedTheme: Theme = "dark";

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isTheme(saved)) savedTheme = saved;
    } catch {
      // Storage may be unavailable in private browsing or restricted contexts.
    }

    setTheme(savedTheme);
    applyTheme(savedTheme);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The current page still changes theme even when persistence is unavailable.
    }
  };

  return { theme, toggle, mounted };
}
