import styles from "./stat-card.module.scss";
import type { StatCardProps } from "./types";

export function StatCard({ label, value, caption }: StatCardProps) {
  return (
    <article className={styles.root}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      <p className={styles.caption}>{caption}</p>
    </article>
  );
}
