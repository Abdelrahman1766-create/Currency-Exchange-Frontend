import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <motion.div
      className={`rounded-lg border border-gray-200/80 bg-white shadow-soft ring-1 ring-white/60 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900 dark:ring-white/5 ${className}`}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
