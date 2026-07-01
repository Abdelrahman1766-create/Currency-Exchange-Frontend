import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { LanguageToggle } from "../LanguageToggle";
import { ThemeToggle } from "../ThemeToggle";
import { useLanguageContext } from "../../context/useLanguageContext";
import { navItems } from "./navItems";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguageContext();
  const currentPage =
    navItems.find((item) => item.path === location.pathname)?.labelKey ?? "navDashboard";

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-950/90 lg:pl-72">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label={t("openNavigation")}
            onClick={() => setIsOpen(true)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 lg:hidden"
          >
            <Menu size={22} />
          </button>
          <div className="min-w-0 flex-1 text-center lg:text-left">
            <p className="truncate text-sm font-semibold text-gray-950 dark:text-white lg:text-base">
              {t(currentPage)}
            </p>
            <p className="hidden text-xs text-gray-500 dark:text-gray-400 sm:block">
              {t("workspace")}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <LanguageToggle />
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-gray-950/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[86vw] border-r border-gray-200 bg-white p-4 shadow-2xl shadow-gray-950/20 dark:border-gray-800 dark:bg-gray-950 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-950 dark:text-white">{t("menu")}</span>
                <button
                  type="button"
                  aria-label={t("closeNavigation")}
                  onClick={() => setIsOpen(false)}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className="mt-6 space-y-1">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `focus-ring flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                          isActive
                            ? "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300"
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-900 dark:hover:text-white"
                        }`
                      }
                    >
                      <item.icon size={19} />
                      {t(item.labelKey)}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-gray-200 bg-white px-2 py-2 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
        {navItems.slice(1).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `focus-ring flex min-h-12 flex-col items-center justify-center rounded-lg text-[11px] font-semibold transition ${
                isActive
                  ? "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300"
                  : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900"
              }`
            }
          >
            <item.icon size={18} />
            <span className="mt-1">{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
