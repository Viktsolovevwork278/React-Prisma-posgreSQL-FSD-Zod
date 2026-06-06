import { AuthLoginWidget } from "@/widgets/auth-login/ui/auth-login";
import { getAdminCredentials } from "@/shared/lib/auth/credentials";
import { redirectIfAuthenticated } from "@/shared/lib/auth/session";
import { pickFirstQueryValue } from "@/shared/lib/url/pick-first-query-value";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function LoginPage(props: { searchParams: SearchParams }) {
  await redirectIfAuthenticated();

  const searchParams = await props.searchParams;
  const error = pickFirstQueryValue(searchParams.error);
  const success = pickFirstQueryValue(searchParams.success);
  const { login } = getAdminCredentials();

  return (
    <AuthLoginWidget
      error={error}
      success={success}
      adminLoginHint={login}
    />
  );
}
