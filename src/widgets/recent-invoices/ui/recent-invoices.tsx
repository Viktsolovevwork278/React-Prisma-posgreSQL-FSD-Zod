import Link from "next/link";
import styles from "./recent-invoices.module.scss";

import { calculateInvoice } from "@/entities/hotel/model/invoice";
import {
  formatCurrency,
  formatDateLabel,
  formatPersonName,
} from "@/entities/hotel/model/formatters";
import { EmptyState } from "@/shared/ui/empty-state";
import { SectionCard } from "@/shared/ui/section-card";
import type { RecentInvoicesWidgetProps } from "./types";

export function RecentInvoicesWidget({
  recentClosedStays,
}: RecentInvoicesWidgetProps) {
  return (
    <SectionCard
      title="Последние проживания и счета"
      description=""
    >
      {recentClosedStays.length > 0 ? (
        <div className={styles.list}>
          {recentClosedStays.map((stay) => {
            const invoice = calculateInvoice(stay);

            return (
              <div key={stay.id} className={styles.card}>
                <div className={styles.cardContent}>
                  <div>
                    <p className={styles.guestName}>{formatPersonName(stay.guest)}</p>
                    <p className={styles.period}>
                      Номер {stay.room.number}, период {formatDateLabel(stay.checkInDate)} -{" "}
                      {stay.checkOutDate ? formatDateLabel(stay.checkOutDate) : "-"}
                    </p>
                  </div>
                  <div className={styles.actions}>
                    <p className={styles.total}>
                      Итог: {invoice ? formatCurrency(invoice.total) : "нет данных"}
                    </p>
                    <Link href={`/invoices/${stay.id}`} className={styles.openButton}>
                      Открыть счет
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState>Счета появятся после первых выселений.</EmptyState>
      )}
    </SectionCard>
  );
}
