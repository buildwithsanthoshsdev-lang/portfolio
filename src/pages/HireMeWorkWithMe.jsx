import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaCode,
  FaRobot,
  FaServer,
  FaCheckCircle,
  FaShieldAlt,
  FaBolt,
  FaHandshake
} from 'react-icons/fa';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiLangchain,
  SiDocker
} from 'react-icons/si';
import '../styles/HireMeWorkWithMe.css';

// React Official Vector
function ReactLogo({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348">
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

// Verified Architecture Shield Vector
function VerifiedShieldLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"
        fill="#10b981"
      />
      <path
        d="M10 15.5l-3.5-3.5 1.41-1.41L10 12.67l6.09-6.09L17.5 8l-7.5 7.5z"
        fill="#ffffff"
      />
    </svg>
  );
}

// OpenAI Vector
function OpenAILogo({ size = 50 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.259 23.364a6.051 6.051 0 0 0 5.7618-3.9888 5.9847 5.9847 0 0 0 3.9977-2.9 6.051 6.051 0 0 0-.7366-7.0966zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615l-4.8351 2.7912a4.4944 4.4944 0 0 1-6.1455-1.6463zm-1.0458-10.4573a4.474 4.474 0 0 1 2.3456-1.9723v5.6867a.7854.7854 0 0 0 .3927.6813l5.8333 3.3686-2.0152 1.1638a.0804.0804 0 0 1-.071 0l-4.8351-2.7912a4.4944 4.4944 0 0 1-1.6503-6.1369zm16.4807 4.8872l-5.8333-3.3686 2.0152-1.1638a.0804.0804 0 0 1 .071 0l4.8351 2.7912a4.4944 4.4944 0 0 1 1.6456 6.1369 4.474 4.474 0 0 1-2.3456 1.9723v-5.6867a.7854.7854 0 0 0-.388-.6813zm1.5976-3.8643l-.142-.0852-4.783-2.7582a.7712.7712 0 0 0-.7806 0l-5.8428 3.3685V8.0416a.0804.0804 0 0 1 .0332-.0615l4.8351-2.7912a4.4944 4.4944 0 0 1 6.6802 4.6606zm-12.8741-5.025a4.4755 4.4755 0 0 1 2.8764 1.0408l-.1419.0804-4.7783 2.7582a.7948.7948 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V8.7188a4.5045 4.5045 0 0 1 4.4945-4.4944z" />
    </svg>
  );
}

