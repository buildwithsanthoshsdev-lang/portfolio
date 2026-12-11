import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCookieBite,
  FaTimes,
  FaCheck,
  FaSlidersH
} from 'react-icons/fa';
import {
  getCookiePreferences,
  hasUserConsented,
  saveCookiePreferences,
  acceptAllCookies,
  rejectNonEssentialCookies
} from '../utils/cookieConsent';
import './CookieConsentBanner.css';

export default function CookieConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Preference state for granular modal toggles
  const [prefs, setPrefs] = useState(() => getCookiePreferences());

  useEffect(() => {
    // Show banner on initial mount if user has not yet consented
    if (!hasUserConsented()) {
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen for programmatic open requests from Footer or Privacy Policy
  useEffect(() => {
    const handleOpen = () => {
      setPrefs(getCookiePreferences());
      setShowModal(true);
    };

    window.addEventListener('open-cookie-preferences', handleOpen);
    if (typeof window !== 'undefined') {
      window.openCookiePreferences = handleOpen;
    }

    return () => {
      window.removeEventListener('open-cookie-preferences', handleOpen);
      if (typeof window !== 'undefined' && window.openCookiePreferences === handleOpen) {
        delete window.openCookiePreferences;
      }
    };
  }, []);

  // Escape key handler for modal
  useEffect(() => {
    if (showModal) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setShowModal(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [showModal]);

  const handleAcceptAll = () => {
    acceptAllCookies();
    setPrefs(getCookiePreferences());
    setShowBanner(false);
    setShowModal(false);
  };

  const handleRejectNonEssential = () => {
    rejectNonEssentialCookies();
    setPrefs(getCookiePreferences());
    setShowBanner(false);
    setShowModal(false);
  };

  const handleSaveCustom = () => {
    saveCookiePreferences(prefs);
    setShowBanner(false);
    setShowModal(false);
  };

  const toggleCategory = (cat) => {
    if (cat === 'essential') return; // Cannot toggle essential
    setPrefs((prev) => ({
      ...prev,
      [cat]: !prev[cat]
    }));
  };

  return (
    <>
      {/* ── 1. Floating Banner ── */}
      {showBanner && !showModal && (
        <aside
          className="cookie-banner-wrapper"
          role="region"
          aria-label="Cookie and Privacy Consent Banner"
        >
          <div className="cookie-banner-card">
            <div className="cookie-banner-content">
              <FaCookieBite className="cookie-banner-icon" aria-hidden="true" />
              <div className="cookie-banner-text">
                <h3>Cookie Preferences &amp; Privacy Notice</h3>
                <p>
                  We use essential cookies to maintain secure sessions, route transitions, and enquiry dispatch. Optional cookies help localize currency and optimize application performance. Read our{' '}
                  <Link
                    to="/privacy-policy"
                    onClick={() => setShowBanner(false)}
                  >
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn-primary"
                onClick={handleAcceptAll}
              >
                <FaCheck size={12} />
                <span>Accept All</span>
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-secondary"
                onClick={handleRejectNonEssential}
              >
                <span>Reject Non-Essential</span>
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-ghost"
                onClick={() => setShowModal(true)}
              >
                <FaSlidersH size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                <span>Customize</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* ── 2. Detailed Preferences Modal ── */}
      {showModal && (
        <div
          className="cookie-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="cookie-modal-dialog">
            {/* Header */}
            <div className="cookie-modal-header">
              <div className="cookie-modal-title-wrap">
                <h2 id="cookie-modal-title">
                  <FaCookieBite style={{ color: '#f59e0b' }} />
                  <span>Cookie &amp; Privacy Preferences</span>
                </h2>
                <p>
                  Customize which cookies and data telemetry you permit. Essential cookies are required to deliver core functionality.
                </p>
              </div>
              <button
                type="button"
                className="cookie-modal-close-btn"
                onClick={() => setShowModal(false)}
                aria-label="Close cookie preferences modal"
              >
                <FaTimes />
              </button>
            </div>

            {/* Body */}
            <div className="cookie-modal-body">
              {/* Essential */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h3 className="cookie-category-title">Strictly Necessary Cookies</h3>
                    <span className="cookie-category-badge">Always Active</span>
                  </div>
                  <label className="cookie-toggle-switch">
                    <input type="checkbox" checked disabled readOnly />
                    <span className="cookie-toggle-slider" />
                  </label>
                </div>
                <p className="cookie-category-desc">
                  Required for application security, form validation, mutual NDA request state, and administrative console access. These cannot be disabled.
                </p>
              </div>

              {/* Functional */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h3 className="cookie-category-title">Functional &amp; Experience</h3>
                    <span className="cookie-category-badge optional">Optional</span>
                  </div>
                  <label className="cookie-toggle-switch">
                    <input
                      type="checkbox"
                      checked={Boolean(prefs.functional)}
                      onChange={() => toggleCategory('functional')}
                    />
                    <span className="cookie-toggle-slider" />
                  </label>
                </div>
                <p className="cookie-category-desc">
                  Remembers your international currency preference (USD, INR, GBP), selected translation language, and sound feedback triggers.
                </p>
              </div>

              {/* Analytics */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h3 className="cookie-category-title">Performance &amp; Diagnostics</h3>
                    <span className="cookie-category-badge optional">Optional</span>
                  </div>
                  <label className="cookie-toggle-switch">
                    <input
                      type="checkbox"
                      checked={Boolean(prefs.analytics)}
                      onChange={() => toggleCategory('analytics')}
                    />
                    <span className="cookie-toggle-slider" />
                  </label>
                </div>
                <p className="cookie-category-desc">
                  Aggregates anonymous telemetry regarding route transition latency, Lighthouse speed metrics, and browser viewport responsiveness.
                </p>
              </div>

              {/* Marketing & Attribution */}
              <div className="cookie-category-item">
                <div className="cookie-category-header">
                  <div className="cookie-category-title-group">
                    <h3 className="cookie-category-title">Consultation Attribution</h3>
                    <span className="cookie-category-badge optional">Optional</span>
                  </div>
                  <label className="cookie-toggle-switch">
                    <input
                      type="checkbox"
                      checked={Boolean(prefs.marketing)}
                      onChange={() => toggleCategory('marketing')}
                    />
                    <span className="cookie-toggle-slider" />
                  </label>
                </div>
                <p className="cookie-category-desc">
                  Helps identify whether prospective enterprise clients originated from GitHub, LinkedIn, Coursera, or direct referrals. Zero cross-site tracking.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="cookie-modal-footer">
              <div className="cookie-modal-footer-left">
                <span>GDPR &amp; CCPA Compliant</span>
              </div>
              <div className="cookie-modal-footer-btns">
                <button
                  type="button"
                  className="cookie-btn cookie-btn-secondary"
                  onClick={handleRejectNonEssential}
                >
                  Reject All Optional
                </button>
                <button
                  type="button"
                  className="cookie-btn cookie-btn-primary"
                  onClick={handleSaveCustom}
                >
                  Save My Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
