// Backend Mobile Messaging Transporter Service
// Primary: MSG91 v5 WhatsApp Outbound Template API & MSG91 v5 SMS OTP API
// Additional Gateways: Meta WhatsApp Cloud API, Twilio (WhatsApp/SMS), Fast2SMS, Custom Webhooks.

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

function isRealEnvValue(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  return !/^(your_|placeholder|changeme|example)/i.test(trimmed);
}

/**
 * Normalize raw phone + optional country dial code into E.164 (+<digits>)
 */
export function normalizePhoneNumber(phone, countryDial = '+91') {
  if (!phone || typeof phone !== 'string') {
    return { valid: false, error: 'Mobile number is required.' };
  }

  const cleanedRaw = phone.replace(/[\s\-().]/g, '').trim();
  if (!cleanedRaw) {
    return { valid: false, error: 'Mobile number is required.' };
  }

  let e164 = '';
  if (cleanedRaw.startsWith('+')) {
    const digits = cleanedRaw.slice(1).replace(/\D/g, '');
    e164 = `+${digits}`;
  } else {
    const localDigits = cleanedRaw.replace(/\D/g, '');
    const dialDigits = String(countryDial || '').replace(/\D/g, '');
    if (dialDigits && localDigits.startsWith(dialDigits) && localDigits.length > 10) {
      e164 = `+${localDigits}`;
    } else if (dialDigits) {
      e164 = `+${dialDigits}${localDigits}`;
    } else {
      e164 = `+${localDigits}`;
    }
  }

  const allDigits = e164.replace(/\D/g, '');
  if (allDigits.length < 7 || allDigits.length > 15) {
    return {
      valid: false,
      error: 'Please enter a valid mobile number (7 to 15 digits).'
    };
  }

  return {
    valid: true,
    e164,
    digitsOnly: allDigits
  };
}

/**
 * Mask a phone number for privacy on UI (e.g. +91 ******3210)
 */
export function maskPhoneNumber(e164, countryDial = '') {
  if (!e164) return '';
  const digits = e164.replace(/\D/g, '');
  if (digits.length <= 4) return e164;
  const tail = digits.slice(-4);
  const cleanDial = String(countryDial || '').trim();
  const dialMatch = cleanDial.startsWith('+') && e164.startsWith(cleanDial) && cleanDial.length > 1
    ? cleanDial
    : (e164.match(/^\+(?:1|7|91|44|61|65|49|60|971|966|974|\d{1,3})/)?.[0] || '+');
  const dialDigitLen = dialMatch.replace(/\D/g, '').length;
  const hiddenCount = Math.max(4, digits.length - dialDigitLen - 4);
  return `${dialMatch} ${'*'.repeat(Math.min(hiddenCount, 6))}${tail}`;
}

export function isMsg91WhatsAppConfigured() {
  return (
    isRealEnvValue(process.env.MSG91_AUTH_KEY) &&
    isRealEnvValue(process.env.MSG91_WHATSAPP_INTEGRATED_NUMBER) &&
    isRealEnvValue(process.env.MSG91_WHATSAPP_TEMPLATE_NAME)
  );
}

export function isWhatsAppConfigured() {
  const hasMsg91Wa = isMsg91WhatsAppConfigured();
  const hasMetaCloud =
    isRealEnvValue(process.env.WHATSAPP_CLOUD_TOKEN) &&
    isRealEnvValue(process.env.WHATSAPP_PHONE_NUMBER_ID);
  const hasTwilioWa =
    isRealEnvValue(process.env.TWILIO_ACCOUNT_SID) &&
    isRealEnvValue(process.env.TWILIO_AUTH_TOKEN) &&
    isRealEnvValue(process.env.TWILIO_WHATSAPP_FROM);
  const hasWebhook = isRealEnvValue(process.env.WHATSAPP_OTP_WEBHOOK_URL);
  return hasMsg91Wa || hasMetaCloud || hasTwilioWa || hasWebhook;
}

export function isSmsConfigured() {
  const hasMsg91 =
    isRealEnvValue(process.env.MSG91_AUTH_KEY) &&
    isRealEnvValue(process.env.MSG91_TEMPLATE_ID);
  const hasTwilioSms =
    isRealEnvValue(process.env.TWILIO_ACCOUNT_SID) &&
    isRealEnvValue(process.env.TWILIO_AUTH_TOKEN) &&
    isRealEnvValue(process.env.TWILIO_SMS_FROM);
  const hasFast2Sms = isRealEnvValue(process.env.FAST2SMS_API_KEY);
  const hasWebhook = isRealEnvValue(process.env.SMS_OTP_WEBHOOK_URL);
  return hasMsg91 || hasTwilioSms || hasFast2Sms || hasWebhook;
}

/**
 * MSG91 WhatsApp Outbound API v5
 * Docs: POST https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk
 */
