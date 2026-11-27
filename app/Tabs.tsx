import Link from "next/link";
import styles from "./Tabs.module.css";

const tabs = [
  { href: "/", label: "자산" },
  { href: "/analysis", label: "수익분석" },
];

// Top-level tabs: switching replaces history so back leaves the app section, not the tab.
export default function Tabs({ active }: { active: string }) {
  return (
    <nav className={styles.tabs}>
      {tabs.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          replace
          className={`${styles.tab} ${href === active ? styles.tabActive : ""}`}
          aria-current={href === active ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
