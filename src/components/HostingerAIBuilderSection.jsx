import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HostingerAIBuilderSection.css';
import YouDirectAISection from './YouDirectAISection';
import HandsOnControlSection from './HandsOnControlSection';
import EssentialsToGoOnlineSection from './EssentialsToGoOnlineSection';
import SameAgentShowcaseSection from './SameAgentShowcaseSection';
import UKPricingPlansSection from './UKPricingPlansSection';
import MorePowerSection from './MorePowerSection';
import ImaginedItMakeItRealSection from './ImaginedItMakeItRealSection';
import fashionModelImg from '../assets/hostinger-fashion-model.jpg';
import sunglassesImg from '../assets/hostinger-pink-sunglasses.jpg';
import radiateModelImg from '../assets/hostinger-radiate-hero.jpg';

const MANUAL_DEV_PROMPTS = [
  "Handcrafting custom, clean-code websites tailored to your exact business goals.",
  "Manually engineering responsive React & Next.js architectures with 100% speed scores.",
  "Building bespoke e-commerce storefronts with manual pixel-perfect design and zero bloat."
];

export default function HostingerAIBuilderSection() {
  const [activeTool, setActiveTool] = useState('code');
  const [showcaseMode, setShowcaseMode] = useState('radiate'); // 'radiate' | 'store'
  const [activeColor, setActiveColor] = useState('#673de6');

  // Auto-typing animation state for manual developer typing
  const [promptIdx, setPromptIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = MANUAL_DEV_PROMPTS[promptIdx];
    let timeout;

    if (!isDeleting && typedText.length < fullText.length) {
      timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 38);
    } else if (!isDeleting && typedText.length === fullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 3200);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length - 1));
      }, 18);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setPromptIdx((prev) => (prev + 1) % MANUAL_DEV_PROMPTS.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, promptIdx]);

  return (
    <div className="h-white-page-wrapper">
      {/* ── ULTRA-PROFESSIONAL HERO SECTION ── */}
      <header className="h-hostinger-white-hero">
        <div className="h-hostinger-hero-container">
          <div className="h-hero-layout">

            {/* LEFT COLUMN: Clean Typography & Features */}
            <div className="h-hero-left-col">

              <div className="h-hero-eyebrow-badge">
                <span>Web</span>
              </div>

              <h1 className="h-hero-title">
                Custom Website Development
              </h1>

              <div className="h-hero-checklist">
                <div className="h-check-item">
                  <span className="h-check-svg h-arrow-badge">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                  <span className="h-check-text">
                    <strong>Bespoke manual UI/UX</strong> &amp; handcrafted React/Next.js code
                  </span>
                </div>
                <div className="h-check-item">
                  <span className="h-check-svg h-arrow-badge">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                  <span className="h-check-text">
                    <strong>Sub-second page speeds</strong> &amp; hand-optimized SEO architecture
                  </span>
                </div>
                <div className="h-check-item">
                  <span className="h-check-svg h-arrow-badge">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                  <span className="h-check-text">
                    <strong>100% custom-coded</strong> with zero templates &amp; zero bloat
                  </span>
                </div>
              </div>

              {/* Mobile Media Screen Paragraph Format */}
              <p className="h-hero-paragraph-mobile">
                Bespoke manual UI/UX design &amp; handcrafted React/Next.js code engineered with sub-second page speeds, enterprise SEO architecture, and 100% custom-coded manual precision.
              </p>

              <div className="h-hero-cta-wrap">
                <a
                  href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Project%20Inquiry:%20Full-Stack%20Digital%20Architecture"
                  className="h-hero-view-plans-btn"
                >
                  <span>Start Building</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>

              {/* Enhanced Client Trust Builder Format */}
              <div className="h-client-trust-wrapper">
                {/* Guarantee & Security Badges Row */}
                <div className="h-trust-meta-row">
                  <div className="h-hero-guarantee">
                    <span className="h-guarantee-icon-box">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00b377" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </span>
                    <span className="h-guarantee-text">
                      <strong>100% Code Quality</strong> & Delivery Guarantee
                    </span>
                  </div>

                  <div className="h-trust-divider"></div>

                  <div className="h-trust-security-badge">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <span>Enterprise SSL & CI/CD Security</span>
                  </div>
                </div>

                {/* Social Proof & Rating Card - Links to Trust Page */}
                <Link to="/trust" className="h-trust-social-proof-card" title="View Client Trust & Verified Reviews">
                  <div className="h-trust-avatars-group">
                    <span className="h-avatar-letter h-avatar-blue" title="Alex M.">A</span>
                    <span className="h-avatar-letter h-avatar-red" title="Sarah K.">S</span>
                    <span className="h-avatar-letter h-avatar-amber" title="Michael T.">M</span>
                    <span className="h-avatar-letter h-avatar-green" title="Rahul P.">R</span>
                    <span className="h-avatar-count">+100</span>
                  </div>

                  <div className="h-trust-rating-col">
                    <div className="h-trustpilot-stars">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span key={s} className="h-star-box">★</span>
                      ))}
                      <span className="h-rating-score">5.0 / 5.0</span>
                    </div>
                    <div className="h-trust-rating-text">
                      Rated <strong>Exceptional</strong> by <span>Global Clients</span> (100+ Projects)
                    </div>
                  </div>

                  <span className="h-trust-card-arrow" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Dual-Feature Showcase */}
            <div className="h-hero-right-col">
              <div className="h-builder-showcase-stage">

                {/* Mode Selector Tabs (Top) */}
                <div className="h-showcase-mode-tabs">
                  <button
                    type="button"
                    className={`h-mode-tab-btn ${showcaseMode === 'radiate' ? 'active' : ''}`}
                    onClick={() => setShowcaseMode('radiate')}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                    </svg>
                    <span>Custom Web Engineering</span>
                  </button>

                  <button
                    type="button"
                    className={`h-mode-tab-btn ${showcaseMode === 'store' ? 'active' : ''}`}
                    onClick={() => setShowcaseMode('store')}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    <span>Bespoke Storefronts</span>
                  </button>
                </div>

                {/* Electric Lime Geometric Backdrop Accent */}
                <div className="h-neon-lime-backdrop"></div>

                {/* ── FEATURE 1: RADIATE WEB STUDIO ── */}
                {showcaseMode === 'radiate' ? (
                  <div className="h-radiate-showcase-container">
                    {/* Browser Card */}
                    <div className="h-showcase-browser-card h-radiate-browser-card">
                      {/* Top Nav Bar */}
                      <div className="h-browser-top-bar h-radiate-top-bar">
                        <div className="h-radiate-logo">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="#673de6">
                            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                          </svg>
                        </div>

                        <div className="h-browser-links h-radiate-links">
                          <span>SOLUTIONS</span>
                          <span>PORTFOLIO</span>
                          <span>CONTACT</span>
                        </div>

                        <div className="h-browser-actions">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                          </svg>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                          </svg>
                        </div>
                      </div>

                      {/* Hero Canvas with Professional Editorial Visual */}
                      <div className="h-browser-canvas h-radiate-canvas">
                        <img
                          src={radiateModelImg}
                          alt="Professional Architecture Showcase"
                          className="h-canvas-bg-img h-radiate-model-img"
                        />

                        {/* Handcrafted Code & UI Floating Badge */}
                        <div className="h-ai-writer-badge">
                          <span className="h-ai-writer-icon">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="16 18 22 12 16 6"></polyline>
                              <polyline points="8 6 2 12 8 18"></polyline>
                            </svg>
                          </span>
                          <span>Handcrafted Code &amp; UI</span>
                        </div>

                        {/* Radiate Glass Editable Focus Box */}
                        <div className="h-radiate-editable-box">
                          <div className="h-box-handle h-handle-left"></div>
                          <span className="h-radiate-text">Radiate</span>
                          <div className="h-box-handle h-handle-right"></div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom-Left Floating Manual Typing Developer Console */}
                    <div className="h-floating-prompt-card">
                      <p className="h-prompt-query-text">
                        {typedText}
                        <span className="h-prompt-cursor"></span>
                      </p>

                      <div className="h-prompt-action-toolbar">
                        <div className="h-prompt-tools-group">
                          {/* Code Syntax Tool */}
                          <button type="button" className="h-prompt-tool-btn active-sparkle" title="Custom React Code">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="16 18 22 12 16 6"></polyline>
                              <polyline points="8 6 2 12 8 18"></polyline>
                            </svg>
                          </button>

                          {/* Image Upload Icon */}
                          <button type="button" className="h-prompt-tool-btn" title="Add Image Asset">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                              <circle cx="8.5" cy="8.5" r="1.5"></circle>
                              <polyline points="21 15 16 10 5 21"></polyline>
                            </svg>
                          </button>

                          {/* Terminal / Live Build Command */}
                          <button type="button" className="h-prompt-tool-btn" title="Terminal Execution">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="4 17 10 11 4 5"></polyline>
                              <line x1="12" y1="19" x2="20" y2="19"></line>
                            </svg>
                          </button>
                        </div>

                        {/* Violet Deploy Action Arrow */}
                        <button type="button" className="h-prompt-submit-btn" title="Deploy Handcrafted Build">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Bottom-Right Floating Color & Font Styler Widget */}
                    <div className="h-floating-color-widget">
                      <button type="button" className="h-widget-palette-btn" title="Change Color Theme">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                        </svg>
                      </button>

                      <div className="h-swatch-list">
                        <span
                          className={`h-swatch-circle ${activeColor === '#e0e7ff' ? 'selected' : ''}`}
                          style={{ background: '#e0e7ff' }}
                          onClick={() => setActiveColor('#e0e7ff')}
                        ></span>
                        <span
                          className={`h-swatch-circle ${activeColor === '#ffffff' ? 'selected' : ''}`}
                          style={{ background: '#ffffff', border: '1px solid #cbd5e1' }}
                          onClick={() => setActiveColor('#ffffff')}
                        ></span>
                        <span
                          className={`h-swatch-circle ${activeColor === '#673de6' ? 'selected' : ''}`}
                          style={{ background: '#673de6' }}
                          onClick={() => setActiveColor('#673de6')}
                        ></span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── FEATURE 2: E-COMMERCE STORE BUILDER ── */
                  <div className="h-store-showcase-container">
                    {/* Vertical Floating Tool Palette (Left side of browser card) */}
                    <div className="h-floating-tool-palette">
                      <button
                        type="button"
                        className={`h-tool-btn ${activeTool === 'add' ? 'active' : ''}`}
                        onClick={() => setActiveTool('add')}
                        title="Add Modular Components"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"></circle>
                          <line x1="12" y1="8" x2="12" y2="16"></line>
                          <line x1="8" y1="12" x2="16" y2="12"></line>
                        </svg>
                      </button>

                      <button
                        type="button"
                        className={`h-tool-btn ${activeTool === 'pages' ? 'active' : ''}`}
                        onClick={() => setActiveTool('pages')}
                        title="Dynamic Routing & Navigation"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                          <polyline points="2 17 12 22 22 17"></polyline>
                          <polyline points="2 12 12 17 22 12"></polyline>
                        </svg>
                      </button>

                      {/* Active AI Magic Sparkle Tool with Hover Cursor */}
                      <div className="h-tool-ai-wrapper">
                        <button
                          type="button"
                          className={`h-tool-btn h-tool-ai ${activeTool === 'ai' ? 'active' : ''}`}
                          onClick={() => setActiveTool('ai')}
                          title="Autonomous AI Engineer"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                          </svg>
                        </button>
                        <div className="h-pointer-cursor">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="#2e1065">
                            <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`h-tool-btn ${activeTool === 'styles' ? 'active' : ''}`}
                        onClick={() => setActiveTool('styles')}
                        title="Design System & Global Tokens"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 20h16M14 4L7 18M10 18l7-14M16.5 13.5h-9" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        className={`h-tool-btn ${activeTool === 'store' ? 'active' : ''}`}
                        onClick={() => setActiveTool('store')}
                        title="E-Commerce Logic & Checkout"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="21" r="1"></circle>
                          <circle cx="20" cy="21" r="1"></circle>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                      </button>

                      <button
                        type="button"
                        className="h-tool-btn h-tool-more"
                        title="API & Cloud Integrations"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="5" cy="12" r="2"></circle>
                          <circle cx="12" cy="12" r="2"></circle>
                          <circle cx="19" cy="12" r="2"></circle>
                        </svg>
                      </button>
                    </div>

                    {/* Main Website Showcase Browser Card */}
                    <div className="h-showcase-browser-card">
                      {/* Top Nav Bar */}
                      <div className="h-browser-top-bar">
                        <div className="h-brand-logo-icon">
                          <svg width="22" height="18" viewBox="0 0 24 18" fill="none">
                            <path d="M0 4L9 0L24 6L15 10L0 4Z" fill="#1e293b" />
                            <path d="M0 12L9 8L24 14L15 18L0 12Z" fill="#1e293b" />
                          </svg>
                        </div>

                        <div className="h-browser-links">
                          <span>COLLECTION</span>
                          <span>EDITORIAL</span>
                          <span>STORE</span>
                        </div>

                        <div className="h-browser-actions">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                          </svg>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                          </svg>
                        </div>
                      </div>

                      {/* Browser Hero Canvas */}
                      <div className="h-browser-canvas">
                        <img
                          src={fashionModelImg}
                          alt="Luxury Editorial Showcase"
                          className="h-canvas-bg-img"
                        />

                        {/* Canvas Floating Headline */}
                        <div className="h-canvas-copy-overlay">
                          <h2 className="h-canvas-heading">
                            Your new<br />look
                          </h2>
                          <span className="h-canvas-shop-link">
                            Explore collection →
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Overlapping Floating Product Card (Bottom-Right) */}
                    <div className="h-floating-product-card">
                      <div className="h-prod-img-holder">
                        <img
                          src={sunglassesImg}
                          alt="Rose Aura Sunglasses"
                          className="h-prod-img"
                        />
                      </div>

                      <div className="h-prod-info-row">
                        <span className="h-prod-name">ROSE AURA</span>
                        <span className="h-prod-price">$50.00</span>
                      </div>

                      <button type="button" className="h-prod-buy-btn">
                        PURCHASE
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </header>

      {/* ── YOU DIRECT. AI BUILDS IT LIVE. (WEBNOVAS STUDIO FORMAT) ── */}
      <YouDirectAISection />

      {/* ── WANT MORE HANDS-ON CONTROL? ── */}
      <HandsOnControlSection />

      {/* ── SET UP THE ESSENTIALS TO GO ONLINE SECTION ── */}
      <EssentialsToGoOnlineSection />

      {/* ── SAME AGENT. MORE WAYS TO GROW YOUR BUSINESS. ── */}
      <SameAgentShowcaseSection />

      {/* ── CHOOSE THE PLAN THAT MATCHES WHAT YOU NEED (3-PLAN STICKY PRICING TABLE) ── */}
      <UKPricingPlansSection
        title="Choose the plan that matches what you need"
        subtitle="Transparent packages with full-stack React architecture, sub-second speeds, and 100% code ownership."
      />

      {/* ── MORE POWER WHEN YOU NEED IT ── */}
      <MorePowerSection />

      {/* ── IMAGINED IT. NOW MAKE IT REAL. ── */}
      <ImaginedItMakeItRealSection />
    </div>
  );
}
