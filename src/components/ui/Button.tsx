import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  icon?: ReactNode;
  children?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-900/10 hover:from-teal-500 hover:to-cyan-500 disabled:from-teal-300 disabled:to-cyan-300 dark:from-teal-500 dark:to-cyan-400 dark:text-gray-950",
  secondary:
    "border border-gray-200 bg-white text-gray-800 shadow-sm hover:border-teal-200 hover:bg-teal-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800",
  ghost:
    "text-gray-600 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 disabled:bg-rose-300 dark:bg-rose-500 dark:hover:bg-rose-400",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  icon,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      className={`focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      whileHover={props.disabled ? undefined : { y: -1 }}
      whileTap={props.disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.18 }}
      {...props}
    >
      {icon}
      {children}
    </motion.button>
  );
}
