import Cookies from "js-cookie";

type CookieAttributes = Parameters<typeof Cookies.set>[2];

const COOKIE_OPTIONS: CookieAttributes = {
  expires: 1,
  sameSite: "strict",
  secure: false,
};

export const setCookieByName = (
  name: string,
  value: unknown,
  options?: CookieAttributes,
) => {
  Cookies.set(name, JSON.stringify(value), { ...COOKIE_OPTIONS, ...options });
};

export const getCookieByName = <T = unknown>(name: string): T | null => {
  const rawValue = Cookies.get(name);
  if (!rawValue) return null;
  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return null;
  }
};

export const setAuthData = (data: { token: string; id: string }) => {
  Cookies.set("bearerToken", data.token, COOKIE_OPTIONS);
  Cookies.set("userId", data.id, COOKIE_OPTIONS);
};

export const getUserId = () => Cookies.get("userId") ?? null;

export const getBearerToken = () => Cookies.get("bearerToken") ?? null;

export const clearAuthCookies = () => {
  Cookies.remove("bearerToken");
  Cookies.remove("userId");
};
