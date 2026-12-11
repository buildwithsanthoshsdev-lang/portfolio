import React from 'react';
import { Link } from 'react-router-dom';
import AIPetalsLogo from './AIPetalsLogo';
import './PlansAndPricesBentoSection.css';

export default function PlansAndPricesBentoSection() {
  return (
    <section className="pb-section-wrapper reveal" aria-label="Plans and Solutions and AI Architecture Showcase">
      <div className="pb-container">
        <div className="pb-bento-grid">

          {/* ── LEFT COLUMN: ULTRA HD VIBRANT PURPLE HERO CARD ── */}
          <div className="pb-featured-card">
            {/* Diagonal Glossy Sheen Overlay */}
            <div className="pb-shine-overlay" aria-hidden="true" />
            <div className="pb-radial-glow" aria-hidden="true" />

            <div className="pb-featured-top">
              <span className="pb-pill-translucent">
                <AIPetalsLogo size={17} style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.25))' }} />
                <span className="desktop-only-inline">FULL-STACK &amp; AI ARCHITECTURE</span>
                <span className="mobile-only-inline">AI ARCHITECTURE</span>
              </span>
            </div>

            <div className="pb-featured-body">
              <h2 className="pb-featured-title">
                Plans &amp; Custom Solutions
              </h2>
              <p className="pb-featured-desc">
                Explore custom engineering packages loaded with full-stack capabilities, cloud microservices, and autonomous AI integrations engineered for scalable business growth.
              </p>
              <div className="pb-featured-action">
                <Link to="/solutions" className="pb-btn-white">
                  <span>Explore all solutions</span>
                  <svg className="pb-btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: ULTRA HD TWO STACKED MINIMAL CARDS ── */}
          <div className="pb-right-column">

            {/* Top Right Card: AI Systems & Architecture */}
            <Link
              to="/ai-builder"
              className="pb-sub-card"
              aria-label="Explore AI Systems and Architecture"
            >
              <div className="pb-card-top-row">
                <span className="pb-pill-purple">
                  <span className="pb-pill-sparkle">✦</span>
                  AI Systems
                </span>
                <div className="pb-arrow-wrap" aria-hidden="true">
                  <svg
                    className="pb-arrow-svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              <div className="pb-card-bottom-text">
                <h3 className="pb-sub-title">AI Systems &amp; Architecture</h3>
                <p className="pb-sub-desc">
                  Explore autonomous AI workflows, vector search pipelines, and modern agent systems engineered for production scale.
                </p>
              </div>
            </Link>

            {/* Bottom Right Card: Featured Case Studies */}
            <Link
              to="/project"
              className="pb-sub-card"
              aria-label="Explore Featured Projects and Case Studies"
            >
              <div className="pb-card-top-row">
                <span className="pb-pill-purple">
                  <span className="pb-pill-sparkle">★</span>
                  Featured Work
                </span>
                <div className="pb-arrow-wrap" aria-hidden="true">
                  <svg
                    className="pb-arrow-svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              <div className="pb-card-bottom-text">
                <h3 className="pb-sub-title">Featured Case Studies</h3>
                <p className="pb-sub-desc">
                  Explore high-performance full-stack web platforms, REST/GraphQL APIs, and AI workflow pipelines running in production.
                </p>
              </div>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}

