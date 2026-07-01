import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string;
}

export function Input({ label, helperText, error, id, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
        {label}
      </span>
      <input
        id={inputId}
        className={`focus-ring w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-950 shadow-sm transition placeholder:text-gray-400 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder:text-gray-500 ${error ? "border-rose-400" : ""} ${className}`}
        {...props}
      />
      {(helperText || error) && (
        <span className={`mt-1.5 block text-xs ${error ? "text-rose-600" : "text-gray-500"}`}>
          {error ?? helperText}
        </span>
      )}
    </label>
  );
}
