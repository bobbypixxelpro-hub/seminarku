import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

export interface FlashMessage {
  type: 'success' | 'danger' | 'warning';
  message: string;
}

const FLASH_COOKIE = 'seminarku_flash';

export function formatRupiah(amount: number | string): string {
  const val = Number(amount);
  if (!Number.isFinite(val) || val <= 0) return 'Hubungi Sales';
  return 'Rp ' + Math.round(val).toLocaleString('id-ID');
}

export function formatTanggal(dateStr: string): string {
  if (!dateStr) return '-';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  return `${parsed.getDate()} ${bulan[parsed.getMonth()]} ${parsed.getFullYear()}`;
}

export function slugify(text: string): string {
  const clean = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean || `produk-${Date.now()}`;
}

export function generateRfqCode(): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 6; i++) {
    rand += chars[crypto.randomInt(0, chars.length)];
  }
  return `RFQ-${year}-${rand}`;
}

export function setFlash(cookies: AstroCookies, type: FlashMessage['type'], message: string): void {
  cookies.set(FLASH_COOKIE, JSON.stringify({ type, message }), {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60,
  });
}

export function popFlash(cookies: AstroCookies): FlashMessage | null {
  const raw = cookies.get(FLASH_COOKIE)?.value;
  if (!raw) return null;
  cookies.delete(FLASH_COOKIE, { path: '/' });
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.message === 'string') {
      return parsed as FlashMessage;
    }
  } catch {
    // ignore malformed flash cookie
  }
  return null;
}