async function sendWhatsAppViaMsg91({ toDigits, otp }) {
  const authkey = process.env.MSG91_AUTH_KEY.trim();
  const integratedNumber = process.env.MSG91_WHATSAPP_INTEGRATED_NUMBER.replace(/\D/g, '');
  const templateName = process.env.MSG91_WHATSAPP_TEMPLATE_NAME.trim();
  const langCode = (process.env.MSG91_WHATSAPP_TEMPLATE_LANG || 'en').trim();
  const namespace = isRealEnvValue(process.env.MSG91_WHATSAPP_NAMESPACE)
    ? process.env.MSG91_WHATSAPP_NAMESPACE.trim()
    : undefined;

  const templateObj = {
    name: templateName,
    language: {
      code: langCode,
      policy: 'deterministic'
    },
    ...(namespace ? { namespace } : {}),
    to_and_components: [
      {
        to: [toDigits],
        components: {
          body_1: {
            type: 'text',
            value: otp
          }
        }
      }
    ]
  };

  // Include URL button parameter too when template uses copy-code button
  if (process.env.MSG91_WHATSAPP_INCLUDE_BUTTON === 'true') {
    templateObj.to_and_components[0].components.button_1 = {
      subtype: 'url',
      type: 'text',
      value: otp
    };
  }

  const res = await fetch('https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      authkey
    },
    body: JSON.stringify({
      integrated_number: integratedNumber,
      content_type: 'template',
      payload: {
        messaging_product: 'whatsapp',
        type: 'template',
        template: templateObj
      }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.status === 'fail' || data.hasError) {
    throw new Error(data?.message || data?.errors || `MSG91 WhatsApp error (${res.status})`);
  }

  return {
    success: true,
    provider: 'MSG91 WhatsApp',
    messageId: data?.request_id || data?.data?.id || `msg91-wa-${Date.now()}`
  };
}

/**
 * MSG91 SMS Send OTP API v5
 * Docs: POST https://control.msg91.com/api/v5/otp?template_id=...&mobile=...&otp=...
 */
async function sendSmsViaMsg91({ toDigits, otp }) {
  const authKey = process.env.MSG91_AUTH_KEY.trim();
  const templateId = process.env.MSG91_TEMPLATE_ID.trim();

  const params = new URLSearchParams({
    template_id: templateId,
    mobile: toDigits,
    otp,
    otp_length: '6',
    otp_expiry: '5'
  });

  const extraVarName = isRealEnvValue(process.env.MSG91_OTP_VAR_NAME)
    ? process.env.MSG91_OTP_VAR_NAME.trim()
    : '';
  const bodyPayload = extraVarName ? { [extraVarName]: otp } : {};

  const res = await fetch(`https://control.msg91.com/api/v5/otp?${params.toString()}`, {
    method: 'POST',
    headers: {
      authkey: authKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(bodyPayload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.type === 'error') {
    throw new Error(data?.message || `MSG91 SMS error (${res.status})`);
  }

  return {
    success: true,
    provider: 'MSG91 SMS',
    messageId: data.request_id || `msg91-sms-${Date.now()}`
  };
}

async function sendWhatsAppViaMetaCloud({ toDigits, otp }) {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || '';
  const langCode = process.env.WHATSAPP_TEMPLATE_LANG || 'en_US';

  const endpoint = `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`;

  const payload = templateName
    ? {
        messaging_product: 'whatsapp',
        to: toDigits,
        type: 'template',
        template: {
          name: templateName,
          language: { code: langCode },
          components: [
            {
              type: 'body',
              parameters: [{ type: 'text', text: otp }]
            },
            {
              type: 'button',
              sub_type: 'url',
              index: '0',
              parameters: [{ type: 'text', text: otp }]
            }
          ]
        }
      }
    : {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: toDigits,
        type: 'text',
        text: {
          preview_url: false,
          body: `Your Santhosh S verification code is *${otp}*. It expires in 5 minutes. Do not share this code with anyone.`
        }
      };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Meta WhatsApp API error (${res.status})`);
  }

  return {
    success: true,
    provider: 'Meta WhatsApp Cloud',
    messageId: data?.messages?.[0]?.id
  };
}

async function sendViaTwilio({ toE164, from, otp, isWhatsApp }) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const auth = process.env.TWILIO_AUTH_TOKEN;
  const toVal = isWhatsApp ? `whatsapp:${toE164}` : toE164;
  const fromVal = isWhatsApp && !from.startsWith('whatsapp:') ? `whatsapp:${from}` : from;
  const body = isWhatsApp
    ? `Your Santhosh S WhatsApp verification OTP is ${otp}. Valid for 5 minutes.`
    : `Your Santhosh S verification OTP is ${otp}. Valid for 5 minutes. Do not share this code.`;

  const params = new URLSearchParams({
    To: toVal,
    From: fromVal,
    Body: body
  });

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${sid}:${auth}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || `Twilio API error (${res.status})`);
  }

  return {
    success: true,
    provider: isWhatsApp ? 'Twilio WhatsApp' : 'Twilio SMS',
    messageId: data.sid
  };
}

async function sendSmsViaFast2Sms({ toDigits, otp }) {
  const apiKey = process.env.FAST2SMS_API_KEY;
  const numberForRoute =
    toDigits.length === 12 && toDigits.startsWith('91') ? toDigits.slice(2) : toDigits;

  const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      route: 'otp',
      variables_values: otp,
      numbers: numberForRoute
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.return === false) {
    throw new Error(data?.message?.[0] || data?.message || `Fast2SMS error (${res.status})`);
  }

  return {
    success: true,
    provider: 'Fast2SMS',
    messageId: data.request_id
  };
}

async function sendViaWebhook({ url, channel, toE164, otp }) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      channel,
      to: toE164,
      otp,
      message: `Your Santhosh S verification OTP is ${otp}. Valid for 5 minutes.`
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `Webhook error (${res.status})`);
  }

  return {
    success: true,
    provider: `${channel.toUpperCase()} Webhook`,
    messageId: data.id || data.messageId || `wh-${Date.now()}`
  };
}

/**
 * Dispatch WhatsApp OTP (MSG91 WhatsApp -> Meta Cloud -> Twilio -> Webhook)
 */
export async function sendWhatsAppOtp({ toE164, toDigits, otp }) {
  if (isMsg91WhatsAppConfigured()) {
    try {
      return await sendWhatsAppViaMsg91({ toDigits, otp });
    } catch (err) {
      return { success: false, error: err.message || 'MSG91 WhatsApp dispatch failed' };
    }
  }

  if (isRealEnvValue(process.env.WHATSAPP_CLOUD_TOKEN) && isRealEnvValue(process.env.WHATSAPP_PHONE_NUMBER_ID)) {
    try {
      return await sendWhatsAppViaMetaCloud({ toDigits, otp });
    } catch (err) {
      return { success: false, error: err.message || 'Meta WhatsApp dispatch failed' };
    }
  }

  if (
    isRealEnvValue(process.env.TWILIO_ACCOUNT_SID) &&
    isRealEnvValue(process.env.TWILIO_AUTH_TOKEN) &&
    isRealEnvValue(process.env.TWILIO_WHATSAPP_FROM)
  ) {
    try {
      return await sendViaTwilio({
        toE164,
        from: process.env.TWILIO_WHATSAPP_FROM,
        otp,
        isWhatsApp: true
      });
    } catch (err) {
      return { success: false, error: err.message || 'Twilio WhatsApp dispatch failed' };
    }
  }

  if (isRealEnvValue(process.env.WHATSAPP_OTP_WEBHOOK_URL)) {
    try {
      return await sendViaWebhook({
        url: process.env.WHATSAPP_OTP_WEBHOOK_URL,
        channel: 'whatsapp',
        toE164,
        otp
      });
    } catch (err) {
      return { success: false, error: err.message || 'WhatsApp webhook dispatch failed' };
    }
  }

  return {
    success: false,
    requiresConfig: true,
    error: 'MSG91 WhatsApp credentials (MSG91_AUTH_KEY, MSG91_WHATSAPP_INTEGRATED_NUMBER, MSG91_WHATSAPP_TEMPLATE_NAME) are not configured in portfolio-app/.env yet.'
  };
}

/**
 * Dispatch SMS / Message OTP (MSG91 SMS -> Twilio -> Fast2SMS -> Webhook)
 */
export async function sendSmsOtp({ toE164, toDigits, otp }) {
  if (isRealEnvValue(process.env.MSG91_AUTH_KEY) && isRealEnvValue(process.env.MSG91_TEMPLATE_ID)) {
    try {
      return await sendSmsViaMsg91({ toDigits, otp });
    } catch (err) {
      return { success: false, error: err.message || 'MSG91 SMS dispatch failed' };
    }
  }

  if (
    isRealEnvValue(process.env.TWILIO_ACCOUNT_SID) &&
    isRealEnvValue(process.env.TWILIO_AUTH_TOKEN) &&
    isRealEnvValue(process.env.TWILIO_SMS_FROM)
  ) {
    try {
      return await sendViaTwilio({
        toE164,
        from: process.env.TWILIO_SMS_FROM,
        otp,
        isWhatsApp: false
      });
    } catch (err) {
      return { success: false, error: err.message || 'Twilio SMS dispatch failed' };
    }
  }

  if (isRealEnvValue(process.env.FAST2SMS_API_KEY)) {
    try {
      return await sendSmsViaFast2Sms({ toDigits, otp });
    } catch (err) {
      return { success: false, error: err.message || 'Fast2SMS dispatch failed' };
    }
  }

  if (isRealEnvValue(process.env.SMS_OTP_WEBHOOK_URL)) {
    try {
      return await sendViaWebhook({
        url: process.env.SMS_OTP_WEBHOOK_URL,
        channel: 'sms',
        toE164,
        otp
      });
    } catch (err) {
      return { success: false, error: err.message || 'SMS webhook dispatch failed' };
    }
  }

  return {
    success: false,
    requiresConfig: true,
    error: 'MSG91 SMS credentials (MSG91_AUTH_KEY, MSG91_TEMPLATE_ID) are not configured in portfolio-app/.env yet.'
  };
}