export default function HireMeWorkWithMe() {
  const [activeTab, setActiveTab] = useState('fullstack');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Hire Santhosh S | Work With Me | Senior Full-Stack & AI Architect';
  }, []);

  const tabData = {
    fullstack: {
      title: 'Full-Stack Web MVP & Production Sprints',
      desc: 'Rapidly architect, develop, and deploy complete web applications with modern React 19 / Next.js 15 frontends, modular Node.js/Express REST APIs, and indexed PostgreSQL/MongoDB schemas.',
      stat: '2–3 Weeks',
      statLabel: 'Typical end-to-end MVP sprint delivery with complete source code & documentation.'
    },
    ai: {
      title: 'Autonomous AI Workflows & Multi-Agent Systems',
      desc: 'Integrate stateful agentic workflows using LangGraph, Python, and OpenAI/Claude. Deploy supervisor-worker swarms, zero-hallucination enterprise RAG retrieval, and MCP tool servers.',
      stat: '100% Deterministic',
      statLabel: 'Production AI pipelines with structured JSON outputs and self-correcting validation loops.'
    },
    cloud: {
      title: 'High-Performance Cloud & Infrastructure Audits',
      desc: 'Modernize legacy codebases, eliminate bottleneck latency, configure Docker CI/CD pipelines, and deploy edge CDN routing to achieve 99+ Google Lighthouse speed scores and 99.999% SLA.',
      stat: 'Sub-100ms',
      statLabel: 'Global edge response latency achieved across distributed Anycast server deployments.'
    },
    retainer: {
      title: 'Dedicated Monthly Fractional CTO & Retainer',
      desc: 'Direct ongoing partnership for technical leadership, sprint oversight, architectural code reviews, and high-priority feature execution directly embedded into your engineering roadmap.',
      stat: '24–48 Hours',
      statLabel: 'Guaranteed issue turnaround SLA with direct private Slack / WhatsApp communication.'
    }
  };

  return (
    <div className="hire-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="hire-hero-section">
        <div className="hire-container">
          <div className="hire-hero-grid">
            <div className="hire-hero-content">
              <span className="hire-eyebrow">Engineering Talent &amp; Architecture</span>
              <h1 className="hire-hero-title">
                Hire Santhosh S &mdash; Full-Stack &amp; AI Systems Architect
              </h1>
              <p className="hire-hero-description">
                Delivering production-grade web applications, autonomous AI agent workflows, and high-performance cloud architectures with guaranteed sprint milestones and clean IP handoff.
              </p>
              <div className="hire-hero-cta-group">
                <Link to="/offer" className="hire-btn-primary">
                  <span>Start an Engagement</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="hire-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('hire-discovery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Engagement Models</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (Connecting Bridge Line & Trio Logos) */}
            <div className="hire-white-logo-box" aria-label="Santhosh S Engineering Stack">
              <div className="hire-visual-glow"></div>
              <div className="hire-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="hire-center-connector"></div>

              {/* Core Trio: React, Verified Architect Shield, OpenAI (Enlarged, Zero Text) */}
              <div className="hire-center-trio">
                <div className="hire-core-logo react-brand" title="React 19 & Next.js 15">
                  <ReactLogo size={58} />
                </div>
                <div className="hire-core-logo engineer-core" title="Verified Senior Architect">
                  <VerifiedShieldLogo size={58} />
                </div>
                <div className="hire-core-logo ai-brand" title="Autonomous AI Systems">
                  <OpenAILogo size={52} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: FLOATING STATUS STRIP ── */}
      <div className="hire-status-strip">
        <div className="hire-container">
          <div className="hire-status-inner">
            <div className="hire-status-badge">
              <span className="hire-status-dot"></span>
              <span>Booking Availability: Currently Accepting Q2/Q3 Projects</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span style={{ fontSize: '13.5px', color: '#64748b', fontWeight: '600' }}>
                SPRINT VELOCITY: 2&ndash;3 WEEKS MVP
              </span>
              <span style={{ fontSize: '13.5px', color: '#10b981', fontWeight: '700' }}>
                CLIENT SATISFACTION: 99.8%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. SECTION 3: TABBED DISCOVERY SHOWCASE (Matching Image 2 Section 3) ── */}
      <section className="hire-tabs-section" id="hire-discovery">
        <div className="hire-container">
          <div style={{ textAlign: 'center' }}>
            <span className="hire-eyebrow">Engagement Models</span>
            <h2 className="hire-section-heading">
              Choose the optimal collaboration structure for your roadmap.
            </h2>
          </div>

          <div className="hire-tabs-track">
            <button
              type="button"
              className={`hire-tab-btn ${activeTab === 'fullstack' ? 'active' : ''}`}
              onClick={() => setActiveTab('fullstack')}
            >
              Full-Stack Web Sprints
            </button>
            <button
              type="button"
              className={`hire-tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
              onClick={() => setActiveTab('ai')}
            >
              Autonomous AI &amp; Agents
            </button>
            <button
              type="button"
              className={`hire-tab-btn ${activeTab === 'cloud' ? 'active' : ''}`}
              onClick={() => setActiveTab('cloud')}
            >
              Cloud &amp; Performance
            </button>
            <button
              type="button"
              className={`hire-tab-btn ${activeTab === 'retainer' ? 'active' : ''}`}
              onClick={() => setActiveTab('retainer')}
            >
              Dedicated Monthly Retainer
            </button>
          </div>

          <div className="hire-discovery-grid">
            {/* Pure White Box Logo Display */}
            <div className="hire-white-logo-box" aria-label="Engagement Model Architecture">
              <div className="hire-visual-glow"></div>
              <div className="hire-visual-grid-bg"></div>

              <div className="hire-center-connector"></div>

              <div className="hire-center-trio">
                <div
                  className="hire-core-logo"
                  title="Next.js"
                  style={activeTab === 'fullstack' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#000000', boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)', color: '#000000' } : { opacity: 0.85, color: '#334155' }}
                >
                  <SiNextdotjs size={54} />
                </div>
                <div
                  className="hire-core-logo"
                  title="LangGraph & AI"
                  style={activeTab === 'ai' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#2b7a78', boxShadow: '0 20px 45px rgba(43, 122, 120, 0.35)', color: '#2b7a78' } : { opacity: 0.85, color: '#1c3c3c' }}
                >
                  <SiLangchain size={54} />
                </div>
                <div
                  className="hire-core-logo"
                  title="Docker Cloud"
                  style={activeTab === 'cloud' || activeTab === 'retainer' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#0db7ed', boxShadow: '0 20px 45px rgba(13, 183, 237, 0.35)', color: '#0db7ed' } : { opacity: 0.85, color: '#334155' }}
                >
                  <SiDocker size={54} />
                </div>
              </div>
            </div>

            <div>
              <div className="hire-stat-number">{tabData[activeTab].stat}</div>
              <p className="hire-stat-desc">{tabData[activeTab].statLabel}</p>
              <h3 style={{ fontSize: '20px', fontWeight: '750', color: '#0f172a', marginBottom: '10px' }}>
                {tabData[activeTab].title}
              </h3>
              <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#475569', marginBottom: '24px' }}>
                {tabData[activeTab].desc}
              </p>
              <Link to="/offer" className="hire-btn-primary">
                <span>Inquire About This Model</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE 1 (Fixed-Scope Sprints) ── */}
      <section className="hire-split-section">
        <div className="hire-container">
          <div className="hire-split-grid">
            <div>
              <span className="hire-eyebrow">Predictable Delivery</span>
              <h2 className="hire-split-title">
                Fixed-scope sprints with milestone-based guarantees.
              </h2>
              <p className="hire-split-desc">
                Never worry about runaway billable hours or scope creep. Projects are broken into clear deliverables with fixed pricing, weekly demonstrable progress checkpoints, and transparent code reviews directly on your GitHub organization.
              </p>
              <Link to="/offer" className="hire-btn-primary">
                <span>View Fixed Sprint Pricing</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hire-white-logo-box" aria-label="Web Architecture Core">
              <div className="hire-visual-glow"></div>
              <div className="hire-visual-grid-bg"></div>

              <div className="hire-center-connector"></div>

              <div className="hire-center-trio">
                <div className="hire-core-logo react-brand" title="React">
                  <ReactLogo size={56} />
                </div>
                <div className="hire-core-logo" style={{ color: '#539e43' }} title="Node.js">
                  <SiNodedotjs size={54} />
                </div>
                <div className="hire-core-logo" style={{ color: '#336791' }} title="PostgreSQL">
                  <SiPostgresql size={50} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT FEATURE 2 (Reversed - Direct Senior Engineering) ── */}
      <section className="hire-split-section">
        <div className="hire-container">
          <div className="hire-split-grid reverse">
            <div>
              <span className="hire-eyebrow">Zero Agency Overhead</span>
              <h2 className="hire-split-title">
                Direct 1-on-1 collaboration with a senior architect.
              </h2>
              <p className="hire-split-desc">
                Skip the layers of account managers, miscommunications, and junior delegators. You collaborate directly with Santhosh S &mdash; ensuring high-velocity decisions, senior architectural decisions, and production-hardened code from day one.
              </p>
              <Link to="/trust" className="hire-btn-primary">
                <span>Read Client Reviews</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="hire-white-logo-box" aria-label="AI Systems Core">
              <div className="hire-visual-glow"></div>
              <div className="hire-visual-grid-bg"></div>

              <div className="hire-center-connector"></div>

              <div className="hire-center-trio">
                <div className="hire-core-logo" style={{ color: '#3776ab' }} title="Python">
                  <SiPython size={52} />
                </div>
                <div className="hire-core-logo engineer-core" title="Verified Standards">
                  <VerifiedShieldLogo size={56} />
                </div>
                <div className="hire-core-logo" style={{ color: '#10a37f' }} title="OpenAI">
                  <OpenAILogo size={50} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: 3-FEATURE HEROIC TAKEAWAYS (Delivery Guarantees) ── */}
      <section className="hire-takeaways-section">
        <div className="hire-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="hire-eyebrow">Delivery Standards</span>
            <h2 className="hire-section-heading">
              Non-negotiable guarantees built into every engagement
            </h2>
          </div>

          <div className="hire-takeaways-list">
            <div className="hire-takeaway-item">
              <h3 className="hire-takeaway-title">
                Complete IP ownership, clean documentation &amp; source code transfer
              </h3>
              <p className="hire-takeaway-desc">
                You own 100% of the repository, architectural schemas, environment secrets, and documentation. No vendor lock-in or proprietary licensing traps.
              </p>
            </div>
            <div className="hire-takeaway-item">
              <h3 className="hire-takeaway-title">
                Daily asynchronous video / Slack updates with active GitHub pull requests
              </h3>
              <p className="hire-takeaway-desc">
                Stay updated on every commit with clear Loom walkthroughs, transparent milestone tracking, and rapid turnaround on questions and pull requests.
              </p>
            </div>
            <div className="hire-takeaway-item">
              <h3 className="hire-takeaway-title">
                Post-launch warranty and zero-downtime deployment support
              </h3>
              <p className="hire-takeaway-desc">
                Every release includes a 30-day post-launch warranty covering bug fixes, server monitoring, and performance assurance to guarantee smooth adoption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: RELATED SERVICES & BOOKING (3x2 Grid) ── */}
      <section className="hire-related-section">
        <div className="hire-container">
          <h2 className="hire-section-heading" style={{ marginBottom: '24px' }}>
            Explore specializations &amp; verified credentials
          </h2>

          <div className="hire-related-grid-3x2">
            <Link to="/offer" className="hire-related-item">
              <span>Explore Fixed Plans &amp; Pricing</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
            <Link to="/project" className="hire-related-item">
              <span>View Production Projects Gallery</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
            <Link to="/meta-certified-fullstack" className="hire-related-item">
              <span>Meta Certified Full-Stack Verification</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
            <Link to="/ibm-enterprise-software" className="hire-related-item">
              <span>IBM Enterprise Software Architecture</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
            <Link to="/deeplearning-ai-agentic-systems" className="hire-related-item">
              <span>DeepLearning.AI Agentic Systems</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
            <Link to="/trust" className="hire-related-item">
              <span>Global Client Reviews &amp; SLA</span>
              <FaArrowRight className="hire-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
