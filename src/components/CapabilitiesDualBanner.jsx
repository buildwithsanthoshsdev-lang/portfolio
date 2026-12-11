import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import './CapabilitiesDualBanner.css';

export default function CapabilitiesDualBanner() {
  return (
    <section className="exact-coursera-dual-section">
      <div className="exact-coursera-dual-grid">

        {/* ═════════════════════════════════════════════════════════════════
            BANNER 1: Magenta / Fuchsia (Full-Stack & Cloud Architecture)
            ═════════════════════════════════════════════════════════════════ */}
        <div className="exact-banner-box banner-fuchsia-magenta">

          {/* Decorative Pink Waves & Sparkles */}
          <div className="exact-wave wave-fuchsia-top"></div>
          <div className="exact-wave wave-fuchsia-bottom"></div>
          <span className="exact-sparkle sp-1">✦</span>
          <span className="exact-sparkle sp-2">★</span>

          {/* Left Text Column */}
          <div className="exact-banner-left">
            <div className="exact-brand-row">
              <span className="exact-logo-brand">engineering</span>
              <span className="exact-badge-plus">PLUS</span>
            </div>

            <h3 className="exact-banner-title">
              Break down architectural barriers with scalable cloud systems
            </h3>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Full-Stack%20Architecture%20Inquiry"
              className="exact-white-btn"
            >
              <span>Explore Architecture</span>
              <FaArrowRight className="exact-btn-arrow" />
            </a>
          </div>

          {/* Right 3D Visual Mockup */}
          <div className="exact-banner-right">

            {/* Back White Browser Window with Verified Dev Tech Stack */}
            <div className="exact-browser-window">
              <div className="exact-window-dots">
                <span className="d-dot d-red"></span>
                <span className="d-dot d-yellow"></span>
                <span className="d-dot d-green"></span>
              </div>
              <div className="exact-logos-grid">
                <div className="exact-logo-cell ms-cell" title="React 19">
                  <i className="devicon-react-original colored" style={{ fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell" title="Next.js 15">
                  <i className="devicon-nextjs-original" style={{ color: '#000', fontSize: '13px' }}></i>
                </div>
                <div className="exact-logo-cell" title="Node.js">
                  <i className="devicon-nodejs-plain colored" style={{ fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell" title="MongoDB">
                  <i className="devicon-mongodb-plain colored" style={{ fontSize: '13px' }}></i>
                </div>
                <div className="exact-logo-cell stanford-cell" title="AWS Cloud">
                  <span className="stanford-logo-text">AWS Cloud | Architecture</span>
                </div>
              </div>
            </div>

            {/* Front Tilted Blue Card with Metric SLA */}
            <div className="exact-tilted-card card-blue-tilt">
              <div className="exact-tilted-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="exact-tilted-core">
                <span className="exact-strikethrough">&lt;100ms SLA</span>
                <span className="exact-big-number">99.9%</span>
                <span className="exact-unit-label">/uptime</span>
              </div>
              <div className="exact-cursor-arrow">▲</div>
            </div>

            {/* Floating Yellow Speech Bubble */}
            <div className="exact-yellow-bubble">
              <span className="b-line1">Effectively</span>
              <span className="b-line2">Sub-80ms</span>
              <div className="bubble-speed-lines">
                <span></span><span></span><span></span>
              </div>
            </div>

          </div>

        </div>

        {/* ═════════════════════════════════════════════════════════════════
            BANNER 2: Midnight Navy Blue (Microservices & Client ROI)
            ═════════════════════════════════════════════════════════════════ */}
        <div className="exact-banner-box banner-navy-blue">

          {/* Decorative Sky Blue Waves */}
          <div className="exact-wave wave-navy-top"></div>
          <div className="exact-wave wave-navy-bottom"></div>

          {/* Left Text Column */}
          <div className="exact-banner-left">
            <div className="exact-brand-row">
              <span className="exact-logo-brand">consulting</span>
              <span className="exact-teams-label">for enterprise</span>
            </div>

            <h3 className="exact-banner-title">
              Start with high-converting AI &amp; CRM systems for growing teams
            </h3>

            <a
              href="mailto:buildwithsanthosh.s.dev@gmail.com?subject=Enterprise%20Team%20Consultation"
              className="exact-white-btn"
            >
              <span>Schedule Consultation</span>
              <FaArrowRight className="exact-btn-arrow" />
            </a>
          </div>

          {/* Right 3D Visual Mockup */}
          <div className="exact-banner-right">

            {/* Back White Browser Window with AI & Automation Tech Stack */}
            <div className="exact-browser-window">
              <div className="exact-window-dots">
                <span className="d-dot d-red"></span>
                <span className="d-dot d-yellow"></span>
                <span className="d-dot d-green"></span>
              </div>
              <div className="exact-logos-grid">
                <div className="exact-logo-cell" title="OpenAI API">
                  <i className="fa-solid fa-brain" style={{ color: '#10a37f', fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell" title="Python">
                  <i className="devicon-python-plain colored" style={{ fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell" title="FastAPI">
                  <i className="devicon-fastapi-plain colored" style={{ fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell" title="PostgreSQL">
                  <i className="devicon-postgresql-plain colored" style={{ fontSize: '14px' }}></i>
                </div>
                <div className="exact-logo-cell stanford-cell" title="AI Workflows">
                  <span className="stanford-logo-text">Autonomous AI | LangGraph</span>
                </div>
              </div>
            </div>

            {/* Front Tilted Magenta Card (3.5x ROI format) */}
            <div className="exact-tilted-card card-magenta-tilt">
              <div className="exact-tilted-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="exact-tilted-core">
                <span className="exact-big-number val-30">3.5x</span>
                <span className="exact-unit-label label-off">ROI</span>
              </div>
              <div className="exact-cursor-arrow arrow-white">▲</div>
            </div>

            {/* Floating White License Tag */}
            <div className="exact-white-pill">
              <span>*JWT Secure &amp; Scalable</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
