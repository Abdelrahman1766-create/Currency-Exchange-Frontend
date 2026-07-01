import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

export type ThemeMode = "light" | "dark";
export type DirectionMode = "ltr" | "rtl";

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>("ce-theme", "light");
  const [direction, setDirection] = useLocalStorage<DirectionMode>("ce-direction", "ltr");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dir = direction;
  }, [theme, direction]);

  return {
    theme,
    direction,
    isDark: theme === "dark",
    setTheme,
    setDirection,
    toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
  };
}
