import { motion } from "framer-motion";
import { Languages, Moon, Sun } from "lucide-react";
import { AnimatedPage } from "../components/AnimatedPage";
import { fadeUp, staggerContainer } from "../components/animations";
import { ThemeToggle } from "../components/ThemeToggle";
import { Card } from "../components/ui/Card";
import { PageHeader } from "../components/ui/PageHeader";
import { Select } from "../components/ui/Select";
import { useLanguageContext } from "../context/useLanguageContext";
import { useThemeContext } from "../context/useThemeContext";
import type { DirectionMode, ThemeMode } from "../hooks/useTheme";
import type { LanguageCode } from "../utils/translations";

export function Settings() {
  const { language, setLanguage, t } = useLanguageContext();
  const { theme, direction, setTheme, setDirection, isDark } = useThemeContext();

  return (
    <AnimatedPage className="page-shell">
      <PageHeader
        eyebrow={t("settingsEyebrow")}
        title={t("settingsTitle")}
        description={t("settingsDescription")}
      />

      <motion.div
        className="mt-6 grid gap-6 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
                <Languages size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-gray-950 dark:text-white">
                  {t("languageTitle")}
                </h2>
                <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {t("languageDescription")}
                </p>
                <div className="mt-5">
                  <Select
                    label={t("languagePreference")}
                    value={language}
                    onChange={(event) => setLanguage(event.target.value as LanguageCode)}
                  >
                    <option value="ru">{t("russian")}</option>
                    <option value="en">{t("english")}</option>
                  </Select>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                {isDark ? <Moon size={22} /> : <Sun size={22} />}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-gray-950 dark:text-white">
                  {t("themeTitle")}
                </h2>
                <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {t("themeDescription")}
                </p>
                <div className="mt-5 space-y-3">
                  <Select
                    label={t("themePreference")}
                    value={theme}
                    onChange={(event) => setTheme(event.target.value as ThemeMode)}
                  >
                    <option value="light">{t("lightTheme")}</option>
                    <option value="dark">{t("darkTheme")}</option>
                  </Select>
                  <div>
                    <ThemeToggle />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card className="h-full p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                <Languages size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-gray-950 dark:text-white">
                  {t("directionTitle")}
                </h2>
                <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {t("directionDescription")}
                </p>
                <div className="mt-5">
                  <Select
                    label={t("layoutDirection")}
                    value={direction}
                    onChange={(event) => setDirection(event.target.value as DirectionMode)}
                  >
                    <option value="ltr">{t("ltr")}</option>
                    <option value="rtl">{t("rtl")}</option>
                  </Select>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatedPage>
  );
}
