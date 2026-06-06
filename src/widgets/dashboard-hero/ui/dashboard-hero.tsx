import Link from "next/link";

import { logoutAction } from "@/features/auth/model/actions";
import styles from "./dashboard-hero.module.scss";
import type { DashboardHeroProps } from "./types";

export function DashboardHero({ adminLogin }: DashboardHeroProps) {
  return (
    <header className={styles.root}>
      <div className={styles.inner}>

        <div className={styles.actions}>
          <div className={styles.sessionCard}>
            <span className={styles.sessionLabel}>Вы вошли как</span>
            <span className={styles.sessionValue}>{adminLogin}</span>
            <form action={logoutAction}>
              <button type="submit" className={styles.logoutButton}>
                Выйти
              </button>
            </form>
          </div>
          <Link href="#operations" className={styles.primaryLink}>
            Операции администратора
          </Link>
          <Link href="#reports" className={styles.secondaryLink}>
            Отчетность и счета
          </Link>
        </div>
      </div>
    </header>
  );
}
