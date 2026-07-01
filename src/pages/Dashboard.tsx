import { motion } from "framer-motion";
import { ArrowDownUp, BadgeDollarSign, Coins, ReceiptText, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedPage } from "../components/AnimatedPage";
import { fadeUp, staggerContainer } from "../components/animations";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { useLanguageContext } from "../context/useLanguageContext";
import { useTransactions } from "../context/useTransactions";
import { formatMoney, getSummaryStats } from "../utils/currency";
import { translateCurrencyName, type TranslationKey } from "../utils/translations";

export function Dashboard() {
  const { language, t } = useLanguageContext();
  const { transactions } = useTransactions();
  const stats = getSummaryStats(transactions);
  const latestTransactions = transactions.slice(0, 5);
  const locale = language === "ru" ? "ru-RU" : "en-US";

  const summaryItems = [
    { labelKey: "buy", value: stats.totalBuyAmount, color: "bg-amber-400" },
    { labelKey: "sell", value: stats.totalSellAmount, color: "bg-indigo-400" },
    { labelKey: "profit", value: Math.abs(stats.totalProfit), color: "bg-teal-400" },
  ] satisfies Array<{ labelKey: TranslationKey; value: number; color: string }>;

  return (
    <AnimatedPage className="page-shell">
      <PageHeader
        eyebrow={t("dashboardEyebrow")}
        title={t("dashboardTitle")}
        description={t("dashboardDescription")}
        action={
          <Link to="/calculator">
            <Button icon={<ArrowDownUp size={17} />} className="w-full sm:w-auto">
              {t("newTransaction")}
            </Button>
          </Link>
        }
      />

      <motion.div
        className="mt-6 overflow-hidden rounded-lg border border-gray-800 bg-gray-950 text-white shadow-soft ring-1 ring-white/10 dark:bg-gray-900"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="grid gap-6 p-5 lg:grid-cols-[1fr_1.1fr] lg:p-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">
              <TrendingUp size={15} />
              {t("deskSnapshot")}
            </div>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              {stats.totalProfit >= 0 ? t("profitableFlow") : t("marginAttention")}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300">
              {t("dashboardSummary")}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {summaryItems.map((item, index) => (
              <motion.div
                key={item.labelKey}
                className="rounded-lg bg-white/8 p-4 ring-1 ring-white/10"
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.12 + index * 0.08 }}
              >
                <p className="text-sm font-medium text-gray-300">{t(item.labelKey)}</p>
                <p className="mt-2 break-words text-xl font-bold">
                  {formatMoney(item.value, language)}
                </p>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <motion.div
                    className={`h-2 rounded-full ${item.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: "66%" }}
                    transition={{ delay: 0.25 + index * 0.08, duration: 0.5 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <StatCard
            title={t("totalTransactions")}
            value={String(stats.totalTransactions)}
            helperText={t("savedOperations")}
            tone="indigo"
            icon={<ReceiptText size={22} />}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            title={t("totalProfit")}
            value={formatMoney(stats.totalProfit, language)}
            helperText={stats.totalProfit >= 0 ? t("positiveMargin") : t("needsReview")}
            tone={stats.totalProfit >= 0 ? "teal" : "rose"}
            icon={<BadgeDollarSign size={22} />}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            title={t("totalBuyAmount")}
            value={formatMoney(stats.totalBuyAmount, language)}
            helperText={t("capitalSpent")}
            tone="amber"
            icon={<Coins size={22} />}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <StatCard
            title={t("totalSellAmount")}
            value={formatMoney(stats.totalSellAmount, language)}
            helperText={t("revenueGenerated")}
            tone="teal"
            icon={<ArrowDownUp size={22} />}
          />
        </motion.div>
      </motion.div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-gray-950 dark:text-white">
              {t("recentTransactions")}
            </h2>
            <Link
              to="/transactions"
              className="focus-ring rounded-lg px-2 py-1 text-sm font-semibold text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-500/10"
            >
              {t("viewAll")}
            </Link>
          </div>
          {latestTransactions.length > 0 ? (
            <div className="mt-4 space-y-3">
              {latestTransactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  className="flex flex-col gap-3 rounded-lg border border-gray-100 p-4 transition-colors hover:border-teal-200 hover:bg-teal-50/40 dark:border-gray-800 dark:hover:border-teal-500/30 dark:hover:bg-teal-500/5 sm:flex-row sm:items-center sm:justify-between"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div>
                    <p className="font-semibold text-gray-950 dark:text-white">
                      {translateCurrencyName(transaction.currencyName, language)}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(transaction.createdAt).toLocaleDateString(locale)} -{" "}
                      {t("amountLower")} {transaction.amount.toLocaleString(locale)}
                    </p>
                  </div>
                  <p
                    className={`font-bold ${
                      transaction.profit >= 0 ? "text-teal-700 dark:text-teal-300" : "text-rose-600"
                    }`}
                  >
                    {formatMoney(transaction.profit, language)}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <EmptyState
                icon={<ReceiptText size={24} />}
                title={t("noTransactionsYet")}
                description={t("emptyDashboard")}
                action={
                  <Link to="/calculator">
                    <Button>{t("addTransaction")}</Button>
                  </Link>
                }
              />
            </div>
          )}
        </Card>

        <Card className="p-5">
          <h2 className="text-lg font-semibold text-gray-950 dark:text-white">
            {t("performanceMix")}
          </h2>
          <div className="mt-5 space-y-4">
            {[
              { label: t("totalBuyAmount"), value: stats.totalBuyAmount, color: "bg-amber-500" },
              { label: t("totalSellAmount"), value: stats.totalSellAmount, color: "bg-indigo-500" },
              { label: t("profit"), value: Math.abs(stats.totalProfit), color: "bg-teal-500" },
            ].map((item, index, items) => {
              const max = Math.max(...items.map((entry) => entry.value), 1);
              const width = `${Math.max((item.value / max) * 100, 6)}%`;
              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-600 dark:text-gray-300">{item.label}</span>
                    <span className="font-semibold text-gray-950 dark:text-white">
                      {formatMoney(item.value, language)}
                    </span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-gray-100 dark:bg-gray-800">
                    <motion.div
                      className={`h-3 rounded-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width }}
                      transition={{ duration: 0.55, delay: index * 0.08 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </AnimatedPage>
  );
}
