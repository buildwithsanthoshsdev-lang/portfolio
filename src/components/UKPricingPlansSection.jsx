import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes } from 'react-icons/fa';
import { saveEnquiry } from '../services/enquiryDb';
import './UKPricingPlansSection.css';
import '../styles/Offer.css';

const CURRENCIES = {
  GBP: {
    code: 'GBP',
    symbol: '£',
    flag: '🇬🇧',
    label: 'UK (GBP £)',
    country: 'United Kingdom',
    business: {
      starter: { old: '£299', current: '£149', period: '/fixed' },
      business: { old: '£799', current: '£399', period: '/fixed' },
      professional: { old: '£1,299+', current: '£699', period: '+' }
    },
    ecommerce: {
      starter: { old: '£799', current: '£499', period: '/fixed' },
      business: { old: '£1,499', current: '£799', period: '/fixed' },
      professional: { old: '£2,499+', current: '£1,299', period: '+' }
    },
    addons: {
      extraPage: '£40',
      booking: '£100',
      payment: '£100',
      email: '£50',
      domain: '£50',
      maintenance: '£49'
    }
  },
  USD: {
    code: 'USD',
    symbol: '$',
    flag: '🇺🇸',
    label: 'USA (USD $)',
    country: 'United States',
    business: {
      starter: { old: '$379', current: '$189', period: '/fixed' },
      business: { old: '$999', current: '$499', period: '/fixed' },
      professional: { old: '$1,699+', current: '$899', period: '+' }
    },
    ecommerce: {
      starter: { old: '$999', current: '$649', period: '/fixed' },
      business: { old: '$1,899', current: '$999', period: '/fixed' },
      professional: { old: '$3,199+', current: '$1,699', period: '+' }
    },
    addons: {
      extraPage: '$50',
      booking: '$130',
      payment: '$130',
      email: '$65',
      domain: '$65',
      maintenance: '$65'
    }
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    flag: '🇪🇺',
    label: 'Europe (EUR €)',
    country: 'European Union',
    business: {
      starter: { old: '€349', current: '€175', period: '/fixed' },
      business: { old: '€929', current: '€469', period: '/fixed' },
      professional: { old: '€1,549+', current: '€819', period: '+' }
    },
    ecommerce: {
      starter: { old: '€929', current: '€589', period: '/fixed' },
      business: { old: '€1,749', current: '€939', period: '/fixed' },
      professional: { old: '€2,999+', current: '€1,529', period: '+' }
    },
    addons: {
      extraPage: '€45',
      booking: '€115',
      payment: '€115',
      email: '€58',
      domain: '€58',
      maintenance: '€58'
    }
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    flag: '🇮🇳',
    label: 'India (INR ₹)',
    country: 'India',
    business: {
      starter: { old: '₹29,999', current: '₹14,999', period: '/fixed' },
      business: { old: '₹79,999', current: '₹39,999', period: '/fixed' },
      professional: { old: '₹139,999+', current: '₹69,999', period: '+' }
    },
    ecommerce: {
      starter: { old: '₹99,999', current: '₹49,999', period: '/fixed' },
      business: { old: '₹159,999', current: '₹79,999', period: '/fixed' },
      professional: { old: '₹259,999+', current: '₹129,999', period: '+' }
    },
    addons: {
      extraPage: '₹3,999',
      booking: '₹9,999',
      payment: '₹9,999',
      email: '₹4,999',
      domain: '₹4,999',
      maintenance: '₹4,999'
    }
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    flag: '🇦🇺',
    label: 'Australia (AUD A$)',
    country: 'Australia',
    business: {
      starter: { old: 'A$579', current: 'A$289', period: '/fixed' },
      business: { old: 'A$1,499', current: 'A$769', period: '/fixed' },
      professional: { old: 'A$2,699+', current: 'A$1,369', period: '+' }
    },
    ecommerce: {
      starter: { old: 'A$1,549', current: 'A$989', period: '/fixed' },
      business: { old: 'A$2,999', current: 'A$1,549', period: '/fixed' },
      professional: { old: 'A$4,999+', current: 'A$2,599', period: '+' }
    },
    addons: {
      extraPage: 'A$75',
      booking: 'A$195',
      payment: 'A$195',
      email: 'A$99',
      domain: 'A$99',
      maintenance: 'A$99'
    }
  },
  CAD: {
    code: 'CAD',
    symbol: 'C$',
    flag: '🇨🇦',
    label: 'Canada (CAD C$)',
    country: 'Canada',
    business: {
      starter: { old: 'C$519', current: 'C$259', period: '/fixed' },
      business: { old: 'C$1,379', current: 'C$689', period: '/fixed' },
      professional: { old: 'C$2,459+', current: 'C$1,229', period: '+' }
    },
    ecommerce: {
      starter: { old: 'C$1,379', current: 'C$889', period: '/fixed' },
      business: { old: 'C$2,759', current: 'C$1,379', period: '/fixed' },
      professional: { old: 'C$4,659+', current: 'C$2,329', period: '+' }
    },
    addons: {
      extraPage: 'C$70',
      booking: 'C$175',
      payment: 'C$175',
      email: 'C$89',
      domain: 'C$89',
      maintenance: 'C$89'
    }
  }
};

