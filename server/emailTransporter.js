// Backend Email Transporter Service
// Supports Gmail SMTP, Custom SMTP, Resend API & Brevo API with secure environment credentials

import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Ensure .env is loaded from the portfolio-app root
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

let cachedTransporter = null;
let cachedCredentialKey = '';

function isRealCredential(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  return !/^(your_|placeholder|changeme|example)/i.test(trimmed);
}

/**
 * Check if SMTP or API credentials are provided
 */
export function isEmailConfigured() {
  const smtpUser = process.env.GMAIL_USER || process.env.SMTP_USER;
  const smtpPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  const hasSmtp = isRealCredential(smtpUser) && isRealCredential(smtpPass);
  const hasResend = isRealCredential(process.env.RESEND_API_KEY);
  const hasBrevo = isRealCredential(process.env.BREVO_API_KEY);
  return hasSmtp || hasResend || hasBrevo;
}

/**
 * Get configured nodemailer transporter
 */
function getTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.GMAIL_USER || process.env.SMTP_USER;
  const rawPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  const pass = isRealCredential(rawPass) ? rawPass.replace(/\s+/g, '') : '';

  if (!isRealCredential(user) || !pass) {
    cachedTransporter = null;
    cachedCredentialKey = '';
    return null;
  }

  const nextKey = `${host}:${port}:${user}:${pass}`;
  if (cachedTransporter && cachedCredentialKey === nextKey) {
    return cachedTransporter;
  }
  cachedCredentialKey = nextKey;

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass
    },
    // Pool connections for fast delivery
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2'
    }
  });

  return cachedTransporter;
}

/**
 * Test & verify SMTP connection status
 */
export async function verifySmtpConnection() {
  const transporter = getTransporter();
  if (!transporter) {
    return {
      success: false,
      configured: false,
      error: 'SMTP credentials not configured. Please set SMTP_USER and SMTP_PASS (Google App Password) in .env'
    };
  }

  try {
    await transporter.verify();
    return {
      success: true,
      configured: true,
      message: 'Gmail SMTP connection verified successfully!'
    };
  } catch (err) {
    return {
      success: false,
      configured: true,
      error: `Gmail SMTP authentication error: ${err.message || 'Failed to authenticate'}`
    };
  }
}

export const testConnection = verifySmtpConnection;

const FREE_MAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'aol.com'
]);

/**
 * Determine safe sender address for Resend (never passes unverified free webmail like @gmail.com)
 */
export function getResendSenderAddress() {
  if (isRealCredential(process.env.RESEND_FROM)) {
    return process.env.RESEND_FROM.trim();
  }
  const candidate = process.env.EMAIL_FROM || '';
  const match = candidate.match(/@([a-zA-Z0-9.-]+)/);
  const domain = match ? match[1].toLowerCase() : '';
  if (domain && !FREE_MAIL_DOMAINS.has(domain)) {
    return candidate.trim();
  }
  return 'Santhosh S <onboarding@resend.dev>';
}

/**
 * Report which email provider is active
 */
export function getActiveEmailProvider() {
  if (isRealCredential(process.env.GMAIL_USER || process.env.SMTP_USER) && isRealCredential(process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS)) return 'Gmail SMTP';
  if (isRealCredential(process.env.RESEND_API_KEY)) return 'Resend';
  if (isRealCredential(process.env.BREVO_API_KEY)) return 'Brevo';
  return null;
}

/**
 * Build professional, responsive HTML email template for Webnovas
 */
