import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-950 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-[36ch] break-words text-sm leading-6 text-gray-600 dark:text-gray-400 sm:max-w-3xl sm:text-base">
          {description}
        </p>
      </div>
      {action && <div className="w-full sm:w-auto sm:shrink-0">{action}</div>}
    </div>
  );
}
