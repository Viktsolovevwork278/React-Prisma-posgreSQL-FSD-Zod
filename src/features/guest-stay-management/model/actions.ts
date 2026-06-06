"use server";

import { differenceInCalendarDays } from "date-fns";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/shared/api/prisma";
import { requireAuth } from "@/shared/lib/auth/session";
import { redirectWithMessage } from "@/shared/lib/server/redirect-with-message";

const checkInSchema = z.object({
  passportNumber: z.string().trim().min(5, "Укажите номер паспорта."),
  lastName: z.string().trim().min(2, "Укажите фамилию."),
  firstName: z.string().trim().min(2, "Укажите имя."),
  middleName: z.string().trim().optional(),
  city: z.string().trim().min(2, "Укажите город."),
  roomId: z.coerce.number().int().positive(),
  checkInDate: z.string().trim().min(10, "Укажите дату заселения."),
});

const checkOutSchema = z.object({
  stayId: z.coerce.number().int().positive(),
  checkOutDate: z.string().trim().min(10, "Укажите дату выселения."),
});

export async function checkInGuestAction(formData: FormData) {
  await requireAuth();
  const parsed = checkInSchema.safeParse({
    passportNumber: formData.get("passportNumber"),
    lastName: formData.get("lastName"),
    firstName: formData.get("firstName"),
    middleName: formData.get("middleName"),
    city: formData.get("city"),
    roomId: formData.get("roomId"),
    checkInDate: formData.get("checkInDate"),
  });

  if (!parsed.success) {
    redirectWithMessage(
      "error",
      parsed.error.issues[0]?.message ?? "Проверьте данные клиента.",
    );
  }

  const data = parsed.data;

  const room = await prisma.room.findUnique({
    where: {
      id: data.roomId,
    },
    include: {
      stays: {
        where: {
          checkOutDate: null,
        },
      },
    },
  });

  if (!room) {
    redirectWithMessage("error", "Выбранный номер не найден.");
  }

  if (room.stays.length >= room.capacity) {
    redirectWithMessage("error", "В выбранном номере уже нет свободных мест.");
  }

  const guest = await prisma.guest.upsert({
    where: {
      passportNumber: data.passportNumber,
    },
    create: {
      passportNumber: data.passportNumber,
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName || null,
      city: data.city,
    },
    update: {
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName || null,
      city: data.city,
    },
  });

  const activeStay = await prisma.stay.findFirst({
    where: {
      guestId: guest.id,
      checkOutDate: null,
    },
  });

  if (activeStay) {
    redirectWithMessage("error", "Этот клиент уже проживает в гостинице.");
  }

  await prisma.stay.create({
    data: {
      guestId: guest.id,
      roomId: room.id,
      checkInDate: new Date(data.checkInDate),
    },
  });

  revalidatePath("/");
  redirectWithMessage("success", "Клиент успешно заселен.");
}

export async function checkOutGuestAction(formData: FormData) {
  await requireAuth();
  const parsed = checkOutSchema.safeParse({
    stayId: formData.get("stayId"),
    checkOutDate: formData.get("checkOutDate"),
  });

  if (!parsed.success) {
    redirectWithMessage(
      "error",
      parsed.error.issues[0]?.message ?? "Проверьте данные выселения.",
    );
  }

  const data = parsed.data;

  const stay = await prisma.stay.findUnique({
    where: {
      id: data.stayId,
    },
  });

  if (!stay || stay.checkOutDate) {
    redirectWithMessage("error", "Активное проживание не найдено.");
  }

  const checkInDate = new Date(stay.checkInDate);
  const checkOutDate = new Date(data.checkOutDate);

  if (differenceInCalendarDays(checkOutDate, checkInDate) <= 0) {
    redirectWithMessage(
      "error",
      "Дата выселения должна быть позже даты заселения.",
    );
  }

  await prisma.stay.update({
    where: {
      id: data.stayId,
    },
    data: {
      checkOutDate,
    },
  });

  revalidatePath("/");
  redirectWithMessage(
    "success",
    "Клиент выселен. Счет доступен в разделе последних проживаний.",
  );
}
