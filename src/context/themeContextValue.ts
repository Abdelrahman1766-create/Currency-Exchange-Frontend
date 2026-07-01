import { createContext } from "react";
import type { DirectionMode, ThemeMode } from "../hooks/useTheme";

export interface ThemeContextValue {
  theme: ThemeMode;
  direction: DirectionMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode | ((current: ThemeMode) => ThemeMode)) => void;
  setDirection: (direction: DirectionMode | ((current: DirectionMode) => DirectionMode)) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
