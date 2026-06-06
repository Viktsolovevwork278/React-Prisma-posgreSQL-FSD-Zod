import {
  checkInGuestAction,
  checkOutGuestAction,
} from "@/features/guest-stay-management/model/actions";
import { roomTypeLabels } from "@/entities/hotel/model/dictionaries";
import { formatPersonName } from "@/entities/hotel/model/formatters";
import { SectionCard } from "@/shared/ui/section-card";
import styles from "./guest-operations.module.scss";
import type { GuestOperationsWidgetProps } from "./types";

export function GuestOperationsWidget({
  roomStatuses,
  activeStays,
  today,
}: GuestOperationsWidgetProps) {
  return (
    <SectionCard
      title="Операции с клиентами"
      description=""
    >
      <div className={styles.stack}>
        <form action={checkInGuestAction} className={styles.form}>
          <h3 className={styles.formTitle}>Заселить клиента</h3>
          <div className={styles.fieldsGrid}>
            <input name="passportNumber" placeholder="Номер паспорта" className={styles.field} />
            <input name="city" placeholder="Город прибытия" className={styles.field} />
            <input name="lastName" placeholder="Фамилия" className={styles.field} />
            <input name="firstName" placeholder="Имя" className={styles.field} />
            <input name="middleName" placeholder="Отчество" className={styles.field} />
            <input type="date" name="checkInDate" defaultValue={today} className={styles.field} />
          </div>
          <select name="roomId" defaultValue="" className={styles.field}>
            <option value="">Выберите номер</option>
            {roomStatuses.map((status) => (
              <option
                key={status.room.id}
                value={status.room.id}
                disabled={status.freePlaces === 0}
              >
                №{status.room.number} • {roomTypeLabels[status.room.type]} • свободно мест:{" "}
                {status.freePlaces}
              </option>
            ))}
          </select>
          <button className={styles.primaryButton} type="submit">
            Заселить
          </button>
        </form>

        <div className={styles.divider} />

        <form action={checkOutGuestAction} className={styles.form}>
          <h3 className={styles.formTitle}>Выселить клиента</h3>
          <select name="stayId" defaultValue="" className={styles.field}>
            <option value="">Выберите активное проживание</option>
            {activeStays.map((stay) => (
              <option key={stay.id} value={stay.id}>
                {formatPersonName(stay.guest)} • №{stay.room.number}
              </option>
            ))}
          </select>
          <input type="date" name="checkOutDate" defaultValue={today} className={styles.field} />
          <button className={styles.secondaryButton} type="submit">
            Выселить
          </button>
        </form>
      </div>
    </SectionCard>
  );
}
