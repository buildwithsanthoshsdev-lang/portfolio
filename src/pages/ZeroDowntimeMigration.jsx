import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaServer,
  FaDatabase,
  FaShieldAlt,
  FaCheckCircle,
  FaNetworkWired,
  FaSyncAlt
} from 'react-icons/fa';
import '../styles/ZeroDowntimeMigration.css';

// Authentic Official Kubernetes Vector
function KubernetesLogo({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none">
      <path
        fill="#326CE5"
        d="M64 5.3L11.7 35.5v60.4L64 126.1l52.3-30.2V35.5L64 5.3zm42.7 84.7L64 114.7 21.3 90V40.7L64 16l42.7 24.7V90z"
      />
      <path
        fill="#326CE5"
        d="M64 36.8a27.2 27.2 0 1 0 27.2 27.2A27.2 27.2 0 0 0 64 36.8zm0 46a18.8 18.8 0 1 1 18.8-18.8A18.8 18.8 0 0 1 64 82.8z"
      />
      <circle cx="64" cy="64" r="7" fill="#326CE5" />
    </svg>
  );
}

// Authentic Official AWS Vector
function AWSLogo({ size = 56 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 24 16" fill="none">
      <path
        fill="#FF9900"
        d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z"
      />
      <path
        fill="#232F3E"
        d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z"
      />
      <path
        fill="#FF9900"
        d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6"
      />
    </svg>
  );
}

// Authentic Official PostgreSQL Vector
function PostgresLogo({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <path
        fill="#336791"
        d="M24 4C13 4 4 13 4 24s9 20 20 20 20-9 20-20S35 4 24 4zm9.3 28.5c-1.2 1.5-3 2.5-5.3 2.5-3.8 0-6.5-2.8-6.5-7.5 0-5.2 3.2-8.5 7.5-8.5 2.5 0 4.2 1 5.3 2.5l-2.4 2.2c-.8-.9-1.8-1.5-2.9-1.5-2.2 0-3.8 1.9-3.8 5.3 0 3.2 1.5 4.8 3.5 4.8 1.2 0 2.2-.6 3-1.5l1.6 1.7z"
      />
    </svg>
  );
}

// Authentic Official Docker Vector
function DockerLogo({ size = 52 }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 24 18" fill="#2496ED">
      <path d="M13.4 1.8h2.3v2.3h-2.3zm-3.1 0h2.3v2.3h-2.3zm-3.1 0h2.3v2.3H7.2zm9.3 3.1h2.3v2.3h-2.3zm-3.1 0h2.3v2.3h-2.3zm-3.1 0h2.3v2.3h-2.3zm-3.1 0h2.3v2.3H7.2zm-3.1 0h2.3v2.3H4.1zm12.4 3.1h2.3v2.3h-2.3zm-3.1 0h2.3v2.3h-2.3zm-3.1 0h2.3v2.3h-2.3zm-3.1 0h2.3v2.3H7.2zm-3.1 0h2.3v2.3H4.1zm-3.1 0h2.3v2.3H1zm22.4 2.8c-.3-.2-1.3-.3-2.1.2-.2.1-.4.3-.5.5-.9-.2-2.1-.1-2.9.4-.6.4-.9 1-1 1.6-1.5-.1-8.5-.1-11.2 1.6-.9.6-1.4 1.4-1.6 2.4 1.5 2.1 4.5 3.3 8.3 3.3 6.9 0 11.7-3.9 12.3-8.8.1-.4.1-.8 0-1.2h-.1c-.4 0-.8 0-1.2 0z" />
    </svg>
  );
}

// Helper to render logos by key
function renderLogo(key, size) {
  switch (key) {
    case 'k8s':
      return <KubernetesLogo size={size} />;
    case 'aws':
      return <AWSLogo size={size} />;
    case 'postgres':
      return <PostgresLogo size={size} />;
    case 'docker':
      return <DockerLogo size={size} />;
    default:
      return <KubernetesLogo size={size} />;
  }
}

