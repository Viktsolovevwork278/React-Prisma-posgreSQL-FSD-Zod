import { loginAction } from "@/features/auth/model/actions";
import { DashboardAlert } from "@/widgets/dashboard-alert/ui/dashboard-alert";
import styles from "./auth-login.module.scss";
import type { AuthLoginWidgetProps } from "./types";

export function AuthLoginWidget({
  error,
  success,
}: AuthLoginWidgetProps) {
  return (
    <main className={styles.page}>
      <div className={styles.layout}>
       

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Авторизация</h2>
          </div>

          <DashboardAlert success={success} error={error} />

          <form action={loginAction} className={styles.form}>
            <div className={styles.fieldGroup}>
              <label htmlFor="login" className={styles.fieldLabel}>
                Логин
              </label>
              <input
                id="login"
                name="login"
                className={styles.field}
                placeholder="Введите логин"
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="password" className={styles.fieldLabel}>
                Пароль
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className={styles.field}
                placeholder="Введите пароль"
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Войти в систему
            </button>
          </form>

        </section>
      </div>
    </main>
  );
}
