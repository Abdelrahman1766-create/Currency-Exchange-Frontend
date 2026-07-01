import { AnimatePresence, motion } from "framer-motion";
import { Calculator as CalculatorIcon, Plus, RotateCcw } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { AnimatedPage } from "../components/AnimatedPage";
import { fadeUp, staggerContainer } from "../components/animations";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { PageHeader } from "../components/ui/PageHeader";
import { useLanguageContext } from "../context/useLanguageContext";
import { useTransactions } from "../context/useTransactions";
import type { TransactionFormValues } from "../types/transaction";
import { calculateTransaction, formatMoney, formatPercent } from "../utils/currency";
import type { TranslationKey } from "../utils/translations";

const initialForm: TransactionFormValues = {
  currencyName: "",
  buyRate: "",
  sellRate: "",
  amount: "",
};

export function Calculator() {
  const { language, t } = useLanguageContext();
  const { addTransaction } = useTransactions();
  const [form, setForm] = useState<TransactionFormValues>(initialForm);
  const [message, setMessage] = useState("");

  const preview = useMemo(() => {
    const numericValues = {
      buyRate: Number(form.buyRate),
      sellRate: Number(form.sellRate),
      amount: Number(form.amount),
    };

    const canCalculate =
      form.currencyName.trim().length > 0 &&
      numericValues.buyRate > 0 &&
      numericValues.sellRate > 0 &&
      numericValues.amount > 0;

    if (!canCalculate) return null;
    return calculateTransaction({
      currencyName: form.currencyName,
      ...numericValues,
    });
  }, [form.amount, form.buyRate, form.currencyName, form.sellRate]);

  function updateField(field: keyof TransactionFormValues, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!preview) return;

    addTransaction({
      currencyName: preview.currencyName,
      buyRate: preview.buyRate,
      sellRate: preview.sellRate,
      amount: preview.amount,
    });
    setForm(initialForm);
    setMessage(t("transactionSaved"));
  }

  const resultRows = [
    { labelKey: "buyTotal", value: preview ? formatMoney(preview.buyTotal, language) : formatMoney(0, language) },
    { labelKey: "sellTotal", value: preview ? formatMoney(preview.sellTotal, language) : formatMoney(0, language) },
    { labelKey: "profit", value: preview ? formatMoney(preview.profit, language) : formatMoney(0, language) },
    { labelKey: "profitPercentage", value: preview ? formatPercent(preview.profitPercentage) : "0.00%" },
  ] satisfies Array<{ labelKey: TranslationKey; value: string }>;

  return (
    <AnimatedPage className="page-shell">
      <PageHeader
        eyebrow={t("calculatorEyebrow")}
        title={t("calculatorTitle")}
        description={t("calculatorDescription")}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="p-5">
          <motion.form
            onSubmit={handleSubmit}
            className="grid gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <Input
                label={t("currencyName")}
                placeholder={t("currencyPlaceholder")}
                value={form.currencyName}
                onChange={(event) => updateField("currencyName", event.target.value)}
                required
              />
            </motion.div>
            <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2">
              <Input
                label={t("buyRate")}
                type="number"
                min="0"
                step="0.0001"
                placeholder="47.85"
                value={form.buyRate}
                onChange={(event) => updateField("buyRate", event.target.value)}
                required
              />
              <Input
                label={t("sellRate")}
                type="number"
                min="0"
                step="0.0001"
                placeholder="48.30"
                value={form.sellRate}
                onChange={(event) => updateField("sellRate", event.target.value)}
                required
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <Input
                label={t("amount")}
                type="number"
                min="0"
                step="0.01"
                placeholder="1200"
                value={form.amount}
                onChange={(event) => updateField("amount", event.target.value)}
                required
              />
            </motion.div>

            <AnimatePresence>
              {message && (
                <motion.p
                  className="rounded-lg bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700 dark:bg-teal-500/10 dark:text-teal-300"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
              <Button
                type="submit"
                disabled={!preview}
                icon={<Plus size={17} />}
                className="w-full sm:w-auto"
              >
                {t("addTransaction")}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setForm(initialForm);
                  setMessage("");
                }}
                icon={<RotateCcw size={17} />}
                className="w-full sm:w-auto"
              >
                {t("reset")}
              </Button>
            </motion.div>
          </motion.form>
        </Card>

        <motion.div
          className="overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-soft ring-1 ring-white/60 dark:border-gray-800 dark:bg-gray-900 dark:ring-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="bg-gray-950 p-5 text-white dark:bg-gray-900">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-400/15 text-teal-200">
                <CalculatorIcon size={22} />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{t("calculationResult")}</h2>
                <p className="text-sm text-gray-300">{t("updatesWhileTyping")}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 p-5">
            {resultRows.map((row, index) => (
              <motion.div
                key={row.labelKey}
                className="flex items-center justify-between gap-4 rounded-lg bg-gray-50 px-4 py-3 transition-colors dark:bg-gray-950"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {t(row.labelKey)}
                </span>
                <span
                  className={`text-right font-bold ${
                    row.labelKey === "profit" && preview
                      ? preview.profit >= 0
                        ? "text-teal-700 dark:text-teal-300"
                        : "text-rose-600"
                      : "text-gray-950 dark:text-white"
                  }`}
                >
                  {row.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedPage>
  );
}
