import React, { useState, useEffect, useRef } from 'react';
import {
  FaShieldAlt,
  FaEnvelope,
  FaCheckCircle,
  FaExclamationTriangle,
  FaLock,
  FaPaperPlane,
  FaExternalLinkAlt
} from 'react-icons/fa';
import {
  auditEmailAddress,
  isEmailVerified,
  isGoogleDomain,
  sendEmailVerificationCode,
  verifyEmailOtp,
  markEmailAsVerified
} from '../utils/emailVerification';
import { GoogleGLogo, GmailAppLogo } from '../components/EmailVerificationBadge';
import '../styles/EmailVerificationPage.css';

export default function EmailVerificationPage() {
  const [emailInput, setEmailInput] = useState('');
  const [auditResult, setAuditResult] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [codeDispatched, setCodeDispatched] = useState(false);
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const [otpError, setOtpError] = useState('');
  const [isShake, setIsShake] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [senderEmail, setSenderEmail] = useState('buildwithsanthosh.s.dev@gmail.com');
  const [gmailComposeUrl, setGmailComposeUrl] = useState('');
  const [requiresConfig, setRequiresConfig] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = 'Google & Email Verification Suite | Santhosh S';
  }, []);

  useEffect(() => {
    if (resendSeconds > 0) {
      const t = setTimeout(() => setResendSeconds((s) => s - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendSeconds]);

  const handleRunAudit = (overrideEmail) => {
    const target = (overrideEmail || emailInput).trim();
    if (!target) return;
    const res = auditEmailAddress(target);
    setAuditResult(res);
    const ver = isEmailVerified(res.cleanEmail);
    setIsVerified(ver);
    setCodeDispatched(false);
    setDigits(['', '', '', '', '', '']);
    setOtpError('');
  };

  const handleSendCode = async () => {
    if (!auditResult || !auditResult.isValid) return;
    setIsSending(true);
    setOtpError('');
    setIsShake(false);
    setDigits(['', '', '', '', '', '']);

    const res = await sendEmailVerificationCode(auditResult.cleanEmail);
    setIsSending(false);
    if (res.success) {
      if (res.senderEmail) setSenderEmail(res.senderEmail);
      if (res.gmailComposeUrl) setGmailComposeUrl(res.gmailComposeUrl);
      setRequiresConfig(Boolean(res.requiresConfig));
      setCodeDispatched(true);
      setResendSeconds(res.cooldownSeconds || 60);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } else {
      if (res.senderEmail) setSenderEmail(res.senderEmail);
      if (res.gmailComposeUrl) setGmailComposeUrl(res.gmailComposeUrl);
      setRequiresConfig(Boolean(res.requiresConfig));
      setOtpError(res.error || 'Failed to dispatch verification code to email.');
      if (res.secondsRemaining) {
        setResendSeconds(res.secondsRemaining);
      }
    }
  };

  const submitVerification = async (fullCode) => {
    if (fullCode.length !== 6 || isVerifying || !auditResult) return;
    setIsVerifying(true);
    setOtpError('');

    const res = await verifyEmailOtp(auditResult.cleanEmail, fullCode);
    setIsVerifying(false);

    if (res.success) {
      setIsVerified(true);
      setCodeDispatched(false);
      setShowSuccessModal(true);
      setOtpError('');
    } else {
      setIsShake(true);
      setOtpError(res.error || 'Incorrect security code. Please check your Gmail inbox and try again.');
      setTimeout(() => setIsShake(false), 500);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleDigitChange = (index, value) => {
    const numericChar = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = numericChar;
    setDigits(newDigits);
    setOtpError('');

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

  const handleLaunchEnquiryWithEmail = () => {
    if (auditResult?.cleanEmail) {
      markEmailAsVerified(auditResult.cleanEmail);
    }
    window.dispatchEvent(
      new CustomEvent('open-enquiry-with-email', {
        detail: { email: auditResult?.cleanEmail || '' }
      })
    );
  };

  const fullCode = digits.join('');
  const isGmail = isGoogleDomain(auditResult?.cleanEmail || emailInput);

  return (
    <div className="evp-wrapper">
      <div className="evp-ambient-glow" aria-hidden="true" />

      {/* Hero Header */}
      <header className="evp-hero reveal active">
        <div className="evp-badge">
          <GoogleGLogo size={16} />
          <span>Google Identity &amp; Email Authentication Suite</span>
        </div>
        <h1 className="evp-title">
          Google &amp; Email <span>Verification Suite</span>
        </h1>
        <p className="evp-desc">
          Ensure confidential proposals, mutual NDAs, and architecture timelines reach your authenticated inbox with official Google priority.
        </p>
      </header>

      {/* Interactive Tool Container */}
      <div className="evp-tool-container">
        <div className="evp-card reveal active">
          {/* Email Input Bar */}
          <div className="evp-input-group">
            <label className="evp-input-label">
              <span>Enter Gmail or Work Email to Authenticate</span>
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 'normal' }}>
                RFC 5322 &amp; Google Identity Check
              </span>
            </label>
            <div className="evp-input-bar">
              <FaEnvelope />
              <input
                type="email"
                placeholder="e.g. ssanthosh3360@gmail.com or client@company.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRunAudit();
                }}
                className="evp-input"
              />
              <button
                type="button"
                className="evp-btn-audit"
                onClick={() => handleRunAudit()}
              >
                Analyze &amp; Verify
              </button>
            </div>

            {/* Quick Test Samples */}
            <div className="evp-quick-pills">
              <span>Try samples:</span>
              <button
                type="button"
                className="evp-pill-btn"
                onClick={() => {
                  setEmailInput('ssanthosh3360@gmail.com');
                  handleRunAudit('ssanthosh3360@gmail.com');
                }}
              >
                Gmail Account
              </button>
              <button
                type="button"
                className="evp-pill-btn"
                onClick={() => {
                  setEmailInput('alex.wright@fintechcore.co.uk');
                  handleRunAudit('alex.wright@fintechcore.co.uk');
                }}
              >
                Corporate Email
              </button>
              <button
                type="button"
                className="evp-pill-btn"
                onClick={() => {
                  setEmailInput('user@gmial.com');
                  handleRunAudit('user@gmial.com');
                }}
              >
                Typo (gmial.com)
              </button>
            </div>
          </div>

          {/* Audit Results */}
          {auditResult && (
            <>
              {/* Score Box */}
              <div className="evp-score-box">
                <div className="evp-score-left">
                  <div
                    className={`evp-score-ring ${
                      auditResult.score >= 90
                        ? ''
                        : auditResult.score >= 60
                        ? 'warning'
                        : 'danger'
                    }`}
                  >
                    {auditResult.score}%
                  </div>
                  <div className="evp-score-meta">
                    <h4>
                      {auditResult.cleanEmail || emailInput}
                    </h4>
                    <p>
                      {auditResult.isValid
                        ? auditResult.isDisposable
                          ? 'Disposable domain detected — delivery risk'
                          : auditResult.typoSuggestion
                          ? 'Typo detected in domain name'
                          : isVerified
                          ? 'Google / Gmail Account Authenticated ✓'
                          : isGmail
                          ? 'Google / Gmail Account Recognized — Ready to verify'
                          : 'Valid syntax — ready for verification'
                        : auditResult.error}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  {isVerified ? (
                    <span
                      style={{
                        background: 'rgba(52, 168, 83, 0.16)',
                        border: '1.5px solid #34a853',
                        color: '#34d399',
                        fontWeight: 700,
                        padding: '6px 16px',
                        borderRadius: 20,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        boxShadow: '0 0 16px rgba(52, 168, 83, 0.2)'
                      }}
                    >
                      <GoogleGLogo size={16} />
                      <span>Verified Google Account ✓</span>
                    </span>
                  ) : (
                    auditResult.isValid &&
                    !auditResult.isDisposable && (
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="evp-btn-audit"
                          onClick={handleSendCode}
                          disabled={isSending}
                        >
                          <GoogleGLogo size={16} />
                          <span>
                            {isSending
                              ? 'Sending OTP...'
                              : isGmail
                              ? 'Send OTP to Gmail'
                              : 'Send Verification OTP'}
                          </span>
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Checks Grid */}
              <div className="evp-checks-grid">
                <div className="evp-check-item">
                  <span>Syntax &amp; Format:</span>
                  <span className={`evp-check-val ${auditResult.isValid ? 'pass' : 'fail'}`}>
                    {auditResult.isValid ? 'RFC 5322 Valid' : 'Format Invalid'}
                  </span>
                </div>
                <div className="evp-check-item">
                  <span>Domain Typo Check:</span>
                  <span className={`evp-check-val ${!auditResult.typoSuggestion ? 'pass' : 'warn'}`}>
                    {!auditResult.typoSuggestion ? 'No Typos' : 'Correction Needed'}
                  </span>
                </div>
                <div className="evp-check-item">
                  <span>Provider Identity:</span>
                  <span className={`evp-check-val ${isGmail ? 'pass' : 'pass'}`}>
                    {isGmail ? 'Google / Gmail' : auditResult.isCorporate ? 'Corporate Domain' : 'Personal Provider'}
                  </span>
                </div>
                <div className="evp-check-item">
                  <span>Disposable Screening:</span>
                  <span className={`evp-check-val ${!auditResult.isDisposable ? 'pass' : 'fail'}`}>
                    {!auditResult.isDisposable ? 'Legitimate Domain' : 'Disposable Burner'}
                  </span>
                </div>
              </div>

              {/* Google 2-Step 6-Digit OTP Drawer */}
              {!isVerified && codeDispatched && (
                <div className="evp-otp-pane">
                  <div className="evp-otp-pane-header">
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <GoogleGLogo size={20} />
                        <span>Google 2-Step Security Verification</span>
                      </h3>
                      <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: '#94a3b8' }}>
                        {requiresConfig ? (
                          <>
                            Security OTP code ready from <strong>{senderEmail}</strong> for <strong>{auditResult.cleanEmail}</strong>.
                          </>
                        ) : (
                          <>
                            Security code dispatched from <strong>{senderEmail}</strong> to <strong>{auditResult.cleanEmail}</strong>. Please check your Gmail inbox.
                          </>
                        )}
                      </p>
                      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                        <a
                          href="https://mail.google.com/mail/u/0/#inbox"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            background: 'rgba(234, 67, 53, 0.12)',
                            border: '1px solid rgba(234, 67, 53, 0.35)',
                            color: '#fca5a5',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            padding: '4px 10px',
                            borderRadius: 6,
                            textDecoration: 'none'
                          }}
                        >
                          <GmailAppLogo size={13} />
                          <span>Open Gmail Inbox</span>
                          <FaExternalLinkAlt size={9} />
                        </a>

                        {requiresConfig && gmailComposeUrl && (
                          <a
                            href={gmailComposeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              background: '#ffffff',
                              border: '1.5px solid #d93025',
                              color: '#d93025',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              padding: '4px 10px',
                              borderRadius: 6,
                              textDecoration: 'none'
                            }}
                            title={`Send OTP from ${senderEmail}`}
                          >
                            <GmailAppLogo size={13} />
                            <span>Send OTP from {senderEmail} (1-Click)</span>
                            <FaExternalLinkAlt size={9} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Google 2-Step Input: G - [ ][ ][ ][ ][ ][ ] */}
                  <div
                    className={`evp-gauth-row ${isShake ? 'shake' : ''}`}
                    onPaste={handlePaste}
                  >
                    <span className="evp-gauth-prefix">G -</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {digits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => (inputRefs.current[idx] = el)}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(idx, e)}
                          className={`evp-otp-digit-box ${digit ? 'filled' : ''} ${otpError ? 'error' : ''}`}
                          autoComplete="one-time-code"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Warning Alert Banner (Wrong number typed) */}
                  {otpError && (
                    <div className="evp-otp-warning-alert">
                      <FaExclamationTriangle />
                      <div>
                        <strong style={{ display: 'block', color: '#ffffff', marginBottom: 2 }}>
                          Incorrect Verification Code
                        </strong>
                        <span>{otpError}</span>
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                    <button
                      type="button"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: resendSeconds > 0 ? '#64748b' : '#8ab4f8',
                        cursor: resendSeconds > 0 ? 'not-allowed' : 'pointer',
                        fontSize: '0.82rem',
                        textDecoration: resendSeconds > 0 ? 'none' : 'underline'
                      }}
                      onClick={handleSendCode}
                      disabled={resendSeconds > 0}
                    >
                      {resendSeconds > 0 ? `Resend code in ${resendSeconds}s` : 'Resend Code to Gmail'}
                    </button>

                    <button
                      type="button"
                      className="evp-btn-audit"
                      disabled={fullCode.length < 6 || isVerifying}
                      onClick={() => submitVerification(fullCode)}
                    >
                      {isVerifying ? 'Verifying...' : 'Verify Code'}
                    </button>
                  </div>
                </div>
              )}

              {/* Success Celebration Modal Overlay */}
              {showSuccessModal && (
                <div className="evp-success-popup-backdrop" onClick={() => setShowSuccessModal(false)}>
                  <div className="evp-success-popup-card" onClick={(e) => e.stopPropagation()}>
                    <div className="evp-success-icon-wrap">
                      <FaCheckCircle />
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#8ab4f8', fontSize: '0.82rem', fontWeight: 600 }}>
                      <GoogleGLogo size={18} />
                      <span>Google Account Authenticated</span>
                    </div>
                    <h3>Gmail Verified Successfully!</h3>
                    <p>
                      Your email address <strong>{auditResult.cleanEmail}</strong> has been authenticated with Google Security. You're ready to proceed with prioritized architectural review.
                    </p>
                    <button
                      type="button"
                      className="evp-btn-next-action"
                      onClick={() => {
                        setShowSuccessModal(false);
                        handleLaunchEnquiryWithEmail();
                      }}
                    >
                      <FaPaperPlane />
                      <span>Launch Consultation with Verified Email</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Verified Success State */}
              {isVerified && (
                <div className="evp-verified-success-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 8 }}>
                    <GoogleGLogo size={32} />
                    <FaCheckCircle className="evp-verified-icon" />
                  </div>
                  <h3>Google &amp; Gmail Verified Account</h3>
                  <p>
                    <strong>{auditResult.cleanEmail}</strong> has been authenticated with our architectural portal. Your project queries will be granted expedited SLA triage.
                  </p>
                  <button
                    type="button"
                    className="evp-btn-next-action"
                    onClick={handleLaunchEnquiryWithEmail}
                  >
                    <FaPaperPlane />
                    <span>Launch Consultation with Verified Email</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
