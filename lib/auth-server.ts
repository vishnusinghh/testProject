import { NextRequest } from 'next/server';
import { UserRole } from './types';

export function extractTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

export function decodeToken(token: string): { role: UserRole; username: string } | null {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const parts = decoded.split(':');
    if (parts.length !== 3) {
      return null;
    }
    return {
      role: parts[2] as UserRole,
      username: parts[1],
    };
  } catch {
    return null;
  }
}

export function requireAuth(request: NextRequest): { role: UserRole; username: string } | null {
  const token = extractTokenFromRequest(request);
  if (!token) {
    return null;
  }
  return decodeToken(token);
}

export function canUserEdit(role: UserRole): boolean {
  return role === 'admin' || role === 'editor';
}

export function canUserChangeStatus(role: UserRole): boolean {
  return role === 'admin';
}

export function canUserDelete(role: UserRole): boolean {
  return role === 'admin';
}
