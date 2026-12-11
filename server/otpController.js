// Backend Controller for Email-Only OTP Dispatch & Verification Endpoints
// Powered by Resend API (Primary) with secure environment variables.
// WhatsApp OTP & SMS OTP are intentionally disabled.

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  generateOtp,
  checkCanSendOtp,
  checkIpRateLimit,
  saveOtp,
  verifyOtp
} from './otpStore.js';
import {
  sendOtpEmail,
  isEmailConfigured,
  getActiveEmailProvider,
  getResendSenderAddress
} from './emailTransporter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.resolve(__dirname, '../.env');

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const DISPOSABLE_DOMAINS = new Set([
  'tempmail.com', '10minutemail.com', 'mailinator.com', 'guerrillamail.com',
  'sharklasers.com', 'trashmail.com', 'dispostable.com', 'yopmail.com',
  'getairmail.com', 'throwawaymail.com', 'fakemailgenerator.com',
  'temp-mail.org', 'burnermail.io'
]);

/**
 * Validate syntax and security checks for incoming email address
 */
export function validateEmailAddress(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email address is required.' };
  }
  const clean = email.trim().toLowerCase();
  if (clean.length > 254) {
    return { valid: false, error: 'Email address exceeds maximum length (254 characters).' };
  }
  if (!clean.includes('@')) {
    return { valid: false, error: 'Email must contain "@" symbol.' };
  }
  const parts = clean.split('@');
  if (parts.length !== 2) {
    return { valid: false, error: 'Email must contain exactly one "@" symbol.' };
  }
  const [local, domain] = parts;
  if (!local || !domain) {
    return { valid: false, error: 'Incomplete email address.' };
  }
  if (!domain.includes('.')) {
    return { valid: false, error: 'Domain must contain a valid extension (e.g. .com, .org).' };
  }
  if (!EMAIL_REGEX.test(clean)) {
    return { valid: false, error: 'Please enter a valid email format.' };
  }
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, error: 'Temporary burner domains are not supported. Please use an active personal or business email.' };
  }

  return { valid: true, cleanEmail: clean };
}

function maskEmail(email) {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

function getClientIp(req) {
  const forwarded = req?.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req?.ip || req?.socket?.remoteAddress || 'unknown';
}

function isDisallowedChannelRequest(body = {}) {
  const ch = String(body.channel || '').trim().toLowerCase();
  return ch === 'whatsapp' || ch === 'sms' || (!body.email && Boolean(body.phone));
}

/**
 * Handler for POST /api/send-otp (Gmail / Email OTP Only via Resend)
 */
export async function handleSendOtpRequest(req, res) {
  try {
    dotenv.config({ path: ENV_PATH, override: true, quiet: true });

    const body = req.body || {};

    // Strictly enforce Email-Only OTP: WhatsApp & SMS OTP are disabled
    if (isDisallowedChannelRequest(body)) {
      return res.status(403).json({
        success: false,
        code: 'CHANNEL_DISABLED',
        error: 'WhatsApp OTP and SMS OTP are disabled. Only Gmail / Email OTP authentication is enabled.'
      });
    }

    const validation = validateEmailAddress(body.email);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const cleanEmail = validation.cleanEmail;

    // 1. Per-IP anti-abuse rate limit
    const ipLimit = checkIpRateLimit(getClientIp(req), 'send');
    if (!ipLimit.allowed) {
      return res.status(429).json({
        success: false,
        code: 'RATE_LIMITED',
        error: ipLimit.error
      });
    }

    // 2. Per-email 60-second cooldown & hourly cap (6/hr)
    const canSend = checkCanSendOtp(cleanEmail);
    if (!canSend.allowed) {
      return res.status(429).json({
        success: false,
        code: 'COOLDOWN_ACTIVE',
        error: canSend.error,
        secondsRemaining: canSend.secondsRemaining
      });
    }

    // 3. Generate cryptographically secure 6-digit OTP
    const otp = generateOtp();

    // 4. Send email directly via Resend API (or configured email transport)
    const sendResult = await sendOtpEmail({ to: cleanEmail, otp });

    if (!sendResult.success) {
      console.warn(`[Send OTP Failed] Recipient: ${cleanEmail}, Error: ${sendResult.error}`);
      return res.status(sendResult.requiresConfig ? 503 : 502).json({
        success: false,
        channel: 'email',
        provider: sendResult.provider || getActiveEmailProvider(),
        error: sendResult.error || 'Failed to dispatch OTP email. Please try again.',
        requiresConfig: Boolean(sendResult.requiresConfig)
      });
    }

    // 5. Save hashed OTP record (5-minute TTL) ONLY after live email dispatch succeeds
    const storeInfo = saveOtp(cleanEmail, otp);
    const senderDisplay = sendResult.senderEmail || getResendSenderAddress();
    const maskedEmail = maskEmail(cleanEmail);

    return res.status(200).json({
      success: true,
      deliveryMode: 'live',
      provider: sendResult.provider || 'Resend',
      channel: 'email',
      email: cleanEmail,
      maskedDestination: maskedEmail,
      senderEmail: senderDisplay,
      message: `6-digit OTP sent to ${maskedEmail}. Check your inbox.`,
      expiresAt: storeInfo.expiresAt,
      expiryMinutes: storeInfo.expiryMinutes,
      cooldownSeconds: storeInfo.cooldownSeconds
    });
  } catch (err) {
    console.error('Unhandled Send OTP Error:', err);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while sending your email OTP. Please try again.'
    });
  }
}

