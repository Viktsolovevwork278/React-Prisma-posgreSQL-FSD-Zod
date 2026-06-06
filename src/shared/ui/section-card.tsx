import styles from "./section-card.module.scss";
import type { SectionCardProps } from "./types";

export function SectionCard({
  title,
  description,
  children,
}: SectionCardProps) {
  return (
    <section className={styles.root}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>
      {children}
    </section>
  );
}
