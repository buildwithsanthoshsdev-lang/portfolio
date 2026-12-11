import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaShieldAlt,
  FaLock,
  FaCookieBite,
  FaCheckCircle,
  FaEnvelope,
  FaUserCheck,
  FaServer,
  FaCalendarAlt,
  FaGlobe,
  FaFileContract,
  FaRegCheckCircle,
  FaTimes
} from 'react-icons/fa';
import { openCookiePreferencesModal } from '../utils/cookieConsent';
import '../styles/PrivacyPolicy.css';

export default function PrivacyPolicy() {
  const location = useLocation();
  const navigate = useNavigate();
  const isStandalone = new URLSearchParams(location.search).get('standalone') === '1';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = 'Privacy Policy & Data Protection | Santhosh S';
  }, []);

  const handleCloseStandalone = () => {
    window.close();
    setTimeout(() => {
      if (!window.closed) {
        navigate('/');
      }
    }, 80);
  };

  return (
    <div className={`privacy-page-wrapper ${isStandalone ? 'privacy-standalone-mode' : ''}`}>
      <div className="privacy-ambient-glow" aria-hidden="true" />

      {/* Header Section */}
      <header className="privacy-hero-header reveal active">
        <div className="privacy-badge-pill">
          <FaShieldAlt />
          <span>Enterprise Grade Privacy &amp; Data Governance</span>
        </div>
        <h1 className="privacy-hero-title">
          Privacy Policy &amp; <span>Cookies Governance</span>
        </h1>
        <p className="privacy-hero-desc">
          Your privacy, intellectual property, and communication safety are foundational principles.
          Learn how Santhosh S (Lead Full-Stack &amp; AI Systems Architect) collects, protects, verifies,
          and processes client data under GDPR, CCPA, and international standards.
        </p>

        <div className="privacy-meta-bar">
          <div className="privacy-meta-item">
            <FaCalendarAlt size={14} />
            <span>Effective Date: January 1, 2026</span>
          </div>
          <div className="privacy-meta-item">&bull;</div>
          <div className="privacy-meta-item">
            <FaRegCheckCircle size={14} color="#10b981" />
            <span>Version 2.4 (GDPR &amp; CCPA Compliant)</span>
          </div>
          <div className="privacy-meta-item">&bull;</div>
          <div className="privacy-meta-item">
            <FaGlobe size={14} />
            <span>Global Engineering Services</span>
          </div>
        </div>

        <div className="privacy-quick-actions">
          {isStandalone ? (
            <button
              type="button"
              className="privacy-action-btn secondary"
              onClick={handleCloseStandalone}
            >
              <FaTimes />
              <span>Close Privacy Policy</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="privacy-action-btn primary"
                onClick={openCookiePreferencesModal}
              >
                <FaCookieBite />
                <span>Customize Cookie Preferences</span>
              </button>
              <Link to="/verify-email" className="privacy-action-btn secondary">
                <FaUserCheck />
                <span>Verify Your Email Address</span>
              </Link>
              <Link to="/offer" className="privacy-action-btn secondary">
                <FaFileContract />
                <span>Request Mutual NDA</span>
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Two Column Layout: TOC Sidebar + Policy Sections */}
      <div className="privacy-layout-container">
        {/* Sticky Table of Contents */}
        <aside className="privacy-toc-sidebar">
          <div className="privacy-toc-title">Policy Index</div>
          <ul className="privacy-toc-list">
            <li><a href="#section-1" className="privacy-toc-link">1. Purpose &amp; Scope</a></li>
            <li><a href="#section-2" className="privacy-toc-link">2. Information We Collect</a></li>
            <li><a href="#section-3" className="privacy-toc-link">3. Email Verification &amp; Security</a></li>
            <li><a href="#section-4" className="privacy-toc-link">4. Cookies &amp; Storage Preferences</a></li>
            <li><a href="#section-5" className="privacy-toc-link">5. Use of Collected Data</a></li>
            <li><a href="#section-6" className="privacy-toc-link">6. Data Protection &amp; NDA</a></li>
            <li><a href="#section-7" className="privacy-toc-link">7. Third-Party Infrastructure</a></li>
            <li><a href="#section-8" className="privacy-toc-link">8. Your Rights (GDPR &amp; CCPA)</a></li>
            <li><a href="#section-9" className="privacy-toc-link">9. Data Retention &amp; Deletion</a></li>
            <li><a href="#section-10" className="privacy-toc-link">10. Contact &amp; Grievance Officer</a></li>
          </ul>

          <div className="privacy-toc-footer">
            <p>
              Questions or immediate NDA requests? Reach out directly via{' '}
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" style={{ color: '#60a5fa' }}>
                email
              </a>.
            </p>
          </div>
        </aside>

        {/* Policy Body */}
        <div className="privacy-content-body">
          {/* Section 1 */}
          <section id="section-1" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">01</span>
              <h2 className="privacy-section-title">Purpose &amp; Scope</h2>
            </div>
            <p className="privacy-section-text">
              This Privacy Policy explains how <strong>Santhosh S</strong> (Full-Stack Web &amp; AI Systems Architect,
              operating the portfolio and engineering platform) collects, manages, uses, and protects personal data and confidential project specifications provided by clients, prospective partners, and visitors.
            </p>
            <p className="privacy-section-text">
              We uphold zero data monetization: we do <strong>not</strong> sell, rent, broker, or trade your personal information, corporate emails, or architectural project briefs to advertisers, data aggregators, or third-party marketing services.
            </p>
            <div className="privacy-highlight-box">
              <strong>Core Engineering Commitment:</strong> Client confidentiality and intellectual property safety are safeguarded under legally binding mutual Non-Disclosure Agreements (NDA) with 100% IP assignment.
            </div>
          </section>

          {/* Section 2 */}
          <section id="section-2" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">02</span>
              <h2 className="privacy-section-title">Information We Collect</h2>
            </div>
            <p className="privacy-section-text">
              We only collect data strictly necessary to evaluate project inquiries, deliver bespoke software proposals, configure cloud infrastructure, and maintain engineering communications:
            </p>

            <div className="privacy-data-grid">
              <div className="privacy-data-card">
                <h5><FaUserCheck /> Direct Contact Details</h5>
                <p>Full name, professional or personal email address, WhatsApp/phone number, city, and company country.</p>
              </div>
              <div className="privacy-data-card">
                <h5><FaFileContract /> Project Specifications</h5>
                <p>Target deliverable choices, tech stack preferences, budget brackets, architectural requirements, and uploaded PRD/spec files.</p>
              </div>
              <div className="privacy-data-card">
                <h5><FaServer /> Technical Telemetry</h5>
                <p>Browser user agent, IP address for regional currency localization, and security tokens to safeguard form submission integrity.</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="section-3" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">03</span>
              <h2 className="privacy-section-title">Email Verification &amp; Anti-Spam Security</h2>
            </div>
            <p className="privacy-section-text">
              To safeguard both prospective clients and our software architecture intake queue, our platform employs a proactive <strong>Email Verification Engine</strong>:
            </p>

            <ul className="privacy-feature-list">
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>Syntax &amp; Typo Detection:</strong> Prevents missed communications by checking RFC compliance and flagging common domain typos (e.g. suggesting <em>gmail.com</em> if mistyped as <em>gmial.com</em>).
                </span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>Temporary Inbox Screening:</strong> Prevents unauthorized bot submissions and protects confidential pricing proposals by screening disposable burner inboxes.
                </span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>One-Time Passcode (OTP) Verification:</strong> Prospective clients can authenticate their corporate email with a 6-digit cryptographic verification code. Verified submissions receive prioritized consultation and expedited SLA responses.
                </span>
              </li>
            </ul>

            {!isStandalone && (
              <div className="privacy-interactive-box">
                <div className="privacy-interactive-info">
                  <h4>Check or Authenticate Your Email</h4>
                  <p>Verify your work email address or test deliverability diagnostics anytime.</p>
                </div>
                <Link to="/verify-email" className="privacy-action-btn primary">
                  <FaEnvelope />
                  <span>Launch Email Verifier</span>
                </Link>
              </div>
            )}
          </section>

          {/* Section 4 */}
          <section id="section-4" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">04</span>
              <h2 className="privacy-section-title">Cookies, Local Storage &amp; User Preferences</h2>
            </div>
            <p className="privacy-section-text">
              We utilize cookies and browser local storage strictly to ensure optimal application performance, preserve user preferences, and safeguard form state:
            </p>

            <ul className="privacy-feature-list">
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>Strictly Necessary / Essential:</strong> Session management, CSRF mitigation, enquiry draft caching, and database modal authentication. These cannot be disabled as the site cannot function securely without them.
                </span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>Functional Preferences:</strong> Saves chosen currency (INR, USD, GBP), language translation selection, and audio notification settings.
                </span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>
                  <strong>Performance &amp; Diagnostics:</strong> Measures route transitions, 0-second asset loading benchmarks, and Core Web Vitals to guarantee 99+ Lighthouse performance.
                </span>
              </li>
            </ul>

            {!isStandalone && (
              <div className="privacy-interactive-box">
                <div className="privacy-interactive-info">
                  <h4>Manage Cookie Preferences</h4>
                  <p>You have complete granular control over non-essential cookies at any time.</p>
                </div>
                <button
                  type="button"
                  className="privacy-action-btn primary"
                  onClick={openCookiePreferencesModal}
                >
                  <FaCookieBite />
                  <span>Open Preferences Manager</span>
                </button>
              </div>
            )}
          </section>

          {/* Section 5 */}
          <section id="section-5" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">05</span>
              <h2 className="privacy-section-title">How We Use Your Data</h2>
            </div>
            <p className="privacy-section-text">
              Data submitted through our enquiry forms, architecture calculators, or email links is utilized exclusively for:
            </p>
            <ul className="privacy-feature-list">
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>Direct architectural review and generation of tailored engineering quotes.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>Executing mutual NDAs and project contracts with full IP transfer documentation.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>Coordinating development milestones, sprint schedules, and staging review access.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span>Responding directly to client queries via WhatsApp, Gmail, or phone.</span>
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section id="section-6" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">06</span>
              <h2 className="privacy-section-title">Data Protection, Encryption &amp; NDA Commitment</h2>
            </div>
            <p className="privacy-section-text">
              We implement defense-in-depth cybersecurity protocols across the entire architecture lifecycle:
            </p>
            <div className="privacy-data-grid">
              <div className="privacy-data-card">
                <h5><FaLock /> TLS 1.3 Encryption</h5>
                <p>All in-transit data between your browser and our edge servers is encrypted using modern TLS 1.3 with SHA-256 ciphers.</p>
              </div>
              <div className="privacy-data-card">
                <h5><FaServer /> Row-Level Security (RLS)</h5>
                <p>Client records stored via Supabase Postgres are isolated with strict Row-Level Security policies accessible exclusively by the Lead Architect.</p>
              </div>
              <div className="privacy-data-card">
                <h5><FaFileContract /> Mutual NDA by Default</h5>
                <p>All project specifications, proprietary workflows, and business logic are covered by strict intellectual property protection.</p>
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section id="section-7" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">07</span>
              <h2 className="privacy-section-title">Third-Party Cloud Infrastructure</h2>
            </div>
            <p className="privacy-section-text">
              To provide ultra-fast global content delivery and resilient database redundancy, we partner with industry-leading SOC-2 and ISO-27001 certified cloud infrastructure providers:
            </p>
            <ul className="privacy-feature-list">
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Vercel &amp; Cloudflare Edge CDN:</strong> Global edge delivery, DDoS prevention, and static asset caching.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Supabase (AWS Cloud):</strong> Enterprise-grade PostgreSQL database with automated backups and encrypted persistence.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>FlagCDN:</strong> Lightweight CDN delivering vector country flags for currency and international dial selectors.</span>
              </li>
            </ul>
          </section>

          {/* Section 8 */}
          <section id="section-8" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">08</span>
              <h2 className="privacy-section-title">Your Rights (GDPR, CCPA &amp; Global Standards)</h2>
            </div>
            <p className="privacy-section-text">
              Regardless of your geographic location, you possess enforceable privacy rights over any personal information submitted to us:
            </p>
            <ul className="privacy-feature-list">
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Right of Access &amp; Portability:</strong> You may request a machine-readable export of all enquiry records associated with your email.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Right to Erasure ("Right to Be Forgotten"):</strong> You may request immediate and permanent deletion of your project briefs, contact details, and uploaded files.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Right to Rectification:</strong> You can update or correct phone numbers, company names, or deliverable scopes at any time.</span>
              </li>
              <li className="privacy-feature-item">
                <FaCheckCircle className="privacy-feature-icon" />
                <span><strong>Right to Opt-Out:</strong> You may revoke cookie consents or opt out of non-essential tracking instantly via our Cookie Preferences manager.</span>
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section id="section-9" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">09</span>
              <h2 className="privacy-section-title">Data Retention &amp; Deletion Requests</h2>
            </div>
            <p className="privacy-section-text">
              Enquiry records are retained only as long as necessary to provide proposal consultations, fulfill contractual milestones, or comply with financial compliance obligations. If an enquiry does not result in an active contract within 90 days, client details may be purged from active memory.
            </p>
            <p className="privacy-section-text">
              To trigger an instant data deletion request, email us with the subject <em>"Data Deletion Request"</em> from the email address used during submission.
            </p>
          </section>

          {/* Section 10 */}
          <section id="section-10" className="privacy-section-card">
            <div className="privacy-section-header">
              <span className="privacy-section-num">10</span>
              <h2 className="privacy-section-title">Contact &amp; Data Protection Officer</h2>
            </div>
            <p className="privacy-section-text">
              For any questions regarding this Privacy Policy, cookie consents, email verification, or exercising your statutory privacy rights, please contact our Data Protection desk directly:
            </p>

            <div className="privacy-contact-card">
              <div className="privacy-contact-rows">
                <div className="privacy-contact-entry">
                  <span className="privacy-contact-label">Data Controller</span>
                  <span className="privacy-contact-val">Santhosh S (Lead Systems Architect)</span>
                </div>
                <div className="privacy-contact-entry">
                  <span className="privacy-contact-label">Direct Email</span>
                  <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="privacy-contact-val">
                    buildwithsanthosh.s.dev@gmail.com
                  </a>
                </div>
                <div className="privacy-contact-entry">
                  <span className="privacy-contact-label">WhatsApp Hotline</span>
                  <a href="https://wa.me/919751809288" target="_blank" rel="noopener noreferrer" className="privacy-contact-val">
                    Direct WhatsApp Support (Verified 24/7)
                  </a>
                </div>
                <div className="privacy-contact-entry">
                  <span className="privacy-contact-label">Headquarters</span>
                  <span className="privacy-contact-val">Tamil Nadu, India &bull; Worldwide Serving</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
