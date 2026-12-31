/**
 * Admin token storage.
 *
 * "Remember me" decides where the token lives: localStorage survives closing
 * the browser, sessionStorage is dropped when the tab closes. Everything else
 * reads through getAdminToken() so it does not need to know which was used.
 */

const TOKEN_KEY = "adminToken";

export function getAdminToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string, remember: boolean): void {
  try {
    clearAdminToken();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  } catch {
    // Storage blocked (private mode) - the session stays in memory only.
  }
}

export function clearAdminToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** Authorization header for an authenticated admin request. */
export function authHeader(): Record<string, string> {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
