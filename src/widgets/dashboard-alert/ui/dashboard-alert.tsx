import styles from "./dashboard-alert.module.scss";
import type { DashboardAlertProps } from "./types";

export function DashboardAlert({ success, error }: DashboardAlertProps) {
  if (!success && !error) {
    return null;
  }

  return (
    <div
      className={`${styles.root} ${success ? styles.success : styles.error}`}
    >
      {success ?? error}
    </div>
  );
}
