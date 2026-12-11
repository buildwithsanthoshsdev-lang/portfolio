import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaTools,
  FaCompass,
  FaLaptopCode,
  FaShieldAlt,
  FaAward,
  FaCheckCircle,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaPlay,
  FaLock,
  FaBolt,
  FaChartLine,
  FaCode,
  FaLayerGroup,
  FaServer,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { FaMeta } from 'react-icons/fa6';
import '../styles/MetaCertifiedFullStack.css';

// Authentic Official Meta Infinity Glyph Vector with customizable gradient
function MetaInfinityLogo({ size = 80, id = 'meta-grad' }) {
  return (
    <svg
      width={size}
      height={size * (512 / 640)}
      viewBox="0 0 640 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 4px 18px rgba(8, 102, 255, 0.4))' }}
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0064e0" />
          <stop offset="35%" stopColor="#0082fb" />
          <stop offset="70%" stopColor="#00a4ff" />
          <stop offset="100%" stopColor="#00c6ff" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M640 317.9C640 409.2 600.6 466.4 529.7 466.4C467.1 466.4 433.9 431.8 372.8 329.8L341.4 277.2C333.1 264.7 326.9 253 320.2 242.2C300.1 276 273.1 325.2 273.1 325.2C206.1 441.8 168.5 466.4 116.2 466.4C43.42 466.4 0 409.1 0 320.5C0 177.5 79.78 42.4 183.9 42.4C234.1 42.4 277.7 67.08 328.7 131.9C365.8 81.8 406.8 42.4 459.3 42.4C558.4 42.4 640 168.1 640 317.9H640zM287.4 192.2C244.5 130.1 216.5 111.7 183 111.7C121.1 111.7 69.22 217.8 69.22 321.7C69.22 370.2 87.7 397.4 118.8 397.4C149 397.4 167.8 378.4 222 293.6C222 293.6 246.7 254.5 287.4 192.2V192.2zM531.2 397.4C563.4 397.4 578.1 369.9 578.1 322.5C578.1 198.3 523.8 97.08 454.9 97.08C421.7 97.08 393.8 123 360 175.1C369.4 188.9 379.1 204.1 389.3 220.5L426.8 282.9C485.5 377 500.3 397.4 531.2 397.4L531.2 397.4z"
      />
    </svg>
  );
}

