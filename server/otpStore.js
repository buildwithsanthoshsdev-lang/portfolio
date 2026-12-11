// In-Memory OTP Store with Cryptographic Generation, SHA-256 Hashing,
// 5-Minute Expiration, 60-Second Cooldown & Anti-Spam Rate Limiting

import crypto from 'crypto';

const OTP_EXPIRY_MS = 5 * 60 * 1000;       // 5 minutes
const RESEND_COOLDOWN_MS = 60 * 1000;       // 60 seconds
const MAX_VERIFY_ATTEMPTS = 5;              // Invalidate code after 5 bad tries
const MAX_REQUESTS_PER_HOUR = 6;            // Max OTP dispatches per email per hour
const MAX_IP_SENDS_PER_HOUR = 25;           // Max OTP sends per IP per hour
const MAX_IP_VERIFIES_PER_WINDOW = 30;      // Max verify tries per IP per 15 min
const VERIFY_WINDOW_MS = 15 * 60 * 1000;
const HOURLY_WINDOW_MS = 60 * 60 * 1000;

// Active OTP records: email -> { hashedOtp, expiresAt, createdAt, attempts, lastSentAt }
const otpRecords = new Map();

// Rate limiting records: email -> { count, windowStart }
const rateLimitRecords = new Map();

// IP rate limit records: ip -> { count, windowStart }
const ipSendRateLimits = new Map();
const ipVerifyRateLimits = new Map();

// Verified session store: email -> { token, verifiedAt, expiresAt }
const verifiedSessions = new Map();

/**
 * Hash an OTP using SHA-256 with an email-based salt
 * Plaintext OTPs are never stored in memory
 */
function hashOtp(email, otp) {
  const salt = process.env.OTP_SALT || 'webnovas_otp_secure_pepper_v2';
  return crypto.createHash('sha256').update(`${email}:${otp}:${salt}`).digest('hex');
}

/**
 * Generate cryptographically random 6-digit numeric string (100000 - 999999)
 */
export function generateOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

/**
 * Check if the email is eligible to receive a new OTP (cooldown & hourly cap)
 */
