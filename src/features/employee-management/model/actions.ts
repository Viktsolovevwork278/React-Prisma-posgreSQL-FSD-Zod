"use server";

import { Weekday } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/shared/api/prisma";
import { requireAuth } from "@/shared/lib/auth/session";
import { redirectWithMessage } from "@/shared/lib/server/redirect-with-message";

const employeeSchema = z.object({
  lastName: z.string().trim().min(2, "Укажите фамилию."),
  firstName: z.string().trim().min(2, "Укажите имя."),
  middleName: z.string().trim().optional(),
});

const scheduleSchema = z.object({
  employeeId: z.coerce.number().int().positive(),
  floor: z.coerce.number().int().positive(),
  weekday: z.nativeEnum(Weekday),
});

export async function hireEmployeeAction(formData: FormData) {
  await requireAuth();
  const parsed = employeeSchema.safeParse({
    lastName: formData.get("lastName"),
    firstName: formData.get("firstName"),
    middleName: formData.get("middleName"),
  });

  if (!parsed.success) {
    redirectWithMessage(
      "error",
      parsed.error.issues[0]?.message ?? "Не удалось принять сотрудника.",
    );
  }

  const data = parsed.data;

  await prisma.employee.create({
    data: {
      ...data,
      middleName: data.middleName || null,
    },
  });

  revalidatePath("/");
  redirectWithMessage("success", "Сотрудник принят на работу.");
}

export async function dismissEmployeeAction(formData: FormData) {
  await requireAuth();
  const employeeId = Number(formData.get("employeeId"));

  if (!Number.isInteger(employeeId) || employeeId <= 0) {
    redirectWithMessage("error", "Выберите сотрудника для увольнения.");
  }

  await prisma.$transaction(async (transaction) => {
    await transaction.cleaningSchedule.deleteMany({
      where: {
        employeeId,
      },
    });

    await transaction.employee.update({
      where: {
        id: employeeId,
      },
      data: {
        isActive: false,
        firedAt: new Date(),
      },
    });
  });

  revalidatePath("/");
  redirectWithMessage("success", "Сотрудник уволен, расписание очищено.");
}

export async function setCleaningScheduleAction(formData: FormData) {
  await requireAuth();
  const parsed = scheduleSchema.safeParse({
    employeeId: formData.get("employeeId"),
    floor: formData.get("floor"),
    weekday: formData.get("weekday"),
  });

  if (!parsed.success) {
    redirectWithMessage("error", "Проверьте данные расписания.");
  }

  const data = parsed.data;

  const employee = await prisma.employee.findUnique({
    where: {
      id: data.employeeId,
    },
  });

  if (!employee || !employee.isActive) {
    redirectWithMessage("error", "Нельзя назначить уволенного сотрудника.");
  }

  await prisma.cleaningSchedule.upsert({
    where: {
      floor_weekday: {
        floor: data.floor,
        weekday: data.weekday,
      },
    },
    create: data,
    update: {
      employeeId: data.employeeId,
    },
  });

  revalidatePath("/");
  redirectWithMessage("success", "Расписание уборки обновлено.");
}

export async function removeCleaningScheduleAction(formData: FormData) {
  await requireAuth();
  const scheduleId = Number(formData.get("scheduleId"));

  if (!Number.isInteger(scheduleId) || scheduleId <= 0) {
    redirectWithMessage("error", "Выберите запись расписания для удаления.");
  }

  await prisma.cleaningSchedule.delete({
    where: {
      id: scheduleId,
    },
  });

  revalidatePath("/");
  redirectWithMessage("success", "Запись расписания удалена.");
}
