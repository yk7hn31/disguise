"use client";

import overseas from "../page.module.css";
import styles from "./page.module.css";
import Header from "../../Header";
import PageTransition from "../../PageTransition";
import { AVG_PRICE, COST, SHARES, TICKER, TRADES, pct, signedUsd, tone, usd, usePortfolio } from "../../portfolio";

export default function StockDetail() {
  const { price, priceChange, value, total, totalPct, daily, dailyPct } = usePortfolio();
  const toneClass = (n: number) => tone(n, { up: overseas.red, down: overseas.blue });

  return (
    <PageTransition>
      <div className={overseas.page}>
        <Header backHref="/overseas" />

        <section className={styles.quote}>
          <div className={styles.name}>
            <span className={overseas.stockLogo}>
              나스닥
              <br />
              100
            </span>
            {TICKER}
          </div>
          <div className={styles.price}>{usd(price)}</div>
          <div className={`${styles.change} ${toneClass(priceChange) ?? ""}`}>
            어제보다 {signedUsd(priceChange)} ({pct(dailyPct, 2)})
          </div>
        </section>

        <section className={styles.section}>
          <h2>내 주식</h2>
          <dl className={overseas.stats}>
            <div className={overseas.stat}>
              <dt>1주 평균금액</dt>
              <dd>{usd(AVG_PRICE)}</dd>
            </div>
            <div className={overseas.stat}>
              <dt>보유 수량</dt>
              <dd>{SHARES}주</dd>
            </div>
            <div className={overseas.stat}>
              <dt>원금</dt>
              <dd>{usd(COST)}</dd>
            </div>
            <div className={overseas.stat}>
              <dt>평가금</dt>
              <dd>{usd(value)}</dd>
            </div>
            <div className={overseas.stat}>
              <dt>총 수익</dt>
              <dd className={toneClass(total)}>
                {signedUsd(total)} ({pct(totalPct, 1)})
              </dd>
            </div>
            <div className={overseas.stat}>
              <dt>일간 수익</dt>
              <dd className={toneClass(daily)}>
                {signedUsd(daily)} ({pct(dailyPct, 2)})
              </dd>
            </div>
          </dl>
        </section>

        <section className={styles.section}>
          <h2>거래 내역</h2>
          <dl className={overseas.stats}>
            {TRADES.filter((t) => t.ticker === TICKER).map((t) => (
              <div key={`${t.date} ${t.time}`} className={overseas.stat}>
                <dt>
                  {t.date} {t.time}
                </dt>
                <dd>
                  {t.shares}주 구매 · {usd(t.amount)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </PageTransition>
  );
}
