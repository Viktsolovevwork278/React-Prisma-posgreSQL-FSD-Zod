import { Weekday } from "@prisma/client";
import styles from "./page.module.scss";

import { getCurrentQuarter, getDashboardData } from "@/entities/hotel/model/dashboard";
import { weekdayLabels } from "@/entities/hotel/model/dictionaries";
import { logoutAction } from "@/features/auth/model/actions";
import { getUserCredentials } from "@/shared/lib/auth/credentials";
import { requireAuth } from "@/shared/lib/auth/session";
import { pickFirstQueryValue } from "@/shared/lib/url/pick-first-query-value";
import { DashboardAlert } from "@/widgets/dashboard-alert/ui/dashboard-alert";
import { DashboardHero } from "@/widgets/dashboard-hero/ui/dashboard-hero";
import { DashboardSummary } from "@/widgets/dashboard-summary/ui/dashboard-summary";
import { DatabaseSetupState } from "@/widgets/database-setup-state/ui/database-setup-state";
import { CleaningScheduleWidget } from "@/widgets/cleaning-schedule/ui/cleaning-schedule";
import { EmployeeOperationsWidget } from "@/widgets/employee-operations/ui/employee-operations";
import { GuestOperationsWidget } from "@/widgets/guest-operations/ui/guest-operations";
import { HotelQueriesWidget } from "@/widgets/hotel-queries/ui/hotel-queries";
import { QuarterlyReportWidget } from "@/widgets/quarterly-report/ui/quarterly-report";
import { RecentInvoicesWidget } from "@/widgets/recent-invoices/ui/recent-invoices";
import { RoomsOverviewWidget } from "@/widgets/rooms-overview/ui/rooms-overview";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Home(props: { searchParams: SearchParams }) {
  const session = await requireAuth();
  const searchParams = await props.searchParams;

  const room = pickFirstQueryValue(searchParams.room);
  const city = pickFirstQueryValue(searchParams.city);
  const stayId = pickFirstQueryValue(searchParams.stayId);
  const weekday = pickFirstQueryValue(searchParams.weekday);
  const success = pickFirstQueryValue(searchParams.success);
  const error = pickFirstQueryValue(searchParams.error);
  const quarterValue = Number(
    pickFirstQueryValue(searchParams.quarter) ?? getCurrentQuarter(),
  );
  const quarter =
    Number.isInteger(quarterValue) && quarterValue >= 1 && quarterValue <= 4
      ? quarterValue
      : getCurrentQuarter();

  let dashboard;

  try {
    dashboard = await getDashboardData({
      room,
      city,
      stayId: stayId ? Number(stayId) : undefined,
      weekday: weekday && weekday in weekdayLabels ? (weekday as Weekday) : undefined,
      quarter,
    });
  } catch {
    return <DatabaseSetupState />;
  }

  if (session.user?.name === getUserCredentials().login) {
    return (
      <main className={`${styles.page} ${styles.userPage}`}>
        <section className={styles.userPanel}>
          <p className={styles.userLabel}>Доступных номеров</p>
          <p className={styles.userValue}>{dashboard.summary.freeRooms}</p>
          <a href="tel:+79678653419" className={styles.callButton}>
            Позвонить
          </a>
          <form action={logoutAction} className={styles.userLogoutForm}>
            <button type="submit" className={styles.userLogoutButton}>
              Выйти
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <DashboardHero adminLogin={session.user?.name ?? "admin"} />
      <DashboardAlert success={success} error={error} />
      <DashboardSummary summary={dashboard.summary} />

      <div className={styles.layout}>
        <div className={styles.content}>
          <HotelQueriesWidget
            roomFilter={room}
            cityFilter={city}
            stayId={stayId}
            weekday={weekday}
            activeStays={dashboard.activeStays}
            searchByRoom={dashboard.searchByRoom}
            searchByCity={dashboard.searchByCity}
            cleaningLookup={dashboard.cleaningLookup}
          />
          <RoomsOverviewWidget roomStatuses={dashboard.roomStatuses} />
          <QuarterlyReportWidget
            quarter={quarter}
            quarterReport={dashboard.quarterReport}
          />
        </div>

        <aside id="operations" className={styles.sidebar}>
          <GuestOperationsWidget
            roomStatuses={dashboard.roomStatuses}
            activeStays={dashboard.activeStays}
            today={dashboard.today}
          />
          <EmployeeOperationsWidget employees={dashboard.employees} />
          <CleaningScheduleWidget employees={dashboard.employees} />
          <RecentInvoicesWidget recentClosedStays={dashboard.recentClosedStays} />
        </aside>
      </div>
    </main>
  );
}
