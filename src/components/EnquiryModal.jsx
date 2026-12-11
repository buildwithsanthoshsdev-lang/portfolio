import React, { useState, useEffect, useRef } from 'react';
import { saveEnquiry } from '../services/enquiryDb';
import EmailVerificationBadge from './EmailVerificationBadge';
import { isEmailVerified, auditEmailAddress } from '../utils/emailVerification';
import './EnquiryModal.css';

const COUNTRIES = [
  { code: 'IN', name: 'India', dial: '+91', currency: '₹ INR' },
  { code: 'US', name: 'United States', dial: '+1', currency: '$ USD' },
  { code: 'GB', name: 'United Kingdom', dial: '+44', currency: '£ GBP' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971', currency: 'AED' },
  { code: 'CA', name: 'Canada', dial: '+1', currency: '$ CAD' },
  { code: 'AU', name: 'Australia', dial: '+61', currency: '$ AUD' },
  { code: 'DE', name: 'Germany', dial: '+49', currency: '€ EUR' },
  { code: 'FR', name: 'France', dial: '+33', currency: '€ EUR' },
  { code: 'SG', name: 'Singapore', dial: '+65', currency: '$ SGD' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966', currency: 'SAR' },
  { code: 'QA', name: 'Qatar', dial: '+974', currency: 'QAR' },
  { code: 'KW', name: 'Kuwait', dial: '+965', currency: 'KWD' },
  { code: 'OM', name: 'Oman', dial: '+968', currency: 'OMR' },
  { code: 'BH', name: 'Bahrain', dial: '+973', currency: 'BHD' },
  { code: 'CH', name: 'Switzerland', dial: '+41', currency: 'CHF' },
  { code: 'NL', name: 'Netherlands', dial: '+31', currency: '€ EUR' },
  { code: 'SE', name: 'Sweden', dial: '+46', currency: 'SEK' },
  { code: 'IE', name: 'Ireland', dial: '+353', currency: '€ EUR' },
  { code: 'NZ', name: 'New Zealand', dial: '+64', currency: '$ NZD' },
  { code: 'ZA', name: 'South Africa', dial: '+27', currency: 'ZAR' },
  { code: 'MY', name: 'Malaysia', dial: '+60', currency: 'MYR' },
  { code: 'ES', name: 'Spain', dial: '+34', currency: '€ EUR' },
  { code: 'IT', name: 'Italy', dial: '+39', currency: '€ EUR' },
  { code: 'JP', name: 'Japan', dial: '+81', currency: '¥ JPY' },
  { code: 'KR', name: 'South Korea', dial: '+82', currency: '₩ KRW' },
  { code: 'BR', name: 'Brazil', dial: '+55', currency: 'BRL' },
  { code: 'MX', name: 'Mexico', dial: '+52', currency: 'MXN' },
  { code: 'NG', name: 'Nigeria', dial: '+234', currency: 'NGN' },
  { code: 'KE', name: 'Kenya', dial: '+254', currency: 'KES' },
  { code: 'BD', name: 'Bangladesh', dial: '+880', currency: 'BDT' },
  { code: 'PK', name: 'Pakistan', dial: '+92', currency: 'PKR' },
  { code: 'LK', name: 'Sri Lanka', dial: '+94', currency: 'LKR' },
  { code: 'NP', name: 'Nepal', dial: '+977', currency: 'NPR' },
  { code: 'PH', name: 'Philippines', dial: '+63', currency: 'PHP' },
  { code: 'ID', name: 'Indonesia', dial: '+62', currency: 'IDR' },
  { code: 'TH', name: 'Thailand', dial: '+66', currency: 'THB' },
  { code: 'VN', name: 'Vietnam', dial: '+84', currency: 'VND' },
  { code: 'GLOBAL', name: 'Worldwide / Other', dial: '+', currency: '$ USD' },
];

// High-definition Flag component (renders real visual flag image on ALL screens)
function FlagImg({ code, className = '', alt = '' }) {
  if (!code || code === 'GLOBAL') {
    return (
      <svg className={`ck-flag-globe-svg ${className}`} width="22" height="15" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    );
  }
  const lc = code.toLowerCase();
  return (
    <img
      src={`https://flagcdn.com/w40/${lc}.png`}
      srcSet={`https://flagcdn.com/w80/${lc}.png 2x`}
      alt={alt || code}
      className={`ck-flag-img ${className}`}
      loading="lazy"
      width="22"
      height="15"
    />
  );
}

const SERVICES = [
  'Full-Stack Web App',
  'AI Agent & Autonomous Assistant',
  'Custom CRM & Enterprise Portal',
  'High-Converting E-Commerce Platform',
  'Mobile App Development',
  'Cloud Infrastructure & DevOps',
  'WhatsApp & Transactional Email Automation',
  'UI/UX Redesign & Speed Optimization',
];

const PROJECT_SCALES = [
  'MVP / Prototype Scope',
  'Professional Production Build',
  'Enterprise Scale Platform',
  'Custom Architecture Scope',
];

// ── AUTHENTIC ORIGINAL BRAND VECTOR LOGOS ──
export function WhatsAppLogo({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo-svg logo-whatsapp ${className}`}
      style={{ verticalAlign: 'middle', flexShrink: 0 }}
    >
      <circle cx="24" cy="24" r="23" fill="#25D366" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M36.5 23.9c0 6.6-5.4 12-12 12-2.1 0-4.1-.5-5.9-1.5l-6.6 1.7 1.8-6.4c-1.1-1.7-1.8-3.7-1.8-5.8 0-6.6 5.4-12 12-12s12.5 5.4 12.5 12zm-6.2 5.7c-.3.9-1.7 1.7-2.6 1.8-.9.1-2 .2-5.9-1.4-4.7-2-7.7-6.7-7.9-7-.2-.3-1.9-2.5-1.9-4.8 0-2.3 1.2-3.4 1.6-3.9.4-.5.9-.6 1.2-.6.3 0 .6 0 .9.02.3.02.7.13 1 .99.4.9 1.3 3.1 1.4 3.3.1.2.2.5 0 .8-.1.3-.2.5-.4.7-.2.2-.4.5-.6.7-.2.2-.5.5-.2.9.3.5 1.2 2 2.5 3.2 1.7 1.5 3.2 2 3.7 2.2.5.2.7.2 1-.1.3-.3 1.2-1.4 1.5-1.8.3-.5.6-.4 1-.2.4.2 2.6 1.2 3.1 1.5.4.2.7.3.8.5.1.3.1 1.1-.2 2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GmailLogo({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo-svg logo-gmail ${className}`}
      style={{ verticalAlign: 'middle', flexShrink: 0 }}
    >
      <path
        fill="#4285F4"
        d="M45 16.2l-5 2.75-5 4.75L24 30 13 23.7l-5-4.75-5-2.75C1.14 15.18 0 13.21 0 11.08V39c0 2.76 2.24 5 5 5h34c2.76 0 5-2.24 5-5V11.08c0 2.13-1.14 4.1-3 5.12z"
      />
      <path
        fill="#34A853"
        d="M3 11.08V39c0 2.76 2.24 5 5 5h4V22.25L3 16.2C2.16 14.41 3 12.79 3 11.08z"
      />
      <path
        fill="#FBBC05"
        d="M45 11.08c-.84 1.71 0 3.33 0 5.12l-9 6.05V44h4c2.76 0 5-2.24 5-5V11.08z"
      />
      <path
        fill="#EA4335"
        d="M36 9.5L24 18.5 12 9.5l-9 6.7V11.08c0-2.13 1.14-4.1 3-5.12l15.18-8.35c1.75-.96 3.89-.96 5.64 0L42 5.96c1.86 1.02 3 2.99 3 5.12V16.2L36 9.5z"
      />
      <path
        fill="#C5221F"
        d="M36 9.5l9 6.7c.84-1.71 0-3.33 0-5.12 0-2.13-1.14-4.1-3-5.12L36 9.5z"
      />
    </svg>
  );
}

export function InstagramLogo({ size = 20, className = '' }) {
  const gradId = 'insta-official-grad';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo-svg logo-instagram ${className}`}
      style={{ verticalAlign: 'middle', flexShrink: 0 }}
    >
      <defs>
        <radialGradient id={`${gradId}-svg`} cx="10%" cy="105%" r="130%">
          <stop offset="0%" stopColor="#ffda88" />
          <stop offset="25%" stopColor="#f36" />
          <stop offset="60%" stopColor="#bc1888" />
          <stop offset="100%" stopColor="#4c64d3" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill={`url(#${gradId}-svg)`} />
      <rect
        x="10"
        y="10"
        width="28"
        height="28"
        rx="7"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
      />
      <circle cx="24" cy="24" r="7" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
      <circle cx="32" cy="16" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

export default function EnquiryModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [emailBlurSignal, setEmailBlurSignal] = useState(0);
  const [countryCode, setCountryCode] = useState('IN');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [projectScale, setProjectScale] = useState(PROJECT_SCALES[1]);

  const getDefaultTargetDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  };
  const [targetDate, setTargetDate] = useState(getDefaultTargetDate());

  // Country Picker Dropdown State
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const countryPickerRef = useRef(null);

  // Service Picker Dropdown State
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const servicePickerRef = useRef(null);

  const [attachedFile, setAttachedFile] = useState(null);
  const fileInputRef = useRef(null);
  const [notes, setNotes] = useState('');
  const [saveNda, setSaveNda] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formWarning, setFormWarning] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const cityRef = useRef(null);
  const notesRef = useRef(null);

  const emailAudit = auditEmailAddress(email);
  const isNameDone = name.trim().length >= 2;
  const isEmailSyntaxDone =
    emailAudit.isValid && !emailAudit.isDisposable && !emailAudit.typoSuggestion;
  const isEmailVerifiedDone =
    isEmailSyntaxDone && (emailVerified || isEmailVerified(emailAudit.cleanEmail));
  const isPhoneDone = phone.replace(/\D/g, '').length >= 7;
  const isCityDone = city.trim().length >= 2;
  const isNotesDone = notes.trim().length >= 5;

  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
      setSubmitted(false);
      setFormWarning(null);
      setCountryDropdownOpen(false);
      setServiceDropdownOpen(false);
    }
  }, [isOpen, onClose]);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (countryPickerRef.current && !countryPickerRef.current.contains(e.target)) {
        setCountryDropdownOpen(false);
      }
      if (servicePickerRef.current && !servicePickerRef.current.contains(e.target)) {
        setServiceDropdownOpen(false);
      }
    };
    if (countryDropdownOpen || serviceDropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      return () => document.removeEventListener('mousedown', handleOutsideClick);
    }
  }, [countryDropdownOpen, serviceDropdownOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeStr =
        file.size < 1024 * 1024
          ? `${Math.round(file.size / 1024)} KB`
          : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
      setAttachedFile({
        name: file.name,
        size: sizeStr,
      });
    }
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const focusAndWarn = (field, message, refObj) => {
    setFormWarning({ field, message });
    if (refObj?.current) {
      refObj.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => refObj.current?.focus(), 140);
    }
  };

  const ensureSequentialStep = (maxStep) => {
    if (maxStep >= 2 && !isNameDone) {
      focusAndWarn('name', 'Please enter your Full Name before moving to the next box.', nameRef);
      return false;
    }
    if (maxStep >= 3) {
      if (!isEmailSyntaxDone) {
        const msg = emailAudit.typoSuggestion
          ? `Did you mean ${emailAudit.typoSuggestion}? Enter a valid Email Address.`
          : emailAudit.error || 'Please enter a valid Email Address first.';
        focusAndWarn('email', msg, emailRef);
        return false;
      }
      if (!isEmailVerifiedDone) {
        focusAndWarn(
          'emailOtp',
          'OTP required: Verify the 6-digit OTP sent to your email before entering the next box.',
          emailRef
        );
        return false;
      }
    }
    if (maxStep >= 4 && !isPhoneDone) {
      focusAndWarn(
        'phone',
        'Please enter a valid Phone / WhatsApp number first.',
        phoneRef
      );
      return false;
    }
    if (maxStep >= 5 && !isCityDone) {
      focusAndWarn('city', 'Please enter your City / Location first.', cityRef);
      return false;
    }
    if (maxStep >= 6 && !isNotesDone) {
      focusAndWarn(
        'notes',
        notes.trim().length === 0
          ? 'Please fill in your Project Vision & Scope before submitting.'
          : 'Please add at least 5 characters in Project Vision & Scope.',
        notesRef
      );
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    if (!ensureSequentialStep(6)) {
      return;
    }

    setFormWarning(null);
    setIsSubmitting(true);
    const clientName = name.trim() || 'Client';
    const dialCode = selectedCountry.dial !== '+' ? selectedCountry.dial : '';
    const cleanPhone = phone.trim();
    const fullPhone = cleanPhone
      ? cleanPhone.startsWith('+')
        ? cleanPhone
        : `${dialCode} ${cleanPhone}`
      : 'Not provided';

    // 1. Centralized Database Save (Supabase + resilient local fallback)
    try {
      await saveEnquiry({
        name: clientName,
        email: email.trim(),
        emailVerified: isEmailVerifiedDone,
        country: selectedCountry,
        city: city.trim(),
        phone: cleanPhone,
        fullPhone,
        service,
        budget: projectScale,
        timeline: targetDate ? `Target Launch: ${targetDate}` : 'Flexible Timeline',
        method: 'Website Form',
        selectedAccess: [],
        selectedFeatures: [],
        fileName: attachedFile ? `${attachedFile.name} (${attachedFile.size})` : '',
        notes,
        saveNda,
      });
    } catch (saveErr) {
      console.warn('Database save warning:', saveErr);
    } finally {
      setIsSubmitting(false);
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setEmailVerified(false);
    setEmailBlurSignal(0);
    setCity('');
    setPhone('');
    setNotes('');
    setFormWarning(null);
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setService(SERVICES[0]);
    setProjectScale(PROJECT_SCALES[1]);
    setTargetDate(getDefaultTargetDate());
    setSubmitted(false);
  };

  return (
    <div className="ck-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      {submitted ? (
        /* ── DEDICATED SUCCESS POPUP (TICK ANIMATION & "SUBMITTED SUCCESSFULLY!" ONLY) ── */
        <div className="ck-modal-card ck-success-popup-card" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="ck-success-close-x"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>

          <div className="ck-tick-wrapper">
            <svg className="ck-tick-svg" viewBox="0 0 52 52">
              <circle className="ck-tick-circle" cx="26" cy="26" r="23" fill="none" />
              <path className="ck-tick-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>

          <h2 className="ck-success-popup-title">Submitted Successfully!</h2>

          <button type="button" className="ck-success-done-btn" onClick={onClose}>
            Done
          </button>
        </div>
      ) : (
        /* ── REGULAR ENQUIRY FORM WINDOW ── */
        <div className="ck-modal-card ck-expanded-modal" onClick={(e) => e.stopPropagation()}>
          {/* ── TOP HEADER ── */}
          <div className="ck-top-bar">
            <div className="ck-bar-left">
              <h2 className="ck-main-title">Project Enquiry</h2>
              <p className="ck-sub-title">All countries supported &bull; Professional fixed quote</p>
            </div>
            <button
              type="button"
              className="ck-close-x-btn"
              onClick={onClose}
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          {/* ── SCROLLABLE FORM BODY ── */}
          <div className="ck-scroll-body">
            <form onSubmit={handleSubmit} className="ck-form" noValidate>
              {formWarning && (
                <div className="ck-form-warning-banner" role="alert">
                  <span className="ck-form-warning-icon">!</span>
                  <span>{formWarning.message}</span>
                </div>
              )}

              {/* ── SECTION 1: CLIENT DETAILS (CLEAN ALIGNED GRID) ── */}
              <div className="ck-form-group">
                <div className="ck-field" ref={countryPickerRef}>
                  <div className="ck-field-label-row">
                    <label className="ck-field-label">Country / Region</label>
                  </div>

                  {/* High-Definition Custom Country Dropdown (Always shows real flag logos) */}
                  <div className="ck-country-custom-picker">
                    <button
                      type="button"
                      className="ck-country-picker-btn"
                      onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                      aria-haspopup="listbox"
                      aria-expanded={countryDropdownOpen}
                    >
                      <div className="ck-picker-left">
                        <FlagImg code={selectedCountry.code} className="ck-picker-flag" />
                        <span className="ck-picker-country-name">{selectedCountry.name}</span>
                        <span className="ck-picker-dial">({selectedCountry.dial})</span>
                      </div>
                      <span className="ck-picker-arrow">{countryDropdownOpen ? '▲' : '▼'}</span>
                    </button>

                    {countryDropdownOpen && (
                      <div className="ck-country-dropdown-list" role="listbox">
                        {COUNTRIES.map((c) => (
                          <button
                            type="button"
                            key={c.code}
                            className={`ck-country-dropdown-item ${countryCode === c.code ? 'is-selected' : ''}`}
                            onClick={() => {
                              setCountryCode(c.code);
                              setCountryDropdownOpen(false);
                            }}
                          >
                            <FlagImg code={c.code} className="ck-dropdown-flag" />
                            <span className="ck-item-name">{c.name}</span>
                            <span className="ck-item-dial">{c.dial}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="ck-grid-2">
                  <div className="ck-field">
                    <div className="ck-field-label-row">
                      <label className="ck-field-label">
                        Full Name *
                      </label>
                    </div>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      className={`ck-input ${formWarning?.field === 'name' ? 'ck-input-error' : ''}`}
                      placeholder="e.g. Santhosh"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formWarning?.field === 'name' && e.target.value.trim().length >= 2) {
                          setFormWarning(null);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && name.trim().length >= 2) {
                          e.preventDefault();
                          emailRef.current?.focus();
                        }
                      }}
                    />
                  </div>

                  <div className="ck-field">
                    <div className="ck-field-label-row">
                      <label className="ck-field-label">
                        Email Address (OTP) *
                      </label>
                    </div>
                    <input
                      ref={emailRef}
                      type="email"
                      required
                      className={`ck-input ${
                        formWarning?.field === 'email' || formWarning?.field === 'emailOtp'
                          ? 'ck-input-error'
                          : ''
                      }`}
                      placeholder="Buildwithby@gmail.com"
                      value={email}
                      onFocus={() => ensureSequentialStep(2)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEmail(val);
                        setEmailVerified(isEmailVerified(val));
                        setEmailBlurSignal(0);
                        if (formWarning?.field === 'email' || formWarning?.field === 'emailOtp') {
                          setFormWarning(null);
                        }
                      }}
                      onBlur={() => {
                        if (email.trim() && isNameDone) {
                          setEmailBlurSignal((n) => n + 1);
                        }
                      }}
                    />
                    <EmailVerificationBadge
                      email={email}
                      verified={emailVerified}
                      autoSend
                      canAutoSend={isNameDone}
                      autoTriggerSignal={emailBlurSignal}
                      onVerified={() => {
                        setEmailVerified(true);
                        if (formWarning?.field === 'email' || formWarning?.field === 'emailOtp') {
                          setFormWarning(null);
                        }
                        setTimeout(() => phoneRef.current?.focus(), 450);
                      }}
                    />
                  </div>
                </div>

                <div className="ck-grid-2">
                  <div className="ck-field">
                    <div className="ck-field-label-row">
                      <label className="ck-field-label">
                        Phone / WhatsApp *
                      </label>
                    </div>
                    <div className="ck-phone-aligned-wrap">
                      <span className="ck-dial-badge-clean">
                        <FlagImg code={selectedCountry.code} className="ck-phone-flag-img" />
                        <span>{selectedCountry.dial}</span>
                      </span>
                      <input
                        ref={phoneRef}
                        type="tel"
                        required
                        className={`ck-input ck-phone-input-clean ${
                          formWarning?.field === 'phone' ? 'ck-input-error' : ''
                        }`}
                        placeholder="Phone Number"
                        value={phone}
                        onFocus={() => ensureSequentialStep(3)}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (formWarning?.field === 'phone' && e.target.value.replace(/\D/g, '').length >= 7) {
                            setFormWarning(null);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && phone.replace(/\D/g, '').length >= 7) {
                            e.preventDefault();
                            cityRef.current?.focus();
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div className="ck-field">
                    <div className="ck-field-label-row">
                      <label className="ck-field-label">
                        City / Location *
                      </label>
                    </div>
                    <input
                      ref={cityRef}
                      type="text"
                      required
                      className={`ck-input ${formWarning?.field === 'city' ? 'ck-input-error' : ''}`}
                      placeholder="e.g. London, Dubai, New York"
                      value={city}
                      onFocus={() => ensureSequentialStep(4)}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (formWarning?.field === 'city' && e.target.value.trim().length >= 2) {
                          setFormWarning(null);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && city.trim().length >= 2) {
                          e.preventDefault();
                          notesRef.current?.focus();
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* ── SECTION 2: SERVICE & SCOPE (CLEAN ALIGNED GRID) ── */}
              <div className="ck-form-group">
                <div className="ck-field" ref={servicePickerRef}>
                  <label className="ck-field-label">Primary Service</label>
                  <div className="ck-custom-dropdown-wrap">
                    <button
                      type="button"
                      className="ck-custom-dropdown-btn"
                      onClick={() => setServiceDropdownOpen(!serviceDropdownOpen)}
                      aria-haspopup="listbox"
                      aria-expanded={serviceDropdownOpen}
                    >
                      <span className="ck-dropdown-selected-name">{service}</span>
                      <span className={`ck-picker-chevron ${serviceDropdownOpen ? 'is-open' : ''}`}>▼</span>
                    </button>

                    {serviceDropdownOpen && (
                      <div className="ck-custom-dropdown-list" role="listbox">
                        {SERVICES.map((s) => {
                          const isSelected = service === s;
                          return (
                            <button
                              type="button"
                              key={s}
                              className={`ck-custom-dropdown-item ${isSelected ? 'is-selected' : ''}`}
                              onClick={() => {
                                setService(s);
                                setServiceDropdownOpen(false);
                              }}
                            >
                              <span className="ck-item-service-name">{s}</span>
                              {isSelected && <span className="ck-item-check-icon">✓</span>}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="ck-grid-2">
                  <div className="ck-field">
                    <label className="ck-field-label">Project Scope / Tier</label>
                    <select
                      className="ck-input ck-select"
                      value={projectScale}
                      onChange={(e) => setProjectScale(e.target.value)}
                    >
                      {PROJECT_SCALES.map((scale) => (
                        <option key={scale} value={scale}>
                          {scale}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ck-field">
                    <label className="ck-field-label">Target Launch Date</label>
                    <input
                      type="date"
                      className="ck-input ck-date-input"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* ── SECTION 4: PROJECT VISION & SCOPE (TEXTAREA) ── */}
              <div className="ck-field">
                <div className="ck-field-label-row">
                  <label className="ck-field-label">
                    Project Vision &amp; Scope Requirements *
                  </label>
                </div>
                <textarea
                  ref={notesRef}
                  required
                  className={`ck-input ck-textarea ${formWarning?.field === 'notes' ? 'ck-input-error' : ''}`}
                  rows="3"
                  placeholder="Describe your goals, tech preferences, existing infrastructure, or reference URLs..."
                  value={notes}
                  onFocus={() => ensureSequentialStep(5)}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (formWarning?.field === 'notes' && e.target.value.trim().length >= 5) {
                      setFormWarning(null);
                    }
                  }}
                />
              </div>

              {/* ── SECTION 5: ATTACH PROJECT BRIEF / SPECS (OPTIONAL FILE) ── */}
              <div className="ck-field">
                <div className="ck-field-label-row">
                  <label className="ck-field-label">Attach Project Brief / Specs (Optional)</label>
                  <span className="ck-file-hint">PDF, DOCX, PNG, JPG, ZIP</span>
                </div>
                <div className="ck-file-upload-wrap">
                  <input
                    type="file"
                    id="ck-project-file-input"
                    ref={fileInputRef}
                    className="ck-file-input-hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip,.txt"
                  />
                  {!attachedFile ? (
                    <label htmlFor="ck-project-file-input" className="ck-file-upload-btn">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                      </svg>
                      <span>Attach project brief, wireframe, or file</span>
                    </label>
                  ) : (
                    <div className="ck-file-selected-badge">
                      <div className="ck-file-selected-info">
                        <span className="ck-file-icon">📄</span>
                        <span className="ck-file-name">{attachedFile.name}</span>
                        <span className="ck-file-size">({attachedFile.size})</span>
                      </div>
                      <button
                        type="button"
                        className="ck-file-remove-btn"
                        onClick={handleRemoveFile}
                        title="Remove file"
                        aria-label="Remove attached file"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* NDA Checkbox */}
              <label className="ck-clean-checkbox">
                <input
                  type="checkbox"
                  checked={saveNda}
                  onChange={(e) => setSaveNda(e.target.checked)}
                />
                <span className="ck-checkbox-text">
                  Include signed Mutual NDA &amp; 100% intellectual property ownership transfer (Protected under our{' '}
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#60a5fa', textDecoration: 'underline' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Privacy Policy
                  </a>)
                </span>
              </label>

              {/* ── SUBMIT BUTTON & FOOTER ── */}
              <div className="ck-submit-wrap">
                {formWarning && (
                  <div className="ck-submit-inline-warning" role="alert">
                    <span>!</span>
                    <span>{formWarning.message}</span>
                  </div>
                )}
                <button
                  type="submit"
                  className="ck-submit-clean-btn ck-submit-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Submitting Enquiry...'
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="ck-submit-send-icon">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
                <p className="ck-clean-security-text">
                  Direct WhatsApp Consultation &bull; 100% Confidential &bull; Free Architecture Proposal
                </p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
