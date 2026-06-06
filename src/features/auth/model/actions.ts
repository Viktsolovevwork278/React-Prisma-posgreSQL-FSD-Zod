"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { z } from "zod";

import { signIn, signOut } from "@/auth";

const loginSchema = z.object({
  login: z.string().trim().min(1, "Введите логин."),
  password: z.string().trim().min(1, "Введите пароль."),
});

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    login: formData.get("login"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect(
      `/login?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Проверьте данные для входа.")}`,
    );
  }

  try {
    await signIn("credentials", {
      login: parsed.data.login,
      password: parsed.data.password,
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect(`/login?error=${encodeURIComponent("Неверный логин или пароль")}`);
    }

    throw error;
  }
}

export async function logoutAction() {
  await signOut({
    redirectTo: `/login?success=${encodeURIComponent("Вы вышли из системы")}`,
  });
}
