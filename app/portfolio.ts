"use client";

import { useEffect, useState } from "react";

// The QNDX position: 4 shares bought 2026-09-28 18:30 KST (pre-market) for $99.68.
export const TICKER = "QNDX";
export const SHARES = 4;
export const COST = 99.68;
export const AVG_PRICE = COST / SHARES;

// Every trade in the account, newest first.
export const TRADES = [{ date: "9월 28일", time: "18:30", ticker: TICKER, shares: SHARES, amount: COST }];

// Shown until the first live quote arrives, or always if no API key is configured.
const FALLBACK_QUOTE = { price: 21.97, prevClose: 21.46 }; // 2026-11-27 close

const FINNHUB_KEY = process.env.NEXT_PUBLIC_FINNHUB_KEY;
const REFRESH_MS = 60_000;

type Quote = { price: number; prevClose: number };

async function fetchQuote(signal: AbortSignal): Promise<Quote | null> {
  const url = `https://finnhub.io/api/v1/quote?symbol=${TICKER}&token=${FINNHUB_KEY}`;
  const res = await fetch(url, { signal, cache: "no-store" });
  if (!res.ok) return null;
  const { c, pc } = (await res.json()) as { c?: number; pc?: number };
  // Finnhub answers an unknown or unsupported symbol with zeros instead of an error.
  return c && pc ? { price: c, prevClose: pc } : null;
}

export function usePortfolio() {
  const [quote, setQuote] = useState<Quote>(FALLBACK_QUOTE);

  useEffect(() => {
    if (!FINNHUB_KEY) return;
    const controller = new AbortController();
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      fetchQuote(controller.signal)
        .then((q) => q && setQuote(q))
        .catch(() => {}); // keep showing the last good quote
    };
    refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const value = SHARES * quote.price;
  const total = value - COST;
  const daily = SHARES * (quote.price - quote.prevClose);
  return {
    price: quote.price,
    priceChange: quote.price - quote.prevClose,
    value,
    total,
    totalPct: (total / COST) * 100,
    daily,
    dailyPct: ((quote.price - quote.prevClose) / quote.prevClose) * 100,
  };
}

const sign = (n: number) => (n < 0 ? "-" : n > 0 ? "+" : "");

export const usd = (n: number) => `$${n.toFixed(2)}`;
export const signedUsd = (n: number) => `${sign(n)}${usd(Math.abs(n))}`;
export const signedNum = (n: number) => `${sign(n)}${Math.abs(n).toFixed(2)}`;
export const pct = (n: number, digits: number) => `${Math.abs(n).toFixed(digits)}%`;
export const signedPct = (n: number, digits: number) => `${sign(n)}${pct(n, digits)}`;

// Korean convention: gains red, losses blue.
export const tone = <T,>(n: number, classes: { up: T; down: T }) =>
  n > 0 ? classes.up : n < 0 ? classes.down : undefined;