export default function UKPricingPlansSection({ initialCategory = 'business', title, subtitle }) {
  const [activeTab, setActiveTab] = useState(
    initialCategory === 'ecommerce-stores' ? 'ecommerce' : 'business'
  );
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  useEffect(() => {
    const handleCurrencySync = (e) => {
      if (e.detail && CURRENCIES[e.detail]) {
        setSelectedCurrency(e.detail);
      }
    };
    window.addEventListener('portfolio-currency-change', handleCurrencySync);
    return () => window.removeEventListener('portfolio-currency-change', handleCurrencySync);
  }, []);
  const tableRef = useRef(null);
  const theadRef = useRef(null);
  const [isStuck, setIsStuck] = useState(false);
  const [isCompareExpanded, setIsCompareExpanded] = useState(false);
  const [openCategories, setOpenCategories] = useState({
    top: true,
    perf: true,
    arch: true
  });

  const toggleCategory = (catKey) => {
    setOpenCategories(prev => ({
      ...prev,
      [catKey]: !prev[catKey]
    }));
  };

  // Plan Selection & Inquiry Modal state (Matches Offer page format)
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setModalOpen(false);
          setSubmitted(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [modalOpen]);

  const handleOpenPlan = (tierName) => {
    const isEcom = activeTab === 'ecommerce';
    let currentPriceObj = currentPrices.business;
    let badgeText = 'Special offer • Recommended';

    if (tierName === 'Starter') {
      currentPriceObj = currentPrices.starter;
      badgeText = 'Save 50%';
    } else if (tierName === 'Professional') {
      currentPriceObj = currentPrices.professional;
      badgeText = 'Enterprise';
    } else {
      currentPriceObj = currentPrices.business;
      badgeText = 'Special offer • Recommended';
    }

    const planObj = {
      name: `${isEcom ? 'E-Commerce ' : ''}${tierName}`,
      price: `${currentPriceObj.current} ${currentPriceObj.period || ''}`.trim(),
      badge: badgeText,
      currency: cur.code,
      tier: tierName
    };

    setSelectedPlan(planObj);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setSubmitted(false);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    setIsSubmitting(true);
    try {
      await saveEnquiry({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        serviceType: `Our Process Pricing Plan: ${selectedPlan ? selectedPlan.name : 'Custom Plan'}`,
        budget: selectedPlan ? selectedPlan.price : `${currentPrices.business.current} ${currentPrices.business.period}`,
        timeline: 'Standard Launch (1–2 Weeks)',
        notes: formData.message.trim() || `Selected Plan: ${selectedPlan?.name || 'Business'} at ${selectedPlan?.price || ''}. Booked from Our Process pricing table.`,
        requirements: [selectedPlan?.name || 'Business Plan', 'Architecture Discovery', 'High-Converting UI/UX', 'Cloud Deployment'],
        status: 'New'
      });
    } catch (err) {
      console.warn('Enquiry database save warning:', err);
    } finally {
      setIsSubmitting(false);
    }

    setSubmitted(true);
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (theadRef.current && tableRef.current) {
            const theadRect = theadRef.current.getBoundingClientRect();
            const tableRect = tableRef.current.getBoundingClientRect();
            const navOffset = window.innerWidth <= 768 ? 60 : 72;

            // When the table header reaches the sticky navbar offset, transition to glass effect
            const stuck = theadRect.top <= navOffset + 2 && tableRect.bottom > (navOffset + 90);
            setIsStuck(stuck);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const cur = CURRENCIES[selectedCurrency] || CURRENCIES.USD;
  const currentPrices = cur[activeTab] || cur.business;

  return (
    <section className="uk-pricing-section" id="pricing-plans" aria-label="Pricing Packages">

      <div className="uk-pricing-container">

        {/* ── HEADER ── */}
        <div className="uk-pricing-header">
          <h2 className="uk-pricing-title">
            {title || (activeTab === 'business' ? 'Business Website Packages' : 'E-Commerce Website Packages')}
          </h2>
          <p className="uk-pricing-subtitle">
            {subtitle || 'Engineered with modern full-stack standards, 100% code ownership, and zero hidden costs.'}
          </p>

          {/* Controls Bar: Category Switcher */}
          <div className="uk-controls-row">
            {/* Business vs E-Commerce Toggle Switcher */}
            <div className="uk-tab-switcher">
              <button
                type="button"
                className={`uk-tab-btn ${activeTab === 'business' ? 'active' : ''}`}
                onClick={() => setActiveTab('business')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
                <span>Business Website Packages</span>
              </button>

              <button
                type="button"
                className={`uk-tab-btn ${activeTab === 'ecommerce' ? 'active' : ''}`}
                onClick={() => setActiveTab('ecommerce')}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span>E-Commerce Website Packages</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── 3-CARD PRICING GRID ── */}
        {activeTab === 'business' ? (
          <div className="uk-pricing-grid">

            {/* ──── CARD 1: STARTER ──── */}
            <div className="uk-plan-card uk-card-white">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-starter" title="Modern React Frontend Architecture">
                      <svg width="22" height="22" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
                        <circle cx="0" cy="0" r="2.05" fill="#0284c7"/>
                        <g stroke="#0284c7" strokeWidth="1.2" fill="none">
                          <ellipse rx="11" ry="4.2"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                        </g>
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Starter</h3>
                  </div>
                  <span className="uk-discount-badge">Save 50%</span>
                </div>
                <p className="uk-plan-desc">
                  5-page professional website. Ideal for startups, portfolios, and local businesses establishing an online presence.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.starter.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.starter.current}</span>
                    <span className="uk-price-period">{currentPrices.starter.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Starter')}
                  className="uk-plan-btn uk-btn-outline"
                >
                  <span>Get Started</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Fast delivery in <strong>3–5 days</strong> • 1–2 revisions included.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>5-page professional website</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Mobile and desktop responsive design</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Hero, About, Services &amp; Contact sections</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Contact / enquiry form</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>WhatsApp CTA integration</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Social media links</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Basic SEO setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>SSL &amp; security setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Website deployment</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>1–2 revisions included</span>
                  </li>
                  <li className="excluded">
                    <span className="uk-dash-icon">—</span>
                    <span>Multi-page navigation (up to 5 pages)</span>
                  </li>
                  <li className="excluded">
                    <span className="uk-dash-icon">—</span>
                    <span>Booking &amp; payment gateways</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8M8 12h8"></path></svg>
                      <span>React 19 &amp; Next.js 15</span>
                    </li>
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      <span>Tailwind CSS &amp; Clean Micro-Interactions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ──── CARD 2: BUSINESS (FEATURED DARK HOSTINGER CARD) ──── */}
            <div className="uk-plan-card uk-card-dark uk-card-featured">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-business" title="Next.js 15 Full-Stack Architecture">
                      <svg width="22" height="22" viewBox="0 0 180 180" fill="none">
                        <circle cx="90" cy="90" r="90" fill="#673DE6" />
                        <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.16 149.508 157.52Z" fill="white" />
                        <rect x="115" y="54" width="12" height="72" fill="white" />
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Business</h3>
                  </div>
                  <span className="uk-discount-badge featured">Special offer • Recommended</span>
                </div>
                <p className="uk-plan-desc">
                  Up to 10 custom pages, responsive design, Google Analytics &amp; speed optimisation. The recommended choice for growing businesses.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.business.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.business.current}</span>
                    <span className="uk-price-period">{currentPrices.business.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Business')}
                  className="uk-plan-btn uk-btn-solid-purple"
                >
                  <span>Get Started</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Fast delivery in <strong>7–10 days</strong> • Up to 3 revisions included.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Interactive Google Maps</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Fast loading &amp; image optimisation</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>SEO-friendly structure &amp; meta tags</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Social media &amp; branding integration</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Google Analytics &amp; Search Console setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>SSL security certificate</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Domain &amp; hosting connection</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Up to 3 revisions included</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
                      <span>Vite, React 19 &amp; Framer Motion</span>
                    </li>
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                      <span>Automated Analytics &amp; Lead Conversion Webhooks</span>
                    </li>
                  </ul>
                </div>

                <div className="uk-why-plan-box">
                  <span className="uk-why-title">Why this plan?</span>
                  <p className="uk-why-desc">
                    Most chosen by established businesses needing stronger search rankings, custom lead funnels, and modern polish.
                  </p>
                </div>
              </div>
            </div>

            {/* ──── CARD 3: PROFESSIONAL ──── */}
            <div className="uk-plan-card uk-card-white">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-pro" title="Enterprise Full-Stack Cloud Architecture">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 17L12 22L22 17" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 12L12 17L22 12" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Professional</h3>
                  </div>
                  <span className="uk-discount-badge">Enterprise</span>
                </div>
                <p className="uk-plan-desc">
                  6+ pages with fully custom UI/UX, advanced animations, booking funnels, and payment gateway integration.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.professional.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.professional.current}</span>
                    <span className="uk-price-period">{currentPrices.professional.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Professional')}
                  className="uk-plan-btn uk-btn-outline"
                >
                  <span>Request a Quote</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Custom roadmap • Additional revisions as agreed.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span><strong>6+ pages</strong> with tailored architecture</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Fully custom, bespoke UI/UX design</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Advanced 60fps animations &amp; micro-interactions</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Booking / appointment scheduling system</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Payment gateway integration (Stripe/PayPal)</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Advanced interactive enquiry forms</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Deep technical SEO &amp; Schema structured data</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Analytics, event tracking &amp; conversion funnels</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Sub-second performance tuning (Lighthouse 100)</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Security hardening &amp; automated daily backups</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Zero-downtime CI/CD deployment</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Priority support &amp; direct developer communication</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Additional revisions as agreed</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8M8 12h8"></path></svg>
                      <span>Full-Stack Next.js 15, Node.js &amp; PostgreSQL</span>
                    </li>
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                      <span>Frontier AI integration (OpenAI / Claude)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="uk-pricing-grid">

            {/* ──── CARD 1: STARTER STORE ──── */}
            <div className="uk-plan-card uk-card-white">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-starter" title="Shopify & Custom Cart">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 6H21" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Starter Store</h3>
                  </div>
                  <span className="uk-discount-badge">Save 35%</span>
                </div>
                <p className="uk-plan-desc">
                  Up to 20 products, frictionless shopping cart, and secure payment gateway integration to start selling online immediately.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.starter.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.starter.current}</span>
                    <span className="uk-price-period">{currentPrices.starter.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Starter')}
                  className="uk-plan-btn uk-btn-outline"
                >
                  <span>Start Your Store</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Delivery in <strong>7–10 days</strong> • Full code &amp; inventory transfer.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span><strong>Up to 20 products</strong> fully uploaded</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Conversion-optimised product pages</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Product category organization</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Slide-out shopping cart &amp; checkout</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Stripe &amp; PayPal payment gateway setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Mobile and tablet responsive layout</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Basic e-commerce technical SEO</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Automated customer order confirmation</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>SSL &amp; checkout encryption setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Live store deployment &amp; testing</span>
                  </li>
                  <li className="excluded">
                    <span className="uk-dash-icon">—</span>
                    <span>Discount codes &amp; coupons engine</span>
                  </li>
                  <li className="excluded">
                    <span className="uk-dash-icon">—</span>
                    <span>Customer account portal</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8M8 12h8"></path></svg>
                      <span>Next.js Commerce &amp; Stripe Checkout</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* ──── CARD 2: BUSINESS STORE (FEATURED DARK HOSTINGER CARD) ──── */}
            <div className="uk-plan-card uk-card-dark uk-card-featured">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-business" title="Stripe High-Converting Commerce Architecture">
                      <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
                        <rect width="100" height="100" rx="22" fill="#673DE6"/>
                        <path d="M57.5 41.5C57.5 37.8 54.3 35.8 49.2 35.8C42.8 35.8 37.1 38.1 32.5 41.3V29.7C37.8 27.2 43.8 25.8 50.1 25.8C63.1 25.8 72 32.2 72 43.1C72 60.1 48.7 57.6 48.7 64.9C48.7 68.9 52.4 71 57.5 71C64.6 71 71.3 68.3 76.5 64.7V76.3C70.3 79.4 63.4 81 56 81C43 81 34 74.8 34 63.7C34 46.5 57.5 48.9 57.5 41.5Z" fill="white"/>
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Business Store</h3>
                  </div>
                  <span className="uk-discount-badge featured">Special offer • Recommended</span>
                </div>
                <p className="uk-plan-desc">
                  Up to 50 products, coupons, customer accounts, shipping automation, and basic inventory tracking for serious retailers.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.business.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.business.current}</span>
                    <span className="uk-price-period">{currentPrices.business.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Business')}
                  className="uk-plan-btn uk-btn-solid-purple"
                >
                  <span>Start Your Store</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Delivery in <strong>10–14 days</strong> • 3 Revisions included.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span><strong>Up to 50 products</strong> included</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span><strong>Everything in Starter Store</strong> included</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Real-time instant product search</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Multi-tiered product categories &amp; filters</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Coupons, discounts &amp; promotional engine</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Automated shipping calculations setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Customer accounts &amp; order history portal</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Basic inventory management &amp; stock alerts</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>E-commerce analytics &amp; revenue reporting</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Advanced SEO &amp; Rich Snippets schema</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Mobile and tablet responsive layout</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>PCI-DSS compliant SSL security setup</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon purple">✓</span>
                    <span>Production store deployment &amp; domain sync</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8M8 12h8"></path></svg>
                      <span>Shopify Storefront API or Medusa Headless</span>
                    </li>
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.2"><rect x="1" y="4" width="22" height="16" rx="2"></rect></svg>
                      <span>Stripe 1-Click Apple Pay &amp; Google Pay</span>
                    </li>
                  </ul>
                </div>

                <div className="uk-why-plan-box">
                  <span className="uk-why-title">Why this plan?</span>
                  <p className="uk-why-desc">
                    The top choice for retail businesses needing a reliable, self-managed store with customer accounts and automated discount codes.
                  </p>
                </div>
              </div>
            </div>

            {/* ──── CARD 3: PROFESSIONAL STORE ──── */}
            <div className="uk-plan-card uk-card-white">
              <div className="uk-card-top">
                <div className="uk-card-header-row">
                  <div className="uk-plan-title-with-logo">
                    <div className="uk-plan-header-logo uk-logo-pro" title="Global Scale Enterprise Headless Commerce">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="#8B5CF6" strokeWidth="2"/>
                        <path d="M12 3V21M3 12H21" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
                        <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="#8B5CF6" strokeWidth="1.6"/>
                      </svg>
                    </div>
                    <h3 className="uk-plan-name">Professional Store</h3>
                  </div>
                  <span className="uk-discount-badge">Enterprise Scale</span>
                </div>
                <p className="uk-plan-desc">
                  100+ products, custom UI/UX, advanced filtering, multi-currency, shipping APIs &amp; email automation.
                </p>

                <div className="uk-price-box">
                  <span className="uk-old-price">{currentPrices.professional.old}</span>
                  <div className="uk-main-price-row">
                    <span className="uk-price-val">{currentPrices.professional.current}</span>
                    <span className="uk-price-period">{currentPrices.professional.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan('Professional')}
                  className="uk-plan-btn uk-btn-outline"
                >
                  <span>Request a Quote</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <p className="uk-delivery-note">
                  Custom sprint schedule • Priority developer support.
                </p>
              </div>

              <div className="uk-card-divider"></div>

              <div className="uk-card-features">
                <ul className="uk-feature-list">
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span><strong>100+ products</strong> with bulk import</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Bespoke, custom UI/UX storefront</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Advanced faceted product filtering &amp; live search</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Multi-currency &amp; global payment integration</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Shipping courier API integration (Royal Mail/DHL)</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Multi-warehouse inventory management</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Advanced customer portal with saved cards</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Email automation (abandoned cart, receipts)</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Comprehensive analytics &amp; cohort reporting</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Sub-second edge caching &amp; speed tuning</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Enterprise technical SEO architecture</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Custom features tailored to your operations</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Zero-downtime deployment &amp; monitoring</span>
                  </li>
                  <li className="included">
                    <span className="uk-check-icon">✓</span>
                    <span>Priority support with dedicated Slack/WhatsApp SLA</span>
                  </li>
                </ul>

                <div className="uk-card-stack-group">
                  <h4 className="uk-stack-group-title">Build with:</h4>
                  <ul className="uk-stack-list">
                    <li>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8M8 12h8"></path></svg>
                      <span>Headless Next.js, GraphQL &amp; PostgreSQL</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ── COMPARE ALL FEATURES TOGGLE BUTTON (Hostinger Style) ── */}
        <div className="uk-compare-toggle-bar">
          <button
            type="button"
            className={`uk-compare-toggle-btn ${isCompareExpanded ? 'expanded' : ''}`}
            onClick={() => {
              const nextState = !isCompareExpanded;
              setIsCompareExpanded(nextState);
              if (nextState) {
                setTimeout(() => {
                  tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
              }
            }}
            aria-expanded={isCompareExpanded}
          >
            <span className="uk-toggle-btn-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </span>
            <span className="uk-toggle-btn-text">
              {isCompareExpanded ? 'Hide full plan comparison' : 'Compare all plan features'}
            </span>
            <svg
              className="uk-toggle-btn-arrow"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>

        {/* ── COMPARE OUR PLANS (CLICK BUTTON TO SHOW) ── */}
        {isCompareExpanded && (
          <div className="uk-compare-plans-wrapper">
            <div className="uk-compare-header">
              <h3 className="uk-compare-title">Compare our plans</h3>
              <p className="uk-compare-desc">
                See at a glance what each plan costs and what you get for your money.
              </p>
            </div>

            <div className="uk-compare-table-container">
              <table className="uk-compare-table" ref={tableRef}>
                <thead ref={theadRef}>
                  <tr className={`uk-compare-thead-row ${isStuck ? 'is-stuck' : ''}`}>
                  <th className="uk-compare-col-feature">
                    {/* Empty cell matching Hostinger layout */}
                  </th>
                  <th className="uk-compare-col-plan">
                    <div className="uk-compare-plan-head">
                      <span className="uk-compare-plan-tier">Starter</span>
                      <span className="uk-compare-plan-price">
                        {currentPrices.starter.current}<small>{currentPrices.starter.period}</small>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenPlan('Starter')}
                        className="uk-compare-cta-btn"
                      >
                        Get started
                      </button>
                    </div>
                  </th>
                  <th className="uk-compare-col-plan">
                    <div className="uk-compare-plan-head">
                      <span className="uk-compare-plan-tier">Business</span>
                      <span className="uk-compare-plan-price">
                        {currentPrices.business.current}<small>{currentPrices.business.period}</small>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenPlan('Business')}
                        className="uk-compare-cta-btn"
                      >
                        Get started
                      </button>
                    </div>
                  </th>
                  <th className="uk-compare-col-plan">
                    <div className="uk-compare-plan-head">
                      <span className="uk-compare-plan-tier">Professional</span>
                      <span className="uk-compare-plan-price">
                        {currentPrices.professional.current}<small>{currentPrices.professional.period}</small>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenPlan('Professional')}
                        className="uk-compare-cta-btn"
                      >
                        Get started
                      </button>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* CATEGORY 1: Top features */}
                <tr className="uk-compare-category-row">
                  <td colSpan="4" className="uk-compare-category-cell">
                    <div className="uk-compare-cat-title">
                      <div className="uk-compare-cat-left">
                        <span className="uk-compare-cat-icon">🚀</span>
                        <span>Top features</span>
                      </div>
                      <span className="uk-compare-cat-toggle">—</span>
                    </div>
                  </td>
                </tr>

                {activeTab === 'business' ? (
                  <>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Websites / Pages</td>
                      <td className="uk-compare-cell-val">5 Pages</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Up to 5 custom pages</span></td>
                      <td className="uk-compare-cell-val">6+ bespoke pages</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">UI/UX Design</td>
                      <td className="uk-compare-cell-val">Modern Responsive</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Custom Bespoke Design</span></td>
                      <td className="uk-compare-cell-val">High-End Bespoke &amp; Motion</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Delivery Timeline</td>
                      <td className="uk-compare-cell-val">3–5 Days</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">7–10 Days</span></td>
                      <td className="uk-compare-cell-val">Custom Roadmap</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Design &amp; Copy Revisions</td>
                      <td className="uk-compare-cell-val">1–2 Revisions</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Up to 3 Revisions</span></td>
                      <td className="uk-compare-cell-val">Additional as agreed</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Mobile &amp; Tablet Responsive</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Contact &amp; Enquiry Form</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">WhatsApp CTA Integration</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Interactive Google Maps</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Testimonials &amp; FAQ Accordion</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                  </>
                ) : (
                  <>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Product Capacity</td>
                      <td className="uk-compare-cell-val">Up to 15 Products</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Up to 100 Products</span></td>
                      <td className="uk-compare-cell-val">Unlimited Products</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Payment Gateways</td>
                      <td className="uk-compare-cell-val">Stripe or PayPal</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Stripe, Apple &amp; Google Pay</span></td>
                      <td className="uk-compare-cell-val">Multi-Gateway + Custom</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Delivery Timeline</td>
                      <td className="uk-compare-cell-val">5–7 Days</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">10–14 Days</span></td>
                      <td className="uk-compare-cell-val">Custom Roadmap</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Shopping Cart &amp; One-Page Checkout</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Inventory &amp; Stock Tracking</td>
                      <td className="uk-compare-cell-val">Basic</td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Automated Stock Alerts</span></td>
                      <td className="uk-compare-cell-val">Multi-Location ERP Sync</td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Coupon &amp; Discount Codes</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                    <tr className="uk-compare-row">
                      <td className="uk-compare-cell-label">Customer Accounts &amp; Order History</td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                      <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                      <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                    </tr>
                  </>
                )}

                {/* CATEGORY 2: Performance, Security & SEO */}
                <tr className="uk-compare-category-row">
                  <td colSpan="4" className="uk-compare-category-cell">
                    <div className="uk-compare-cat-title">
                      <div className="uk-compare-cat-left">
                        <span className="uk-compare-cat-icon">🛡️</span>
                        <span>Performance, Security &amp; SEO</span>
                      </div>
                      <span className="uk-compare-cat-toggle">—</span>
                    </div>
                  </td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Search Engine Optimisation (SEO)</td>
                  <td className="uk-compare-cell-val">Basic Meta &amp; Sitemap</td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Full Technical SEO &amp; Schema</span></td>
                  <td className="uk-compare-cell-val">Advanced Entity SEO Suite</td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Google Analytics Setup</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">PageSpeed &amp; Core Web Vitals</td>
                  <td className="uk-compare-cell-val">Standard Fast</td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">90+ Google Score Optimised</span></td>
                  <td className="uk-compare-cell-val">Sub-second 60fps Turbo</td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Free SSL &amp; HTTPS Certificate</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Cloudflare Global Edge CDN</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">100% Source Code Ownership</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Zero Monthly Platform Lock-in</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>

                {/* CATEGORY 3: Architecture & Advanced Integrations */}
                <tr className="uk-compare-category-row">
                  <td colSpan="4" className="uk-compare-category-cell">
                    <div className="uk-compare-cat-title">
                      <div className="uk-compare-cat-left">
                        <span className="uk-compare-cat-icon">⚙️</span>
                        <span>Architecture &amp; Advanced Integrations</span>
                      </div>
                      <span className="uk-compare-cat-toggle">—</span>
                    </div>
                  </td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Booking / Appointment Funnel</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-addon">Optional Add-On</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-included">✓ Included</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Payment Gateway Integration</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-dash">—</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-addon">Optional Add-On</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-included">✓ Included</span></td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Frontend Framework</td>
                  <td className="uk-compare-cell-val">React 19</td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-purple-val">Next.js 15 &amp; React 19</span></td>
                  <td className="uk-compare-cell-val">Next.js 15 &amp; TypeScript</td>
                </tr>
                <tr className="uk-compare-row">
                  <td className="uk-compare-cell-label">Production Deployment</td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val uk-col-featured-bg"><span className="uk-cmp-check">✓</span></td>
                  <td className="uk-compare-cell-val"><span className="uk-cmp-check">✓</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

        {/* ── OPTIONAL ADD-ONS SECTION ── */}
        <div className="uk-addons-wrapper">
          <div className="uk-addons-header">
            <h3 className="uk-addons-title">Optional Add-Ons</h3>
            <p className="uk-addons-desc">
              Tailor any package with optional modular add-ons built to your exact business requirements.
            </p>
          </div>

          <div className="uk-addons-grid">
            <div className="uk-addon-card">
              <div className="uk-addon-icon-box uk-addon-logo-page">
                {/* Bespoke Webpage Layout Icon - Pure, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                  <rect x="22" y="16" width="56" height="68" rx="10" fill="#4F46E5"/>
                  <rect x="32" y="28" width="22" height="6" rx="3" fill="#FFFFFF"/>
                  <rect x="32" y="42" width="36" height="5" rx="2.5" fill="#C7D2FE"/>
                  <rect x="32" y="53" width="28" height="5" rx="2.5" fill="#C7D2FE"/>
                  <circle cx="62" cy="68" r="9" fill="#818CF8"/>
                  <path d="M62 65V71M59 68H65" stroke="white" strokeWidth="2.4" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <h4 className="uk-addon-name">Extra Page</h4>
                <p className="uk-addon-detail">Additional bespoke page with responsive design &amp; SEO.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.extraPage}</div>
            </div>

            <div className="uk-addon-card">
              <div className="uk-addon-icon-box uk-addon-logo-calendly">
                {/* Official Calendly Logo - Pure, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="50" fill="#006BFF"/>
                  <path d="M50 22C34.536 22 22 34.536 22 50C22 65.464 34.536 78 50 78C62.88 78 73.74 69.28 77.06 57.38H65.86C63.14 63.36 57.06 67.5 50 67.5C40.34 67.5 32.5 59.66 32.5 50C32.5 40.34 40.34 32.5 50 32.5C57.06 32.5 63.14 36.64 65.86 42.62H77.06C73.74 30.72 62.88 22 50 22Z" fill="white"/>
                  <circle cx="50" cy="50" r="7.5" fill="white"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <h4 className="uk-addon-name">Booking / Appointment System</h4>
                <p className="uk-addon-detail">Calendly/Cal.com live calendar booking with email notifications.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.booking}</div>
            </div>

            <div className="uk-addon-card">
              <div className="uk-addon-icon-box uk-addon-logo-stripe">
                {/* Official Stripe Logo - Pure Brand Mark, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 50 50" fill="none">
                  <path d="M29.5 20.5C29.5 18 27.2 16.5 23.5 16.5C18.8 16.5 14.6 18.2 11.2 20.5V12.1C15.1 10.3 19.5 9.3 24.1 9.3C33.6 9.3 40.1 13.9 40.1 21.8C40.1 34.1 23.2 32.3 23.2 37.6C23.2 40.5 25.9 42 29.5 42C34.7 42 39.5 40.1 43.3 37.5V45.9C38.8 48.1 33.7 49.3 28.4 49.3C18.9 49.3 12.4 44.8 12.4 36.8C12.4 24.3 29.5 26 29.5 20.5Z" fill="#635BFF"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <h4 className="uk-addon-name">Payment Integration</h4>
                <p className="uk-addon-detail">Secure Stripe, Apple Pay, Google Pay or PayPal gateway.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.payment}</div>
            </div>

            <div className="uk-addon-card">
              <div className="uk-addon-icon-box uk-addon-logo-google">
                {/* Official Google Workspace / Gmail Logo - Pure, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
                  <path d="M12 47V21.8L28.6 34.3L12 47Z" fill="#4285F4"/>
                  <path d="M52 47V21.8L35.4 34.3L52 47Z" fill="#34A853"/>
                  <path d="M12 21.8L22.5 29.7L32 36.8L41.5 29.7L52 21.8C50.2 20 47.7 19 45 19H19C16.3 19 13.8 20 12 21.8Z" fill="#EA4335"/>
                  <path d="M12 47C12 49.8 14.2 52 17 52H22V39.5L12 47Z" fill="#185ABC"/>
                  <path d="M52 47C52 49.8 49.8 52 47 52H42V39.5L52 47Z" fill="#0D652D"/>
                  <path d="M22 29.7V52H42V29.7L32 37.2L22 29.7Z" fill="#FBBC04"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <h4 className="uk-addon-name">Business Email Setup</h4>
                <p className="uk-addon-detail">Google Workspace or Microsoft 365 custom domain email.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.email}</div>
            </div>

            <div className="uk-addon-card">
              <div className="uk-addon-icon-box uk-addon-logo-cloudflare">
                {/* Official Cloudflare Logo - Pure, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                  <path d="M72.2 60.5C74.6 60.5 76.8 59.3 78.1 57.4C79.4 55.5 79.5 53.1 78.5 51C77.2 47.5 74.1 45 70.4 44.2C69.9 39.3 66.8 35.1 62.4 33C58 30.9 52.8 31.1 48.6 33.5C46.8 34.5 45.3 35.8 44 37.3C42.2 36.5 40.2 36 38.2 36C33.4 36 29.1 38.6 26.9 42.9C22.6 44.1 19.3 47.6 18.2 52C17.1 54.2 17.5 56.4 18.4 58.2C19.7 60.1 21.9 60.5 24 60.5H72.2Z" fill="#F38020"/>
                  <path d="M71 60.5C72.3 60.5 73.3 59.7 73.8 58.7C74.2 57.3 73.8 56.4 72.9 55.5C71.6 54.2 70.3 53.3 68.6 53.3C67.7 50.7 65.6 48.6 63 47.8C60.4 47 57.5 47.4 55.4 49.1C54.1 48.7 52.8 48.7 51.5 49.1C49.8 49.5 48.5 50.8 47.6 52.1C45.9 52.1 44.2 52.9 42.9 54.2C42.1 55.1 41.7 56.4 42.1 57.3C42.5 58.7 43.4 60.5 44.7 60.5H71Z" fill="#FAAD3F"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <h4 className="uk-addon-name">Domain + Hosting Setup</h4>
                <p className="uk-addon-detail">DNS configuration, SSL certificate, and cloud CDN linkage.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.domain}</div>
            </div>

            <div className="uk-addon-card highlighted">
              <div className="uk-addon-icon-box uk-addon-logo-maintenance highlighted">
                {/* Official Maintenance & Security Shield - Pure, No Background Box */}
                <svg width="28" height="28" viewBox="0 0 100 100" fill="none">
                  <path d="M50 14L20 27V48C20 68.5 33 86.5 50 92C67 86.5 80 68.5 80 48V27L50 14Z" fill="#673DE6"/>
                  <path d="M38 51L46 59L62 43" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="74" cy="24" r="8" fill="#10B981" stroke="white" strokeWidth="3"/>
                </svg>
              </div>
              <div className="uk-addon-info">
                <div className="uk-addon-badge-row">
                  <h4 className="uk-addon-name">Monthly Website Maintenance</h4>
                  <span className="uk-addon-popular-tag">Popular</span>
                </div>
                <p className="uk-addon-detail">Uptime monitoring, security patches, backups &amp; minor edits.</p>
              </div>
              <div className="uk-addon-price">{cur.addons.maintenance}<span>/mo</span></div>
            </div>
          </div>
        </div>

        {/* ── PAYMENT TERMS & POLICY CALLOUT ── */}
        <div className="uk-payment-terms-box">
          <div className="uk-terms-icon-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.3">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <div className="uk-terms-content">
            <h4 className="uk-terms-title">Professional Payment Terms &amp; Policy</h4>
            <p className="uk-terms-statement">
              <strong>50% deposit is required to start the project.</strong> The remaining 50% is due before final website handover and source code transfer.
            </p>
            <p className="uk-terms-substatement">
              Domain, hosting, premium plugins/apps, payment gateway charges, transaction fees, and other third-party service costs are charged separately where applicable.
            </p>
          </div>
        </div>

      </div>

      {/* ── QUICK INQUIRY MODAL & MONEY ANIMATION SUCCESS POPUP (MATCHES OFFER PAGE) ── */}
      {modalOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="hpp-modal-overlay"
          onClick={() => {
            setModalOpen(false);
            setSubmitted(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ukModalTitle"
        >
          {submitted ? (
            /* ── DEDICATED MONEY & DOLLAR ($) ANIMATION SUCCESS POPUP ── */
            <div className="hpp-modal-card hpp-success-popup-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="hpp-modal-close"
                onClick={() => {
                  setModalOpen(false);
                  setSubmitted(false);
                }}
                aria-label="Close modal dialog"
              >
                <FaTimes />
              </button>

              {/* ── CENTRAL 3D DOLLAR COIN & MONEY ANIMATION STAGE ── */}
              <div className="hpp-money-animation-stage">
                {/* Floating Dollar Bills, Flying Cash, Gold Coins, Money Bags & Sparkles */}
                <span className="hpp-money-particle hpp-m-bill-1" aria-hidden="true">💵</span>
                <span className="hpp-money-particle hpp-m-flying-1" aria-hidden="true">💸</span>
                <span className="hpp-money-particle hpp-m-coin-1" aria-hidden="true">🪙</span>
                <span className="hpp-money-particle hpp-m-dollar-1" aria-hidden="true">$</span>
                <span className="hpp-money-particle hpp-m-bag-1" aria-hidden="true">💰</span>
                <span className="hpp-money-particle hpp-m-sparkle-1" aria-hidden="true">✨</span>
                <span className="hpp-money-particle hpp-m-bill-2" aria-hidden="true">💵</span>
                <span className="hpp-money-particle hpp-m-coin-2" aria-hidden="true">🪙</span>
                <span className="hpp-money-particle hpp-m-dollar-2" aria-hidden="true">$</span>
                <span className="hpp-money-particle hpp-m-sparkle-2" aria-hidden="true">✨</span>

                {/* 3D Golden Dollar Coin Medallion with Sweeping Shine & Verified Tick */}
                <div className="hpp-gold-dollar-coin">
                  <div className="hpp-coin-rim">
                    <span className="hpp-coin-dollar-sign">$</span>
                  </div>
                  <div className="hpp-coin-shine-sweep" />
                  <div className="hpp-coin-verified-tick">✓</div>
                </div>
              </div>

              {/* Special Offer Status Pill */}
              <span className="hpp-money-offer-tag">💰 Special Offer Deal Locked In</span>

              <h2 className="hpp-success-popup-title">Submitted Successfully!</h2>
              <p className="hpp-success-popup-subtitle">
                Your discounted rate &amp; project scope have been confirmed.
              </p>

              <button
                type="button"
                className="hpp-success-done-btn"
                onClick={() => {
                  setModalOpen(false);
                  setSubmitted(false);
                }}
              >
                Done
              </button>
            </div>
          ) : (
            <div className="hpp-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="hpp-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal dialog"
              >
                <FaTimes />
              </button>

              <h3 id="ukModalTitle" className="hpp-modal-title">Get Started with Your Plan</h3>
              <p className="hpp-modal-sub">
                Lock in your discounted rate and schedule an architectural discovery session within 2 hours.
              </p>

              {selectedPlan && (
                <div className="hpp-modal-summary-box">
                  <div className="hpp-summary-left">
                    <div className="hpp-summary-plan">{selectedPlan.name}</div>
                    {selectedPlan.badge && (
                      <span className="hpp-summary-badge">{selectedPlan.badge}</span>
                    )}
                  </div>
                  <div className="hpp-summary-price">
                    {selectedPlan.price}
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="hpp-modal-form">
                <div className="hpp-form-group">
                  <label className="hpp-form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Chen"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="hpp-form-input"
                    autoFocus
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">Work / Corporate Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="hpp-form-input"
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">WhatsApp or Direct Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="+1 555-0199 or +91 98765-43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="hpp-form-input"
                  />
                </div>

                <div className="hpp-form-group">
                  <label className="hpp-form-label">Technical Scope &amp; Target Deliverables</label>
                  <textarea
                    rows="3"
                    placeholder="Specify what you need built, redesigned, or key features..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="hpp-form-textarea"
                  />
                </div>

                <div className="hpp-modal-actions">
                  <button type="submit" className="hpp-modal-submit-btn" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'Locking in Plan...' : 'Lock In Plan & Proceed →'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>,
        document.body
      )}
    </section>
  );
}
