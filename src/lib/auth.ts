import type { ThongTinNguoiDung } from "@/types/fiverr";

const TOKEN_KEY = "fiverr_user_token";
const USER_KEY = "fiverr_user_info";

export type SavedAuthSession = {
  token: string;
  user: ThongTinNguoiDung;
};

export function saveAuthSession(session: SavedAuthSession): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, session.token);
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
  window.dispatchEvent(new Event("fiverr-auth-changed"));
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("fiverr-auth-changed"));
}

export function getAuthToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function getCurrentUser(): ThongTinNguoiDung | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as ThongTinNguoiDung;
  } catch {
    return null;
  }
}