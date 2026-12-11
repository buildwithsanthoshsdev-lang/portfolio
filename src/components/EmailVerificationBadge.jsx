import React, { useState, useEffect, useRef } from 'react';
import {
  FaExclamationTriangle,
  FaLock,
  FaExternalLinkAlt
} from 'react-icons/fa';
import {
  auditEmailAddress,
  isEmailVerified,
  isGoogleDomain,
  sendEmailVerificationCode,
  verifyEmailOtp
} from '../utils/emailVerification';
import './EmailVerificationBadge.css';

// Official Multi-Colored Google G Logo SVG
export function GoogleGLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Official Gmail App Icon SVG
export function GmailAppLogo({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M20.5 4H3.5C2.67 4 2 4.67 2 5.5v13C2 19.33 2.67 20 3.5 20h17c.83 0 1.5-.67 1.5-1.5v-13c0-.83-.67-1.5-1.5-1.5z"
        fill="#E8F0FE"
      />
      <path
        d="M22 6.5l-10 7L2 6.5V5.5c0-.83.67-1.5 1.5-1.5h17c.83 0 1.5.67 1.5 1.5v1z"
        fill="#EA4335"
      />
      <path
        d="M12 13.5l10-7V18.5c0 .83-.67 1.5-1.5 1.5H18V10.5L12 14.5z"
        fill="#4285F4"
      />
      <path
        d="M12 13.5L2 6.5V18.5c0 .83.67 1.5 1.5 1.5H6V10.5L12 14.5z"
        fill="#34A853"
      />
    </svg>
  );
}

function formatShortEmail(rawEmail = '') {
  const clean = String(rawEmail).trim().toLowerCase();
  const parts = clean.split('@');
  if (parts.length !== 2 || !parts[0]) return clean;
  const prefix = parts[0].slice(0, Math.min(2, parts[0].length));
  return `${prefix}***@${parts[1]}`;
}

