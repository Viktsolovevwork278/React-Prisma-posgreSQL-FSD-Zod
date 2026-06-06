import { type Stay, Weekday } from "@prisma/client";
import {
  addDays,
  differenceInCalendarDays,
  startOfQuarter,
  startOfToday,
} from "date-fns";

import { prisma } from "@/shared/api/prisma";

import { dateToInputValue, formatDateLabel, normalizeDate } from "./formatters";
import type {
  CleaningLookup,
  DashboardData,
  DashboardSummary,
  EmployeeWithSchedules,
  QuarterlyReport,
  QuarterlyRoomReport,
  RoomStatus,
  RoomWithActiveStays,
} from "./types";

type DashboardFilters = {
  room?: string;
  city?: string;
  stayId?: number;
  weekday?: Weekday;
  quarter: number;
};

type Interval = {
  start: Date;
  endExclusive: Date;
};

export function getCurrentQuarter() {
  return Math.floor(new Date().getMonth() / 3) + 1;
}

function getQuarterBounds(year: number, quarter: number) {
  const start = startOfQuarter(new Date(year, (quarter - 1) * 3, 1));
  const nextQuarterStart =
    quarter === 4 ? new Date(year + 1, 0, 1) : new Date(year, quarter * 3, 1);
  const todayExclusive = addDays(startOfToday(), 1);

  if (todayExclusive > start && todayExclusive < nextQuarterStart) {
    return {
      start,
      endExclusive: todayExclusive,
      note: `Отчет построен по состоянию на ${formatDateLabel(
        startOfToday(),
      )}, так как квартал еще не завершен.`,
    };
  }

  return {
    start,
    endExclusive: nextQuarterStart,
    note: "Отчет построен по полному кварталу.",
  };
}

function getOverlapInterval(
  start: Date,
  endExclusive: Date,
  periodStart: Date,
  periodEndExclusive: Date,
) {
  const overlapStart = start > periodStart ? start : periodStart;
  const overlapEnd = endExclusive < periodEndExclusive ? endExclusive : periodEndExclusive;

  if (overlapStart >= overlapEnd) {
    return null;
  }

  return {
    start: overlapStart,
    endExclusive: overlapEnd,
  };
}

function mergeIntervals(intervals: Interval[]) {
  const sorted = [...intervals].sort((a, b) => a.start.getTime() - b.start.getTime());
  const merged: Interval[] = [];

  for (const interval of sorted) {
    const previous = merged.at(-1);

    if (!previous || interval.start > previous.endExclusive) {
      merged.push({ ...interval });
      continue;
    }

    if (interval.endExclusive > previous.endExclusive) {
      previous.endExclusive = interval.endExclusive;
    }
  }

  return merged;
}

function getStayEndExclusive(stay: Stay) {
  if (!stay.checkOutDate) {
    return addDays(startOfToday(), 1);
  }

  return normalizeDate(stay.checkOutDate);
}

function buildRoomStatuses(rooms: RoomWithActiveStays[]) {
  const roomStatuses: RoomStatus[] = rooms.map((room) => {
    const activeGuests = room.stays.length;
    const freePlaces = room.capacity - activeGuests;

    return {
      room,
      activeGuests,
      freePlaces,
      isFull: freePlaces === 0,
      isOccupied: activeGuests > 0,
    };
  });

  const summary = roomStatuses.reduce<DashboardSummary>(
    (accumulator, status) => {
      accumulator.totalRooms += 1;
      accumulator.totalPlaces += status.room.capacity;
      accumulator.occupiedPlaces += status.activeGuests;
      accumulator.freePlaces += status.freePlaces;
      accumulator.occupiedRooms += status.isOccupied ? 1 : 0;
      accumulator.freeRooms += status.isOccupied ? 0 : 1;

      return accumulator;
    },
    {
      totalRooms: 0,
      totalPlaces: 0,
      occupiedRooms: 0,
      freeRooms: 0,
      occupiedPlaces: 0,
      freePlaces: 0,
    },
  );

  return {
    roomStatuses,
    summary,
  };
}

