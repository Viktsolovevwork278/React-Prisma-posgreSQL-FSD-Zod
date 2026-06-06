import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { getAdminCredentials, getUserCredentials } from "@/shared/lib/auth/credentials";

const credentialsSchema = z.object({
  login: z.string().trim().min(1),
  password: z.string().trim().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || "hotel-coursework-secret",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        login: {
          label: "Логин",
          type: "text",
        },
        password: {
          label: "Пароль",
          type: "password",
        },
      },
      authorize: async (credentials) => {
        const parsed = credentialsSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const adminCredentials = getAdminCredentials();
        const userCredentials = getUserCredentials();

        if (
          parsed.data.login === adminCredentials.login &&
          parsed.data.password === adminCredentials.password
        ) {
          return {
            id: "hotel-admin",
            name: adminCredentials.login,
          };
        }

        if (
          parsed.data.login === userCredentials.login &&
          parsed.data.password === userCredentials.password
        ) {
          return {
            id: "hotel-user",
            name: userCredentials.login,
          };
        }

        return null;
      },
    }),
  ],
});
