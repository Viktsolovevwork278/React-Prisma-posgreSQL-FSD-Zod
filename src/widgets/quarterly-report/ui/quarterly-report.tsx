import { quarterOptions } from "@/entities/hotel/model/dictionaries";
import { formatCurrency } from "@/entities/hotel/model/formatters";
import { SectionCard } from "@/shared/ui/section-card";
import styles from "./quarterly-report.module.scss";
import type { QuarterlyReportWidgetProps } from "./types";

export function QuarterlyReportWidget({
  quarter,
  quarterReport,
}: QuarterlyReportWidgetProps) {
  return (
    <SectionCard
      title="Квартальный отчет"
      description="Отчет строится за выбранный квартал текущего года и показывает число клиентов за период, занятость каждого номера и суммарный доход."
    >
      <form id="reports" method="get" className={styles.form}>
        <select name="quarter" defaultValue={String(quarter)} className={styles.select}>
          {quarterOptions.map((option) => (
            <option key={option} value={option}>
              {option} квартал
            </option>
          ))}
        </select>
        <button type="submit" className={styles.submitButton}>
          Построить отчет
        </button>
      </form>

      <div className={styles.metrics}>
        <div className={styles.metricCard}>
          <p className={styles.metricLabel}>
            Период
          </p>
          <p className={styles.metricValue}>{quarterReport.label}</p>
          <p className={styles.metricCaption}>
            {quarterReport.periodStart} - {quarterReport.periodEnd}
          </p>
        </div>
        <div className={styles.metricCard}>
          <p className={styles.metricLabel}>
            Клиентов
          </p>
          <p className={styles.metricValue}>{quarterReport.clientCount}</p>
          <p className={styles.metricCaption}>
            Уникальные гости за период
          </p>
        </div>
        <div className={styles.metricCard}>
          <p className={styles.metricLabel}>
            Дней в отчете
          </p>
          <p className={styles.metricValue}>{quarterReport.periodDays}</p>
          <p className={styles.metricCaption}>
            Учтенных календарных суток
          </p>
        </div>
        <div className={styles.metricCard}>
          <p className={styles.metricLabel}>
            Доход
          </p>
          <p className={styles.metricValue}>
            {formatCurrency(quarterReport.totalIncome)}
          </p>
          <p className={styles.metricCaption}>
            Общая сумма по проживанию
          </p>
        </div>
      </div>

      <p className={styles.note}>{quarterReport.note}</p>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Занят дней</th>
              <th>Свободен дней</th>
              <th>Доход</th>
            </tr>
          </thead>
          <tbody>
            {quarterReport.rooms.map((room) => (
              <tr key={room.roomId}>
                <td className={styles.monoStrong}>{room.roomNumber}</td>
                <td>{room.occupiedDays}</td>
                <td>{room.freeDays}</td>
                <td>{formatCurrency(room.income)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
