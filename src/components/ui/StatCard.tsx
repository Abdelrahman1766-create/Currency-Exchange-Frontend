import type { ReactNode } from "react";
import { Card } from "./Card";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  tone?: "teal" | "indigo" | "amber" | "rose";
  helperText?: string;
}

const tones = {
  teal: "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300",
  indigo: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  rose: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export function StatCard({ title, value, icon, tone = "teal", helperText }: StatCardProps) {
  return (
    <Card className="group p-5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-200 dark:hover:border-teal-500/30">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-3 break-words text-2xl font-bold text-gray-950 dark:text-white">
            {value}
          </p>
          {helperText && (
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
          )}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
