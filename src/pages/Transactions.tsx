import { motion } from "framer-motion";
import { Search, Trash2, WalletCards } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedPage } from "../components/AnimatedPage";
import { fadeUp, staggerContainer } from "../components/animations";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { Select } from "../components/ui/Select";
import { Table } from "../components/ui/Table";
import { useLanguageContext } from "../context/useLanguageContext";
import { useTransactions } from "../context/useTransactions";
import { formatMoney, formatNumber, formatPercent, getTransactionStatus } from "../utils/currency";
import { translateCurrencyName } from "../utils/translations";

type FilterValue = "all" | "profit" | "loss";

export function Transactions() {
  const { language, t } = useLanguageContext();
  const { transactions, deleteTransaction, clearTransactions } = useTransactions();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const locale = language === "ru" ? "ru-RU" : "en-US";

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const localizedName = translateCurrencyName(transaction.currencyName, language).toLowerCase();
      const matchesSearch = localizedName.includes(search.toLowerCase());
      const status = getTransactionStatus(transaction.profit);
      const matchesFilter = filter === "all" || status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [filter, language, search, transactions]);

  return (
    <AnimatedPage className="page-shell">
      <PageHeader
        eyebrow={t("transactionsEyebrow")}
        title={t("transactionsTitle")}
        description={t("transactionsDescription")}
        action={
          transactions.length > 0 && (
            <Button
              variant="danger"
              icon={<Trash2 size={17} />}
              onClick={clearTransactions}
              className="w-full sm:w-auto"
            >
              {t("clearAll")}
            </Button>
          )
        }
      />

      <motion.div
        className="mt-6 grid gap-4 lg:grid-cols-[1fr_240px]"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <Input
            label={t("searchCurrency")}
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <Select
            label={t("filter")}
            value={filter}
            onChange={(event) => setFilter(event.target.value as FilterValue)}
          >
            <option value="all">{t("allRecords")}</option>
            <option value="profit">{t("profitOnly")}</option>
            <option value="loss">{t("lossOnly")}</option>
          </Select>
        </motion.div>
      </motion.div>

      <div className="mt-6">
        {transactions.length === 0 ? (
          <EmptyState
            icon={<WalletCards size={24} />}
            title={t("noSavedTransactions")}
            description={t("emptyTransactions")}
          />
        ) : filteredTransactions.length === 0 ? (
          <EmptyState
            icon={<Search size={24} />}
            title={t("noMatches")}
            description={t("noMatchesDescription")}
          />
        ) : (
          <>
            <motion.div
              className="grid gap-3 md:hidden"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {filteredTransactions.map((transaction) => {
                const status = getTransactionStatus(transaction.profit);
                const name = translateCurrencyName(transaction.currencyName, language);
                return (
                  <motion.div key={transaction.id} variants={fadeUp}>
                    <Card className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-gray-950 dark:text-white">{name}</p>
                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {new Date(transaction.createdAt).toLocaleDateString(locale)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`${t("delete")} ${name}`}
                          onClick={() => deleteTransaction(transaction.id)}
                          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-gray-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-950">
                          <p className="text-gray-500 dark:text-gray-400">{t("rate")}</p>
                          <p className="mt-1 font-semibold text-gray-950 dark:text-white">
                            {formatNumber(transaction.buyRate, language)} /{" "}
                            {formatNumber(transaction.sellRate, language)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-950">
                          <p className="text-gray-500 dark:text-gray-400">{t("amount")}</p>
                          <p className="mt-1 font-semibold text-gray-950 dark:text-white">
                            {formatNumber(transaction.amount, language)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-950">
                          <p className="text-gray-500 dark:text-gray-400">{t("sale")}</p>
                          <p className="mt-1 font-semibold text-gray-950 dark:text-white">
                            {formatMoney(transaction.sellTotal, language)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-950">
                          <p className="text-gray-500 dark:text-gray-400">{t("profit")}</p>
                          <p
                            className={`mt-1 font-bold ${
                              status === "loss"
                                ? "text-rose-600"
                                : "text-teal-700 dark:text-teal-300"
                            }`}
                          >
                            {formatMoney(transaction.profit, language)}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            <div className="hidden md:block">
              <Table
                headers={[
                  t("currency"),
                  t("rate"),
                  t("amount"),
                  t("buy"),
                  t("sell"),
                  t("profit"),
                  t("date"),
                  t("action"),
                ]}
              >
                {filteredTransactions.map((transaction, index) => {
                  const status = getTransactionStatus(transaction.profit);
                  const name = translateCurrencyName(transaction.currencyName, language);
                  return (
                    <motion.tr
                      key={transaction.id}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-950"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.035 }}
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="font-semibold text-gray-950 dark:text-white">{name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {formatPercent(transaction.profitPercentage)}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {formatNumber(transaction.buyRate, language)} /{" "}
                        {formatNumber(transaction.sellRate, language)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {formatNumber(transaction.amount, language)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {formatMoney(transaction.buyTotal, language)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {formatMoney(transaction.sellTotal, language)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                            status === "profit"
                              ? "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300"
                              : status === "loss"
                                ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          }`}
                        >
                          {formatMoney(transaction.profit, language)}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {new Date(transaction.createdAt).toLocaleDateString(locale)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <button
                          type="button"
                          aria-label={`${t("delete")} ${name}`}
                          onClick={() => deleteTransaction(transaction.id)}
                          className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-gray-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </Table>
            </div>
          </>
        )}
      </div>
    </AnimatedPage>
  );
}