function buildOtpEmailHtml({ otp }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Webnovas Verification Code</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8f9fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Google Sans', Helvetica, Arial, sans-serif; color: #202124;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8f9fa; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 520px; background-color: #ffffff; border: 1px solid #dadce0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(60,64,67,0.08);">
          
          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px 20px; border-bottom: 1px solid #f1f3f4; background-color: #ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-size: 20px; font-weight: 700; color: #1a73e8; letter-spacing: -0.02em;">
                      Webnovas
                    </span>
                    <span style="display: block; font-size: 13px; color: #5f6368; margin-top: 2px;">
                      Email Verification Service
                    </span>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; background-color: #e6f4ea; border: 1px solid #34a853; color: #137333; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px;">
                      Identity Verification
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 32px 32px 24px;">
              <p style="font-size: 15px; line-height: 1.6; color: #202124; margin: 0 0 12px;">
                Hello,
              </p>
              <p style="font-size: 14px; line-height: 1.6; color: #3c4043; margin: 0 0 20px;">
                Thank you for using Webnovas. Your email verification code is:
              </p>

              <!-- OTP Code Display Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafd; border: 1.5px solid #1a73e8; border-radius: 12px; margin: 0 0 24px;">
                <tr>
                  <td align="center" style="padding: 22px 16px;">
                    <span style="font-size: 12px; font-weight: 700; color: #5f6368; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 6px;">
                      6-Digit Security OTP
                    </span>
                    <span style="font-family: 'Roboto Mono', Menlo, Monaco, Consolas, monospace; font-size: 38px; font-weight: 800; letter-spacing: 8px; color: #1a73e8; display: inline-block; padding-left: 8px;">
                      ${otp}
                    </span>
                  </td>
                </tr>
              </table>

              <!-- Notice -->
              <p style="font-size: 13px; line-height: 1.6; color: #3c4043; margin: 0 0 8px;">
                ⏱️ <strong>This OTP expires in 5 minutes.</strong>
              </p>
              <p style="font-size: 13px; line-height: 1.6; color: #5f6368; margin: 0 0 8px;">
                Please do not share this code with anyone.
              </p>
              <p style="font-size: 12px; line-height: 1.5; color: #80868b; margin: 0 0 20px;">
                If you did not request this verification, please ignore this email.
              </p>
              <p style="font-size: 14px; line-height: 1.5; color: #202124; margin: 0;">
                Regards,<br>
                <strong>Webnovas Team</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 18px 32px; background-color: #f8fafd; border-top: 1px solid #f1f3f4; font-size: 12px; color: #80868b; text-align: center;">
              <span>Dispatched by Webnovas Authentication Suite</span><br>
              <span style="font-size: 11px; color: #9aa0a6; margin-top: 4px; display: inline-block;">
                Protected by TLS Encryption • Do not reply directly to this automated email
              </span>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Build plain text version for optimal anti-spam scoring
 */
function buildOtpEmailText({ otp }) {
  return `Hello,

Thank you for using Webnovas.

Your email verification code is:
${otp}

This OTP expires in 5 minutes.
Please do not share this code with anyone.
If you did not request this verification, please ignore this email.

Regards,
Webnovas Team`;
}

/**
 * Send OTP email via Resend API (if configured)
 */
async function sendViaResend({ to, otp, from }) {
  const apiKey = process.env.RESEND_API_KEY.trim();
  const sender = from || getResendSenderAddress();
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: sender,
      to: [to],
      subject: `Your Verification Code: ${otp}`,
      html: buildOtpEmailHtml({ otp }),
      text: buildOtpEmailText({ otp })
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Resend API error (${res.status})`);
    err.statusCode = res.status;
    throw err;
  }
  return { success: true, messageId: data.id, provider: 'Resend', from: sender };
}

/**
 * Send OTP email via Brevo API (if configured)
 */
async function sendViaBrevo({ to, otp, fromEmail, fromName }) {
  const apiKey = process.env.BREVO_API_KEY;
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      sender: { name: fromName || 'Santhosh S Consultation', email: fromEmail || 'consultation@santhosh.dev' },
      to: [{ email: to }],
      subject: `Your Verification Code: ${otp}`,
      htmlContent: buildOtpEmailHtml({ otp }),
      textContent: buildOtpEmailText({ otp })
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Brevo API error (${res.status})`);
  }
  return { success: true, messageId: data.messageId, provider: 'Brevo' };
}

/**
 * Core dispatch function: sends 6-digit OTP directly to recipient email
 */