async function buildQuarterlyReport(quarter: number): Promise<QuarterlyReport> {
  const year = new Date().getFullYear();
  const bounds = getQuarterBounds(year, quarter);
  const periodDays = differenceInCalendarDays(bounds.endExclusive, bounds.start);

  const rooms = await prisma.room.findMany({
    include: {
      stays: {
        where: {
          checkInDate: {
            lt: bounds.endExclusive,
          },
          OR: [
            {
              checkOutDate: null,
            },
            {
              checkOutDate: {
                gt: bounds.start,
              },
            },
          ],
        },
      },
    },
    orderBy: {
      number: "asc",
    },
  });

  const allStaysInQuarter = await prisma.stay.findMany({
    where: {
      checkInDate: {
        lt: bounds.endExclusive,
      },
      OR: [
        {
          checkOutDate: null,
        },
        {
          checkOutDate: {
            gt: bounds.start,
          },
        },
      ],
    },
  });

  const roomReports = rooms.map<QuarterlyRoomReport>((room) => {
    const intervals = room.stays
      .map((stay) =>
        getOverlapInterval(
          normalizeDate(stay.checkInDate),
          getStayEndExclusive(stay),
          bounds.start,
          bounds.endExclusive,
        ),
      )
      .filter((interval): interval is Interval => Boolean(interval));

    const mergedIntervals = mergeIntervals(intervals);
    const occupiedDays = mergedIntervals.reduce((total, interval) => {
      return total + differenceInCalendarDays(interval.endExclusive, interval.start);
    }, 0);

    const income = room.stays.reduce((total, stay) => {
      const overlap = getOverlapInterval(
        normalizeDate(stay.checkInDate),
        getStayEndExclusive(stay),
        bounds.start,
        bounds.endExclusive,
      );

      if (!overlap) {
        return total;
      }

      const days = differenceInCalendarDays(overlap.endExclusive, overlap.start);
      return total + days * Number(room.pricePerNight);
    }, 0);

    return {
      roomId: room.id,
      roomNumber: room.number,
      occupiedDays,
      freeDays: Math.max(periodDays - occupiedDays, 0),
      income,
    };
  });

  return {
    quarter,
    year,
    label: `${quarter} квартал ${year} года`,
    periodStart: formatDateLabel(bounds.start),
    periodEnd: formatDateLabel(addDays(bounds.endExclusive, -1)),
    periodDays,
    clientCount: new Set(allStaysInQuarter.map((stay) => stay.guestId)).size,
    totalIncome: roomReports.reduce((total, room) => total + room.income, 0),
    rooms: roomReports,
    note: bounds.note,
  };
}

export async function getDashboardData(
  filters: DashboardFilters,
): Promise<DashboardData> {
  const [rooms, employees, activeStays, recentClosedStays, cleaningLookup, quarterReport] =
    await Promise.all([
      prisma.room.findMany({
        include: {
          stays: {
            where: {
              checkOutDate: null,
            },
            include: {
              guest: true,
            },
            orderBy: {
              checkInDate: "asc",
            },
          },
        },
        orderBy: {
          number: "asc",
        },
      }),
      prisma.employee.findMany({
        include: {
          schedules: {
            orderBy: [{ weekday: "asc" }, { floor: "asc" }],
          },
        },
        orderBy: [{ isActive: "desc" }, { lastName: "asc" }, { firstName: "asc" }],
      }),
      prisma.stay.findMany({
        where: {
          checkOutDate: null,
        },
        include: {
          guest: true,
          room: true,
        },
        orderBy: [{ checkInDate: "asc" }, { id: "asc" }],
      }),
      prisma.stay.findMany({
        where: {
          checkOutDate: {
            not: null,
          },
        },
        include: {
          guest: true,
          room: true,
        },
        orderBy: {
          checkOutDate: "desc",
        },
        take: 8,
      }),
      filters.stayId && filters.weekday
        ? prisma.stay
            .findUnique({
              where: {
                id: filters.stayId,
              },
              include: {
                guest: true,
                room: true,
              },
            })
            .then(async (stay) => {
              if (!stay) {
                return null;
              }

              const schedule = await prisma.cleaningSchedule.findUnique({
                where: {
                  floor_weekday: {
                    floor: stay.room.floor,
                    weekday: filters.weekday!,
                  },
                },
                include: {
                  employee: true,
                },
              });

              return {
                stay,
                weekday: filters.weekday!,
                floor: stay.room.floor,
                schedule,
              } satisfies CleaningLookup;
            })
        : Promise.resolve(null),
      buildQuarterlyReport(filters.quarter),
    ]);

  const roomStatusData = buildRoomStatuses(rooms);
  const normalizedRoomFilter = filters.room?.trim();
  const normalizedCityFilter = filters.city?.trim().toLowerCase();

  return {
    roomStatuses: roomStatusData.roomStatuses,
    employees: employees as EmployeeWithSchedules[],
    activeStays,
    recentClosedStays,
    summary: roomStatusData.summary,
    searchByRoom: normalizedRoomFilter
      ? activeStays.filter((stay) => stay.room.number === normalizedRoomFilter)
      : [],
    searchByCity: normalizedCityFilter
      ? activeStays.filter((stay) => stay.guest.city.toLowerCase() === normalizedCityFilter)
      : [],
    cleaningLookup,
    quarterReport,
    today: dateToInputValue(startOfToday()),
  };
}
