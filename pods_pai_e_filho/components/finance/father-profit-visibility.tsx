"use client";

import type { ReactNode } from "react";
import { useHideFatherProfit } from "@/lib/preferences/hide-father-profit";

export function FatherProfitVisibility({ children, hideable }: { children: ReactNode; hideable: boolean }) {
  const [hideFatherProfit] = useHideFatherProfit();
  return !hideable || hideFatherProfit === false ? children : null;
}
