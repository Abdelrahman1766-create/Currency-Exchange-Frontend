import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguageContext } from "../context/useLanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguageContext();
  const nextLanguage = language === "ru" ? "en" : "ru";

  return (
    <motion.button
      type="button"
      onClick={() => setLanguage(nextLanguage)}
      aria-label={language === "ru" ? "Switch to English" : "Переключить на русский"}
      className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm transition-colors hover:border-teal-200 hover:bg-teal-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.18 }}
    >
      <Languages size={17} />
      <span>{language === "ru" ? "EN" : "RU"}</span>
    </motion.button>
  );
}
