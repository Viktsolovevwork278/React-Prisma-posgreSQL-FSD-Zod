import Link from "next/link";
import styles from "./invoice-sheet.module.scss";

import { roomTypeLabels } from "@/entities/hotel/model/dictionaries";
import {
  dateToInputValue,
  formatCurrency,
  formatDateLabel,
  formatPersonName,
} from "@/entities/hotel/model/formatters";
import type { InvoiceSheetWidgetProps } from "./types";

export function InvoiceSheetWidget({ stay, invoice }: InvoiceSheetWidgetProps) {
  return (
    <main className={styles.page}>
      <div className={styles.back}>
        <Link href="/" className={styles.backLink}>
          Вернуться на главную
        </Link>
      </div>

      <section className={styles.sheet}>
        <div className={styles.hero}>
          <p className={styles.heroLabel}>
            Счет на проживание
          </p>
          <div className={styles.heroInner}>
            <div>
              <h1 className={styles.heroTitle}>
                Счет № INV-{String(stay.id).padStart(4, "0")}
              </h1>
              <p className={styles.heroDescription}>
                Документ сформирован автоматически на основании данных о проживании
                клиента и стоимости выбранного номера.
              </p>
            </div>
            <p className={styles.heroDate}>
              Дата формирования: {dateToInputValue(new Date())}
            </p>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <h2 className={styles.cardTitle}>Данные клиента</h2>
              <div className={styles.details}>
                <p>
                  <span className={styles.detailLabel}>ФИО:</span> {formatPersonName(stay.guest)}
                </p>
                <p>
                  <span className={styles.detailLabel}>Паспорт:</span> {stay.guest.passportNumber}
                </p>
                <p>
                  <span className={styles.detailLabel}>Город:</span> {stay.guest.city}
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h2 className={styles.cardTitle}>Данные проживания</h2>
              <div className={styles.details}>
                <p>
                  <span className={styles.detailLabel}>Номер:</span> {stay.room.number}
                </p>
                <p>
                  <span className={styles.detailLabel}>Тип номера:</span>{" "}
                  {roomTypeLabels[stay.room.type]}
                </p>
                <p>
                  <span className={styles.detailLabel}>Этаж:</span> {stay.room.floor}
                </p>
                <p>
                  <span className={styles.detailLabel}>Телефон номера:</span> {stay.room.phone}
                </p>
                <p>
                  <span className={styles.detailLabel}>Дата заселения:</span>{" "}
                  {formatDateLabel(stay.checkInDate)}
                </p>
                <p>
                  <span className={styles.detailLabel}>Дата выселения:</span>{" "}
                  {formatDateLabel(stay.checkOutDate!)}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <h2 className={styles.cardTitle}>Расчет стоимости</h2>
            <div className={styles.summaryContent}>

              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>Суток проживания</span>
                  <span className={styles.valueStrong}>{invoice.days}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Цена за сутки</span>
                  <span className={styles.valueStrong}>
                    {formatCurrency(invoice.pricePerNight)}
                  </span>
                </div>
                <div className={styles.divider} />
                <div className={styles.totalRow}>
                  <span className={styles.totalLabel}>Итого к оплате</span>
                  <span className={styles.totalValue}>
                    {formatCurrency(invoice.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
