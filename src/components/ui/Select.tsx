import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export function Select({ label, id, children, className = "", ...props }: SelectProps) {
  const selectId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="block" htmlFor={selectId}>
      <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
        {label}
      </span>
      <select
        id={selectId}
        className={`focus-ring w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