export default function EmailVerificationBadge({
  email = '',
  onVerified,
  verified = false,
  autoSend = false,
  canAutoSend = true,
  autoTriggerSignal = 0
}) {
  const [audit, setAudit] = useState(() => auditEmailAddress(email));
  const [isLocallyVerified, setIsLocallyVerified] = useState(() => isEmailVerified(email) || verified);
  const [showModal, setShowModal] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const [expirySecondsLeft, setExpirySecondsLeft] = useState(0);

  // Track emails already auto-dispatched to prevent duplicate Resend calls while typing
  const lastAutoSentEmailRef = useRef('');

  // 6 Individual Digits for OTP Code
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  // Compact Error & Shake State for Wrong OTP
  const [otpError, setOtpError] = useState('');
  const [sendError, setSendError] = useState('');
  const [isShake, setIsShake] = useState(false);

  // Success Celebration Modal State
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const isGmail = isGoogleDomain(audit?.cleanEmail || email);
  const shortEmail = formatShortEmail(audit?.cleanEmail || email);

  // Sync audit when email changes
  useEffect(() => {
    const res = auditEmailAddress(email);
    setAudit(res);
    const ver = isEmailVerified(email) || verified;
    setIsLocallyVerified(ver);
    setSendError('');
    if (!ver) {
      setOtpError('');
    }
    if (res.cleanEmail !== lastAutoSentEmailRef.current && !res.isValid) {
      lastAutoSentEmailRef.current = '';
    }
  }, [email, verified]);

  const dispatchOtpCode = async (targetEmail) => {
    lastAutoSentEmailRef.current = targetEmail;
    setIsSendingCode(true);
    setOtpError('');
    setSendError('');
    setIsShake(false);
    setDigits(['', '', '', '', '', '']);

    const res = await sendEmailVerificationCode(targetEmail);
    setIsSendingCode(false);

    if (res.success) {
      setShowModal(true);
      setResendSeconds(res.cooldownSeconds || 60);
      setExpiresAt(res.expiresAt || (Date.now() + 5 * 60 * 1000));
    } else {
      if (res.secondsRemaining) {
        setResendSeconds(res.secondsRemaining);
      }
      setSendError(res.error || 'Could not send OTP email.');
    }
  };

  // Automatic OTP dispatch when a new unverified email finishes typing or blurs
  useEffect(() => {
    if (!autoSend || !canAutoSend) return undefined;
    if (!audit.isValid || audit.isDisposable || audit.typoSuggestion) return undefined;
    if (isLocallyVerified || showModal || isSendingCode) return undefined;
    if (lastAutoSentEmailRef.current === audit.cleanEmail) return undefined;

    const delayMs = autoTriggerSignal > 0 ? 120 : 950;
    const timer = setTimeout(() => {
      if (lastAutoSentEmailRef.current === audit.cleanEmail) return;
      dispatchOtpCode(audit.cleanEmail);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [
    autoSend,
    canAutoSend,
    autoTriggerSignal,
    audit.cleanEmail,
    audit.isValid,
    audit.isDisposable,
    audit.typoSuggestion,
    isLocallyVerified,
    showModal,
    isSendingCode
  ]);

  // Resend 60s countdown timer
  useEffect(() => {
    if (resendSeconds > 0) {
      const t = setTimeout(() => setResendSeconds((s) => s - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendSeconds]);

  // Live 5-minute OTP expiry countdown
  useEffect(() => {
    if (!showModal || !expiresAt) {
      setExpirySecondsLeft(0);
      return undefined;
    }
    const tick = () => {
      setExpirySecondsLeft(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    };
    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, [showModal, expiresAt]);

  // Auto focus first digit when modal opens
  useEffect(() => {
    if (showModal && inputRefs.current[0]) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 150);
    }
  }, [showModal]);

  // If email is empty, render nothing
  if (!email || !email.trim()) return null;

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Client clicks trigger -> opens existing OTP modal during cooldown or dispatches OTP via Resend API
  const handleSendOtp = async () => {
    if (!audit.isValid || isSendingCode) return;
    if (resendSeconds > 0 && lastAutoSentEmailRef.current === audit.cleanEmail) {
      setShowModal(true);
      return;
    }
    await dispatchOtpCode(audit.cleanEmail);
  };

  // Client enters OTP digits -> verify submitted code via backend API
  const submitVerification = async (fullCode) => {
    if (fullCode.length !== 6 || isVerifyingCode) return;
    setIsVerifyingCode(true);
    setOtpError('');

    const res = await verifyEmailOtp(audit.cleanEmail, fullCode);
    setIsVerifyingCode(false);

    if (res.success) {
      setIsLocallyVerified(true);
      setShowModal(false);
      setShowSuccessModal(true);
      setOtpError('');

      if (typeof onVerified === 'function') {
        onVerified(audit.cleanEmail);
      }

      setTimeout(() => {
        setShowSuccessModal(false);
      }, 2400);
    } else {
      setIsShake(true);
      setOtpError(res.error || 'Incorrect 6-digit verification code.');
      setTimeout(() => setIsShake(false), 500);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleDigitChange = (index, value) => {
    const numericChars = value.replace(/\D/g, '');
    setOtpError('');

    // Handle multi-character SMS/browser autofill cleanly
    if (numericChars.length > 1) {
      const sliced = numericChars.slice(0, 6).split('');
      const nextDigits = ['', '', '', '', '', ''];
      sliced.forEach((ch, idx) => {
        nextDigits[idx] = ch;
      });
      setDigits(nextDigits);
      const focusIdx = Math.min(sliced.length - 1, 5);
      inputRefs.current[focusIdx]?.focus();
      if (sliced.length === 6) {
        submitVerification(nextDigits.join(''));
      }
      return;
    }

    const numericChar = numericChars.slice(-1);
    const newDigits = [...digits];
    newDigits[index] = numericChar;
    setDigits(newDigits);

    if (numericChar && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = newDigits.join('');
    if (fullCode.length === 6) {
      submitVerification(fullCode);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        const newDigits = [...digits];
        newDigits[index - 1] = '';
        setDigits(newDigits);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasteData) return;

    const newDigits = ['', '', '', '', '', ''];
    for (let i = 0; i < pasteData.length; i++) {
      newDigits[i] = pasteData[i];
    }
    setDigits(newDigits);
    setOtpError('');

    const focusIdx = Math.min(pasteData.length, 5);
    inputRefs.current[focusIdx]?.focus();

    if (pasteData.length === 6) {
      submitVerification(pasteData);
    }
  };

  const handleResend = async () => {
    if (resendSeconds > 0 || isSendingCode) return;
    setIsSendingCode(true);
    setOtpError('');
    const res = await sendEmailVerificationCode(audit.cleanEmail);
    setIsSendingCode(false);
    if (res.success) {
      setResendSeconds(res.cooldownSeconds || 60);
      setExpiresAt(res.expiresAt || (Date.now() + 5 * 60 * 1000));
    } else {
      setOtpError(res.error || 'Could not resend OTP email.');
      if (res.secondsRemaining) {
        setResendSeconds(res.secondsRemaining);
      }
    }
  };

  const fullCode = digits.join('');

  return (
    <div className="ck-gmail-verify-container">
      {/* 1. Clean Inline Trigger / Verified Pill */}
      {audit.isValid && (
        <div className="ck-gmail-status-bar">
          {isLocallyVerified ? (
            <div
              className="ck-gmail-verified-badge"
              title="Identity authenticated via Email OTP"
            >
              <GoogleGLogo size={16} />
              <span className="ck-gmail-verified-text">
                {isGmail ? 'Verified Gmail Account' : 'Verified Email Address'}
              </span>
              <span className="ck-gmail-check-icon">✓</span>
            </div>
          ) : (
            <button
              type="button"
              className="ck-gmail-trigger-btn"
              onClick={handleSendOtp}
              disabled={isSendingCode}
            >
              <GoogleGLogo size={16} />
              <span>
                {isSendingCode
                  ? 'Sending OTP...'
                  : resendSeconds > 0 && lastAutoSentEmailRef.current === audit.cleanEmail
                  ? 'Enter 6-Digit OTP'
                  : isGmail
                  ? 'Send OTP to Gmail'
                  : 'Send Email OTP'}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Inline Send Error Pill (if pre-modal validation / rate limit fails) */}
      {sendError && !showModal && (
        <div className="ck-gauth-inline-error" role="alert">
          <FaExclamationTriangle size={12} />
          <span>{sendError}</span>
        </div>
      )}

      {/* 2. Ultra-Clean Executive Email OTP Verification Modal */}
      {showModal && !isLocallyVerified && (
        <div className="ck-gauth-backdrop" onClick={() => setShowModal(false)}>
          <div
            className="ck-gauth-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Email OTP Verification"
          >
            {/* Modal Header */}
            <div className="ck-gauth-header">
              <div className="ck-gauth-brand">
                <GmailAppLogo size={20} />
                <span className="ck-gauth-brand-text">
                  {isGmail ? 'Enter Gmail OTP' : 'Enter Email OTP'}
                </span>
              </div>
              <button
                type="button"
                className="ck-gauth-close-btn"
                onClick={() => setShowModal(false)}
                aria-label="Close verification modal"
              >
                &times;
              </button>
            </div>

            <div className="ck-gauth-body">
              <p className="ck-gauth-subtitle">
                6-digit code sent to <strong>{shortEmail}</strong>
              </p>

              {/* Compact Target Email Bar */}
              <div className="ck-gauth-target-pill">
                <div className="ck-gauth-target-left">
                  <span className="ck-gauth-mail-badge" aria-hidden="true">
                    <GmailAppLogo size={14} />
                  </span>
                  <span className="ck-gauth-email">{shortEmail}</span>
                </div>
                <a
                  href="https://mail.google.com/mail/u/0/#inbox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ck-gauth-open-gmail-link"
                  title="Open Gmail Inbox"
                >
                  <span>Open Inbox</span>
                  <FaExternalLinkAlt size={9} />
                </a>
              </div>

              {/* Full-Width 6-Digit Split Input Grid */}
              <div className="ck-gauth-otp-section">
                <div
                  className={`ck-gauth-boxes-row ${isShake ? 'shake' : ''}`}
                  onPaste={handlePaste}
                >
                  {digits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (inputRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      value={digit}
                      disabled={isVerifyingCode}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className={`ck-gauth-digit-box ${digit ? 'filled' : ''} ${otpError ? 'error' : ''}`}
                      aria-label={`OTP digit ${idx + 1}`}
                      autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                    />
                  ))}
                </div>

                {/* Single Crisp Status / Warning Strip Below Boxes */}
                {otpError ? (
                  <div className="ck-gauth-warning-banner" role="alert">
                    <FaExclamationTriangle className="ck-gauth-warning-icon" />
                    <span className="ck-gauth-warning-text">{otpError}</span>
                  </div>
                ) : (
                  <div className="ck-gauth-sent-strip" role="status">
                    <span className="ck-gauth-sent-dot" aria-hidden="true"></span>
                    <span>OTP sent &bull; Check inbox</span>
                  </div>
                )}

                {/* Compact Expiry & Resend Row */}
                <div className="ck-gauth-meta-row">
                  <span className={`ck-gauth-expiry-pill ${expirySecondsLeft === 0 ? 'expired' : expirySecondsLeft <= 30 ? 'low' : ''}`}>
                    {expirySecondsLeft > 0 ? `Expires ${formatTimer(expirySecondsLeft)}` : 'Expired'}
                  </span>

                  <button
                    type="button"
                    className="ck-gauth-resend-btn"
                    onClick={handleResend}
                    disabled={resendSeconds > 0 || isSendingCode}
                  >
                    {isSendingCode
                      ? 'Sending...'
                      : resendSeconds > 0
                      ? `Resend in ${resendSeconds}s`
                      : 'Resend OTP'}
                  </button>
                </div>

                <button
                  type="button"
                  className="ck-gauth-verify-btn"
                  disabled={fullCode.length < 6 || isVerifyingCode}
                  onClick={() => submitVerification(fullCode)}
                >
                  {isVerifyingCode ? 'Verifying...' : 'Verify & Continue'}
                </button>
              </div>
            </div>

            {/* Clean Compact Footer */}
            <div className="ck-gauth-footer">
              <FaLock size={10} color="#64748b" />
              <span>Encrypted &bull; 5-min OTP</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Clean Verified Celebration Popup Modal */}
      {showSuccessModal && (
        <div
          className="ck-gauth-success-backdrop"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            className="ck-gauth-success-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ck-gauth-success-icon-wrap">
              <span className="ck-gauth-success-check">✓</span>
            </div>
            <div className="ck-gauth-success-brand">
              <GoogleGLogo size={18} />
              <span>Email Authenticated</span>
            </div>
            <h3>Email Verified!</h3>
            <p>
              <strong>{shortEmail}</strong> has been confirmed for your enquiry.
            </p>
            <button
              type="button"
              className="ck-gauth-success-done-btn"
              onClick={() => setShowSuccessModal(false)}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
