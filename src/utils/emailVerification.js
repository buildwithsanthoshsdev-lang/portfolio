
// Email Verification & Validation Utility Suite
// Provides real-time RFC syntax validation, typo detection, disposable email checks,
// and 6-digit cryptographic OTP generation & verification flow.

const COMMON_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
  'zoho.com',
  'aol.com'
];

const TYPO_MAP = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gml.com': 'gmail.com',
  'gmaik.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yhaoo.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmaill.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outloo.com': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icloude.com': 'icloud.com',
  'prton.me': 'proton.me',
  'protonmial.com': 'protonmail.com'
};

const DISPOSABLE_DOMAINS = new Set([
  'tempmail.com',
  '10minutemail.com',
  'mailinator.com',
  'guerrillamail.com',
  'sharklasers.com',
  'trashmail.com',
  'dispostable.com',
  'yopmail.com',
  'getairmail.com',
  'throwawaymail.com',
  'fakemailgenerator.com',
  'temp-mail.org',
  'burnermail.io'
]);

const VERIFIED_EMAILS_KEY = 'santhosh_verified_emails_v1';

/**
 * Standard RFC-5322 compliant email regex
 */
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Validate syntax and RFC structure of email address
 */
export function validateEmailFormat(email) {
  if (!email || typeof email !== 'string') {
    return { isValid: false, error: 'Email address is required.' };
  }
  const clean = email.trim();
  if (clean.length > 254) {
    return { isValid: false, error: 'Email address exceeds maximum length (254 chars).' };
  }
  if (!clean.includes('@')) {
    return { isValid: false, error: 'Email must contain "@" symbol.' };
  }
  const parts = clean.split('@');
  if (parts.length !== 2) {
    return { isValid: false, error: 'Email must contain exactly one "@" symbol.' };
  }
  const [local, domain] = parts;
  if (!local) {
    return { isValid: false, error: 'Missing username before "@".' };
  }
  if (!domain) {
    return { isValid: false, error: 'Missing domain after "@".' };
  }
  if (!domain.includes('.')) {
    return { isValid: false, error: 'Domain must contain a valid extension (e.g. .com, .org).' };
  }
  const tld = domain.split('.').pop();
  if (!tld || tld.length < 2) {
    return { isValid: false, error: 'Domain extension is too short.' };
  }
  if (!EMAIL_REGEX.test(clean)) {
    return { isValid: false, error: 'Please enter a valid email address format.' };
  }

  return { isValid: true, cleanEmail: clean.toLowerCase() };
}

/**
 * Check if the domain has a known typo and suggest replacement
 */
export function checkEmailTypo(email) {
  if (!email || !email.includes('@')) return null;
  const [local, domain] = email.trim().toLowerCase().split('@');
  if (!domain) return null;

  if (TYPO_MAP[domain]) {
    return {
      hasTypo: true,
      originalDomain: domain,
      suggestedDomain: TYPO_MAP[domain],
      suggestedEmail: `${local}@${TYPO_MAP[domain]}`
    };
  }
  return null;
}

/**
 * Check if domain is a temporary/disposable spam inbox
 */
export function isDisposableEmail(email) {
  if (!email || !email.includes('@')) return false;
  const domain = email.trim().toLowerCase().split('@')[1];
  return Boolean(domain && DISPOSABLE_DOMAINS.has(domain));
}

/**
 * Comprehensive verification audit: syntax, typo, disposable, deliverability rating
 */
export function auditEmailAddress(email) {
  const formatResult = validateEmailFormat(email);
  if (!formatResult.isValid) {
    return {
      isValid: false,
      score: 0,
      status: 'invalid',
      error: formatResult.error,
      typoSuggestion: null,
      isDisposable: false
    };
  }

  const clean = formatResult.cleanEmail;
  const typo = checkEmailTypo(clean);
  const disposable = isDisposableEmail(clean);

  let score = 95;
  let status = 'valid';

  if (disposable) {
    score = 25;
    status = 'disposable_warning';
  } else if (typo) {
    score = 65;
    status = 'typo_detected';
  }

  // Bonus for professional business/corporate email domain
  const domain = clean.split('@')[1];
  const isCorporate = domain && !COMMON_DOMAINS.includes(domain);
  if (isCorporate && !disposable) {
    score = 100;
  }

  return {
    isValid: true,
    cleanEmail: clean,
    score,
    status,
    isCorporate,
    isDisposable: disposable,
    typoSuggestion: typo
  };
}

/**
 * Check if email is already marked verified in local store
 */
export function isEmailVerified(email) {
  if (typeof window === 'undefined' || !email) return false;
  try {
    const clean = email.trim().toLowerCase();
    const raw = localStorage.getItem(VERIFIED_EMAILS_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw);
    return Array.isArray(list) && list.includes(clean);
  } catch {
    return false;
  }
}

/**
 * Mark email as verified locally
 */
export function markEmailAsVerified(email) {
  if (typeof window === 'undefined' || !email) return;
  try {
    const clean = email.trim().toLowerCase();
    const raw = localStorage.getItem(VERIFIED_EMAILS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!list.includes(clean)) {
      list.push(clean);
      localStorage.setItem(VERIFIED_EMAILS_KEY, JSON.stringify(list));
    }
    window.dispatchEvent(new CustomEvent('email-verified-success', { detail: { email: clean } }));
  } catch (err) {
    console.warn('Error marking email verified:', err);
  }
}

/**
 * Initiate OTP verification code dispatch directly to client's email inbox via backend API
 */
