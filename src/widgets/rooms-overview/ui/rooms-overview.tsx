import { roomTypeLabels } from "@/entities/hotel/model/dictionaries";
import {
  formatCurrency,
  formatPersonName,
} from "@/entities/hotel/model/formatters";
import { SectionCard } from "@/shared/ui/section-card";
import styles from "./rooms-overview.module.scss";
import type { RoomsOverviewWidgetProps } from "./types";

export function RoomsOverviewWidget({ roomStatuses }: RoomsOverviewWidgetProps) {
  return (
    <SectionCard
      title="Номера"
      description=""
    >
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Этаж</th>
              <th>Тип</th>
              <th>Цена в сутки</th>
              <th>Телефон</th>
              <th>Проживающие</th>
              <th>Занято мест</th>
              <th>Свободно мест</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {roomStatuses.map((status) => (
              <tr key={status.room.id}>
                <td className={styles.monoStrong}>{status.room.number}</td>
                <td>{status.room.floor}</td>
                <td>{roomTypeLabels[status.room.type]}</td>
                <td>{formatCurrency(Number(status.room.pricePerNight))}</td>
                <td className={styles.mono}>{status.room.phone}</td>
                <td>
                  {status.room.stays.length > 0 ? (
                    <div className={styles.guests}>
                      {status.room.stays.map((stay) => (
                        <p key={stay.id}>{formatPersonName(stay.guest)}</p>
                      ))}
                    </div>
                  ) : (
                    <span className={styles.secondaryText}>Номер свободен</span>
                  )}
                </td>
                <td>
                  {status.activeGuests}/{status.room.capacity}
                </td>
                <td>{status.freePlaces}</td>
                <td>
                  <span
                    className={`${styles.statusBadge} ${
                      status.isFull ? styles.statusDanger : styles.statusSuccess
                    }`}
                  >
                    {status.isFull
                      ? "Полностью занят"
                      : status.isOccupied
                        ? "Есть свободные места"
                        : "Свободен"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
