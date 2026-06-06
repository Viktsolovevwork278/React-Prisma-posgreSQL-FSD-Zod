import { differenceInCalendarDays } from "date-fns";

import { prisma } from "@/shared/api/prisma";

import { normalizeDate } from "./formatters";
import type { StayWithRelations } from "./types";

export async function getClosedStayById(stayId: number) {
  const stay = await prisma.stay.findUnique({
    where: {
      id: stayId,
    },
    include: {
      guest: true,
      room: true,
    },
  });

  if (!stay || !stay.checkOutDate) {
    return null;
  }

  return stay;
}

export function calculateStayDays(checkInDate: Date, checkOutDate: Date) {
  return differenceInCalendarDays(normalizeDate(checkOutDate), normalizeDate(checkInDate));
}

export function calculateInvoice(stay: StayWithRelations) {
  if (!stay.checkOutDate) {
    return null;
  }

  const days = calculateStayDays(stay.checkInDate, stay.checkOutDate);
  const pricePerNight = Number(stay.room.pricePerNight);

  return {
    days,
    pricePerNight,
    total: days * pricePerNight,
  };
}
