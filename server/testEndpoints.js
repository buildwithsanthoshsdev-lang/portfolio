// Automated Test Suite for Email-Only OTP Service, Resend API, Rate Limiting & Session Verification
import {
  generateOtp,
  checkCanSendOtp,
  checkIpRateLimit,
  saveOtp,
  verifyOtp,
  isServerVerifiedSession,
  clearOtp
} from './otpStore.js';
import {
  validateEmailAddress,
  handleSendOtpRequest,
  handleVerifyOtpRequest,
  handleHealthRequest
} from './otpController.js';
import { getResendSenderAddress, getActiveEmailProvider } from './emailTransporter.js';

console.log('--- Starting Email-Only Resend OTP Service Unit Tests ---\n');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    failed++;
  }
}

// 1. Test OTP Generation
const otp = generateOtp();
assert(/^\d{6}$/.test(otp), `Generated OTP is a 6-digit numeric string (${otp})`);

// 2. Test Email Validation
assert(validateEmailAddress('kvssanthosh21@gmail.com').valid, 'Valid Gmail address accepted');
assert(validateEmailAddress('client@company.co.uk').valid, 'Corporate email accepted');
assert(!validateEmailAddress('invalid-email').valid, 'Malformed email rejected');
assert(!validateEmailAddress('user@tempmail.com').valid, 'Disposable burner email rejected');

// 3. Test OTP Save & Verification Lifecycle
const testEmail = 'test_verify_suite@gmail.com';
clearOtp(testEmail);

const canSendFirst = checkCanSendOtp(testEmail);
assert(canSendFirst.allowed, 'First OTP request is allowed');

const storeInfo = saveOtp(testEmail, otp);
assert(storeInfo.expiryMinutes === 5, 'OTP expires in exactly 5 minutes');
assert(storeInfo.cooldownSeconds === 60, 'Cooldown is 60 seconds');

const canSendImmediate = checkCanSendOtp(testEmail);
assert(!canSendImmediate.allowed, 'Immediate re-request blocked by 60s cooldown');
assert(canSendImmediate.secondsRemaining > 0, `Cooldown seconds remaining reported (${canSendImmediate.secondsRemaining}s)`);

const wrongVerify = verifyOtp(testEmail, '000000');
assert(!wrongVerify.valid, 'Wrong OTP is rejected');
assert(wrongVerify.error.includes('Incorrect 6-digit verification code'), 'Proper error message for incorrect OTP');

const correctVerify = verifyOtp(testEmail, otp);
assert(correctVerify.valid, 'Correct OTP is verified successfully');
assert(correctVerify.email === testEmail, 'Verified email matches');
assert(Boolean(correctVerify.verificationToken), 'Server issues cryptographic verificationToken on success');
assert(isServerVerifiedSession(testEmail, correctVerify.verificationToken), 'Server verified session validates token');
assert(!isServerVerifiedSession(testEmail, 'forged-token'), 'Server verified session rejects forged token');

const replayVerify = verifyOtp(testEmail, otp);
assert(!replayVerify.valid, 'OTP cannot be reused after verification (replay protected)');

// Brute-force attempt lockout
const bruteEmail = 'brute_force_test@gmail.com';
clearOtp(bruteEmail);
saveOtp(bruteEmail, '123456');
for (let i = 1; i <= 4; i++) {
  const tryRes = verifyOtp(bruteEmail, '999999');
  assert(!tryRes.valid && !tryRes.error.includes('Too many incorrect attempts'), `Attempt ${i} rejected with attempts remaining`);
}
const finalTry = verifyOtp(bruteEmail, '999999');
assert(!finalTry.valid && finalTry.error.includes('Too many incorrect attempts'), '5th bad attempt invalidates the OTP completely');
const tryAfterLock = verifyOtp(bruteEmail, '123456');
assert(!tryAfterLock.valid, 'Even correct OTP is rejected after 5-attempt lock');

// Missing/expired OTP
const expiredEmail = 'expired_test@gmail.com';
clearOtp(expiredEmail);
saveOtp(expiredEmail, '999888');
clearOtp(expiredEmail);
const expiredVerify = verifyOtp(expiredEmail, '999888');
assert(!expiredVerify.valid, 'Expired or missing OTP is rejected');

// Per-IP Rate limit check
let ipAllowed = true;
for (let i = 0; i < 25; i++) {
  ipAllowed = checkIpRateLimit('203.0.113.55', 'send').allowed;
}
assert(ipAllowed, 'First 25 sends from single IP permitted');
const ipBlocked = checkIpRateLimit('203.0.113.55', 'send');
assert(!ipBlocked.allowed, '26th hourly send from single IP blocked by rate limiter');

