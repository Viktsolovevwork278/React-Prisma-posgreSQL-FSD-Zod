const DEFAULT_ADMIN_LOGIN = "admin";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const DEFAULT_USER_LOGIN = "user";
const DEFAULT_USER_PASSWORD = "user";

export function getAdminCredentials() {
  return {
    login: process.env.ADMIN_LOGIN || DEFAULT_ADMIN_LOGIN,
    password: process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD,
  };
}

export function getUserCredentials() {
  return {
    login: process.env.USER_LOGIN || DEFAULT_USER_LOGIN,
    password: process.env.USER_PASSWORD || DEFAULT_USER_PASSWORD,
  };
}
