import styles from "./empty-state.module.scss";
import type { EmptyStateProps } from "./types";

export function EmptyState({ children }: EmptyStateProps) {
  return <div className={styles.root}>{children}</div>;
}