// 4. Test Health Check & Disabled Channels
let healthJson = null;
const mockRes = {
  status: (code) => {
    assert(code === 200, 'Health endpoint returns HTTP 200');
    return mockRes;
  },
  json: (data) => {
    healthJson = data;
    return mockRes;
  }
};
handleHealthRequest({}, mockRes);
assert(healthJson && healthJson.service === 'Webnovas OTP Service', 'Health service identified as Webnovas OTP Service');
assert(healthJson && healthJson.status === 'ok', 'Health status is ok');
assert(healthJson && healthJson.emailConfigured === true, 'Health reports emailConfigured true with Gmail SMTP in .env');
assert(healthJson && getActiveEmailProvider() === 'Gmail SMTP', 'Active provider resolves to Gmail SMTP');
assert(healthJson && healthJson.whatsappConfigured === false && healthJson.smsConfigured === false, 'WhatsApp and SMS reported disabled/false');
assert(healthJson && Array.isArray(healthJson.enabledChannels) && healthJson.enabledChannels.length === 1 && healthJson.enabledChannels[0] === 'email', 'Enabled channels strictly equals ["email"]');
assert(healthJson && !healthJson.RESEND_API_KEY && !healthJson.SMTP_PASS, 'Health endpoint never exposes API keys or passwords');

// 5. Ensure WhatsApp OTP & SMS OTP are Strictly Disabled (403)
const runMockPost = async (handler, body, headers = {}) => {
  let statusCode = 200;
  let jsonBody = null;
  const res = {
    status: (code) => {
      statusCode = code;
      return res;
    },
    json: (data) => {
      jsonBody = data;
      return res;
    }
  };
  await handler({ body, headers, socket: { remoteAddress: '198.51.100.10' } }, res);
  return { statusCode, jsonBody };
};

const waBlocked = await runMockPost(handleSendOtpRequest, { channel: 'whatsapp', phone: '9876543210' });
assert(waBlocked.statusCode === 403 && waBlocked.jsonBody?.code === 'CHANNEL_DISABLED', 'WhatsApp OTP dispatch rejected with 403 CHANNEL_DISABLED');

const smsBlocked = await runMockPost(handleSendOtpRequest, { channel: 'sms', phone: '9876543210' });
assert(smsBlocked.statusCode === 403 && smsBlocked.jsonBody?.code === 'CHANNEL_DISABLED', 'SMS OTP dispatch rejected with 403 CHANNEL_DISABLED');

const waVerifyBlocked = await runMockPost(handleVerifyOtpRequest, { channel: 'whatsapp', phone: '9876543210', otp: '123456' });
assert(waVerifyBlocked.statusCode === 403 && waVerifyBlocked.jsonBody?.code === 'CHANNEL_DISABLED', 'WhatsApp OTP verify rejected with 403 CHANNEL_DISABLED');

// 6. Test Resend Sender Domain Safety + End-to-End Email OTP Flow (mocked Resend fetch)
const resendFrom = getResendSenderAddress();
assert(!resendFrom.includes('@gmail.com'), `Resend sender avoids unverified gmail.com domain (${resendFrom})`);

const origFetch = globalThis.fetch;
let capturedOtp = '';
let capturedResendReq = null;
globalThis.fetch = async (url, init) => {
  const payload = JSON.parse(init.body);
  capturedResendReq = { url: String(url), headers: init.headers, payload };
  const match = payload.subject.match(/(\d{6})/);
  capturedOtp = match ? match[1] : '';
  return {
    ok: true,
    status: 200,
    json: async () => ({ id: 're_mock_msg_12345' })
  };
};

const flowEmail = 'client.login.test@gmail.com';
clearOtp(flowEmail);
const sendRes = await runMockPost(handleSendOtpRequest, { channel: 'email', email: flowEmail });
assert(sendRes.statusCode === 200 && sendRes.jsonBody?.success, 'Resend /api/send-otp succeeds with HTTP 200');
assert(sendRes.jsonBody?.provider === 'Resend' && sendRes.jsonBody?.channel === 'email', 'Reports Resend email provider');
assert(sendRes.jsonBody?.cooldownSeconds === 60 && sendRes.jsonBody?.expiryMinutes === 5, 'Enforces 60s cooldown and 5-minute expiry');
assert(!sendRes.jsonBody?.previewOtp, 'Never exposes OTP in API response');
assert(capturedResendReq?.url === 'https://api.resend.com/emails' && capturedResendReq.headers.Authorization.startsWith('Bearer re_'), 'Calls Resend API with Bearer env key');
assert(/^\d{6}$/.test(capturedOtp), 'Resend payload carries 6-digit OTP code');

const wrongRes = await runMockPost(handleVerifyOtpRequest, { channel: 'email', email: flowEmail, otp: '000000' });
assert(wrongRes.statusCode === 400 && wrongRes.jsonBody?.attemptsRemaining === 4, 'Wrong OTP returns 400 with remaining attempts');

const okRes = await runMockPost(handleVerifyOtpRequest, { channel: 'email', email: flowEmail, otp: capturedOtp });
assert(okRes.statusCode === 200 && okRes.jsonBody?.verified === true && Boolean(okRes.jsonBody?.verificationToken), 'Correct Email OTP verifies and returns login verificationToken');

globalThis.fetch = origFetch;

console.log(`\n--- Test Results: ${passed} Passed, ${failed} Failed ---`);
if (failed > 0) process.exit(1);
