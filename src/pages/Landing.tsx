import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Calculator,
  Database,
  Moon,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedPage } from "../components/AnimatedPage";
import { fadeUp, staggerContainer } from "../components/animations";
import { LanguageToggle } from "../components/LanguageToggle";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useLanguageContext } from "../context/useLanguageContext";
import { translateCurrencyName, type TranslationKey } from "../utils/translations";

const features = [
  {
    titleKey: "featureFastTitle",
    descriptionKey: "featureFastDescription",
    icon: Calculator,
  },
  {
    titleKey: "featureStorageTitle",
    descriptionKey: "featureStorageDescription",
    icon: Database,
  },
  {
    titleKey: "featureLayoutTitle",
    descriptionKey: "featureLayoutDescription",
    icon: BarChart3,
  },
  {
    titleKey: "featureThemeTitle",
    descriptionKey: "featureThemeDescription",
    icon: Moon,
  },
] satisfies Array<{
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: typeof Calculator;
}>;

export function Landing() {
  const { language, t } = useLanguageContext();

  return (
    <AnimatedPage className="min-h-screen bg-white text-gray-950 transition-colors duration-300 dark:bg-gray-950 dark:text-white">
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="focus-ring flex items-center gap-3 rounded-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-950 text-white shadow-sm dark:bg-teal-400 dark:text-gray-950">
              <ArrowLeftRight size={21} />
            </span>
            <span className="text-sm font-bold sm:text-lg">{t("appName")}</span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle compact />
            <Link to="/dashboard">
              <Button icon={<ArrowRight size={17} />} className="px-3 sm:px-4">
                <span className="hidden sm:inline">{t("openDashboard")}</span>
                <span className="sm:hidden">{t("openShort")}</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="surface-grid relative overflow-hidden border-b border-gray-100 bg-slate-50 dark:border-gray-800 dark:bg-gray-950">
          <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-teal-100/70 via-cyan-50/60 to-transparent dark:from-teal-500/10 dark:via-cyan-500/5" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8 lg:py-20">
            <motion.div
              className="flex flex-col justify-center"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300"
              >
                <BadgeCheck size={16} />
                {t("landingBadge")}
              </motion.div>
              <motion.h1
                variants={fadeUp}
                className="mt-6 max-w-3xl text-4xl font-bold tracking-normal text-gray-950 dark:text-white sm:text-5xl lg:text-6xl"
              >
                {t("landingTitle")}
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300"
              >
                {t("landingDescription")}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
                {["React Router", "TypeScript", "LocalStorage", "Responsive UI"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-bold text-gray-700 shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/dashboard">
                  <Button icon={<ArrowRight size={18} />} className="w-full sm:w-auto">
                    {t("goToDashboard")}
                  </Button>
                </Link>
                <Link to="/calculator">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    {t("openCalculator")}
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            >
              <Card className="overflow-hidden p-3">
                <div className="rounded-lg bg-gray-950 p-4 text-white shadow-2xl shadow-gray-950/20">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-sm text-teal-200">{t("todayMargin")}</p>
                      <p className="mt-1 text-3xl font-bold">$1,428.75</p>
                    </div>
                    <div className="rounded-lg bg-teal-400/15 px-3 py-2 text-sm font-semibold text-teal-200">
                      +8.4%
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {["USD", "EUR", "GBP"].map((currency, index) => (
                      <div key={currency} className="rounded-lg bg-white/8 p-3">
                        <p className="text-sm text-gray-300">{currency}</p>
                        <div className="mt-4 flex h-20 items-end gap-1 rounded-lg bg-white/5 p-2">
                          {[36, 52, 45, 64, 58, 76].map((height, barIndex) => (
                            <motion.span
                              key={`${currency}-${barIndex}`}
                              className="flex-1 rounded-sm bg-teal-300/70"
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ delay: 0.35 + barIndex * 0.04, duration: 0.45 }}
                            />
                          ))}
                        </div>
                        <p className="mt-3 text-sm font-semibold">
                          {index === 1 ? "-1.2%" : `+${(index + 2) * 2.1}%`}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-lg bg-white p-4 text-gray-950">
                    <div className="grid grid-cols-4 gap-3 text-xs font-semibold text-gray-500">
                      <span>{t("currency")}</span>
                      <span>{t("buy")}</span>
                      <span>{t("sell")}</span>
                      <span>{t("profit")}</span>
                    </div>
                    {["Доллар США", "Евро", "Британский фунт"].map((name, index) => (
                      <div
                        key={name}
                        className="mt-3 grid grid-cols-4 gap-3 rounded-lg bg-gray-50 p-3 text-sm"
                      >
                        <span className="font-semibold">
                          {translateCurrencyName(name, language)}
                        </span>
                        <span>{47 + index}.20</span>
                        <span>{48 + index}.10</span>
                        <span className={index === 1 ? "text-rose-600" : "text-teal-700"}>
                          {index === 1 ? "-$84" : "$326"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">
              {t("whyProjectWorks")}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-950 dark:text-white">
              {t("skillsTitle")}
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">{t("skillsDescription")}</p>
          </motion.div>

          <motion.div
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {features.map((feature) => (
              <motion.div key={feature.titleKey} variants={fadeUp}>
                <Card className="h-full p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                    <feature.icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-gray-950 dark:text-white">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {t(feature.descriptionKey)}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="border-t border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                <ShieldCheck size={17} />
                {t("frontendOnly")}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-gray-950 dark:text-white">
                {t("readyToManage")}
              </h2>
            </div>
            <Link to="/dashboard">
              <Button icon={<ArrowRight size={17} />} className="w-full sm:w-auto">
                {t("launchApp")}
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </AnimatedPage>
  );
}