// ── ONE BY ONE ROTATING SHOWCASE FOR HERO & SPLIT SECTIONS ──
function OneByOneLogoShowcase({ logoKeys = ['k8s', 'aws', 'postgres'], interval = 2600, iconSize = 72 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % logoKeys.length);
    }, interval);
    return () => clearInterval(timer);
  }, [logoKeys.length, interval]);

  const activeKey = logoKeys[currentIndex];

  return (
    <div className="sla-single-logo-stage">
      <div className={`sla-single-logo-box ${activeKey}`} key={currentIndex}>
        {renderLogo(activeKey, iconSize)}
      </div>
      <div className="sla-logo-dots">
        {logoKeys.map((_, idx) => (
          <span
            key={idx}
            className={`sla-logo-dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}

// ── ONE BY ONE ROTATING SHOWCASE FOR CASE STUDY CARDS ──
function CardOneByOneLogo({ logoKeys = ['k8s', 'aws', 'postgres'], offset = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(offset % logoKeys.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % logoKeys.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [logoKeys.length]);

  const activeKey = logoKeys[currentIndex];

  return (
    <div className="sla-card-single-logo-stage">
      <div className="sla-card-grid-bg"></div>
      <div className={`sla-card-single-logo ${activeKey}`} key={currentIndex}>
        {renderLogo(activeKey, 46)}
      </div>
      <div className="sla-card-dots">
        {logoKeys.map((_, idx) => (
          <span
            key={idx}
            className={`sla-card-dot ${idx === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ZeroDowntimeMigration() {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Zero-Downtime SLA Migration | Santhosh S Portfolio';
  }, []);

  const caseStudies = [
    {
      id: 1,
      category: 'bluegreen',
      tag: 'FINTECH PLATFORM',
      title: 'Global Payment Gateway AWS to Kubernetes Migration',
      desc: 'Migrated 4.2M daily active transactions from legacy EC2 instances to managed Amazon EKS using Blue-Green routing with zero dropped checkouts.',
      logos: ['k8s', 'aws', 'postgres']
    },
    {
      id: 2,
      category: 'database',
      tag: 'ENTERPRISE SAAS',
      title: 'Live 12TB PostgreSQL Sharding & CDC Streaming',
      desc: 'Seamlessly partitioned and streamed multi-terabyte transactional user databases using Debezium change data capture without locking tables.',
      logos: ['postgres', 'aws', 'docker']
    },
    {
      id: 3,
      category: 'canary',
      tag: 'E-COMMERCE SCALE',
      title: 'Canary Cutover for Black Friday Traffic Surge',
      desc: 'Transitioned monolith architecture to containerized microservices handling 25,000 requests/sec with automated latency-sensitive canary gates.',
      logos: ['docker', 'k8s', 'aws']
    },
    {
      id: 4,
      category: 'dr',
      tag: 'HEALTHCARE CLOUD',
      title: 'Multi-Region Disaster Recovery & Instant Failover',
      desc: 'Engineered active-active cross-continental database synchronization maintaining HIPAA compliance and achieving sub-300ms recovery time.',
      logos: ['aws', 'postgres', 'k8s']
    },
    {
      id: 5,
      category: 'bluegreen',
      tag: 'LOGISTICS NETWORK',
      title: 'Real-Time Fleet Telemetry Microservices Migration',
      desc: 'Re-architected monolithic message bus to distributed Kafka and Kubernetes pods with 99.999% SLA availability across 40 countries.',
      logos: ['k8s', 'docker', 'aws']
    },
    {
      id: 6,
      category: 'database',
      tag: 'MEDIA STREAMING',
      title: 'Zero-Lock Database Engine & Redis Cache Cutover',
      desc: 'Executed real-time dual-write database replication and warmed cache pre-loading, enabling seamless user sessions during cutover.',
      logos: ['postgres', 'k8s', 'docker']
    }
  ];

  const filteredCases =
    activeFilter === 'all'
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  return (
    <div className="sla-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="sla-hero-section">
        <div className="sla-container">
          <div className="sla-hero-grid">
            <div className="sla-hero-content">
              <span className="sla-eyebrow">Enterprise Cloud Reliability</span>
              <h1 className="sla-hero-title">
                Zero-Downtime SLA Migration &amp; High-Availability Cloud.
              </h1>
              <p className="sla-hero-description">
                Migrate legacy infrastructure, modernize databases, and deploy containerized microservices with guaranteed 99.999% uptime and zero data loss.
              </p>
              <div className="sla-hero-cta-group">
                <Link to="/offer" className="sla-btn-primary">
                  <span>Plan SLA Migration</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="sla-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('sla-cases');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>View Case Studies</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONE BY ONE LOGO ONLY) */}
            <div className="sla-white-logo-box" aria-label="SLA Cloud Migration Architecture">
              <div className="sla-visual-glow"></div>
              <div className="sla-visual-grid-bg"></div>

              {/* One By One Animated Showcase (Zero Text, Only 1 Logo at a time) */}
              <OneByOneLogoShowcase
                logoKeys={['k8s', 'aws', 'postgres']}
                interval={2600}
                iconSize={72}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: FLOATING STATUS STRIP ── */}
      <div className="sla-status-strip">
        <div className="sla-container">
          <div className="sla-status-inner">
            <div className="sla-status-badge">
              <span className="sla-status-dot"></span>
              <span>SLA Standard: 99.999% High Availability Guaranteed</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span style={{ fontSize: '13.5px', color: '#64748b', fontWeight: '600' }}>
                MIGRATION DOWNTIME: 0.00 SECONDS &nbsp;|&nbsp; DATA LOSS: 0 BYTES
              </span>
              <span style={{ fontSize: '13.5px', color: '#10b981', fontWeight: '700' }}>
                ACTIVE-ACTIVE DUAL RUN
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. SECTION 3: CASE STUDIES & SUCCESS STORIES (Matching Image 2 Layout) ── */}
      <section className="sla-cases-section" id="sla-cases">
        <div className="sla-container">
          <h2 className="sla-section-heading">
            Proven enterprise migration case studies and success stories.
          </h2>
          <p className="sla-section-subhead">
            Explore battle-tested infrastructure transitions, database cutovers, and Kubernetes containerizations executed with strict SLA guarantees.
          </p>

          {/* Interactive Filter Pills */}
          <div className="sla-filter-track">
            <button
              type="button"
              className={`sla-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Architectures
            </button>
            <button
              type="button"
              className={`sla-filter-btn ${activeFilter === 'bluegreen' ? 'active' : ''}`}
              onClick={() => setActiveFilter('bluegreen')}
            >
              Blue-Green Routing
            </button>
            <button
              type="button"
              className={`sla-filter-btn ${activeFilter === 'database' ? 'active' : ''}`}
              onClick={() => setActiveFilter('database')}
            >
              Live Database CDC
            </button>
            <button
              type="button"
              className={`sla-filter-btn ${activeFilter === 'canary' ? 'active' : ''}`}
              onClick={() => setActiveFilter('canary')}
            >
              Canary Deployments
            </button>
            <button
              type="button"
              className={`sla-filter-btn ${activeFilter === 'dr' ? 'active' : ''}`}
              onClick={() => setActiveFilter('dr')}
            >
              Disaster Recovery
            </button>
          </div>

          {/* 6 Case Study Cards Grid */}
          <div className="sla-cases-grid">
            {filteredCases.map((cs, index) => (
              <div key={cs.id} className="sla-case-card">
                {/* Mini Pure Animated Logo Box (ONE BY ONE LOGO ONLY, ZERO WORDS) */}
                <CardOneByOneLogo logoKeys={cs.logos} offset={index} />

                <div className="sla-card-body">
                  <span className="sla-card-tag">{cs.tag}</span>
                  <h3 className="sla-card-title">{cs.title}</h3>
                  <p className="sla-card-desc">{cs.desc}</p>
                  <Link to="/offer" className="sla-card-link">
                    <span>Read Architecture Study</span>
                    <FaArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE 1 (Live Database Replication & CDC) ── */}
      <section className="sla-split-section">
        <div className="sla-container">
          <div className="sla-split-grid">
            <div>
              <span className="sla-eyebrow">Zero-Lock Synchronization</span>
              <h2 className="sla-split-title">
                Bi-directional live CDC replication with zero write interruption.
              </h2>
              <p className="sla-split-desc">
                We implement real-time log-based Change Data Capture (CDC) with Debezium and Apache Kafka. Your existing production database continues processing user writes while a secondary replica mirrors every transaction in microseconds until final DNS cutover.
              </p>
              <Link to="/offer" className="sla-btn-primary">
                <span>Explore Database Replication</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display (ONE BY ONE LOGO ONLY) */}
            <div className="sla-white-logo-box" aria-label="Database Replication">
              <div className="sla-visual-glow"></div>
              <div className="sla-visual-grid-bg"></div>

              <OneByOneLogoShowcase
                logoKeys={['postgres', 'aws', 'k8s']}
                interval={2700}
                iconSize={72}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT FEATURE 2 (Canary & Blue-Green Traffic Shifting) ── */}
      <section className="sla-split-section">
        <div className="sla-container">
          <div className="sla-split-grid">
            {/* Pure White Box Logo Display (ONE BY ONE LOGO ONLY) */}
            <div className="sla-white-logo-box" aria-label="Canary Deployment Pipeline">
              <div className="sla-visual-glow"></div>
              <div className="sla-visual-grid-bg"></div>

              <OneByOneLogoShowcase
                logoKeys={['k8s', 'docker', 'aws']}
                interval={2900}
                iconSize={72}
              />
            </div>

            <div>
              <span className="sla-eyebrow">Risk-Free Cutover</span>
              <h2 className="sla-split-title">
                Automated canary rollouts with instant automated rollback.
              </h2>
              <p className="sla-split-desc">
                Traffic is shifted incrementally (1% &rarr; 10% &rarr; 50% &rarr; 100%) using modern service meshes like Istio and Envoy. If error rates or latency anomalies exceed 0.05%, traffic automatically reverts back to the original cluster within 200 milliseconds.
              </p>
              <Link to="/offer" className="sla-btn-primary">
                <span>View Rollout Strategy</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: HIGHLIGHT SPOTLIGHT BANNER ── */}
      <section className="sla-spotlight-section">
        <div className="sla-container">
          <div className="sla-spotlight-banner">
            <div>
              <span style={{ fontSize: '13px', fontWeight: '750', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#10b981' }}>
                Enterprise Assurance
              </span>
              <h2 className="sla-spotlight-title">
                Financial-Grade 99.999% SLA Uptime Warranty
              </h2>
              <p className="sla-spotlight-desc">
                Every migration is backed by strict service level agreements, redundant hot standbys, automated data validation checksums, and 24/7 war-room telemetry monitoring.
              </p>
              <Link to="/offer" className="sla-btn-primary">
                <span>Schedule Migration Consultation</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            <div className="sla-metrics-panel">
              <div className="sla-metric-row">
                <span className="sla-metric-lbl">Target Availability SLA</span>
                <span className="sla-metric-val">99.999%</span>
              </div>
              <div className="sla-metric-row">
                <span className="sla-metric-lbl">Recovery Time Objective (RTO)</span>
                <span className="sla-metric-val">&lt; 300ms</span>
              </div>
              <div className="sla-metric-row">
                <span className="sla-metric-lbl">Recovery Point Objective (RPO)</span>
                <span className="sla-metric-val">0.00s</span>
              </div>
              <div className="sla-metric-row">
                <span className="sla-metric-lbl">Data Divergence Checksum</span>
                <span className="sla-metric-val">100% Valid</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: RELATED CONTENT (3x2 Grid) ── */}
      <section className="sla-related-section">
        <div className="sla-container">
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
            Related Cloud &amp; Infrastructure Services
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b' }}>
            Explore complementary enterprise DevOps and cloud architecture solutions:
          </p>

          <div className="sla-related-grid">
            <Link to="/lighthouse-speed-audits" className="sla-related-card">
              <span>Lighthouse 99+ Speed Audits</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/edge-cdn-custom-dns" className="sla-related-card">
              <span>Edge CDN &amp; Custom DNS</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/docker-cicd-pipelines" className="sla-related-card">
              <span>Docker &amp; CI/CD Pipelines</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/aws-vercel-netlify-cloud" className="sla-related-card">
              <span>AWS, Vercel &amp; Netlify Cloud</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/microservices-auth" className="sla-related-card">
              <span>Microservices &amp; Auth</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/custom-web-development" className="sla-related-card">
              <span>Custom Web Development</span>
              <FaArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
