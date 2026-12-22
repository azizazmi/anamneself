export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export function getStoredUser() {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(sessionStorage.getItem('anamneself_user') || 'null');
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem('anamneself_user', JSON.stringify(user));
}

export function clearAuthStorage() {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('anamneself_user');
  sessionStorage.removeItem('anamneself_data');
  sessionStorage.removeItem('anamneself_last_session_id');
}

export function getInitials(name, fallback = 'US') {
  if (!name) return fallback;
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || fallback
  );
}

export function calcAge(birthDate) {
  if (!birthDate) return null;
  const diff = Date.now() - new Date(birthDate).getTime();
  return Math.max(0, Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000)));
}
