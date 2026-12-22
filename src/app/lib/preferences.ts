export type Language = 'en' | 'fr';
export const PREFERENCE_LIFETIME = 180 * 24 * 60 * 60 * 1000;
export function savedLanguage(): Language | null {
  if (typeof document === 'undefined') return null;
  try {
    const value = document.cookie.match(/(?:^|;\s*)si_tcha_lang=(en|fr)(?:;|$)/)?.[1];
    return value === 'fr' || value === 'en' ? value : null;
  } catch { return null; }
}
export function getLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  if (window.location.pathname.startsWith('/fr/')) return 'fr';
  if (window.location.pathname.startsWith('/en/')) return 'en';
  return savedLanguage() ?? (document.documentElement.lang === 'fr' ? 'fr' : 'en');
}
export function saveLanguage(language: Language) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  try { document.cookie = `si_tcha_lang=${language}; Max-Age=${PREFERENCE_LIFETIME / 1000}; Path=/; SameSite=Lax${secure}`; } catch { /* Use the chosen language for this visit if cookies are blocked. */ }
  document.documentElement.lang = language;
  window.dispatchEvent(new Event('si-tcha-language'));
}
export function noticeAcknowledged() {
  try { return Number(localStorage.getItem('si-tcha.privacy.until')) > Date.now(); } catch { return false; }
}
export function acknowledgeNotice() {
  try { localStorage.setItem('si-tcha.privacy.until', String(Date.now() + PREFERENCE_LIFETIME)); } catch { /* Reading remains available without storage. */ }
}
export function resetPreferences() {
  try { document.cookie = `si_tcha_lang=; Max-Age=0; Path=/; SameSite=Lax${window.location.protocol === 'https:' ? '; Secure' : ''}`; } catch { /* Storage may be blocked. */ }
  try { localStorage.removeItem('si-tcha.privacy.until'); } catch { /* Storage may be blocked. */ }
}
export function openLanguagePreferences() { window.dispatchEvent(new Event('si-tcha-open-language')); }
export function openPrivacyPreferences() { window.dispatchEvent(new Event('si-tcha-open-privacy')); }
