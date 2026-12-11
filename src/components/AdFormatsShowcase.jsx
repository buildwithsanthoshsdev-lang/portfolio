import React from 'react';
import './AdFormatsShowcase.css';

export default function AdFormatsShowcase() {
  return (
    <section className="ad-formats-section reveal">
      <div className="ad-formats-container">

        {/* Section Header */}
        <div className="ad-formats-header">
          <h2 className="ad-formats-title">Instagram, YouTube &amp; Facebook Ultra-Fast Engines<span className="hm-dot">.</span></h2>
          <p className="ad-formats-sub">
            Deploy precision-targeted growth engines across top social networks with automated audience telemetry, high-converting pipelines, and real-time ROI tracking.
          </p>
        </div>

        {/* 3 Logo Cards Grid */}
        <div className="ad-formats-grid">

          {/* 1. Instagram Engine Card */}
          <div className="ad-platform-card insta-platform-card">
            <div className="platform-logo-box insta-logo-bg">
              <i className="fa-brands fa-instagram platform-icon"></i>
            </div>
            
            <div className="platform-card-body">
              <div className="platform-header-row">
                <h3>Instagram Ultra-Fast Engine</h3>
                <span className="platform-pill insta-pill">REELS &amp; STORIES</span>
              </div>
              <p className="platform-desc">
                High-converting mobile visual funnels, Reels sponsorships, and interactive story engine pipelines targeting ready-to-buy audiences.
              </p>
              
              <ul className="platform-metrics-list">
                <li><i className="fa-solid fa-circle-check"></i> +5.2x Avg ROAS Acceleration</li>
                <li><i className="fa-solid fa-circle-check"></i> High-Intent Mobile Audiences</li>
              </ul>

              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="platform-cta-btn insta-btn">
                Launch Instagram Ultra-Fast Engine <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* 2. YouTube Engine Card */}
          <div className="ad-platform-card yt-platform-card">
            <a href="https://www.youtube.com/@BuiltBywebnovas" target="_blank" rel="noopener noreferrer" className="platform-logo-box yt-logo-bg" title="Watch BuiltBywebnovas on YouTube" style={{ textDecoration: 'none' }}>
              <i className="fa-brands fa-youtube platform-icon"></i>
            </a>

            <div className="platform-card-body">
              <div className="platform-header-row">
                <h3>YouTube Ultra-Fast Engine</h3>
                <span className="platform-pill yt-pill">IN-STREAM VIDEO</span>
              </div>
              <p className="platform-desc">
                Precision video stream engines, high-speed streaming pipelines, and search video engines capturing audience attention at scale.
              </p>

              <ul className="platform-metrics-list">
                <li><i className="fa-solid fa-circle-check"></i> +4.8x Conversion Velocity</li>
                <li><i className="fa-solid fa-circle-check"></i> Full HD Telemetry Tracking</li>
              </ul>

              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="platform-cta-btn yt-btn">
                Launch YouTube Ultra-Fast Engine <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* 3. Facebook Engine Card */}
          <div className="ad-platform-card fb-platform-card">
            <div className="platform-logo-box fb-logo-bg">
              <i className="fa-brands fa-facebook platform-icon"></i>
            </div>

            <div className="platform-card-body">
              <div className="platform-header-row">
                <h3>Facebook Ultra-Fast Engine</h3>
                <span className="platform-pill fb-pill">DYNAMIC FEEDS</span>
              </div>
              <p className="platform-desc">
                AI-driven custom lookalike targeting, instant dynamic feed creatives, and multi-stage retargeting lead pipelines.
              </p>

              <ul className="platform-metrics-list">
                <li><i className="fa-solid fa-circle-check"></i> +3.9x Customer Acquisition</li>
                <li><i className="fa-solid fa-circle-check"></i> Closed-Loop CRM Sync</li>
              </ul>

              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="platform-cta-btn fb-btn">
                Launch Facebook Ultra-Fast Engine <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
