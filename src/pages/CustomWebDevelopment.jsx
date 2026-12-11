import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaCode,
  FaRocket,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiVite,
  SiPostgresql,
  SiDocker
} from 'react-icons/si';
import '../styles/CustomWebDevelopment.css';

export default function CustomWebDevelopment() {
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Custom Web Development | Santhosh S Portfolio';
  }, []);

  const tabContent = {
    all: {
      title: 'Full-Stack Bespoke Architecture',
      desc: 'Engineered from scratch using React 19, Next.js 15 App Router, TypeScript, and Node.js microservices with sub-second core web vitals and 99.9% uptime SLAs.'
    },
    enterprise: {
      title: 'Enterprise Portals & High-Traffic Platforms',
      desc: 'Role-based access control (RBAC), multi-tenant data isolation, SSO authentication, and audit trails built for mission-critical corporate operations.'
    },
    saas: {
      title: 'Modern SaaS Applications & Dashboards',
      desc: 'Real-time WebSocket data synchronization, Stripe recurring billing pipelines, dynamic charting, and optimistic UI state updates.'
    },
    ecommerce: {
      title: 'High-Converting Headless E-Commerce',
      desc: 'Custom product catalogs, instant edge cart mutations, PCI-compliant payment integrations, and automated inventory sync with 0.8s checkout speed.'
    }
  };

  return (
    <div className="cwd-page-wrapper">
      {/* ── 1. HERO SECTION (Hostinger Style Clean White Centered Header) ── */}
      <section className="cwd-hero-section">
        <div className="cwd-container">
          <div className="cwd-hero-grid">
            <div className="cwd-hero-content">
              <span className="cwd-eyebrow">Bespoke Engineering</span>
              <h1 className="cwd-hero-title">
                Your custom web vision.{' '}
                <span className="cwd-gradient-text">Engineered to scale.</span>
              </h1>
              <p className="cwd-hero-description">
                Transform complex digital requirements into blazing-fast, responsive web applications engineered with production-grade TypeScript, React 19, and cloud-native backends.
              </p>
              <div className="cwd-hero-cta-group">
                <Link to="/offer" className="cwd-btn-primary">
                  <span>Start Your Project</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="cwd-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('cwd-tools');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Stack</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="cwd-white-logo-box" aria-label="Modern Web Development Ecosystem">
              <div className="cwd-visual-glow"></div>
              <div className="cwd-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="cwd-center-connector"></div>

              {/* Core Duo: React & Next.js */}
              <div className="cwd-center-duo">
                <div className="cwd-core-logo react" title="React 19">
                  <SiReact size={66} />
                </div>
                <div className="cwd-core-logo next" title="Next.js 15">
                  <SiNextdotjs size={64} />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="cwd-satellite-logo ts" title="TypeScript">
                <SiTypescript />
              </div>
              <div className="cwd-satellite-logo node" title="Node.js">
                <SiNodedotjs />
              </div>
              <div className="cwd-satellite-logo tailwind" title="Tailwind CSS">
                <SiTailwindcss />
              </div>
              <div className="cwd-satellite-logo vite" title="Vite">
                <SiVite />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: INTERACTIVE VISION PROMPT BAR (Hostinger "Share your idea") ── */}
      <section className="cwd-prompt-section">
        <div className="cwd-container">
          <div className="cwd-prompt-box">
            <div className="cwd-prompt-input-mock">
              <span>Tell us what you want to build: "A high-performance SaaS dashboard with real-time analytics"</span>
            </div>
            <Link to="/offer" className="cwd-btn-primary" style={{ flexShrink: 0 }}>
              <span>Build My Vision</span>
              <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: TOOLS FOR EVERY PROJECT (Hostinger Style Tabs + Showcase) ── */}
      <section className="cwd-tools-section" id="cwd-tools">
        <div className="cwd-container">
          <div className="cwd-section-header">
            <span className="cwd-eyebrow">Production Architectures</span>
            <h2 className="cwd-section-heading">
              Modern tools for every online project
            </h2>
            <p className="cwd-section-subheading">
              Tailored technology selections designed for extreme performance, clean codebases, and seamless future scalability.
            </p>
          </div>

          <div className="cwd-tabs-bar">
            <button
              type="button"
              className={`cwd-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Projects
            </button>
            <button
              type="button"
              className={`cwd-tab-btn ${activeTab === 'enterprise' ? 'active' : ''}`}
              onClick={() => setActiveTab('enterprise')}
            >
              Enterprise
            </button>
            <button
              type="button"
              className={`cwd-tab-btn ${activeTab === 'saas' ? 'active' : ''}`}
              onClick={() => setActiveTab('saas')}
            >
              SaaS Platforms
            </button>
            <button
              type="button"
              className={`cwd-tab-btn ${activeTab === 'ecommerce' ? 'active' : ''}`}
              onClick={() => setActiveTab('ecommerce')}
            >
              E-Commerce
            </button>
          </div>

          <div style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '16px', padding: '36px 32px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '750', color: '#0f172a', marginBottom: '10px' }}>
              {tabContent[activeTab].title}
            </h3>
            <p style={{ fontSize: '16.5px', lineHeight: '1.7', color: '#475569', marginBottom: '24px' }}>
              {tabContent[activeTab].desc}
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14.5px', fontWeight: '600', color: '#0f172a' }}>
                <FaCheckCircle color="#10a37f" /> Lighthouse 98+ Core Web Vitals
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14.5px', fontWeight: '600', color: '#0f172a' }}>
                <FaCheckCircle color="#10a37f" /> End-to-End Type Safety
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14.5px', fontWeight: '600', color: '#0f172a' }}>
                <FaCheckCircle color="#10a37f" /> Automated CI/CD Testing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 4 ESSENTIALS TO GO ONLINE (Hostinger Style 4 Cards) ── */}
      <section className="cwd-essentials-section">
        <div className="cwd-container">
          <div className="cwd-section-header">
            <span className="cwd-eyebrow">Complete Foundations</span>
            <h2 className="cwd-section-heading">
              Set up the four essentials for production success
            </h2>
          </div>

          <div className="cwd-essentials-grid-4">
            <div className="cwd-essential-card">
              <h3 className="cwd-essential-title">Modern Frontend</h3>
              <p className="cwd-essential-desc">
                React 19, Next.js App Router, SSR/SSG rendering, and smooth responsive layouts tailored for all screen sizes.
              </p>
            </div>
            <div className="cwd-essential-card">
              <h3 className="cwd-essential-title">Scalable APIs</h3>
              <p className="cwd-essential-desc">
                Node.js &amp; Express RESTful microservices, GraphQL federations, and strict schema validation with zero serialization mismatch.
              </p>
            </div>
            <div className="cwd-essential-card">
              <h3 className="cwd-essential-title">Cloud Infrastructure</h3>
              <p className="cwd-essential-desc">
                Dockerized container deployments, AWS ECS / Vercel edge networks, Redis caching layers, and high-availability PostgreSQL.
              </p>
            </div>
            <div className="cwd-essential-card">
              <h3 className="cwd-essential-title">Security &amp; CI/CD</h3>
              <p className="cwd-essential-desc">
                Automated GitHub Actions pipelines, automated SSL/TLS certificates, OWASP top 10 hardening, and zero-downtime rollouts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: ALTERNATING SPLIT FEATURES ── */}
      <section className="cwd-split-section">
        <div className="cwd-container">
          {/* Split 1 */}
          <div className="cwd-split-grid" style={{ marginBottom: '80px' }}>
            <div>
              <span className="cwd-eyebrow">Conversion &amp; Speed</span>
              <h2 className="cwd-split-title">
                Grow sales and keep more of what you earn with ultra-fast web experiences.
              </h2>
              <p className="cwd-split-desc">
                Every 100ms decrease in page load speed directly boosts conversion rates by up to 8%. We eliminate render blocking, optimize media assets, and harness edge caching to deliver instantaneous page transitions.
              </p>
              <Link to="/offer" className="cwd-btn-primary">
                <span>Request Speed Audit</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="cwd-white-logo-box" aria-label="Frontend Core">
              <div className="cwd-visual-glow"></div>
              <div className="cwd-visual-grid-bg"></div>

              <div className="cwd-center-connector"></div>

              <div className="cwd-center-duo">
                <div className="cwd-core-logo react" title="React">
                  <SiReact size={66} />
                </div>
                <div className="cwd-core-logo next" title="Next.js">
                  <SiNextdotjs size={64} />
                </div>
              </div>

              <div className="cwd-satellite-logo ts" title="TypeScript">
                <SiTypescript />
              </div>
              <div className="cwd-satellite-logo vite" title="Vite">
                <SiVite />
              </div>
            </div>
          </div>

          {/* Split 2 (Reversed) */}
          <div className="cwd-split-grid reverse">
            <div>
              <span className="cwd-eyebrow">Backend Integrity</span>
              <h2 className="cwd-split-title">
                Bring customers back with automated performance &amp; database reliability.
              </h2>
              <p className="cwd-split-desc">
                Rock-solid transactional backends built with PostgreSQL, Redis queues, and Dockerized microservices ensure your platform handles traffic surges without slowdowns or dropped orders.
              </p>
              <Link to="/offer" className="cwd-btn-primary">
                <span>Explore Backend Architecture</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="cwd-white-logo-box" aria-label="Backend Core">
              <div className="cwd-visual-glow"></div>
              <div className="cwd-visual-grid-bg"></div>

              <div className="cwd-center-connector"></div>

              <div className="cwd-center-duo">
                <div className="cwd-core-logo node" title="Node.js">
                  <SiNodedotjs size={64} color="#339933" />
                </div>
                <div className="cwd-core-logo docker" title="Docker Containers">
                  <SiDocker size={66} color="#2496ed" />
                </div>
              </div>

              <div className="cwd-satellite-logo postgres" title="PostgreSQL">
                <SiPostgresql color="#336791" />
              </div>
              <div className="cwd-satellite-logo tailwind" title="Tailwind CSS">
                <SiTailwindcss color="#06b6d4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: RELATED CONTENT (3x2 Grid) ── */}
      <section className="cwd-related-section">
        <div className="cwd-container">
          <h2 className="cwd-section-heading" style={{ marginBottom: '24px' }}>
            Related solutions &amp; cloud engineering
          </h2>

          <div className="cwd-related-grid-3x2">
            <Link to="/full-stack-web-apps" className="cwd-related-item">
              <span className="cwd-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
            <Link to="/react-nextjs-ui" className="cwd-related-item">
              <span className="cwd-related-item-text">React 19 &amp; Next.js 15 UI</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
            <Link to="/typescript-javascript" className="cwd-related-item">
              <span className="cwd-related-item-text">TypeScript &amp; JavaScript</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
            <Link to="/nodejs-express-apis" className="cwd-related-item">
              <span className="cwd-related-item-text">Node.js &amp; Express APIs</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="cwd-related-item">
              <span className="cwd-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
            <Link to="/offer" className="cwd-related-item">
              <span className="cwd-related-item-text">Request Custom Architecture</span>
              <FaArrowRight className="cwd-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
