import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaGlobe,
  FaShieldAlt,
  FaBolt,
  FaNetworkWired,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiCloudflare
} from 'react-icons/si';
import '../styles/EdgeCDNCustomDNS.css';

// Authentic Official AWS Vector
function AWSLogo({ size = 52 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 24 16" fill="none">
      <path fill="#FF9900" d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z" />
      <path fill="#232F3E" d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z" />
      <path fill="#FF9900" d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6" />
    </svg>
  );
}

// Authentic Official Fastly Vector
function FastlyLogo({ size = 50 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.9 1.1C5.9 1.1 1.1 5.9 1.1 11.9c0 6 4.8 10.8 10.8 10.8s10.8-4.8 10.8-10.8c0-6-4.8-10.8-10.8-10.8zm5.7 13.9h-3.4v-4.5c0-.9-.3-1.4-1.1-1.4-.9 0-1.4.6-1.4 1.5v4.4H8.3V8.8h3.3v1.3c.5-.9 1.5-1.5 2.6-1.5 1.9 0 3.4 1.3 3.4 3.7v2.7z" />
    </svg>
  );
}

export default function EdgeCDNCustomDNS() {
  const [activeTab, setActiveTab] = useState('anycast');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Edge CDN & Custom DNS | Santhosh S Portfolio';
  }, []);

  const tabData = {
    anycast: {
      title: 'Global Anycast DNS & Edge Network',
      desc: 'Route user requests to the closest geographic point of presence across 310+ global data centers with sub-10ms DNS resolution and automatic failover.',
      stat: '59% faster TTFB',
      statLabel: 'Achieved across global edge nodes compared to legacy unicast DNS.'
    },
    ddos: {
      title: 'Unmetered L3/L4 & L7 DDoS Mitigation',
      desc: 'Absorb multi-terabit volumetric cyberattacks and sophisticated application layer HTTP flood threats with zero performance penalty or origin downtime.',
      stat: '192 Tbps',
      statLabel: 'Global network edge mitigation capacity with automated BGP scrubbers.'
    },
    caching: {
      title: 'Dynamic Asset & API Edge Caching',
      desc: 'Serve personalized static assets, compressed WebP/AVIF images, and stale-while-revalidate REST responses directly from edge RAM caches.',
      stat: '96.4%',
      statLabel: 'Origin cache hit ratio reducing server load and bandwidth costs.'
    },
    routing: {
      title: 'Latency-Based Geo-Steering & Failover',
      desc: 'Dynamically balance incoming traffic between multi-region AWS and hybrid cloud origin servers using real-time health probe telemetry.',
      stat: '< 500 ms',
      statLabel: 'Automated failover convergence time when origin outages trigger.'
    }
  };

  return (
    <div className="cdn-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="cdn-hero-section">
        <div className="cdn-container">
          <div className="cdn-hero-grid">
            <div className="cdn-hero-content">
              <span className="cdn-eyebrow">Edge Performance &amp; Security</span>
              <h1 className="cdn-hero-title">
                Sub-millisecond delivery with Edge CDN &amp; Custom DNS.
              </h1>
              <p className="cdn-hero-description">
                Accelerate website speed, protect origin servers against DDoS attacks, and configure high-availability Anycast DNS across 310+ global edge locations.
              </p>
              <div className="cdn-hero-cta-group">
                <Link to="/offer" className="cdn-btn-primary">
                  <span>Configure Edge Network</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="cdn-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('cdn-discovery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Architecture</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONLY 3 LOGOS: Cloudflare, AWS, Fastly) */}
            <div className="cdn-white-logo-box" aria-label="Edge CDN Architecture Ecosystem">
              <div className="cdn-visual-glow"></div>
              <div className="cdn-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="cdn-center-connector"></div>

              {/* Core Trio: Cloudflare, AWS CloudFront, Fastly (Enlarged, Zero Text) */}
              <div className="cdn-center-trio">
                <div className="cdn-core-logo cloudflare" title="Cloudflare Anycast">
                  <SiCloudflare size={62} />
                </div>
                <div className="cdn-core-logo aws" title="AWS Route 53 & CloudFront">
                  <AWSLogo size={62} />
                </div>
                <div className="cdn-core-logo fastly" title="Fastly Edge Cloud">
                  <FastlyLogo size={56} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: FLOATING STATUS STRIP ── */}
      <div className="cdn-status-strip">
        <div className="cdn-container">
          <div className="cdn-status-inner">
            <div className="cdn-status-badge">
              <span className="cdn-status-dot"></span>
              <span>Global Anycast Network: 310+ PoPs Operational</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <span style={{ fontSize: '13.5px', color: '#64748b', fontWeight: '600' }}>DNS PROPAGATION: &lt; 2 SECONDS</span>
              <span style={{ fontSize: '13.5px', color: '#10a37f', fontWeight: '700' }}>SLA: 99.999% UPTIME</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. SECTION 3: TABBED DISCOVERY SHOWCASE (Matching Image 2 Section 2) ── */}
      <section className="cdn-tabs-section" id="cdn-discovery">
        <div className="cdn-container">
          <div style={{ textAlign: 'center' }}>
            <span className="cdn-eyebrow">Enterprise Telemetry</span>
            <h2 className="cdn-section-heading">
              Accelerate global performance where users discover and connect.
            </h2>
          </div>

          <div className="cdn-tabs-track">
            <button
              type="button"
              className={`cdn-tab-btn ${activeTab === 'anycast' ? 'active' : ''}`}
              onClick={() => setActiveTab('anycast')}
            >
              Global Anycast
            </button>
            <button
              type="button"
              className={`cdn-tab-btn ${activeTab === 'ddos' ? 'active' : ''}`}
              onClick={() => setActiveTab('ddos')}
            >
              DDoS Protection
            </button>
            <button
              type="button"
              className={`cdn-tab-btn ${activeTab === 'caching' ? 'active' : ''}`}
              onClick={() => setActiveTab('caching')}
            >
              Edge Caching
            </button>
            <button
              type="button"
              className={`cdn-tab-btn ${activeTab === 'routing' ? 'active' : ''}`}
              onClick={() => setActiveTab('routing')}
            >
              Smart Routing
            </button>
          </div>

          <div className="cdn-discovery-grid">
            {/* Pure White Box Logo Display */}
            <div className="cdn-white-logo-box" aria-label="Edge Infrastructure Core">
              <div className="cdn-visual-glow"></div>
              <div className="cdn-visual-grid-bg"></div>

              <div className="cdn-center-connector"></div>

              <div className="cdn-center-trio">
                <div
                  className="cdn-core-logo cloudflare"
                  title="Cloudflare"
                  style={activeTab === 'anycast' || activeTab === 'ddos' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#f38020', boxShadow: '0 20px 45px rgba(243, 128, 32, 0.35)' } : { opacity: 0.85 }}
                >
                  <SiCloudflare size={62} />
                </div>
                <div
                  className="cdn-core-logo aws"
                  title="AWS CloudFront"
                  style={activeTab === 'caching' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#ff9900', boxShadow: '0 20px 45px rgba(255, 153, 0, 0.35)' } : { opacity: 0.85 }}
                >
                  <AWSLogo size={62} />
                </div>
                <div
                  className="cdn-core-logo fastly"
                  title="Fastly"
                  style={activeTab === 'routing' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#ff282d', boxShadow: '0 20px 45px rgba(255, 40, 45, 0.35)' } : { opacity: 0.85 }}
                >
                  <FastlyLogo size={56} />
                </div>
              </div>
            </div>

            <div>
              <div className="cdn-stat-number">{tabData[activeTab].stat}</div>
              <p className="cdn-stat-desc">{tabData[activeTab].statLabel}</p>
              <h3 style={{ fontSize: '20px', fontWeight: '750', color: '#0f172a', marginBottom: '10px' }}>
                {tabData[activeTab].title}
              </h3>
              <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#475569', marginBottom: '24px' }}>
                {tabData[activeTab].desc}
              </p>
              <Link to="/offer" className="cdn-btn-primary">
                <span>Deploy Edge Solution</span>
                <FaArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: SPLIT FEATURE 1 (Smart Edge Routing & Security) ── */}
      <section className="cdn-split-section">
        <div className="cdn-container">
          <div className="cdn-split-grid">
            <div>
              <span className="cdn-eyebrow">Intelligent Delivery</span>
              <h2 className="cdn-split-title">
                Accelerate global traffic with programmable edge computing.
              </h2>
              <p className="cdn-split-desc">
                Execute lightweight TypeScript functions right at the edge using Cloudflare Workers and Fastly Compute@Edge. Modify response headers, enforce JWT authentication, and run A/B split routing without hitting your origin database.
              </p>
              <Link to="/offer" className="cdn-btn-primary">
                <span>Explore Edge Compute</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="cdn-white-logo-box" aria-label="Edge Compute Stack">
              <div className="cdn-visual-glow"></div>
              <div className="cdn-visual-grid-bg"></div>

              <div className="cdn-center-connector"></div>

              <div className="cdn-center-trio">
                <div className="cdn-core-logo cloudflare" title="Cloudflare">
                  <SiCloudflare size={62} />
                </div>
                <div className="cdn-core-logo aws" title="AWS">
                  <AWSLogo size={62} />
                </div>
                <div className="cdn-core-logo fastly" title="Fastly">
                  <FastlyLogo size={56} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: SPLIT FEATURE 2 (Reversed - Automated DNS Health Checks) ── */}
      <section className="cdn-split-section">
        <div className="cdn-container">
          <div className="cdn-split-grid reverse">
            <div>
              <span className="cdn-eyebrow">Zero Downtime Resilience</span>
              <h2 className="cdn-split-title">
                Continuous DNS health probes and instant failover steering.
              </h2>
              <p className="cdn-split-desc">
                Maintain 100% application availability through automated health check probes pinging endpoints globally every 10 seconds. When an origin fails, traffic is automatically steered to healthy backup servers within milliseconds.
              </p>
              <Link to="/offer" className="cdn-btn-primary">
                <span>View Failover Protocols</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display */}
            <div className="cdn-white-logo-box" aria-label="DNS Failover Core">
              <div className="cdn-visual-glow"></div>
              <div className="cdn-visual-grid-bg"></div>

              <div className="cdn-center-connector"></div>

              <div className="cdn-center-trio">
                <div className="cdn-core-logo aws" title="AWS Route 53">
                  <AWSLogo size={62} />
                </div>
                <div className="cdn-core-logo cloudflare" title="Cloudflare DNS">
                  <SiCloudflare size={62} />
                </div>
                <div className="cdn-core-logo fastly" title="Fastly">
                  <FastlyLogo size={56} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: 3-FEATURE HEROIC TAKEAWAYS ── */}
      <section className="cdn-takeaways-section">
        <div className="cdn-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="cdn-eyebrow">Core Advantages</span>
            <h2 className="cdn-section-heading">
              Deliver digital experiences that convert at the edge
            </h2>
          </div>

          <div className="cdn-takeaways-list">
            <div className="cdn-takeaway-item">
              <h3 className="cdn-takeaway-title">Turn high latency into sub-10ms instant response</h3>
              <p className="cdn-takeaway-desc">
                By terminating TCP/TLS connections at the closest edge data center, round-trip times are slashed dramatically for global audiences.
              </p>
            </div>
            <div className="cdn-takeaway-item">
              <h3 className="cdn-takeaway-title">Hardware-accelerated TLS 1.3 &amp; HTTP/3 protocol support</h3>
              <p className="cdn-takeaway-desc">
                Harness zero round-trip resumption (0-RTT) and QUIC multiplexing to eliminate head-of-line blocking on lossy mobile networks.
              </p>
            </div>
            <div className="cdn-takeaway-item">
              <h3 className="cdn-takeaway-title">Automated SSL certificate lifecycle &amp; custom domain mapping</h3>
              <p className="cdn-takeaway-desc">
                Auto-provision wildcard SSL certificates with automated DNS-01 ACME challenge validation for SaaS multi-tenant domains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECTION 7: RELATED CONTENT (3x2 Grid) ── */}
      <section className="cdn-related-section">
        <div className="cdn-container">
          <h2 className="cdn-section-heading" style={{ marginBottom: '24px' }}>
            Related cloud &amp; infrastructure platforms
          </h2>

          <div className="cdn-related-grid-3x2">
            <Link to="/aws-vercel-netlify-cloud" className="cdn-related-item">
              <span className="cdn-related-item-text">AWS, Vercel &amp; Netlify Cloud</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
            <Link to="/docker-cicd-pipelines" className="cdn-related-item">
              <span className="cdn-related-item-text">Docker &amp; CI/CD Pipelines</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="cdn-related-item">
              <span className="cdn-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
            <Link to="/custom-web-development" className="cdn-related-item">
              <span className="cdn-related-item-text">Custom Web Development</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
            <Link to="/high-converting-ecommerce" className="cdn-related-item">
              <span className="cdn-related-item-text">High-Converting E-Commerce</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
            <Link to="/offer" className="cdn-related-item">
              <span className="cdn-related-item-text">Request Edge DNS Consultation</span>
              <FaArrowRight className="cdn-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
