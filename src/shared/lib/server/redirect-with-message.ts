import { redirect } from "next/navigation";

export function redirectWithMessage(
  kind: "success" | "error",
  message: string,
): never {
  redirect(`/?${kind}=${encodeURIComponent(message)}`);
}
