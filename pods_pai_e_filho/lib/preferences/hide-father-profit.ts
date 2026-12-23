"use client";

import { useSyncExternalStore } from "react";

const HIDE_FATHER_PROFIT_KEY = "pods:hide_father_profit";
const HIDE_FATHER_PROFIT_EVENT = "pods:hide-father-profit-change";
let unsavedPreference: boolean | undefined;

function readHideFatherProfit(): boolean {
  if (unsavedPreference !== undefined) return unsavedPreference;
  try {
    return window.localStorage.getItem(HIDE_FATHER_PROFIT_KEY) === "true";
  } catch {
    return false;
  }
}

function writeHideFatherProfit(value: boolean): void {
  try {
    window.localStorage.setItem(HIDE_FATHER_PROFIT_KEY, String(value));
    unsavedPreference = undefined;
  } catch {
    unsavedPreference = value;
  }
  window.dispatchEvent(new Event(HIDE_FATHER_PROFIT_EVENT));
}

function subscribe(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if ((event.key === HIDE_FATHER_PROFIT_KEY || event.key === null) && event.storageArea === window.localStorage) {
      unsavedPreference = undefined;
      onChange();
    }
  }

  window.addEventListener(HIDE_FATHER_PROFIT_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(HIDE_FATHER_PROFIT_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot() {
  // Leave the display preference unresolved until React can read browser storage.
  return null;
}

export function useHideFatherProfit() {
  const hideFatherProfit = useSyncExternalStore<boolean | null>(subscribe, readHideFatherProfit, getServerSnapshot);
  return [hideFatherProfit, writeHideFatherProfit] as const;
}