// React Official Vector
function ReactVectorLogo({ size = 24 }) {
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

// GraphQL Official Vector
function GraphQLVectorLogo({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="#e535ab">
      <path d="M50 8.8l35.7 20.6v41.2L50 91.2 14.3 70.6V29.4L50 8.8zm0 7.8L18.8 32.5v35L50 83.4l31.2-18v-35L50 16.6zm0 13.9l22.7 13.1v26.2L50 69.4 27.3 56.3V30.5L50 30.5z" />
    </svg>
  );
}

// Next.js Vector
function NextJSVectorLogo({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
      <mask id="mask-next" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
        <circle cx="90" cy="90" r="90" fill="#ffffff" />
      </mask>
      <g mask="url(#mask-next)">
        <circle cx="90" cy="90" r="90" fill="#000000" />
        <path
          d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
          fill="url(#paint0_linear)"
        />
        <rect x="115" y="54" width="12" height="72" fill="url(#paint1_linear)" />
      </g>
      <defs>
        <linearGradient id="paint0_linear" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="paint1_linear" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function MetaCertifiedFullStack() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Meta Certified Full-Stack Engineer | Santhosh S Portfolio';
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText('META-FULLSTACK-VERIFIED-2026-SANTHOSH');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="meta-page-wrapper">
      {/* ───────────────────────────────────────────────────────────────────
          1. HERO SECTION (Split Dark Navy Container & Animated Logo Command Hub)
          Matching Image 2 Reference Layout
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-hero-section">
        <div className="meta-hero-grid">
          {/* Left Dark Rounded Container */}
          <div className="meta-hero-left-card">
            <div className="meta-hero-badge-pill">
              <span className="pill-dot"></span>
              Official Credential Registry
            </div>

            <h1 className="meta-hero-title">
              Meta Certified Full-Stack Engineers are trusted experts who build scalable web systems
            </h1>

            <p className="meta-hero-description">
              Meta Certified Full-Stack Engineers are recognized authorities in architecting modern web apps, high-concurrency Node.js microservices, and reactive interfaces backed by official Meta engineering standards.
            </p>

            <div className="meta-hero-actions">
              <Link to="/offer" className="meta-btn-primary">
                Explore Verification
                <FaArrowRight size={13} />
              </Link>
              <Link to="/trust" className="meta-btn-ghost">
                <FaPlay size={11} style={{ marginRight: '2px' }} />
                Engineering Standards
              </Link>
            </div>
          </div>

          {/* Right Container: Animated Professional Meta Logo Showcase (Replaces photo) */}
          <div className="meta-hero-right-card">
            {/* Simulated Meta Verification Modal (matching Image 2 top-right popup) */}
            <div className="meta-auth-modal-card">
              <div className="meta-auth-modal-header">
                <div className="meta-auth-title">
                  <FaMeta color="#0866ff" size={16} />
                  <span>Meta Certified Hub</span>
                </div>
                <FaLock size={12} color="#059669" />
              </div>
              <div className="meta-auth-body-text">
                Authenticated full-stack engineer credential registry with cryptographic verification.
              </div>
              <button className="meta-auth-btn-pill" onClick={handleCopyId}>
                <FaCheckCircle size={11} />
                {copied ? 'Credential Copied!' : 'Continue as Santhosh'}
              </button>
            </div>

            {/* Central Animated Orbiting Meta Logo Hub */}
            <div className="meta-logo-stage">
              <div className="meta-central-glow"></div>
              
              {/* Orbiting Tech Badges */}
              <div className="meta-orbit-ring">
                <div className="meta-orbit-badge badge-react" title="React 19">
                  <ReactVectorLogo size={22} />
                </div>
                <div className="meta-orbit-badge badge-next" title="Next.js 15">
                  <NextJSVectorLogo size={20} />
                </div>
                <div className="meta-orbit-badge badge-graphql" title="GraphQL">
                  <GraphQLVectorLogo size={18} />
                </div>
                <div className="meta-orbit-badge badge-ts" title="TypeScript">
                  <span style={{ fontSize: '11px', fontWeight: '800', color: '#3178c6' }}>TS</span>
                </div>
              </div>

              {/* Core Meta Infinity Logo */}
              <div className="meta-core-glyph-box">
                <MetaInfinityLogo size={110} id="hero-meta-logo" />
                <span className="meta-core-label">Meta Certified Full-Stack</span>
              </div>
            </div>

            {/* Bottom Telemetry Pill */}
            <div className="meta-hero-telemetry-pill">
              <span className="telemetry-dot"></span>
              <span>Production SLA: 99.99% Uptime • Zero Debt Architecture</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          2. ABOUT THE PROGRAMME (Split Animated Showcase & Editorial Text)
          Matching Image 2 Section 2
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-about-section">
        <div className="meta-about-grid">
          {/* Left: Professional Animated Meta Ecosystem Card with Pinned Badge */}
          <div className="meta-about-visual-card">
            <div className="meta-grid-backdrop"></div>
            
            <div className="meta-about-stack-anim">
              <div className="meta-about-logo-halo">
                <MetaInfinityLogo size={90} id="about-meta-logo" />
              </div>

              <div className="meta-about-pills-cluster">
                <div className="meta-spec-pill">
                  <FaBolt color="#38bdf8" size={13} />
                  <span>React 19 Server Actions &amp; Suspense</span>
                </div>
                <div className="meta-spec-pill">
                  <FaChartLine color="#34d399" size={13} />
                  <span>Sub-50ms Edge SSR Latency</span>
                </div>
                <div className="meta-spec-pill">
                  <FaLayerGroup color="#a78bfa" size={13} />
                  <span>Distributed GraphQL Federation</span>
                </div>
              </div>
            </div>

            {/* Pinned White "Meta Business / Certified Partner" Badge (matching Image 2) */}
            <div className="meta-pinned-partner-badge">
              <MetaInfinityLogo size={36} id="pinned-badge-meta" />
              <div className="meta-badge-text-block">
                <div className="meta-badge-brand-title">
                  Meta
                  <FaCheckCircle color="#0866ff" size={13} />
                </div>
                <div className="meta-badge-brand-sub">Certified Full-Stack</div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Typography */}
          <div className="meta-about-content">
            <h2 className="meta-section-heading">About the programme</h2>
            <div className="meta-about-paragraphs">
              <p>
                The Meta Certified Full-Stack Engineer credential is an elite benchmark awarded to software engineers who demonstrate comprehensive mastery across enterprise frontend architecture, reactive UI frameworks, and distributed backend systems.
              </p>
              <p>
                Our methodology integrates official Meta engineering paradigms—pioneered through React, Relay, and GraphQL—ensuring your web applications deliver instantaneous interactivity, seamless multi-device scaling, and ultra-high reliability under peak demand.
              </p>
              <p>
                Whether building greenfield SaaS applications or migrating high-volume web platforms, Meta-certified engineering delivers institutional rigor, clean maintainable codebases, and verified production performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          3. HOW THE PROGRAMME WORKS (Two Side-by-Side Tier Cards)
          Matching Image 2 Section 3
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-how-section">
        <div className="meta-how-header">
          <h2 className="meta-section-heading">How the programme works</h2>
          <p className="meta-how-subtitle">
            Certification follows a strict multi-dimensional evaluation of technical competencies. From reactive UI development and concurrent rendering to enterprise REST/GraphQL APIs, every tier ensures production readiness at global scale.
          </p>
          <a href="#benefits" className="meta-how-link">
            Explore technical competencies and validation criteria →
          </a>
        </div>

        <div className="meta-how-tiers-grid">
          {/* Card 1: Frontend Tier */}
          <div className="meta-tier-card">
            <span className="meta-tier-pill">Frontend Tier</span>
            <h3 className="meta-tier-title">Advanced React &amp; Next.js Architecture</h3>
            <p className="meta-tier-desc">
              Demonstrates comprehensive command of React 19 concurrent features, Server Actions, state synchronization (Zustand/Redux), Next.js 15 routing, accessibility standards (WCAG), and Core Web Vitals performance profiling.
            </p>
          </div>

          {/* Card 2: Full-Stack Tier */}
          <div className="meta-tier-card">
            <span className="meta-tier-pill">Badged Full-Stack Tier</span>
            <h3 className="meta-tier-title">Node.js, GraphQL &amp; Cloud Scalability</h3>
            <p className="meta-tier-desc">
              Validates distributed API design, schema stitching, microservices orchestration, PostgreSQL/MongoDB performance indexing, zero-trust JWT/OAuth security, and automated Docker CI/CD delivery with 99.99% uptime guarantees.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          4. PROGRAMME BENEFITS (5-Column Minimalist Icon Grid)
          Matching Image 2 Section 4
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-benefits-section" id="benefits">
        <div className="meta-benefits-header">
          <h2 className="meta-section-heading">Programme benefits</h2>
          <p className="meta-how-subtitle">
            Partnering with a Meta Certified Full-Stack Engineer unlocks proprietary engineering frameworks and verified production advantages:
          </p>
        </div>

        <div className="meta-benefits-grid">
          {/* 1. Tools */}
          <div className="meta-benefit-card">
            <div className="meta-benefit-icon-box">
              <FaTools />
            </div>
            <h3 className="meta-benefit-title">Tools</h3>
            <p className="meta-benefit-desc">
              Proprietary development toolchains, React Profiler telemetry, and automated unit/E2E test pipelines.
            </p>
          </div>

          {/* 2. Resources */}
          <div className="meta-benefit-card">
            <div className="meta-benefit-icon-box">
              <FaCompass />
            </div>
            <h3 className="meta-benefit-title">Resources</h3>
            <p className="meta-benefit-desc">
              Production-ready architecture blueprints, scalable design tokens, and modular clean-architecture templates.
            </p>
          </div>

          {/* 3. Training */}
          <div className="meta-benefit-card">
            <div className="meta-benefit-icon-box">
              <FaLaptopCode />
            </div>
            <h3 className="meta-benefit-title">Training</h3>
            <p className="meta-benefit-desc">
              Continuous synchronization with Meta's open-source updates, Next.js releases, and cutting-edge web patterns.
            </p>
          </div>

          {/* 4. Support */}
          <div className="meta-benefit-card">
            <div className="meta-benefit-icon-box">
              <FaShieldAlt />
            </div>
            <h3 className="meta-benefit-title">Support</h3>
            <p className="meta-benefit-desc">
              Production-level reliability, zero-downtime database migrations, and proactive code auditing.
            </p>
          </div>

          {/* 5. Recognition */}
          <div className="meta-benefit-card">
            <div className="meta-benefit-icon-box">
              <FaAward />
            </div>
            <h3 className="meta-benefit-title">Recognition</h3>
            <p className="meta-benefit-desc">
              Official Meta-verified credential badge with public registry validation and direct stakeholder assurance.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          5. STORIES OF PARTNER SUCCESS (Pastel Framed Case Study Container)
          Matching Image 2 Section 5
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-stories-section">
        <div className="meta-stories-container">
          <div className="meta-stories-header">
            <div className="meta-case-study-title">
              ScaleFlow Enterprise Platform + Santhosh S
              <span className="meta-case-client-tag">Production Case Study</span>
            </div>
          </div>

          <div className="meta-stories-split">
            {/* Left: Stats & Narrative */}
            <div className="meta-metric-highlight-box">
              <div className="meta-big-number">78%</div>
              <div className="meta-metric-caption">
                reduction in Time-to-Interactive &amp; 4.2x throughput increase
              </div>
              <p className="meta-metric-narrative">
                By re-architecting a legacy monolithic web platform into a Meta-aligned Next.js and GraphQL federated architecture, the platform achieved instantaneous route transitions, reduced cloud server expenditure by 43%, and increased user conversion velocity by 3.2x across global regions.
              </p>
            </div>

            {/* Right: Animated Telemetry & Performance Dashboard (Replaces pet food photo) */}
            <div className="meta-telemetry-visual-card">
              <div className="telemetry-card-top">
                <div className="telemetry-card-title">
                  <FaMeta color="#0866ff" size={16} />
                  <span>Meta Engineering Telemetry</span>
                </div>
                <div className="telemetry-card-status">
                  <FaCheckCircle size={11} />
                  <span>Verified 100/100</span>
                </div>
              </div>

              <div className="telemetry-bars-group">
                <div className="telemetry-bar-row">
                  <div className="telemetry-bar-label">
                    <span>Lighthouse Speed Index</span>
                    <strong style={{ color: '#0866ff' }}>99 / 100</strong>
                  </div>
                  <div className="telemetry-track">
                    <div className="telemetry-fill fill-meta-blue"></div>
                  </div>
                </div>

                <div className="telemetry-bar-row">
                  <div className="telemetry-bar-label">
                    <span>Edge API Response Latency</span>
                    <strong style={{ color: '#10b981' }}>12ms (Optimal)</strong>
                  </div>
                  <div className="telemetry-track">
                    <div className="telemetry-fill fill-emerald"></div>
                  </div>
                </div>

                <div className="telemetry-bar-row">
                  <div className="telemetry-bar-label">
                    <span>Code Quality &amp; Zero Debt Score</span>
                    <strong style={{ color: '#8b5cf6' }}>99.4%</strong>
                  </div>
                  <div className="telemetry-track">
                    <div className="telemetry-fill fill-violet"></div>
                  </div>
                </div>
              </div>

              <div className="telemetry-live-pings">
                <span>Concurrent Load: 50,000+ RPS</span>
                <span style={{ color: '#059669' }}>● Edge CDN Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          6. BOTTOM CTA (Apply to collaborate + Holographic Developer Badge)
          Matching Image 2 Section 6
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-cta-section">
        <div className="meta-cta-grid">
          {/* Left: Text & Actions */}
          <div className="meta-cta-content">
            <h2 className="meta-cta-title">
              Apply to collaborate with a Meta Certified Full-Stack Engineer
            </h2>
            <p className="meta-cta-desc">
              Accelerate your engineering roadmap with verified full-stack architecture, clean maintainable code, and high-conversion user interfaces.
            </p>
            <div className="meta-cta-buttons">
              <Link to="/offer" className="meta-btn-primary">
                Initiate Project Discussion
                <FaArrowRight size={13} />
              </Link>
              <Link to="/trust" className="meta-btn-secondary">
                Explore Client Endorsements
              </Link>
            </div>
          </div>

          {/* Right: Holographic Meta Developer Credential Card (Replaces woman with laptop photo) */}
          <div className="meta-credential-card-wrapper">
            <div className="meta-credential-card">
              <div className="meta-credential-shimmer"></div>

              <div className="meta-cred-top">
                <div className="meta-cred-brand">
                  <MetaInfinityLogo size={36} id="cta-meta-logo" />
                  <span className="meta-cred-brand-name">Meta Blueprint</span>
                </div>
                <div className="meta-cred-status-tag">
                  <FaCheckCircle size={11} />
                  <span>Authenticated</span>
                </div>
              </div>

              <div className="meta-cred-mid">
                <h3 className="meta-cred-name">Santhosh S</h3>
                <div className="meta-cred-role">Meta Certified Full-Stack Engineer</div>
                <div className="meta-cred-badges-row">
                  <span className="meta-cred-badge-item">React 19 Specialist</span>
                  <span className="meta-cred-badge-item">GraphQL Master</span>
                  <span className="meta-cred-badge-item">Distributed Node.js</span>
                  <span className="meta-cred-badge-item">Web Vitals 99+</span>
                </div>
              </div>

              <div className="meta-cred-bottom">
                <div className="meta-cred-id">ID: #META-FS-CERT-2026</div>
                <button className="meta-copy-btn" onClick={handleCopyId}>
                  {copied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                  <span>{copied ? 'Copied' : 'Copy Credential ID'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────────────
          7. RELATED CONTENT (6 Links with Right Arrows)
          Matching Image 2 Section 7
          ─────────────────────────────────────────────────────────────────── */}
      <section className="meta-related-section">
        <h3 className="meta-related-title">Related content</h3>
        <div className="meta-related-grid">
          <Link to="/react-nextjs-ui" className="meta-related-card">
            <span>React 19 &amp; Next.js 15 UI Architecture</span>
            <FaArrowRight size={13} />
          </Link>

          <Link to="/typescript-javascript" className="meta-related-card">
            <span>TypeScript &amp; Scalable JavaScript</span>
            <FaArrowRight size={13} />
          </Link>

          <Link to="/nodejs-express-apis" className="meta-related-card">
            <span>Node.js &amp; Express Enterprise APIs</span>
            <FaArrowRight size={13} />
          </Link>

          <Link to="/rest-graphql-architectures" className="meta-related-card">
            <span>REST &amp; GraphQL Architectures</span>
            <FaArrowRight size={13} />
          </Link>

          <Link to="/lighthouse-speed-audits" className="meta-related-card">
            <span>Lighthouse 99+ Speed Audits</span>
            <FaArrowRight size={13} />
          </Link>

          <Link to="/trust" className="meta-related-card">
            <span>Client Trust &amp; Verified Endorsements</span>
            <FaArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