export async function sendEmailVerificationCode(email) {
  const audit = auditEmailAddress(email);
  if (!audit.isValid) {
    return { success: false, error: audit.error };
  }

  const clean = audit.cleanEmail;

  try {
    const res = await fetch('/api/send-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: clean })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        error: data.error || `Server returned error (${res.status}). Failed to dispatch OTP.`,
        secondsRemaining: data.secondsRemaining
      };
    }

    return {
      success: true,
      email: clean,
      senderEmail: data.senderEmail || 'buildwithsanthosh.s.dev@gmail.com',
      gmailComposeUrl: data.gmailComposeUrl,
      requiresConfig: Boolean(data.requiresConfig),
      message: data.message || `6-digit verification code sent to ${clean}. Please check your Gmail inbox.`,
      expiresAt: data.expiresAt || (Date.now() + 5 * 60 * 1000),
      cooldownSeconds: data.cooldownSeconds || 60
    };
  } catch (err) {
    console.error('Network error during OTP dispatch:', err);
    return {
      success: false,
      error: 'Unable to connect to the email verification server. Please check your network connection.'
    };
  }
}

/**
 * Check if the email belongs to Google / Gmail service
 */
export function isGoogleDomain(email) {
  if (!email || !email.includes('@')) return false;
  const domain = email.trim().toLowerCase().split('@')[1];
  return domain === 'gmail.com' || domain === 'googlemail.com' || domain === 'google.com';
}

/**
 * Verify submitted OTP code against backend records
 */
export async function verifyEmailOtp(email, inputCode) {
  if (!email || !inputCode) {
    return { success: false, error: 'Email and 6-digit code are required.' };
  }
  const clean = email.trim().toLowerCase();
  const cleanCode = inputCode.toString().trim();

  try {
    const res = await fetch('/api/verify-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: clean, otp: cleanCode })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        error: data.error || 'Incorrect 6-digit verification code. Please check your Gmail inbox and try again.'
      };
    }

    // Success: mark email verified locally
    markEmailAsVerified(clean);

    return {
      success: true,
      email: clean,
      verifiedAt: data.verifiedAt || new Date().toISOString(),
      verificationToken: data.verificationToken || '',
      message: data.message || 'Email address verified successfully!'
    };
  } catch (err) {
    console.error('Network error during OTP verification:', err);
    return {
      success: false,
      error: 'Unable to connect to verification server. Please check network and try again.'
    };
  }
}

/**
 * Email-only OTP dispatch via backend Resend API
 * WhatsApp OTP and SMS OTP are disabled.
 */
export async function sendChannelOtp({ channel = 'email', email = '' }) {
  const normalizedChannel = String(channel || 'email').toLowerCase();
  if (normalizedChannel === 'whatsapp' || normalizedChannel === 'sms') {
    return {
      success: false,
      error: 'WhatsApp OTP and SMS OTP are disabled. Only Gmail / Email OTP is enabled.'
    };
  }

  const audit = auditEmailAddress(email);
  if (!audit.isValid) {
    return { success: false, error: audit.error };
  }

  try {
    const res = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel: 'email',
        email: audit.cleanEmail
      })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        requiresConfig: Boolean(data.requiresConfig),
        error: data.error || `Failed to send OTP (${res.status}). Please try again.`,
        secondsRemaining: data.secondsRemaining
      };
    }

    return {
      success: true,
      channel: 'email',
      deliveryMode: data.deliveryMode || 'live',
      requiresConfig: Boolean(data.requiresConfig),
      provider: data.provider || 'Resend',
      destination: data.email || audit.cleanEmail,
      maskedDestination: data.maskedDestination || audit.cleanEmail,
      senderEmail: data.senderEmail || 'Santhosh S <onboarding@resend.dev>',
      message: data.message || `6-digit verification code sent to ${audit.cleanEmail}.`,
      expiresAt: data.expiresAt || (Date.now() + 5 * 60 * 1000),
      cooldownSeconds: data.cooldownSeconds || 60
    };
  } catch (err) {
    console.error('Network error during email OTP dispatch:', err);
    return {
      success: false,
      error: 'Unable to reach OTP verification service. Please check your connection.'
    };
  }
}

/**
 * Verify Email OTP via backend API and return session proof
 */
export async function verifyChannelOtp({ channel = 'email', email = '', otp = '' }) {
  const normalizedChannel = String(channel || 'email').toLowerCase();
  if (normalizedChannel === 'whatsapp' || normalizedChannel === 'sms') {
    return {
      success: false,
      error: 'WhatsApp OTP and SMS OTP are disabled. Only Gmail / Email OTP is enabled.'
    };
  }

  try {
    const res = await fetch('/api/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel: 'email',
        email: String(email || '').trim().toLowerCase(),
        otp: String(otp).replace(/\D/g, '').trim()
      })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        code: data.code || 'INVALID_OTP',
        attemptsRemaining: data.attemptsRemaining,
        error: data.error || 'Incorrect 6-digit OTP code. Please try again.'
      };
    }

    const verifiedEmail = data.email || String(email || '').trim().toLowerCase();
    if (verifiedEmail) {
      markEmailAsVerified(verifiedEmail);
    }

    return {
      success: true,
      verified: true,
      channel: 'email',
      destination: verifiedEmail,
      verifiedAt: data.verifiedAt || new Date().toISOString(),
      verificationToken: data.verificationToken || '',
      message: data.message || 'Email address verified successfully!'
    };
  } catch (err) {
    console.error('Network error during email OTP verification:', err);
    return {
      success: false,
      error: 'Unable to verify OTP right now. Please try again.'
    };
  }
}
