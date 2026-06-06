import { RoomType, Weekday } from "@prisma/client";

export const roomTypeLabels: Record<RoomType, string> = {
  SINGLE: "Одноместный",
  DOUBLE: "Двухместный",
  TRIPLE: "Трехместный",
};

export const weekdayLabels: Record<Weekday, string> = {
  MONDAY: "Понедельник",
  TUESDAY: "Вторник",
  WEDNESDAY: "Среда",
  THURSDAY: "Четверг",
  FRIDAY: "Пятница",
  SATURDAY: "Суббота",
  SUNDAY: "Воскресенье",
};

export const weekdayOptions = Object.values(Weekday);
export const quarterOptions = [1, 2, 3, 4] as const;
