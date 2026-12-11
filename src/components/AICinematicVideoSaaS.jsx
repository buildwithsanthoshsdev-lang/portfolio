import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AICinematicVideoSaaS.css';

export default function AICinematicVideoSaaS() {
  const [activePlan, setActivePlan] = useState('2026'); // '2026' or '2027'

  return (
    <section className="coursera-offer-section reveal" id="ai-video-saas">
      <div className="coursera-offer-container">

        {/* Left Side: Exact Image 2 3D Overlapping Card Mockup */}
        <div className="coursera-visual-wrapper">
          <div className="coursera-card-stack">

            {/* Background White Card with Browser Dots & Partner Badges */}
            <div className="bg-white-browser-card">
              <div className="browser-dots-row">
                <span className="b-dot dot-r"></span>
                <span className="b-dot dot-y"></span>
                <span className="b-dot dot-g"></span>
              </div>

              <div className="browser-logos-grid">
                {/* Logo Box 1 */}
                <div className="brand-logo-box">
                  <span className="brand-placeholder-empty"></span>
                </div>

                {/* Logo Box 2: Google */}
                <div className="brand-logo-box">
                  <svg className="brand-google-svg" viewBox="0 0 24 24" width="34" height="34">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.4 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.97 0 12s.45 3.84 1.24 5.42l4.04-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.6 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                </div>

                {/* Logo Box 3 */}
                <div className="brand-logo-box">
                  <span className="brand-placeholder-empty"></span>
                </div>

                {/* Logo Box 4: IBM */}
                <div className="brand-logo-box">
                  <span className="brand-ibm-text">IBM</span>
                </div>

                {/* Logo Box 5: Stanford Online */}
                <div className="brand-logo-box wide-span">
                  <span className="brand-stanford-text">
                    <strong>Stanford</strong> ONLINE
                  </span>
                </div>
              </div>
            </div>

            {/* Foreground Floating Hot-Pink 3D Pricing Card (Exact Image 2 Style) */}
            <div className="floating-pink-offer-card">
              <div className="pink-card-dots">
                <span></span><span></span><span></span>
              </div>

              {activePlan === '2026' ? (
                <div className="pink-card-price-body">
                  <span className="strikethrough-old-price">₹13,999</span>
                  <div className="main-offer-price-row">
                    <span className="price-currency">₹</span>
                    <span className="price-big-number">7,499</span>
                  </div>
                  <span className="price-duration-label">/year</span>
                </div>
              ) : (
                <div className="pink-card-price-body">
                  <span className="strikethrough-old-price">2027 ROADMAP</span>
                  <div className="main-offer-price-row">
                    <span className="price-big-number" style={{ fontSize: '32px' }}>NEXT-GEN</span>
                  </div>
                  <span className="price-duration-label">8K AI Director</span>
                </div>
              )}

              {/* Black Mouse Cursor Pointer */}
              <div className="pink-card-cursor">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="#000000">
                  <path d="M4 0l16 12.279-6.951 1.17 4.325 8.817-3.596 1.734-4.35-8.879-5.428 5.428z" stroke="#ffffff" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Floating Yellow Badge with Sparkles */}
            <div className="floating-yellow-badge">
              <div className="yellow-sparkle-rays">
                <span>\</span><span>|</span><span>/</span>
              </div>
              <div className="yellow-badge-text">
                <span className="yellow-sub-tag">Effectively</span>
                <strong className="yellow-main-val">₹625/month</strong>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Clean Content & Action (AI Cinematic Marketing Video SaaS) */}
        <div className="coursera-content-col">
          <div className="offer-tag-pill-row">
            <button
              className={`pill-toggle-btn ${activePlan === '2026' ? 'active' : ''}`}
              onClick={() => setActivePlan('2026')}
            >
              <i className="fa-solid fa-gift"></i> 2026 Special Offer
            </button>
            <button
              className={`pill-toggle-btn ${activePlan === '2027' ? 'active' : ''}`}
              onClick={() => setActivePlan('2027')}
            >
              <i className="fa-solid fa-rocket"></i> 2027 Launch Preview
            </button>
          </div>

          <h2 className="coursera-offer-title">
            AI Cinematic <span className="highlight-text">Marketing Video SaaS</span>
          </h2>

          <p className="coursera-offer-desc">
            Transform text prompts into high-converting 4K cinematic commercial videos in seconds. Engineered for brands, digital agencies, and creator scale with automated voiceover, dynamic captions, and instant social ad export.
          </p>

          {/* Simple Clean Bullet Points */}
          <div className="coursera-features-simple-list">
            <div className="cf-simple-item">
              <i className="fa-solid fa-circle-check cf-check-icon"></i>
              <span><strong>4K Cinematic Video Ultra-Fast Engines:</strong> Instant 16:9, 9:16 Reels/Shorts &amp; 1:1 format generation.</span>
            </div>
            <div className="cf-simple-item">
              <i className="fa-solid fa-circle-check cf-check-icon"></i>
              <span><strong>Photorealistic AI Avatars &amp; Voice:</strong> 150+ digital actors with realistic lip-sync.</span>
            </div>
            <div className="cf-simple-item">
              <i className="fa-solid fa-circle-check cf-check-icon"></i>
              <span><strong>2026 Founder Price Lock:</strong> 50% discount included with unlimited cloud rendering.</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="coursera-cta-buttons-row">
            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Claim%202026%20AI%20Cinematic%20Video%20SaaS%20Offer&body=Hi%20Santhosh,%20I%20want%20to%20claim%20the%202026%20Special%20Offer%20(₹7,499/year)%20for%20the%20AI%20Cinematic%20Marketing%20Video%20SaaS."
              className="coursera-claim-btn"
            >
              <span>Claim 2026 Offer (₹7,499/yr)</span>
              <i className="fa-solid fa-arrow-right"></i>
            </a>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=2027%20Launch%20VIP%20Waitlist&body=Hi%20Santhosh,%20Please%20reserve%20my%20VIP%20spot%20for%20the%202027%20Launch."
              className="coursera-waitlist-btn"
            >
              <span>2027 Launch VIP</span>
            </a>
          </div>

          <div className="coursera-note-guarantee">
            <i className="fa-solid fa-shield-halved"></i> 100% Commercial License • Instant Setup • 24/7 Enterprise Support
          </div>
        </div>

      </div>
    </section>
  );
}
