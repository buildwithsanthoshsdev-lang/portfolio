import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaSearch,
  FaBolt,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa';
import '../styles/LighthouseSpeedAudits.css';

// Authentic Official Google Lighthouse Vector
function LighthouseLogo({ size = 62 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none">
      <path fill="#FFCC00" opacity="0.4" d="M64 42L2 18v22l62 12V42z" />
      <path fill="#FFCC00" opacity="0.4" d="M64 42l62-24v22L64 52V42z" />
      <path fill="#263238" d="M48 114h32v6H48z" />
      <path fill="#F4511E" d="M53 62h22l4 52H49l4-52z" />
      <path fill="#FFFFFF" d="M51.5 84h25l1.5 16H50l1.5-16z" />
      <path fill="#263238" d="M51 38h26v6H51z" />
      <path fill="#FFD54F" d="M54 44h20v18H54z" />
      <circle cx="64" cy="53" r="5" fill="#FFA000" />
      <path fill="#0277BD" d="M54 38l10-18 10 18H54z" />
      <circle cx="64" cy="18" r="3.5" fill="#01579B" />
      <path fill="#37474F" d="M47 62h34v4H47z" />
    </svg>
  );
}

// Authentic Official Google Chrome Vector
function ChromeLogo({ size = 58 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path fill="#4CAF50" d="M44 24c0 11.045-8.955 20-20 20-7.394 0-13.844-4.015-17.319-9.988l8.65-15.012c1.782 5.253 6.745 9 12.569 9 1.488 0 2.915-.246 4.249-.702L44 24z" />
      <path fill="#FFC107" d="M24 44C12.955 44 4 35.045 4 24c0-3.327.813-6.463 2.247-9.219l12.441 7.182C17.251 23.473 17 25.197 17 27c0 6.627 5.373 12 12 12 2.227 0 4.316-.607 6.115-1.663L24 44z" />
      <path fill="#F44336" d="M24 4c11.045 0 20 8.955 20 20 0 1.127-.093 2.233-.272 3.312l-14.877-8.589C28.261 17.587 26.223 17 24 17c-5.824 0-10.787 3.747-12.569 9L6.681 14.012C10.156 8.015 16.606 4 24 4z" />
      <circle cx="24" cy="24" r="10" fill="#FFFFFF" />
      <circle cx="24" cy="24" r="7.5" fill="#1976D2" />
    </svg>
  );
}

// Authentic Core Web Vitals Speed Vector
function WebVitalsLogo({ size = 58 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" stroke="#e2e8f0" strokeWidth="5" />
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="#0cce6b"
        strokeWidth="5"
        strokeDasharray="176"
        strokeDashoffset="20"
        strokeLinecap="round"
      />
      <path
        d="M20 38l8-16 8 8 8-12"
        stroke="#0cce6b"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="18" r="4.5" fill="#059669" />
      <circle cx="20" cy="38" r="3.5" fill="#0cce6b" />
    </svg>
  );
}

// Helper to render logo by key
function renderLhLogo(key, size) {
  if (key === 'lighthouse') return <LighthouseLogo size={size} />;
  if (key === 'chrome') return <ChromeLogo size={size} />;
  if (key === 'vitals') return <WebVitalsLogo size={size} />;
  return <LighthouseLogo size={size} />;
}

