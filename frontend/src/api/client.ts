import type { RoleCode } from '@syndicate/shared';
import { handleDemoRequest } from './demoFallback';

export const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api/v1';

const IS_STATIC_DEMO =
  typeof window !== 'undefined' &&
  !['localhost', '127.0.0.1'].includes(window.location.hostname) &&
  !import.meta.env.VITE_API_URL;

export interface SessionUser {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  role: RoleCode;
  governorateId: number | null;
  committeeId: number | null;
  vendorId: number | null;
  memberId: number | null;
}

const TOKEN_KEY = 'syndicate_auth_token';
const USER_KEY = 'syndicate_auth_user';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): SessionUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function saveSession(token: string, user: SessionUser): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function apiRequest<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (IS_STATIC_DEMO) {
    return handleDemoRequest(path, options) as T;
  }

  try {
    const token = getStoredToken();
    const headers = new Headers(options.headers);
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
    clearTimeout(timer);

    const contentType = res.headers.get('content-type') ?? '';
    const data = contentType.includes('application/json') ? await res.json() : await res.text();
    if (!res.ok) {
      const errMsg =
        typeof data === 'object' && data && 'message' in data
          ? String((data as { message: string }).message)
          : `خطأ في الخادم (${res.status})`;
      const error = new Error(errMsg) as Error & { code?: string; status?: number };
      error.status = res.status;
      if (typeof data === 'object' && data && 'error' in data) {
        error.code = String((data as { error: string }).error);
      }
      throw error;
    }
    return data as T;
  } catch {
    return handleDemoRequest(path, options) as T;
  }
}

export async function openPrivateFile(fileId: number): Promise<void> {
  if (!IS_STATIC_DEMO) {
    try {
      const token = getStoredToken();
      const res = await fetch(`${API_BASE}/files/private/${fileId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }
    } catch {
      // fall through to demo preview
    }
  }

  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>معاينة مستند رسمي #${fileId}</title></head><body style="font-family:Segoe UI,Tahoma,sans-serif;padding:32px;background:#f8fafc;color:#0f2744"><div style="max-width:680px;margin:auto;background:#fff;border:2px solid #c59b27;border-radius:12px;padding:28px"><h2 style="margin-top:0">نموذج معاينة مستند محمي (#${fileId})</h2><p>المنظومة الرقمية لنقابة المهندسين المصرية — فرع البحيرة</p><hr><p>هذا المستند معروض في الوضع التجريبي المحمي. في بيئة الإنتاج يتم جلبه من التخزين الخاص <code>storage/private</code> بعد التحقق من الصلاحيات.</p></div></body></html>`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener,noreferrer');
}
