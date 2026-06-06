import { redirect } from "next/navigation";

import { auth } from "@/auth";

export async function requireAuth() {
  const session = await auth();

  if (!session) {
    redirect(`/login?error=${encodeURIComponent("Сначала войдите в систему")}`);
  }

  return session;
}

export async function redirectIfAuthenticated() {
  const session = await auth();

  if (session) {
    redirect("/");
  }
}
