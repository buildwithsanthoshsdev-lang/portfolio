import React, { useState } from 'react';
import './ImaginedItMakeItRealSection.css';

export default function ImaginedItMakeItRealSection() {
  const [promptText, setPromptText] = useState('Create a website for my business');

  return (
    <section className="iimr-section-wrapper" aria-label="Imagined it. Now make it real.">
      <div className="iimr-container">

        {/* Subtle Geometric Diagonal Panel Accent in Background */}
        <div className="iimr-geometric-backdrop" aria-hidden="true" />

        <div className="iimr-layout-grid">

          {/* ── LEFT COLUMN: TYPOGRAPHY, GUARANTEE & GET STARTED CTA ── */}
          <div className="iimr-left-col">
            <h2 className="iimr-headline">
              Imagined it. Now make it real.
            </h2>

            <p className="iimr-subtext">
              30-day money-back guarantee. We migrate your existing site for free.
            </p>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Project%20Inquiry:%20Get%20Started%20With%20Website%20Build"
              className="iimr-get-started-btn"
            >
              Get started
            </a>
          </div>

          {/* ── RIGHT COLUMN: INTERACTIVE SHOWCASE BROWSER & FLOATING BADGES ── */}
          <div className="iimr-right-col">
            <div className="iimr-stage-area">

              {/* Top-Left Floating Domain Badge "yourbusiness.online" */}
              <div className="iimr-domain-pill-badge">
                <div className="iimr-domain-icon-box">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <span className="iimr-domain-name">
                  yourbusiness.<strong>online</strong>
                </span>
              </div>

              {/* Main Website Canvas Mockup (FAB • RICK) */}
              <div className="iimr-browser-mockup">

                {/* Mockup Internal Navigation Bar */}
                <div className="iimr-mockup-navbar">
                  <div className="iimr-mockup-nav-left">
                    <span>home</span>
                    <span>catalog</span>
                    <span>about us</span>
                  </div>

                  <div className="iimr-mockup-brand">
                    FAB • RICK
                  </div>

                  <div className="iimr-mockup-nav-right">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>login</span>
                    <span>cart</span>
                  </div>
                </div>

                {/* Mockup Canvas Visual Body */}
                <div className="iimr-mockup-canvas">
                  <img
                    src="/logo.png"
                    alt="Santhosh Profile Portfolio"
                    className="iimr-mockup-hero-photo"
                  />

                  <div className="iimr-mockup-overlay-content">
                    <h3 className="iimr-standout-title">
                      STAND OUT
                    </h3>

                    <button type="button" className="iimr-explore-pill-btn">
                      <span>explore now</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </button>
                  </div>

                  {/* Bottom Carousel Indicator Dots */}
                  <div className="iimr-carousel-dots">
                    <span className="iimr-dot-dash" />
                    <span className="iimr-dot-circle" />
                    <span className="iimr-dot-circle" />
                  </div>
                </div>

              </div>

              {/* Bottom-Right Floating AI Prompt Bar */}
              <div className="iimr-floating-prompt-bar">
                <span className="iimr-prompt-text">
                  {promptText}
                </span>
                <button
                  type="button"
                  className="iimr-prompt-arrow-btn"
                  title="Generate Website"
                  onClick={() => setPromptText('Launching custom website...')}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#673de6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