/**
 * Handler for POST /api/verify-otp (Gmail / Email OTP Only)
 */
export async function handleVerifyOtpRequest(req, res) {
  try {
    const body = req.body || {};

    if (isDisallowedChannelRequest(body)) {
      return res.status(403).json({
        success: false,
        code: 'CHANNEL_DISABLED',
        error: 'WhatsApp OTP and SMS OTP are disabled. Only Gmail / Email OTP verification is enabled.'
      });
    }

    const { email, otp } = body;
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        code: 'MISSING_FIELDS',
        error: 'Email address and 6-digit verification code are required.'
      });
    }

    const ipLimit = checkIpRateLimit(getClientIp(req), 'verify');
    if (!ipLimit.allowed) {
      return res.status(429).json({
        success: false,
        code: 'RATE_LIMITED',
        error: ipLimit.error
      });
    }

    const validation = validateEmailAddress(email);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const verificationResult = verifyOtp(validation.cleanEmail, otp, {
      channelLabel: 'Email / Gmail inbox'
    });

    if (!verificationResult.valid) {
      return res.status(400).json({
        success: false,
        code: verificationResult.code,
        attemptsRemaining: verificationResult.attemptsRemaining,
        error: verificationResult.error
      });
    }

    return res.status(200).json({
      success: true,
      verified: true,
      channel: 'email',
      email: verificationResult.email,
      verifiedAt: verificationResult.verifiedAt,
      verificationToken: verificationResult.verificationToken,
      message: 'Email address verified successfully!'
    });
  } catch (err) {
    console.error('Unhandled Verify OTP Error:', err);
    return res.status(500).json({
      success: false,
      error: 'An internal error occurred while verifying the OTP. Please try again.'
    });
  }
}

/**
 * Handler for GET /api/otp-health
 */
export function handleHealthRequest(req, res) {
  dotenv.config({ path: ENV_PATH, override: true, quiet: true });
  return res.status(200).json({
    status: 'ok',
    service: 'Webnovas OTP Service',
    emailConfigured: isEmailConfigured(),
    emailProvider: getActiveEmailProvider(),
    enabledChannels: ['email'],
    disabledChannels: ['whatsapp', 'sms'],
    whatsappConfigured: false,
    smsConfigured: false
  });
}
