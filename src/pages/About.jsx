import React, { useState } from 'react';
import WebnovasReveal from '../components/WebnovasReveal';
import ExecutivePillarsShowcase from '../components/ExecutivePillarsShowcase';
import CapabilitiesDualBanner from '../components/CapabilitiesDualBanner';
import CourseraCareersShowcase from '../components/CourseraCareersShowcase';
import '../styles/About.css';
import '../styles/Home.css';

export default function About() {
  const [activeModal, setActiveModal] = useState(null); // 'skill' | 'pro' | null

  return (
    <main>
      {/* Google AI / Coursera Style Showcase Banner Header */}
      <section className="coursera-hero-banner-section reveal">
        {/* Background Colorful 8-Dot Ring Logo Watermark Graphic */}
        <div className="coursera-hero-bg-artwork" aria-hidden="true">
          <svg width="650" height="450" viewBox="0 0 650 450" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="ring-dot-blur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <radialGradient id="ring-center-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(450 225) rotate(90) scale(220)">
                <stop stopColor="#3b82f6" stopOpacity="0.08" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient center backlight */}
            <circle cx="450" cy="225" r="220" fill="url(#ring-center-glow)" />

            {/* 8-Dot Colorful Ring Logo (Moved Right) */}
            <g filter="url(#ring-dot-blur)" opacity="0.88">
              {/* 1. Top (Blue) */}
              <circle cx="450" cy="95" r="42" fill="#2563eb" />
              {/* 2. Top Right (Purple) */}
              <circle cx="542" cy="133" r="42" fill="#8b5cf6" />
              {/* 3. Right (Hot Pink) */}
              <circle cx="580" cy="225" r="42" fill="#ec4899" />
              {/* 4. Bottom Right (Red) */}
              <circle cx="542" cy="317" r="42" fill="#ef4444" />
              {/* 5. Bottom (Yellow / Gold) */}
              <circle cx="450" cy="355" r="42" fill="#f59e0b" />
              {/* 6. Bottom Left (Emerald Green) */}
              <circle cx="358" cy="317" r="42" fill="#10b981" />
              {/* 7. Left (Cyan) */}
              <circle cx="320" cy="225" r="42" fill="#06b6d4" />
              {/* 8. Top Left (Sky Blue) */}
              <circle cx="358" cy="133" r="42" fill="#0284c7" />
            </g>
          </svg>
        </div>

        <div className="coursera-hero-banner-container">

          {/* Left Content Column - Pure White Executive Format */}
          <div className="coursera-hero-left">

            {/* Main Headline Title */}
            <h1 className="coursera-hero-title-short">
              High-Performance Web Systems.
            </h1>

            {/* Concise Short Description */}
            <p className="coursera-hero-desc-short">
              Full Stack Engineer specializing in production-ready web applications, modular microservices, RESTful APIs, and modern user experiences built for peak performance and high availability.
            </p>

            {/* Developer / Instructor Row matching screenshot 1:1 */}
            <div className="coursera-instructor-row">
              <div className="instructor-icon-circle">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Red Stem (Left) */}
                  <path d="M4.5 5.5L8.2 18.5" stroke="#EA4335" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Yellow Stem (Middle-Left) */}
                  <path d="M8.2 18.5L12 9.5" stroke="#FBBC05" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Green Stem (Middle-Right) */}
                  <path d="M12 9.5L15.8 18.5" stroke="#34A853" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Blue Stem (Right) */}
                  <path d="M15.8 18.5L19.5 5.5" stroke="#4285F4" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="instructor-label">Developer:</span>
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="instructor-link">
                Santhosh S (Full-Stack Engineer)
              </a>
            </div>

            {/* Short Developer & Action CTA Block */}
            <div className="coursera-short-actions-row">
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="coursera-btn-short-primary">
                Explore Work →
              </a>
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="coursera-btn-short-secondary">
                Get In Touch
              </a>
            </div>

            {/* Short Stats Strip */}
            <div className="coursera-short-stats-strip">
              <span><strong>100+</strong> Production Deployments</span>
              <span className="dot-sep">•</span>
              <span><strong>&lt;100ms</strong> Latency Target</span>
              <span className="dot-sep">•</span>
              <a href="mailto:buildwithsanthosh.s.dev@gmail.com" className="instructor-link">Santhosh S</a>
            </div>

          </div>

          {/* Exact 1:1 Coursera Metadata Stats Bar */}
          <div className="coursera-official-meta-strip-wrapper">
            <div className="coursera-official-meta-strip">

              {/* 1. Core Engineering Specialization */}
              <div className="coursera-official-meta-item">
                <h4 className="coursera-official-meta-title underline-title">Full-Stack Core Series</h4>
                <p className="coursera-official-meta-sub">React.js, Node.js, Express, MongoDB & Scalable Cloud Microservices</p>
              </div>

              <div className="coursera-official-meta-divider" aria-hidden="true"></div>

              {/* 2. Client Rating & Production Reliability */}
              <div className="coursera-official-meta-item">
                <h4 className="coursera-official-meta-title">
                  4.9 <span className="coursera-official-star">★</span>
                </h4>
                <p className="coursera-official-meta-sub">Top-rated across 50+ production deliveries & client satisfaction</p>
              </div>

              <div className="coursera-official-meta-divider" aria-hidden="true"></div>

              {/* 3. System Architecture Level */}
              <div className="coursera-official-meta-item">
                <h4 className="coursera-official-meta-title">Production Architecture</h4>
                <p className="coursera-official-meta-sub">
                  Sub-100ms API latency & zero-downtime SLA <i className="fa-solid fa-circle-info coursera-official-info-icon" title="Engineered for high-throughput, high-availability web applications"></i>
                </p>
              </div>

              <div className="coursera-official-meta-divider" aria-hidden="true"></div>

              {/* 4. Agile Delivery Velocity */}
              <div className="coursera-official-meta-item">
                <h4 className="coursera-official-meta-title">Agile Sprint Velocity</h4>
                <p className="coursera-official-meta-sub">
                  Fast turnaround times<br />
                  Production-ready modular code
                </p>
              </div>

              <div className="coursera-official-meta-divider" aria-hidden="true"></div>

              {/* 5. Verified Credentials & Certifications */}
              <div className="coursera-official-meta-item">
                <h4 className="coursera-official-meta-title">Verified Credentials</h4>
                <p className="coursera-official-meta-sub">
                  <a href="/certificate" className="coursera-official-link">Inspect Certifications Showcase →</a>
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          COURSERA STYLE EXPLORE CAREERS & SPECIALIZATIONS GRID
          ═════════════════════════════════════════════════════════════════ */}
      <CourseraCareersShowcase />



      {/* ═════════════════════════════════════════════════════════════════
          EXECUTIVE SHOWCASE & CORE CAPABILITIES (SEAMLESS TIGHT GAP)
          ═════════════════════════════════════════════════════════════════ */}
      <section className="about-container reveal" style={{ marginTop: '16px', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <ExecutivePillarsShowcase />
        <CapabilitiesDualBanner />
      </section>

      {/* SKILL MODAL SHOWCASE */}
      {activeModal === 'skill' && (
        <div className="about-reveal-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="about-reveal-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="about-reveal-close-btn" onClick={() => setActiveModal(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#0064e0', textTransform: 'uppercase', letterSpacing: '1px' }}>Skill & Systems Showcase</span>
              <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>Interactive Live Production Systems</h2>
            </div>
            <WebnovasReveal />
          </div>
        </div>
      )}
    </main>
  );
}
