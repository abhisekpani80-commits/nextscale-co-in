"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type CurrencyCode = "INR" | "USD";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  toggleCurrency: () => void;
  hydrated: boolean;
  formatRetainer: (inrAmount: number, usdAmount: number) => string;
}

const STORAGE_KEY = "nextscale_currency";

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

function detectTimezoneCurrency(): CurrencyCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
      return "INR";
    }
    return "USD";
  } catch {
    return "INR";
  }
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("INR");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "INR" || saved === "USD") {
        setCurrencyState(saved);
      } else {
        setCurrencyState(detectTimezoneCurrency());
      }
    } catch {
      setCurrencyState("INR");
    } finally {
      setHydrated(true);
    }
  }, []);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const toggleCurrency = () => {
    setCurrency(currency === "INR" ? "USD" : "INR");
  };

  const formatRetainer = (inrAmount: number, usdAmount: number) => {
    if (currency === "INR") {
      return `INR ${inrAmount.toLocaleString("en-IN")}/mo`;
    }
    return `$${usdAmount.toLocaleString("en-US")}/mo`;
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, toggleCurrency, hydrated, formatRetainer }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
}
