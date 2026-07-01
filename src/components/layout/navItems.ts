import { Calculator, Home, LayoutDashboard, ReceiptText, Settings } from "lucide-react";
import type { TranslationKey } from "../../utils/translations";

export const navItems = [
  { labelKey: "navHome", path: "/", icon: Home },
  { labelKey: "navDashboard", path: "/dashboard", icon: LayoutDashboard },
  { labelKey: "navCalculator", path: "/calculator", icon: Calculator },
  { labelKey: "navTransactions", path: "/transactions", icon: ReceiptText },
  { labelKey: "navSettings", path: "/settings", icon: Settings },
] satisfies Array<{ labelKey: TranslationKey; path: string; icon: typeof Home }>;
