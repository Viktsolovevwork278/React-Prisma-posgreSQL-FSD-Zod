import { logoutAction } from "@/features/auth/model/actions";
import styles from "./database-setup-state.module.scss";

export function DatabaseSetupState() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Забыл подключить базу</span>             
          <div className={styles.grid}>
            <div className={styles.step}>
              <p className={styles.stepLabel}>1. База</p>
              <p className={styles.command}>npm run db:server</p>
            </div>
            <div className={styles.step}>
              <p className={styles.stepLabel}>2. Схема</p>
              <p className={styles.command}>npm run db:push</p>
            </div>
            <div className={styles.step}>
              <p className={styles.stepLabel}>3. Данные</p>
              <p className={styles.command}>npm run db:seed</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button type="submit" className={styles.logoutButton}>
              Выйти из системы
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