// ── ONE BY ONE ROTATING SHOWCASE FOR LIGHTHOUSE & VITALS ──
function OneByOneLogoShowcase({ logoKeys = ['lighthouse', 'chrome', 'vitals'], interval = 2600, iconSize = 72 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % logoKeys.length);
    }, interval);
    return () => clearInterval(timer);
  }, [logoKeys.length, interval]);

  const activeKey = logoKeys[currentIndex];

  return (
    <div className="lh-single-logo-stage">
      <div className={`lh-single-logo-box ${activeKey}`} key={currentIndex}>
        {renderLhLogo(activeKey, iconSize)}
      </div>
      <div className="lh-logo-dots">
        {logoKeys.map((_, idx) => (
          <span
            key={idx}
            className={`lh-logo-dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default function LighthouseSpeedAudits() {
  const [activeTab, setActiveTab] = useState('vitals');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Lighthouse 99+ Speed Audits | Santhosh S Portfolio';
  }, []);

  const tabData = {
    vitals: {
      title: 'Google Core Web Vitals Optimization',
      desc: 'Achieve sub-second Largest Contentful Paint (LCP), flawless Cumulative Layout Shift (CLS: 0.00), and ultra-responsive Interaction to Next Paint (INP < 50ms) across all devices.',
      stat: '99+ Score',
      statLabel: 'Guaranteed performance benchmark across mobile and desktop Lighthouse tests.'
    },
    compression: {
      title: 'Next-Gen Asset Compression & Formats',
      desc: 'Compress images to modern AVIF/WebP, deliver responsive srcset resolutions, inline critical CSS, and defer non-blocking third-party scripts automatically.',
      stat: '74% Less',
      statLabel: 'Average page payload weight reduction without any visual fidelity loss.'
    },
    edge: {
      title: 'Server-Side Rendering & Edge Delivery',
      desc: 'Pre-render dynamic pages with incremental static regeneration (ISR) and serve pre-warmed HTML caches from global edge CDN nodes in under 200ms.',
      stat: '< 0.6s LCP',
      statLabel: 'Real-world Largest Contentful Paint achieved for global visitors.'
    },
    code: {
      title: 'Zero-Bloat Tree Shaking & Code Splitting',
      desc: 'Eliminate dead JavaScript code, dynamically load route bundles on demand, and optimize critical rendering paths to ensure immediate first paint.',
      stat: '100/100',
      statLabel: 'Flawless Best Practices, SEO, and Accessibility audit ratings.'
    }
  };

  return (
    <div className="lh-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="lh-hero-section">
        <div className="lh-container">
          <div className="lh-hero-grid">
            <div className="lh-hero-content">
              <span className="lh-eyebrow">Performance Engineering</span>
              <h1 className="lh-hero-title">
                Guaranteed 99+ Lighthouse scores and Core Web Vitals excellence.
              </h1>
              <p className="lh-hero-description">
                Transform slow web applications into lightning-fast, high-converting platforms with deep rendering optimizations, image pipelines, and edge-first caching.
              </p>
              <div className="lh-hero-cta-group">
                <Link to="/offer" className="lh-btn-primary">
                  <span>Audit Your Website</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="lh-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('lh-discovery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Metrics</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONE BY ONE LOGO ONLY) */}
            <div className="lh-white-logo-box" aria-label="Lighthouse Speed Optimization Ecosystem">
              <div className="lh-visual-glow"></div>
              <div className="lh-visual-grid-bg"></div>

              {/* One By One Animated Showcase (Zero Text, Only 1 Logo at a time) */}
              <OneByOneLogoShowcase
                logoKeys={['lighthouse', 'chrome', 'vitals']}
                interval={2600}
                iconSize={72}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: FLOATING STATUS STRIP ── */}
      <div className="lh-status-strip">
        <div className="lh-container">
          <div className="lh-status-inner">
            <div className="lh-status-badge">
              <span className="lh-status-dot"></span>
              <span>Lighthouse Audit Standard: 100/100 All Vitals Green</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span style={{ fontSize: '13.5px', color: '#64748b', fontWeight: '600' }}>
                LCP: &lt; 0.8s &nbsp;|&nbsp; CLS: 0.00 &nbsp;|&nbsp; INP: &lt; 40ms
              </span>
              <span style={{ fontSize: '13.5px', color: '#0cce6b', fontWeight: '700' }}>
                100% PASSING WEB VITALS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. SECTION 3: TABBED DISCOVERY SHOWCASE (Matching Image 2 Section 2) ── */}
      <section className="lh-tabs-section" id="lh-discovery">
        <div className="lh-container">
          <div style={{ textAlign: 'center' }}>
            <span className="lh-eyebrow">Performance Architecture</span>
            <h2 className="lh-section-heading">
              Maximize search rankings and conversion rates with sub-second speeds.
            </h2>
          </div>

          <div className="lh-tabs-track">
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'vitals' ? 'active' : ''}`}
              onClick={() => setActiveTab('vitals')}
            >
              Core Web Vitals
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'compression' ? 'active' : ''}`}
              onClick={() => setActiveTab('compression')}
            >
              Asset Optimization
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'edge' ? 'active' : ''}`}
              onClick={() => setActiveTab('edge')}
            >
              Server SSR &amp; Edge
            </button>
            <button
              type="button"
              className={`lh-tab-btn ${activeTab === 'code' ? 'active' : ''}`}
              onClick={() => setActiveTab('code')}
            >
              Code Splitting
            </button>
          </div>

          <div className="lh-discovery-grid">
            {/* Pure White Box Logo Display (ONE BY ONE LOGO ONLY) */}
            <div className="lh-white-logo-box" aria-label="Lighthouse Performance Core">
              <div className="lh-visual-glow"></div>
              <div className="lh-visual-grid-bg"></div>

              <OneByOneLogoShowcase
                logoKeys={
                  activeTab === 'vitals' || activeTab === 'code'
                    ? ['lighthouse', 'chrome', 'vitals']
                    : activeTab === 'edge'
                    ? ['chrome', 'vitals', 'lighthouse']
                    : ['vitals', 'lighthouse', 'chrome']
                }
                interval={2600}
                iconSize={72}
              />
            </div>

            <div>
              <div className="lh-stat-number">{tabData[activeTab].stat}</div>
              <p className="lh-stat-desc">{tabData[activeTab].statLabel}</p>
              <h3 style={{ fontSize: '20px', fontWeight: '750', color: '#0f172a', marginBottom: '10px' }}>
                {tabData[activeTab].title}
              </h3>
              <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#475569', marginBottom: '24px' }}>
                {tabData[activeTab].desc}
              </p>
              <Link to="/offer" className="lh-btn-primary">
                <span>Start Performance Audit</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE 1 (LCP & Rendering Speed) ── */}
      <section className="lh-split-section">
        <div className="lh-container">
          <div className="lh-split-grid">
            <div>
              <span className="lh-eyebrow">Rendering Performance</span>
              <h2 className="lh-split-title">
                Eliminate render-blocking resources and critical CSS delays.
              </h2>
              <p className="lh-split-desc">
                We dissect every millisecond of the critical rendering path. By extracting and inlining above-the-fold CSS, asynchronously deferring third-party scripts, and pre-connecting to essential CDN origins, your web application achieves instant First Contentful Paint.
              </p>
              <Link to="/offer" className="lh-btn-primary">
                <span>Optimize Critical Path</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display (ONE BY ONE LOGO ONLY) */}
            <div className="lh-white-logo-box" aria-label="Rendering Pipeline">
              <div className="lh-visual-glow"></div>
              <div className="lh-visual-grid-bg"></div>

              <OneByOneLogoShowcase
                logoKeys={['lighthouse', 'chrome', 'vitals']}
                interval={2800}
                iconSize={72}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT FEATURE 2 (Zero CLS & Layout Stability) ── */}
      <section className="lh-split-section">
        <div className="lh-container">
          <div className="lh-split-grid">
            {/* Pure White Box Logo Display (ONE BY ONE LOGO ONLY) */}
            <div className="lh-white-logo-box" aria-label="Layout Stability Stack">
              <div className="lh-visual-glow"></div>
              <div className="lh-visual-grid-bg"></div>

              <OneByOneLogoShowcase
                logoKeys={['chrome', 'vitals', 'lighthouse']}
                interval={2800}
                iconSize={72}
              />
            </div>

            <div>
              <span className="lh-eyebrow">Visual Stability</span>
              <h2 className="lh-split-title">
                Zero layout shift (CLS: 0.00) with modern image aspect ratios.
              </h2>
              <p className="lh-split-desc">
                Stop jarring layout jumps that frustrate users and hurt Google search rankings. We enforce strict width-to-height aspect ratios, reserve placeholder space for dynamic media engines and embeds, and use modern CSS font-display swap strategies with zero FOIT/FOUT.
              </p>
              <Link to="/offer" className="lh-btn-primary">
                <span>Fix Layout Shifts</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: WORKFLOW STEP CARDS SECTION ── */}
      <section className="lh-steps-section">
        <div className="lh-container">
          <div style={{ textAlign: 'center' }}>
            <span className="lh-eyebrow">Structured Process</span>
            <h2 className="lh-section-heading">
              Our 3-step blueprint for guaranteed 99+ Lighthouse scores.
            </h2>
          </div>

          <div className="lh-steps-grid">
            <div className="lh-step-card">
              <div className="lh-step-icon">
                <FaSearch />
              </div>
              <span className="lh-step-num">Step 01</span>
              <h3 className="lh-step-title">Diagnostic Telemetry Audit</h3>
              <p className="lh-step-desc">
                Complete profiling of TTFB, main thread execution times, uncompressed assets, and long tasks using Chrome DevTools and Google Lighthouse CLI.
              </p>
            </div>

            <div className="lh-step-card">
              <div className="lh-step-icon">
                <FaBolt />
              </div>
              <span className="lh-step-num">Step 02</span>
              <h3 className="lh-step-title">Pruning &amp; Modern Pipeline</h3>
              <p className="lh-step-desc">
                Eliminate unneeded npm dependencies, implement AVIF image conversion, tree-shake bundles, and configure edge HTTP/3 caching.
              </p>
            </div>

            <div className="lh-step-card">
              <div className="lh-step-icon">
                <FaShieldAlt />
              </div>
              <span className="lh-step-num">Step 03</span>
              <h3 className="lh-step-title">CI/CD Regression Guardrails</h3>
              <p className="lh-step-desc">
                Embed Lighthouse CI (LHCI) into your GitHub Actions pipeline so any code change dropping performance below 99 is blocked before merging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: HIGHLIGHT SPOTLIGHT BANNER ── */}
      <section className="lh-spotlight-section">
        <div className="lh-container">
          <div className="lh-spotlight-banner">
            <div>
              <span style={{ fontSize: '13px', fontWeight: '750', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0cce6b' }}>
                Benchmark Guarantee
              </span>
              <h2 className="lh-spotlight-title">
                100/100 All-Green Lighthouse Certification
              </h2>
              <p className="lh-spotlight-desc">
                Every project delivered undergoes rigorous mobile and desktop audits under simulated throttling to guarantee world-class performance, accessibility, best practices, and SEO.
              </p>
              <Link to="/offer" className="lh-btn-primary">
                <span>Request Free Speed Audit</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            <div className="lh-score-preview">
              <div className="lh-score-circle">
                <div className="lh-circle-dial">100</div>
                <span className="lh-circle-label">Performance</span>
              </div>
              <div className="lh-score-circle">
                <div className="lh-circle-dial">100</div>
                <span className="lh-circle-label">Accessibility</span>
              </div>
              <div className="lh-score-circle">
                <div className="lh-circle-dial">100</div>
                <span className="lh-circle-label">Best Practices</span>
              </div>
              <div className="lh-score-circle">
                <div className="lh-circle-dial">100</div>
                <span className="lh-circle-label">SEO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. SECTION 8: RELATED CONTENT (3x2 Grid) ── */}
      <section className="lh-related-section">
        <div className="lh-container">
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
            Related Performance &amp; Infrastructure
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b' }}>
            Explore complementary high-performance cloud engineering services:
          </p>

          <div className="lh-related-grid">
            <Link to="/edge-cdn-custom-dns" className="lh-related-card">
              <span>Edge CDN &amp; Custom DNS</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/aws-vercel-netlify-cloud" className="lh-related-card">
              <span>AWS, Vercel &amp; Netlify Cloud</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/docker-cicd-pipelines" className="lh-related-card">
              <span>Docker &amp; CI/CD Pipelines</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/react-nextjs-ui" className="lh-related-card">
              <span>React 19 &amp; Next.js 15 UI</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/high-converting-ecommerce" className="lh-related-card">
              <span>High-Converting E-Commerce</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/custom-web-development" className="lh-related-card">
              <span>Custom Web Development</span>
              <FaArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
