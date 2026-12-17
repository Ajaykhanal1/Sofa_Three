export type AdminSession = { id?: string; name: string; email: string; role?: string };

const KEY = "sofaone-admin";
const TOKEN_KEY = "sofaone-admin-token";

export function adminSetSession(admin: AdminSession, token: string) {
  window.localStorage.setItem(KEY, JSON.stringify(admin));
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function adminUpdateSession(admin: AdminSession) {
  const current = getAdmin();
  window.localStorage.setItem(KEY, JSON.stringify({ ...current, ...admin }));
}

export function getAdminToken() {
  return typeof window === "undefined" ? "" : window.localStorage.getItem(TOKEN_KEY) || "";
}

export function adminSignOut() {
  window.localStorage.removeItem(KEY);
  window.localStorage.removeItem(TOKEN_KEY);
}

export function getAdmin(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AdminSession) : null;
  } catch {
    return null;
  }
}

export function isAdmin() {
  return !!getAdmin();
}
