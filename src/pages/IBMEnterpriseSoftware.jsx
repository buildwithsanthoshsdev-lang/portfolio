import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronRight,
  FaServer,
  FaBolt,
  FaBrain,
  FaShieldAlt,
  FaDatabase
} from 'react-icons/fa';
import {
  SiKubernetes,
  SiApachekafka,
  SiLinux
} from 'react-icons/si';
import '../styles/IBMEnterpriseSoftware.css';

/* ─────────────────────────────────────────────────────────────────────────
   AUTHENTIC OFFICIAL LOGO VECTORS (Pure Logo Presentation)
   ───────────────────────────────────────────────────────────────────────── */

// Authentic IBM 8-Bar Official Vector Logo
function IBM8BarLogo({ width = 72, height = 28, id = 'ibm-bars-clean' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 320 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f62fe" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {/* Bar 1 */}
        <rect x="10" y="8" width="56" height="8" rx="2" />
        <rect x="90" y="8" width="94" height="8" rx="2" />
        <rect x="206" y="8" width="22" height="8" rx="2" />
        <rect x="282" y="8" width="22" height="8" rx="2" />

        {/* Bar 2 */}
        <rect x="10" y="24" width="56" height="8" rx="2" />
        <rect x="90" y="24" width="98" height="8" rx="2" />
        <rect x="206" y="24" width="30" height="8" rx="2" />
        <rect x="274" y="24" width="30" height="8" rx="2" />

        {/* Bar 3 */}
        <rect x="26" y="40" width="24" height="8" rx="2" />
        <rect x="90" y="40" width="40" height="8" rx="2" />
        <rect x="156" y="40" width="36" height="8" rx="2" />
        <rect x="206" y="40" width="42" height="8" rx="2" />
        <rect x="262" y="40" width="42" height="8" rx="2" />

        {/* Bar 4 */}
        <rect x="26" y="56" width="24" height="8" rx="2" />
        <rect x="90" y="56" width="96" height="8" rx="2" />
        <rect x="206" y="56" width="22" height="8" rx="2" />
        <rect x="244" y="56" width="22" height="8" rx="2" />
        <rect x="282" y="56" width="22" height="8" rx="2" />

        {/* Bar 5 */}
        <rect x="26" y="72" width="24" height="8" rx="2" />
        <rect x="90" y="72" width="98" height="8" rx="2" />
        <rect x="206" y="72" width="22" height="8" rx="2" />
        <rect x="240" y="72" width="30" height="8" rx="2" />
        <rect x="282" y="72" width="22" height="8" rx="2" />

        {/* Bar 6 */}
        <rect x="26" y="88" width="24" height="8" rx="2" />
        <rect x="90" y="88" width="40" height="8" rx="2" />
        <rect x="156" y="88" width="36" height="8" rx="2" />
        <rect x="206" y="88" width="22" height="8" rx="2" />
        <rect x="244" y="88" width="22" height="8" rx="2" />
        <rect x="282" y="88" width="22" height="8" rx="2" />

        {/* Bar 7 */}
        <rect x="10" y="104" width="56" height="8" rx="2" />
        <rect x="90" y="104" width="98" height="8" rx="2" />
        <rect x="206" y="104" width="22" height="8" rx="2" />
        <rect x="282" y="104" width="22" height="8" rx="2" />

        {/* Bar 8 */}
        <rect x="10" y="120" width="56" height="8" rx="2" />
        <rect x="90" y="120" width="94" height="8" rx="2" />
        <rect x="206" y="120" width="22" height="8" rx="2" />
        <rect x="282" y="120" width="22" height="8" rx="2" />
      </g>
    </svg>
  );
}

// Red Hat OpenShift Official Swirl Vector
function OpenShiftVector({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        fill="#EE0000"
        d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.228-.788-.356-1.62-.356-2.48 0-4.045 3.018-7.394 6.942-7.832A5.993 5.993 0 0 0 12 6c-3.314 0-6 2.686-6 6 0 1.258.388 2.427 1.05 3.393A7.962 7.962 0 0 1 4 12c0-4.418 3.582-8 8-8s8 3.582 8 8c0 3.385-2.106 6.28-5.086 7.425.68-.973 1.086-2.152 1.086-3.425 0-3.314-2.686-6-6-6-1.258 0-2.427.388-3.393 1.05A7.97 7.97 0 0 1 12 10c2.209 0 4 1.791 4 4 0 1.343-.664 2.531-1.684 3.256C13.435 17.785 12.748 18 12 18c-3.314 0-6-2.686-6-6 0-.69.117-1.353.333-1.971A3.994 3.994 0 0 1 10 9c2.209 0 4 1.791 4 4 0 1.105-.895 2-2 2-.552 0-1-.448-1-1s.448-1 1-1c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1c0 1.105.895 2 2 2 1.657 0 3-1.343 3-3 0-2.209-1.791-4-4-4s-4 1.791-4 4c0 3.314 2.686 6 6 6 1.18 0 2.278-.344 3.2-1.04C18.665 17.893 20 15.111 20 12c0-5.523-4.477-10-10-10H12z"
      />
    </svg>
  );
}

