import { type Weekday } from "@prisma/client";
import styles from "./hotel-queries.module.scss";

import {
  weekdayLabels,
  weekdayOptions,
} from "@/entities/hotel/model/dictionaries";
import {
  formatDateLabel,
  formatPersonName,
} from "@/entities/hotel/model/formatters";
import { EmptyState } from "@/shared/ui/empty-state";
import { SectionCard } from "@/shared/ui/section-card";
import type { HotelQueriesWidgetProps } from "./types";

export function HotelQueriesWidget({
  roomFilter,
  cityFilter,
  stayId,
  weekday,
  activeStays,
  searchByRoom,
  searchByCity,
  cleaningLookup,
}: HotelQueriesWidgetProps) {
  return (
    <SectionCard
      title=""
      description=""
    >
      <div className={styles.formsGrid}>
        <form method="get" className={styles.formCard}>
          <label className={styles.fieldLabel} htmlFor="room">
            Клиенты в заданном номере
          </label>
          <input
            id="room"
            name="room"
            defaultValue={roomFilter ?? ""}
            placeholder="Например, 102"
            className={styles.field}
          />
          <button className={styles.primaryButton} type="submit">
            Найти
          </button>
        </form>

        <form method="get" className={styles.formCard}>
          <label className={styles.fieldLabel} htmlFor="city">
            Клиенты из заданного города
          </label>
          <input
            id="city"
            name="city"
            defaultValue={cityFilter ?? ""}
            placeholder="Например, Тюмень"
            className={styles.field}
          />
          <button className={styles.primaryButton} type="submit">
            Найти
          </button>
        </form>

        <form method="get" className={styles.formCard}>
          <label className={styles.fieldLabel} htmlFor="stayId">
            Кто убирал номер клиента
          </label>
          <select id="stayId" name="stayId" defaultValue={stayId ?? ""} className={styles.field}>
            <option value="">Выберите проживание</option>
            {activeStays.map((stay) => (
              <option key={stay.id} value={stay.id}>
                {formatPersonName(stay.guest)} • №{stay.room.number}
              </option>
            ))}
          </select>
          <select
            id="weekday"
            name="weekday"
            defaultValue={weekday ?? ""}
            className={styles.field}
          >
            <option value="">День недели</option>
            {weekdayOptions.map((day) => (
              <option key={day} value={day}>
                {weekdayLabels[day]}
              </option>
              ))}
            </select>
          <button className={styles.primaryButton} type="submit">
            Определить
          </button>
        </form>
      </div>

      <div className={styles.resultsGrid}>
        <div className={styles.resultCard}>
          <p className={styles.resultTitle}>Результат по номеру</p>
          <div className={styles.resultBody}>
            {roomFilter ? (
              searchByRoom.length > 0 ? (
                <ul className={styles.resultList}>
                  {searchByRoom.map((stay) => (
                    <li key={stay.id} className={styles.resultItem}>
                      <span className={styles.primaryText}>{formatPersonName(stay.guest)}</span>
                      <br />
                      <span className={styles.secondaryText}>
                        Паспорт: {stay.guest.passportNumber}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState>В номере {roomFilter} сейчас никто не проживает.</EmptyState>
              )
            ) : (
              <EmptyState>Укажи номер, чтобы получить список текущих жильцов.</EmptyState>
            )}
          </div>
        </div>

        <div className={styles.resultCard}>
          <p className={styles.resultTitle}>Результат по городу</p>
          <div className={styles.resultBody}>
            {cityFilter ? (
              searchByCity.length > 0 ? (
                <ul className={styles.resultList}>
                  {searchByCity.map((stay) => (
                    <li key={stay.id} className={styles.resultItem}>
                      <span className={styles.primaryText}>{formatPersonName(stay.guest)}</span>
                      <br />
                      <span className={styles.secondaryText}>
                        Номер {stay.room.number}, заселен {formatDateLabel(stay.checkInDate)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState>Сейчас нет клиентов из города «{cityFilter}».</EmptyState>
              )
            ) : (
              <EmptyState>
                Укажи город прибытия, чтобы увидеть текущих клиентов.
              </EmptyState>
            )}
          </div>
        </div>

        <div className={styles.resultCard}>
          <p className={styles.resultTitle}>Результат по уборке</p>
          <div className={styles.resultBody}>
            {cleaningLookup ? (
              cleaningLookup.schedule ? (
                <div className={styles.lookupBlock}>
                  <p>
                    Для клиента{" "}
                    <span className={styles.primaryText}>
                      {formatPersonName(cleaningLookup.stay.guest)}
                    </span>{" "}
                    в номере {cleaningLookup.stay.room.number}
                  </p>
                  <p>
                    В{" "}
                    {weekdayLabels[
                      cleaningLookup.weekday as Weekday
                    ].toLowerCase()} уборку выполняет{" "}
                    <span className={styles.primaryText}>
                      {formatPersonName(cleaningLookup.schedule.employee)}
                    </span>
                    .
                  </p>
                  <p className={styles.secondaryText}>
                    Этаж: {cleaningLookup.floor}
                  </p>
                </div>
              ) : (
                <EmptyState>
                  На выбранный день недели для этажа {cleaningLookup.floor} сотрудник
                  пока не назначен.
                </EmptyState>
              )
            ) : (
              <EmptyState>
                Выбери проживание и день недели, чтобы определить сотрудника.
              </EmptyState>
            )}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
