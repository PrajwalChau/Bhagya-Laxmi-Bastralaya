import { API_BASE } from '../hooks/useShopConfig';

const TOKEN_KEY = 'admin_token';
const AUTH_ROLE_KEY = 'shop_auth_role';
const THEME_KEY = 'shop_theme';

export type AuthRole = 'admin' | 'user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getAuthRole(): AuthRole {
  const role = localStorage.getItem(AUTH_ROLE_KEY);
  return role === 'admin' || role === 'user' ? role : 'user';
}

export function setAuthRole(role: AuthRole) {
  localStorage.setItem(AUTH_ROLE_KEY, role);
}

export function clearAuthRole() {
  localStorage.removeItem(AUTH_ROLE_KEY);
}

export function isLoggedIn(): boolean {
  return !!getToken() || getAuthRole() === 'user';
}

export function isAdminUser(): boolean {
  return getAuthRole() === 'admin' || (!!getToken() && !!localStorage.getItem(TOKEN_KEY));
}

export function getStoredTheme(): 'dark' | 'light' {
  const theme = localStorage.getItem(THEME_KEY);
  return theme === 'dark' || theme === 'light' ? theme : 'dark';
}

export function setStoredTheme(theme: 'dark' | 'light') {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.style.colorScheme = theme;
  document.body.dataset.theme = theme;
}

export async function adminFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = getToken();
  return fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
      ...(options.headers || {}),
    },
  });
}

export async function saveSection(section: string, data: unknown): Promise<boolean> {
  try {
    const res = await adminFetch('/api/admin/config/section', {
      method: 'PUT',
      body: JSON.stringify({ section, data }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function login(username: string, password: string, provider: 'admin' | 'user' = 'admin'): Promise<boolean> {
  if (provider === 'user') {
    setAuthRole('user');
    clearToken();
    return true;
  }

  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null) as { error?: string } | null;
    throw new Error(data?.error || `Sign in failed (${res.status}). Check the backend connection and admin credentials.`);
  }

  const data = await res.json();
  if (data.token) {
    setToken(data.token);
    setAuthRole('admin');
    return true;
  }

  return false;
}

export function logoutSession() {
  clearToken();
  clearAuthRole();
  setStoredTheme(getStoredTheme());
}