export function checkCanSendOtp(email) {
  const cleanEmail = email.trim().toLowerCase();
  const now = Date.now();

  // 1. Cooldown check (60 seconds)
  const existing = otpRecords.get(cleanEmail);
  if (existing && now - existing.lastSentAt < RESEND_COOLDOWN_MS) {
    const secondsRemaining = Math.ceil((RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000);
    return {
      allowed: false,
      error: `Please wait ${secondsRemaining} second${secondsRemaining > 1 ? 's' : ''} before requesting another OTP.`,
      secondsRemaining
    };
  }

  // 2. Hourly rate limit check (anti-spam)
  const rateLimit = rateLimitRecords.get(cleanEmail);
  if (rateLimit) {
    if (now - rateLimit.windowStart < HOURLY_WINDOW_MS) {
      if (rateLimit.count >= MAX_REQUESTS_PER_HOUR) {
        const minutesRemaining = Math.ceil((HOURLY_WINDOW_MS - (now - rateLimit.windowStart)) / (60 * 1000));
        return {
          allowed: false,
          error: `Too many verification requests for this address. Please try again in ${minutesRemaining} minutes.`,
          minutesRemaining
        };
      }
    } else {
      // Reset expired window
      rateLimitRecords.set(cleanEmail, { count: 0, windowStart: now });
    }
  }

  return { allowed: true };
}

/**
 * Save newly generated OTP to the store as a SHA-256 hash
 */
export function saveOtp(email, otp) {
  const cleanEmail = email.trim().toLowerCase();
  const now = Date.now();
  const hashedOtp = hashOtp(cleanEmail, otp);

  otpRecords.set(cleanEmail, {
    hashedOtp,
    expiresAt: now + OTP_EXPIRY_MS,
    createdAt: now,
    lastSentAt: now,
    attempts: 0
  });

  // Track hourly count
  const rate = rateLimitRecords.get(cleanEmail);
  if (!rate || now - rate.windowStart >= HOURLY_WINDOW_MS) {
    rateLimitRecords.set(cleanEmail, { count: 1, windowStart: now });
  } else {
    rate.count += 1;
  }

  return {
    expiresAt: now + OTP_EXPIRY_MS,
    expiryMinutes: 5,
    cooldownSeconds: 60
  };
}

/**
 * Verify submitted OTP against hashed store using timing-safe comparison
 */
export function verifyOtp(identifier, inputCode) {
  if (!identifier || !inputCode) {
    return {
      valid: false,
      code: 'MISSING_OTP',
      error: 'Contact identifier and 6-digit OTP are required.'
    };
  }

  const cleanKey = identifier.trim().toLowerCase();
  const cleanCode = inputCode.toString().replace(/\D/g, '').trim();
  const record = otpRecords.get(cleanKey);
  const now = Date.now();

  if (!record) {
    return {
      valid: false,
      code: 'NO_OTP',
      error: 'No active OTP found. Please request a new verification code.'
    };
  }

  if (cleanCode.length !== 6) {
    return {
      valid: false,
      code: 'INVALID_FORMAT',
      error: 'Please enter all 6 digits of your verification code.'
    };
  }

  // Check expiration (5 minutes)
  if (now > record.expiresAt) {
    otpRecords.delete(cleanKey);
    return {
      valid: false,
      code: 'EXPIRED_OTP',
      error: 'Verification code has expired (5-minute limit). Please click Resend OTP to get a new code.'
    };
  }

  // Check attempt limit
  record.attempts += 1;

  const inputHash = hashOtp(cleanKey, cleanCode);
  const isMatch =
    record.hashedOtp.length === inputHash.length &&
    crypto.timingSafeEqual(Buffer.from(record.hashedOtp), Buffer.from(inputHash));

  if (!isMatch) {
    if (record.attempts >= MAX_VERIFY_ATTEMPTS) {
      otpRecords.delete(cleanKey);
      return {
        valid: false,
        code: 'MAX_ATTEMPTS',
        attemptsRemaining: 0,
        error: 'Too many incorrect attempts. For your security, this OTP has been invalidated. Please request a new code.'
      };
    }

    const attemptsLeft = MAX_VERIFY_ATTEMPTS - record.attempts;
    return {
      valid: false,
      code: 'INVALID_OTP',
      attemptsRemaining: attemptsLeft,
      error: `Incorrect 6-digit verification code (${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} left).`
    };
  }

  // Success: invalidate OTP immediately to prevent reuse
  otpRecords.delete(cleanKey);

  const verificationToken = crypto.randomBytes(24).toString('hex');
  const verifiedAt = new Date().toISOString();
  verifiedSessions.set(cleanKey, {
    token: verificationToken,
    verifiedAt,
    expiresAt: now + 24 * 60 * 60 * 1000 // 24-hour authenticated session
  });

  return {
    valid: true,
    email: cleanKey,
    identifier: cleanKey,
    verifiedAt,
    verificationToken,
    message: 'Email address verified successfully!'
  };
}

export function checkIpRateLimit(ip, kind = 'send') {
  if (!ip || ip === 'unknown') return { allowed: true };
  const map = kind === 'verify' ? ipVerifyRateLimits : ipSendRateLimits;
  const maxCount = kind === 'verify' ? MAX_IP_VERIFIES_PER_WINDOW : MAX_IP_SENDS_PER_HOUR;
  const windowMs = kind === 'verify' ? VERIFY_WINDOW_MS : HOURLY_WINDOW_MS;
  const now = Date.now();
  const entry = map.get(ip);

  if (!entry || now - entry.windowStart >= windowMs) {
    map.set(ip, { count: 1, windowStart: now });
    return { allowed: true };
  }

  if (entry.count >= maxCount) {
    const minutesRemaining = Math.ceil((windowMs - (now - entry.windowStart)) / (60 * 1000));
    return {
      allowed: false,
      error: `Too many OTP requests from this network. Please try again in ${minutesRemaining} minute${minutesRemaining > 1 ? 's' : ''}.`,
      minutesRemaining
    };
  }

  entry.count += 1;
  return { allowed: true };
}

/**
 * Check if verified email session token is valid
 */
export function isServerVerifiedSession(email, token) {
  if (!email || !token) return false;
  const record = verifiedSessions.get(email.trim().toLowerCase());
  if (!record) return false;
  if (Date.now() > record.expiresAt) {
    verifiedSessions.delete(email.trim().toLowerCase());
    return false;
  }
  return record.token.length === token.length &&
    crypto.timingSafeEqual(Buffer.from(record.token), Buffer.from(token));
}

/**
 * Clear an OTP record (used when resetting or marking complete)
 */
export function clearOtp(email) {
  if (!email) return;
  otpRecords.delete(email.trim().toLowerCase());
}
