import { createContext } from "react";
import type { LanguageCode, TranslationKey } from "../utils/translations";

export interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode | ((current: LanguageCode) => LanguageCode)) => void;
  t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
