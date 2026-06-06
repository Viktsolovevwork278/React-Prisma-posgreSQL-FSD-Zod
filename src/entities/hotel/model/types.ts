import type {
  CleaningSchedule,
  Employee,
  Guest,
  Room,
  Stay,
} from "@prisma/client";

export type StayWithRelations = Stay & {
  guest: Guest;
  room: Room;
};

export type RoomWithActiveStays = Room & {
  stays: (Stay & {
    guest: Guest;
  })[];
};

export type EmployeeWithSchedules = Employee & {
  schedules: CleaningSchedule[];
};

export type RoomStatus = {
  room: RoomWithActiveStays;
  activeGuests: number;
  freePlaces: number;
  isFull: boolean;
  isOccupied: boolean;
};

export type DashboardSummary = {
  totalRooms: number;
  totalPlaces: number;
  occupiedRooms: number;
  freeRooms: number;
  occupiedPlaces: number;
  freePlaces: number;
};

export type CleaningLookup = {
  stay: StayWithRelations;
  weekday: import("@prisma/client").Weekday;
  floor: number;
  schedule: (CleaningSchedule & {
    employee: Employee;
  }) | null;
};

export type QuarterlyRoomReport = {
  roomId: number;
  roomNumber: string;
  occupiedDays: number;
  freeDays: number;
  income: number;
};

export type QuarterlyReport = {
  quarter: number;
  year: number;
  label: string;
  periodStart: string;
  periodEnd: string;
  periodDays: number;
  clientCount: number;
  totalIncome: number;
  rooms: QuarterlyRoomReport[];
  note: string;
};

export type DashboardData = {
  roomStatuses: RoomStatus[];
  employees: EmployeeWithSchedules[];
  activeStays: StayWithRelations[];
  recentClosedStays: StayWithRelations[];
  summary: DashboardSummary;
  searchByRoom: StayWithRelations[];
  searchByCity: StayWithRelations[];
  cleaningLookup: CleaningLookup | null;
  quarterReport: QuarterlyReport;
  today: string;
};
