"use client";

import styles from "./page.module.css";
import Header from "../Header";
import PageTransition from "../PageTransition";
import { TRADES, usd } from "../portfolio";

export default function History() {
  return (
    <PageTransition>
      <div className={styles.page}>
        <Header title="거래 내역" backHref="/" />
        <ul className={styles.list}>
          {TRADES.map((t) => (
            <li key={`${t.date} ${t.time}`} className={styles.trade}>
              <div className={styles.date}>{t.date}</div>
              <div className={styles.row}>
                <span>
                  {t.ticker} {t.shares}주 구매
                </span>
                <span className={styles.amount}>-{usd(t.amount)}</span>
              </div>
              <div className={styles.time}>{t.time}</div>
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}