export async function sendOtpEmail({ to, otp }) {
  if (!to || !otp) {
    return { success: false, error: 'Recipient email and OTP code are required.' };
  }

  const cleanRecipient = to.trim().toLowerCase();
  let lastProviderError = null;

  // 1. Try Gmail / Custom SMTP via Nodemailer first when configured (delivers to any client email)
  const transporter = getTransporter();
  if (transporter) {
    const fromAddress =
      process.env.EMAIL_FROM ||
      `"Webnovas" <${process.env.GMAIL_USER || process.env.SMTP_USER || 'buildwithsanthosh.s.dev@gmail.com'}>`;

    const mailPayload = {
      from: fromAddress,
      to: cleanRecipient,
      subject: 'Your Webnovas Verification Code',
      text: buildOtpEmailText({ otp }),
      html: buildOtpEmailHtml({ otp }),
      headers: {
        'X-Priority': '1',
        'X-MSMail-Priority': 'High',
        Importance: 'High'
      }
    };

    try {
      const info = await transporter.sendMail(mailPayload);
      console.log(`[Email Dispatch] OTP email sent to ${cleanRecipient}. MessageId: ${info.messageId}`);
      return {
        success: true,
        messageId: info.messageId,
        provider: 'Gmail SMTP'
      };
    } catch (err) {
      console.error(`[Email Dispatch Error] Failed to send OTP to ${cleanRecipient}:`, err);
      lastProviderError = err.message || 'Failed to dispatch email';

      // If port 465 timed out or had a socket issue, try fallback on port 587 STARTTLS
      if (err.code === 'ETIMEDOUT' || err.code === 'ESOCKET' || err.code === 'ECONNECTION') {
        try {
          console.log('[Email Dispatch] Attempting STARTTLS port 587 fallback...');
          const user = process.env.GMAIL_USER || process.env.SMTP_USER;
          const rawFallbackPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
          const pass = rawFallbackPass ? rawFallbackPass.replace(/\s+/g, '') : '';
          const fallbackTransporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false,
            auth: { user, pass },
            tls: { rejectUnauthorized: true }
          });
          const fallbackInfo = await fallbackTransporter.sendMail(mailPayload);
          console.log(`[Email Dispatch] Fallback OTP sent to ${cleanRecipient}. MessageId: ${fallbackInfo.messageId}`);
          return {
            success: true,
            messageId: fallbackInfo.messageId,
            provider: 'SMTP-587'
          };
        } catch (fallbackErr) {
          console.error('[Email Dispatch] Fallback also failed:', fallbackErr);
          lastProviderError = fallbackErr.message || lastProviderError;
        }
      }
    }
  }

  // 2. Fallback to Resend API if configured
  if (isRealCredential(process.env.RESEND_API_KEY)) {
    try {
      const from = getResendSenderAddress();
      const result = await sendViaResend({ to: cleanRecipient, otp, from });
      console.log(`[Resend Dispatch] OTP email sent to ${cleanRecipient} from ${result.from}. Id: ${result.messageId}`);
      return { success: true, messageId: result.messageId, provider: 'Resend', senderEmail: result.from };
    } catch (resendErr) {
      console.warn('[Resend Dispatch Error]:', resendErr.message);
      lastProviderError = lastProviderError || resendErr.message;
    }
  }

  // 3. Fallback to Brevo if configured
  if (isRealCredential(process.env.BREVO_API_KEY)) {
    try {
      const fromEmail = process.env.SMTP_USER || process.env.EMAIL_FROM;
      const result = await sendViaBrevo({ to: cleanRecipient, otp, fromEmail });
      return { success: true, messageId: result.messageId, provider: 'Brevo' };
    } catch (brevoErr) {
      console.warn('[Brevo Dispatch Error]:', brevoErr.message);
      lastProviderError = lastProviderError || brevoErr.message;
    }
  }

  return {
    success: false,
    error: lastProviderError || 'Backend email service not configured. Please add SMTP credentials or RESEND_API_KEY in .env.',
    requiresConfig: !isEmailConfigured()
  };
}
