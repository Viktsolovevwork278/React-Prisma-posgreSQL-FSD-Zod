import { removeCleaningScheduleAction } from "@/features/employee-management/model/actions";
import { weekdayLabels } from "@/entities/hotel/model/dictionaries";
import { formatPersonName } from "@/entities/hotel/model/formatters";
import { EmptyState } from "@/shared/ui/empty-state";
import { SectionCard } from "@/shared/ui/section-card";
import styles from "./cleaning-schedule.module.scss";
import type { CleaningScheduleWidgetProps } from "./types";

export function CleaningScheduleWidget({
  employees,
}: CleaningScheduleWidgetProps) {
  const scheduleRows = employees.flatMap((employee) =>
    employee.schedules.map((schedule) => ({
      ...schedule,
      employee,
    })),
  );

  return (
    <SectionCard
      title="Текущее расписание уборки"
      description=""
    >
      {scheduleRows.length > 0 ? (
        <div className={styles.list}>
          {scheduleRows.map((row) => (
            <div key={row.id} className={styles.card}>
              <div className={styles.cardInner}>
                <div>
                  <p className={styles.employeeName}>{formatPersonName(row.employee)}</p>
                  <p className={styles.employeeMeta}>
                    {weekdayLabels[row.weekday]}, этаж {row.floor}
                  </p>
                </div>
                <form action={removeCleaningScheduleAction}>
                  <input type="hidden" name="scheduleId" value={row.id} />
                  <button className={styles.deleteButton} type="submit">
                    Удалить
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState>Расписание пока не заполнено.</EmptyState>
      )}
    </SectionCard>
  );
}
