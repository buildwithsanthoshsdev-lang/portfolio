// Cookie & Privacy Consent Management Engine
const COOKIE_STORAGE_KEY = 'santhosh_cookie_preferences_v1';

export const DEFAULT_COOKIE_PREFERENCES = {
  essential: true, // strictly necessary: auth, sessions, basic security
  functional: true, // language, theme, audio feedback
  analytics: true, // page views, performance metrics
  marketing: false, // referral source & campaign attribution
  timestamp: null,
  consented: false
};

/**
 * Read stored cookie preferences from localStorage
 */
export function getCookiePreferences() {
  if (typeof window === 'undefined') return DEFAULT_COOKIE_PREFERENCES;
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return DEFAULT_COOKIE_PREFERENCES;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_COOKIE_PREFERENCES,
      ...parsed,
      essential: true // Always locked to true
    };
  } catch (err) {
    console.warn('Error reading cookie preferences:', err);
    return DEFAULT_COOKIE_PREFERENCES;
  }
}

/**
 * Check if the user has already answered the cookie banner
 */
export function hasUserConsented() {
  if (typeof window === 'undefined') return true;
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed && parsed.consented);
  } catch {
    return false;
  }
}

/**
 * Save custom cookie preferences
 */
export function saveCookiePreferences(prefs) {
  if (typeof window === 'undefined') return;
  try {
    const payload = {
      ...prefs,
      essential: true, // Always mandatory
      consented: true,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('cookie-preferences-updated', { detail: payload }));
    return payload;
  } catch (err) {
    console.warn('Error saving cookie preferences:', err);
  }
}

/**
 * Quick action: Accept all cookies
 */
export function acceptAllCookies() {
  return saveCookiePreferences({
    essential: true,
    functional: true,
    analytics: true,
    marketing: true
  });
}

/**
 * Quick action: Reject all optional cookies (essential only)
 */
export function rejectNonEssentialCookies() {
  return saveCookiePreferences({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false
  });
}

/**
 * Reset cookie preferences (triggers banner to reappear)
 */
export function resetCookiePreferences() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(COOKIE_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
  } catch (err) {
    console.warn('Error resetting cookie preferences:', err);
  }
}

/**
 * Programmatically open the Cookie Preferences modal from anywhere (e.g. Footer link)
 */
export function openCookiePreferencesModal() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
  if (typeof window.openCookiePreferences === 'function') {
    window.openCookiePreferences();
  }
}
