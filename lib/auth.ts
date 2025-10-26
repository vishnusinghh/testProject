import { UserRole } from './types';

const TOKEN_KEY = 'auth_token';
const ROLE_KEY = 'user_role';
const USERNAME_KEY = 'username';

export function setAuthData(token: string, role: UserRole, username: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ROLE_KEY, role);
    localStorage.setItem(USERNAME_KEY, username);
  }
}

export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

export function getUserRole(): UserRole | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(ROLE_KEY) as UserRole | null;
  }
  return null;
}

export function getUsername(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(USERNAME_KEY);
  }
  return null;
}

export function clearAuth() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem(USERNAME_KEY);
  }
}

export function isAuthenticated(): boolean {
  return !!getAuthToken();
}

export function canEdit(role: UserRole | null): boolean {
  return role === 'admin' || role === 'editor';
}

export function canChangeStatus(role: UserRole | null): boolean {
  return role === 'admin';
}

export function isAdmin(role: UserRole | null): boolean {
  return role === 'admin';
}
