"use client";

import home from "../page.module.css";
import styles from "./page.module.css";
import Header from "../Header";
import PageTransition from "../PageTransition";
import Tabs from "../Tabs";
import { COST, SHARES, TICKER, pct, signedUsd, tone, usd, usePortfolio } from "../portfolio";

export default function Analysis() {
  const { value, total, totalPct, daily, dailyPct } = usePortfolio();
  const toneClass = (n: number) => tone(n, { up: styles.red, down: styles.blue });

  return (
    <PageTransition>
      <div className={home.page}>
        <Header title="토스증권" action="관리" />
        <Tabs active="/analysis" />

        <main className={home.main}>
          <section className={`${home.card} ${styles.summary}`}>
            <div className={styles.label}>총 수익</div>
            <div className={`${styles.total} ${toneClass(total) ?? ""}`}>
              {signedUsd(total)} ({pct(totalPct, 1)})
            </div>
            <dl className={styles.stats}>
              <div>
                <dt>원금</dt>
                <dd>{usd(COST)}</dd>
              </div>
              <div>
                <dt>평가금</dt>
                <dd>{usd(value)}</dd>
              </div>
              <div>
                <dt>일간 수익</dt>
                <dd className={toneClass(daily)}>
                  {signedUsd(daily)} ({pct(dailyPct, 2)})
                </dd>
              </div>
            </dl>
          </section>

          <section className={`${home.card} ${styles.breakdown}`}>
            <h2>종목별 수익</h2>
            <div className={styles.row}>
              <span>
                <span className={styles.ticker}>{TICKER}</span>
                <span className={styles.sub}>{SHARES}주</span>
              </span>
              <span className={toneClass(total)}>{signedUsd(total)}</span>
            </div>
          </section>
        </main>
      </div>
    </PageTransition>
  );
}
