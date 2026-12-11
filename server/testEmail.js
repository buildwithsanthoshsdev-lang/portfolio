// CLI Diagnostic & Testing Utility for Resend / Email OTP Delivery
// Usage: node server/testEmail.js [target-email@gmail.com]

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  isEmailConfigured,
  getActiveEmailProvider,
  getResendSenderAddress,
  sendOtpEmail
} from './emailTransporter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function runTest() {
  const targetEmail = process.argv[2] || process.env.SMTP_USER || 'buildwithsanthosh.s.dev@gmail.com';

  console.log('========================================================');
  console.log('   Portfolio SaaS - Resend Email OTP Diagnostic         ');
  console.log('========================================================\n');
  console.log(`Configured Provider: ${getActiveEmailProvider() || 'None'}`);
  console.log(`Resend Key Set:      ${process.env.RESEND_API_KEY ? 'Yes (hidden)' : 'No'}`);
  console.log(`Resend From:         ${getResendSenderAddress()}`);
  console.log(`Target Email:        ${targetEmail}\n`);

  if (!isEmailConfigured()) {
    console.error('❌ No backend email provider configured in portfolio-app/.env');
    process.exit(1);
  }

  console.log(`Sending Test OTP Email to ${targetEmail}...`);
  const testOtp = Math.floor(100000 + Math.random() * 900000).toString();
  const sendResult = await sendOtpEmail({ to: targetEmail, otp: testOtp });

  if (sendResult.success) {
    console.log('✅ Email Dispatched Successfully!');
    console.log(`Provider:   ${sendResult.provider}`);
    console.log(`Message ID: ${sendResult.messageId}`);
  } else {
    console.error(`❌ Delivery Failed: ${sendResult.error}`);
    process.exit(1);
  }
  console.log('========================================================\n');
}

runTest();
