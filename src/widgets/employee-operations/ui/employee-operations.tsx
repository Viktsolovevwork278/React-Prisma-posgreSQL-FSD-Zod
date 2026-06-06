import {
  dismissEmployeeAction,
  hireEmployeeAction,
  setCleaningScheduleAction,
} from "@/features/employee-management/model/actions";
import { weekdayLabels, weekdayOptions } from "@/entities/hotel/model/dictionaries";
import { formatPersonName } from "@/entities/hotel/model/formatters";
import { SectionCard } from "@/shared/ui/section-card";
import styles from "./employee-operations.module.scss";
import type { EmployeeOperationsWidgetProps } from "./types";

export function EmployeeOperationsWidget({
  employees,
}: EmployeeOperationsWidgetProps) {
  const activeEmployees = employees.filter((employee) => employee.isActive);

  return (
    <SectionCard
      title="Операции с персоналом"
      description=""
    >
      <div className={styles.stack}>
        <form action={hireEmployeeAction} className={styles.form}>
          <h3 className={styles.formTitle}>Принять на работу</h3>
          <input name="lastName" placeholder="Фамилия" className={styles.field} />
          <input name="firstName" placeholder="Имя" className={styles.field} />
          <input name="middleName" placeholder="Отчество" className={styles.field} />
          <button className={styles.primaryButton} type="submit">
            Добавить сотрудника
          </button>
        </form>

        <form action={dismissEmployeeAction} className={styles.form}>
          <h3 className={styles.formTitle}>Уволить сотрудника</h3>
          <select name="employeeId" defaultValue="" className={styles.field}>
            <option value="">Выберите сотрудника</option>
            {activeEmployees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {formatPersonName(employee)}
              </option>
            ))}
          </select>
          <button className={styles.dangerButton} type="submit">
            Уволить
          </button>
        </form>

        <div className={styles.divider} />

        <form action={setCleaningScheduleAction} className={styles.form}>
          <h3 className={styles.formTitle}>Назначить уборку</h3>
          <select name="employeeId" defaultValue="" className={styles.field}>
            <option value="">Выберите сотрудника</option>
            {activeEmployees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {formatPersonName(employee)}
              </option>
            ))}
          </select>
          <div className={styles.fieldsGrid}>
            <select name="floor" defaultValue="" className={styles.field}>
              <option value="">Этаж</option>
              {[1, 2, 3].map((floor) => (
                <option key={floor} value={floor}>
                  {floor} этаж
                </option>
              ))}
            </select>
            <select name="weekday" defaultValue="" className={styles.field}>
              <option value="">День недели</option>
              {weekdayOptions.map((day) => (
                <option key={day} value={day}>
                  {weekdayLabels[day]}
                </option>
              ))}
            </select>
          </div>
          <button className={styles.secondaryButton} type="submit">
            Сохранить расписание
          </button>
        </form>
      </div>
    </SectionCard>
  );
}
