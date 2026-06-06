import { StatCard } from "@/shared/ui/stat-card";
import styles from "./dashboard-summary.module.scss";

import type { DashboardSummaryProps } from "./types";

export function DashboardSummary({ summary }: DashboardSummaryProps) {
  return (
    <section className={styles.root}>
      <StatCard
        label="Всего номеров"
        value={String(summary.totalRooms)}
        caption="Фонд гостиницы"
      />
      <StatCard
        label="Занято номеров"
        value={String(summary.occupiedRooms)}
        caption="Номера с активными проживаниями"
      />
      <StatCard
        label="Свободно номеров"
        value={String(summary.freeRooms)}
        caption="Номера без активных клиентов"
      />
      <StatCard
        label="Всего мест"
        value={String(summary.totalPlaces)}
        caption="Суммарная вместимость"
      />
      <StatCard
        label="Занято мест"
        value={String(summary.occupiedPlaces)}
        caption="Сейчас используются"
      />
      <StatCard
        label="Свободно мест"
        value={String(summary.freePlaces)}
        caption="Можно заселить сейчас"
      />
    </section>
  );
}
