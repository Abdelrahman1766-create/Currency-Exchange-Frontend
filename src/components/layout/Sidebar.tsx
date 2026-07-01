import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeftRight, Sparkles } from "lucide-react";
import { useLanguageContext } from "../../context/useLanguageContext";
import { navItems } from "./navItems";

export function Sidebar() {
  const { t } = useLanguageContext();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-gray-200 bg-white/95 px-4 py-5 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95 lg:block">
      <NavLink to="/" className="focus-ring flex items-center gap-3 rounded-lg px-2 py-1">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-950 text-white shadow-sm dark:bg-teal-500">
          <ArrowLeftRight size={22} />
        </span>
        <span>
          <span className="block text-sm font-semibold text-gray-500 dark:text-gray-400">
            {t("appName").split(" ")[0]}
          </span>
          <span className="block text-lg font-bold text-gray-950 dark:text-white">
            {t("appName").split(" ").slice(1).join(" ")}
          </span>
        </span>
      </NavLink>

      <nav className="mt-8 space-y-1.5">
        {navItems.slice(1).map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `focus-ring flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-gray-950 text-white shadow-sm dark:bg-teal-500 dark:text-gray-950"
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

      <div className="absolute inset-x-4 bottom-5 rounded-lg border border-teal-200 bg-teal-50 p-4 dark:border-teal-500/20 dark:bg-teal-500/10">
        <div className="flex items-center gap-2 text-sm font-bold text-teal-800 dark:text-teal-200">
          <Sparkles size={16} />
          {t("portfolioReady")}
        </div>
        <p className="mt-2 text-sm leading-5 text-teal-700 dark:text-teal-100/80">
          {t("portfolioNote")}
        </p>
      </div>
    </aside>
  );
}