// IBM Watsonx AI Vector
function WatsonxVector({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <defs>
        <radialGradient id="watson-circ" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#11d3f3" />
          <stop offset="60%" stopColor="#0f62fe" />
          <stop offset="100%" stopColor="#001141" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="16" fill="url(#watson-circ)" opacity="0.95" />
      <circle cx="18" cy="18" r="7" fill="#ffffff" />
      <circle cx="18" cy="6" r="2.5" fill="#ffffff" />
      <circle cx="18" cy="30" r="2.5" fill="#ffffff" />
      <circle cx="6" cy="18" r="2.5" fill="#ffffff" />
      <circle cx="30" cy="18" r="2.5" fill="#ffffff" />
      <line x1="18" y1="8.5" x2="18" y2="11" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="25" x2="18" y2="27.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="8.5" y1="18" x2="11" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <line x1="25" y1="18" x2="27.5" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// IBM MQ Message Vector
function IBMMQVector({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="5" rx="2" fill="#0f62fe" />
      <rect x="2" y="11" width="20" height="5" rx="2" fill="#2563eb" />
      <rect x="2" y="18" width="20" height="5" rx="2" fill="#60a5fa" />
      <circle cx="6" cy="6.5" r="1" fill="#ffffff" />
      <circle cx="6" cy="13.5" r="1" fill="#ffffff" />
      <circle cx="6" cy="20.5" r="1" fill="#ffffff" />
      <path d="M10 6.5h8M10 13.5h8M10 20.5h8" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function IBMEnterpriseSoftware() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'IBM Enterprise Software | Santhosh S Portfolio';
  }, []);

  return (
    <div className="ibm-page-wrapper">
      {/* ── 1. HERO SECTION (LangGraph Reference Format) ── */}
      <section className="ibm-hero-section">
        <div className="ibm-container">
          <div className="ibm-hero-grid">
            <div className="ibm-hero-content">
              <span className="ibm-eyebrow">IBM Enterprise Software</span>
              <h1 className="ibm-hero-title">
                Bring enterprise resilience to life with IBM software
              </h1>
              <p className="ibm-hero-description">
                Architect hybrid cloud multi-cluster infrastructures, zero-loss message queuing with IBM MQ, and governed generative AI with IBM Watsonx.
              </p>
              <div className="ibm-hero-cta-group">
                <Link to="/offer" className="ibm-btn-primary">
                  <span>Start with IBM Enterprise</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="ibm-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('ibm-hybrid');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Architecture</span>
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (NO WORDS, ONLY LOGOS) */}
            <div className="ibm-white-logo-box" aria-label="IBM Enterprise Ecosystem">
              <div className="ibm-visual-glow"></div>
              <div className="ibm-visual-grid-bg"></div>

              {/* Core Trio Logos */}
              <div className="ibm-center-trio">
                <div className="ibm-core-logo ibm-mark" title="IBM Enterprise">
                  <IBM8BarLogo width={84} height={34} id="trio-ibm" />
                </div>
                <div className="ibm-core-logo openshift" title="Red Hat OpenShift">
                  <OpenShiftVector size={52} />
                </div>
                <div className="ibm-core-logo watsonx" title="IBM Watsonx AI">
                  <WatsonxVector size={50} />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="ibm-satellite-logo mq" title="IBM MQ Messaging">
                <IBMMQVector size={30} />
              </div>
              <div className="ibm-satellite-logo k8s" title="Kubernetes">
                <SiKubernetes size={30} />
              </div>
              <div className="ibm-satellite-logo kafka" title="Apache Kafka">
                <SiApachekafka size={28} />
              </div>
              <div className="ibm-satellite-logo linux" title="Linux &amp; LinuxONE">
                <SiLinux size={28} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ALTERNATING SPLIT 1 (Image on Left, Text on Right) ── */}
      <section className="ibm-split-section" id="ibm-hybrid">
        <div className="ibm-container">
          <div className="ibm-split-grid reverse">
            <div className="ibm-split-content">
              <h2 className="ibm-split-title">
                Multi-Cluster Hybrid Cloud &amp; OpenShift Architecture
              </h2>
              <p className="ibm-split-desc">
                Replace brittle monolithic infrastructure with hardened enterprise container platforms. Red Hat OpenShift and IBM Cloud Paks enable automated multi-cluster active-active failover, GitOps pipelines, and zero single points of failure across bare-metal and public clouds.
              </p>
              <Link to="/offer" className="ibm-btn-primary">
                <span>Explore Hybrid Cloud</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Left: Pure White Box Logo Display */}
            <div className="ibm-feature-box">
              <div className="ibm-visual-glow"></div>
              <div className="ibm-center-trio">
                <div className="ibm-core-logo openshift" title="Red Hat OpenShift">
                  <OpenShiftVector size={48} />
                </div>
                <div className="ibm-core-logo ibm-mark" title="IBM Enterprise">
                  <IBM8BarLogo width={76} height={30} id="feat-ibm" />
                </div>
                <div className="ibm-core-logo" style={{ color: '#326ce5' }} title="Kubernetes">
                  <SiKubernetes size={46} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. ALTERNATING SPLIT 2 (Text on Left, Image on Right) ── */}
      <section className="ibm-split-section">
        <div className="ibm-container">
          <div className="ibm-split-grid">
            <div className="ibm-split-content">
              <h2 className="ibm-split-title">
                Zero-Loss Messaging &amp; Enterprise MQ Transaction Bus
              </h2>
              <p className="ibm-split-desc">
                Safeguard mission-critical business transactions with hardened enterprise queuing. IBM MQ and Event Streams connect distributed banking, payment ledgers, and logistics backends with sub-millisecond point-to-point latency and guaranteed exactly-once delivery.
              </p>
              <Link to="/offer" className="ibm-btn-primary">
                <span>Explore Enterprise MQ</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Right: Pure White Box Logo Display */}
            <div className="ibm-feature-box">
              <div className="ibm-visual-glow"></div>
              <div className="ibm-center-trio">
                <div className="ibm-core-logo" style={{ color: '#0f62fe' }} title="IBM MQ">
                  <IBMMQVector size={46} />
                </div>
                <div className="ibm-core-logo" style={{ color: '#231f20' }} title="Apache Kafka">
                  <SiApachekafka size={46} />
                </div>
                <div className="ibm-core-logo" style={{ color: '#0f62fe' }} title="IBM Db2">
                  <FaDatabase size={42} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. INNOVATIONS SECTION (2 Preview Cards) ── */}
      <section className="ibm-innovations-section">
        <div className="ibm-container">
          <h2 className="ibm-section-heading">
            Discover new innovations and offerings across IBM enterprise technologies.
          </h2>

          <div className="ibm-innovations-grid">
            {/* Card 1 */}
            <div className="ibm-innovation-card">
              <div className="ibm-innovation-preview">
                <div className="ibm-preview-logos">
                  <div className="ibm-preview-logo-item" style={{ color: '#ee0000' }}>
                    <OpenShiftVector size={36} />
                  </div>
                  <div className="ibm-preview-logo-item" style={{ color: '#326ce5' }}>
                    <SiKubernetes size={36} />
                  </div>
                </div>
              </div>
              <p className="ibm-innovation-caption">
                Deterministic multi-zone cluster failover for fault-tolerant state recovery and continuous zero-downtime uptime.
              </p>
            </div>

            {/* Card 2 */}
            <div className="ibm-innovation-card">
              <div className="ibm-innovation-preview">
                <div className="ibm-preview-logos">
                  <div className="ibm-preview-logo-item">
                    <WatsonxVector size={36} />
                  </div>
                  <div className="ibm-preview-logo-item" style={{ color: '#0f62fe' }}>
                    <IBM8BarLogo width={52} height={20} id="innov-ibm" />
                  </div>
                </div>
              </div>
              <p className="ibm-innovation-caption">
                Enterprise foundation model tuning with zero data leakage and real-time regulatory compliance guardrails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. STATEMENT BANNER ── */}
      <section className="ibm-banner-strip-section">
        <div className="ibm-banner-strip-inner">
          <h2 className="ibm-strip-title">
            Scale enterprise execution with mission-critical IBM governance
          </h2>
          <p className="ibm-strip-desc">
            Deploy hardened hybrid cloud workloads with 99.999% SLA availability, sub-millisecond messaging latency, and auditable security traces.
          </p>
          <Link to="/offer" className="ibm-btn-primary">
            <span>Start Building with IBM Enterprise</span>
            <FaArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* ── 6. 2x2 RESOURCE MATRIX ("Here's everything...") ── */}
      <section className="ibm-matrix-section">
        <div className="ibm-container">
          <h2 className="ibm-section-heading">
            Here's everything the IBM Enterprise Architecture Centre has to offer.
          </h2>

          <div className="ibm-matrix-grid-2x2">
            {/* Box 1 */}
            <div className="ibm-matrix-card">
              <div>
                <div className="ibm-matrix-icon-circle">
                  <FaServer />
                </div>
                <h3 className="ibm-matrix-card-title">Hybrid Cloud &amp; OpenShift</h3>
                <p className="ibm-matrix-card-desc">
                  Multi-cluster Kubernetes orchestration across bare-metal and hyperscalers with automated GitOps pipelines and zero vendor lock-in.
                </p>
              </div>
              <Link to="/offer" className="ibm-matrix-card-link">
                <span>Explore OpenShift</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Box 2 */}
            <div className="ibm-matrix-card">
              <div>
                <div className="ibm-matrix-icon-circle">
                  <FaBolt />
                </div>
                <h3 className="ibm-matrix-card-title">Zero-Loss IBM MQ Bus</h3>
                <p className="ibm-matrix-card-desc">
                  Transactional messaging bus delivering exactly-once message processing, cross-datacenter queue clustering, and Kafka stream bridges.
                </p>
              </div>
              <Link to="/offer" className="ibm-matrix-card-link">
                <span>Explore message queues</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Box 3 */}
            <div className="ibm-matrix-card">
              <div>
                <div className="ibm-matrix-icon-circle">
                  <FaBrain />
                </div>
                <h3 className="ibm-matrix-card-title">Watsonx AI &amp; Governance</h3>
                <p className="ibm-matrix-card-desc">
                  Fine-tuned enterprise foundation models with automated lineage auditing, hallucination suppression, and EU AI Act compliance monitoring.
                </p>
              </div>
              <Link to="/offer" className="ibm-matrix-card-link">
                <span>Explore Watsonx</span>
                <FaArrowRight size={12} />
              </Link>
            </div>

            {/* Box 4 */}
            <div className="ibm-matrix-card">
              <div>
                <div className="ibm-matrix-icon-circle">
                  <FaShieldAlt />
                </div>
                <h3 className="ibm-matrix-card-title">Zero-Trust Guardium Security</h3>
                <p className="ibm-matrix-card-desc">
                  Hardware-accelerated pervasive data encryption, real-time database activity monitoring, and automated threat quarantine mechanisms.
                </p>
              </div>
              <Link to="/offer" className="ibm-matrix-card-link">
                <span>Explore zero-trust</span>
                <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. 3 NEWS/ECOSYSTEM CARDS ("Stay updated on the latest...") ── */}
      <section className="ibm-news-section">
        <div className="ibm-container">
          <h2 className="ibm-section-heading">
            Stay updated on the latest innovations in IBM enterprise software.
          </h2>

          <div className="ibm-news-grid-3">
            {/* News 1 */}
            <div className="ibm-news-card">
              <h4 className="ibm-news-title">IBM Cloud Pak for Integration</h4>
              <p className="ibm-news-desc">
                Connect enterprise APIs, event streams, and legacy message queues with unified API lifecycle management and automated governance.
              </p>
              <Link to="/offer" className="ibm-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </Link>
            </div>

            {/* News 2 */}
            <div className="ibm-news-card">
              <h4 className="ibm-news-title">Watsonx.governance Suite</h4>
              <p className="ibm-news-desc">
                Automate model evaluation, bias monitoring, and regulatory compliance reporting across enterprise LLMs and generative pipelines.
              </p>
              <Link to="/offer" className="ibm-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </Link>
            </div>

            {/* News 3 */}
            <div className="ibm-news-card">
              <h4 className="ibm-news-title">LinuxONE &amp; Pervasive Encryption</h4>
              <p className="ibm-news-desc">
                Deploy mission-critical core banking and transactional ledgers on LinuxONE systems with 99.999% SLA uptime and cryptographic isolation.
              </p>
              <Link to="/offer" className="ibm-news-link">
                <span>Learn more</span>
                <FaArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
