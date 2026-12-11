import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaChevronDown,
  FaServer,
  FaCloud,
  FaShieldAlt,
  FaSyncAlt,
  FaCheckCircle
} from 'react-icons/fa';
import '../styles/CloudInfrastructure.css';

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

// Authentic Official Vercel Vector
function VercelLogo({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1L24 22H0L12 1Z" />
    </svg>
  );
}

// Authentic Official Netlify Vector
function NetlifyLogo({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path fill="#00C7B7" d="M12.012 3.616l2.12 3.666 4.237.006-2.113 3.666 2.115 3.666-4.237.006-2.122 3.66-2.118-3.666-4.237-.006 2.115-3.666-2.115-3.666 4.237-.006 2.118-3.666z" />
    </svg>
  );
}

export default function CloudInfrastructure() {
  const [activeTab, setActiveTab] = useState('aws');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'AWS, Vercel & Netlify Cloud | Santhosh S Portfolio';
  }, []);

  const tabData = {
    aws: {
      title: 'Multi-Region AWS Elastic Infrastructure',
      desc: 'Architect resilient cloud foundations across global AWS availability zones with Elastic Container Service (ECS Fargate), Application Load Balancers, Aurora Serverless PostgreSQL, and automated CloudWatch alarms.',
      points: [
        'Elastic auto-scaling triggers based on CPU & request volume',
        'Multi-AZ automated failover with 99.99% uptime guarantees',
        'VPC peering, private subnets, and IAM least-privilege security'
      ]
    },
    vercel: {
      title: 'Vercel Edge & Hybrid Rendering Architecture',
      desc: 'Supercharge Next.js web applications with Incremental Static Regeneration (ISR), Edge Middleware authentication, and globally replicated edge key-value storage delivering sub-50ms TTFT.',
      points: [
        'Instant zero-configuration Git deployments with preview URLs',
        'Edge middleware routing without origin server roundtrips',
        'Global Anycast CDN caching with automated cache invalidation'
      ]
    },
    netlify: {
      title: 'Netlify Serverless CDN & Modern Web Ops',
      desc: 'Accelerate frontend delivery with atomic branch deploys, automated form handling, background edge functions, and continuous asset optimization with global multi-cloud PoPs.',
      points: [
        'Deploy previews generated for every pull request automatically',
        'Serverless edge functions executing within 20ms of end users',
        'Enterprise identity management, RBAC, and role-based redirects'
      ]
    }
  };

  return (
    <div className="cld-page-wrapper">
      {/* ── 1. HERO SECTION (Clean White Background Header) ── */}
      <section className="cld-hero-section">
        <div className="cld-container">
          <div className="cld-hero-grid">
            <div className="cld-hero-content">
              <span className="cld-eyebrow">Cloud &amp; Edge Infrastructure</span>
              <h1 className="cld-hero-title">
                Deploy globally with AWS, Vercel &amp; Netlify Cloud.
              </h1>
              <p className="cld-hero-description">
                Deliver ultra-low latency, automated zero-downtime rollouts, and edge-rendered architectures across global AWS regions and serverless CDN networks.
              </p>
              <div className="cld-hero-cta-group">
                <Link to="/offer" className="cld-btn-primary">
                  <span>Deploy Cloud Architecture</span>
                  <FaArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  className="cld-btn-outline"
                  onClick={() => {
                    const el = document.getElementById('cld-tiers');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Cloud Tiers</span>
                  <FaChevronDown size={12} />
                </button>
              </div>
            </div>

            {/* Right: Pure Animated Professional White-Box Logo Showcase (ONLY 3 LOGOS: AWS, Vercel, Netlify) */}
            <div className="cld-white-logo-box" aria-label="Cloud Ecosystem">
              <div className="cld-visual-glow"></div>
              <div className="cld-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="cld-center-connector"></div>

              {/* Core Trio: AWS, Vercel, Netlify (Enlarged, Zero Text) */}
              <div className="cld-center-trio">
                <div className="cld-core-logo aws" title="Amazon Web Services">
                  <AWSLogo size={66} />
                </div>
                <div className="cld-core-logo vercel" title="Vercel Edge">
                  <VercelLogo size={58} />
                </div>
                <div className="cld-core-logo netlify" title="Netlify CDN">
                  <NetlifyLogo size={58} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SECTION 2: 3-PILLAR SECTION (There's a cloud tier for every goal) ── */}
      <section className="cld-pillars-section" id="cld-tiers">
        <div className="cld-container">
          <span className="cld-eyebrow">Tiered Infrastructure</span>
          <h2 className="cld-section-heading">
            Engineered for every cloud workload, tier, and compliance standard.
          </h2>
          <p className="cld-section-desc">
            From high-throughput containerized microservices on AWS to instant edge serverless rendering on Vercel and Netlify.
          </p>

          <div className="cld-pillars-grid-3">
            <div className="cld-pillar-card">
              <h3 className="cld-pillar-title">AWS ECS &amp; Serverless</h3>
              <p className="cld-pillar-desc">
                Elastic container clustering, Lambda microservices, RDS PostgreSQL clustering, and private VPC security tailored for high-scale enterprise workloads.
              </p>
            </div>
            <div className="cld-pillar-card">
              <h3 className="cld-pillar-title">Vercel Edge Network</h3>
              <p className="cld-pillar-desc">
                Sub-50ms time-to-first-token with Edge Middleware, automated ISR cache invalidation, and seamless integration with Next.js 15 App Router.
              </p>
            </div>
            <div className="cld-pillar-card">
              <h3 className="cld-pillar-title">Netlify Serverless CDN</h3>
              <p className="cld-pillar-desc">
                Automated branch preview deployments, high-performance static asset compression, background functions, and instant rollbacks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECTION 3: TABBED SPLIT SHOWCASE (Matching Image 2 Tabs) ── */}
      <section className="cld-tabbed-section">
        <div className="cld-container">
          <div className="cld-tabs-track">
            <button
              type="button"
              className={`cld-tab-btn ${activeTab === 'aws' ? 'active' : ''}`}
              onClick={() => setActiveTab('aws')}
            >
              AWS Multi-Region Infrastructure
            </button>
            <button
              type="button"
              className={`cld-tab-btn ${activeTab === 'vercel' ? 'active' : ''}`}
              onClick={() => setActiveTab('vercel')}
            >
              Vercel Edge &amp; Hybrid Rendering
            </button>
            <button
              type="button"
              className={`cld-tab-btn ${activeTab === 'netlify' ? 'active' : ''}`}
              onClick={() => setActiveTab('netlify')}
            >
              Netlify Global Static &amp; Edge CDN
            </button>
          </div>

          <div className="cld-tab-split">
            <div>
              <h3 className="cld-tab-title">{tabData[activeTab].title}</h3>
              <p className="cld-tab-desc">{tabData[activeTab].desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                {tabData[activeTab].points.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaCheckCircle color="#10a37f" size={16} />
                    <span style={{ fontSize: '15.5px', color: '#1e293b', fontWeight: '500' }}>{pt}</span>
                  </div>
                ))}
              </div>

              <Link to="/offer" className="cld-btn-primary">
                <span>Deploy This Architecture</span>
                <FaArrowRight size={13} />
              </Link>
            </div>

            {/* Pure White Box Logo Display (ONLY 3 LOGOS: AWS, Vercel, Netlify) */}
            <div className="cld-white-logo-box" aria-label="Active Platform Architecture">
              <div className="cld-visual-glow"></div>
              <div className="cld-visual-grid-bg"></div>

              {/* Connecting Bridge Line */}
              <div className="cld-center-connector"></div>

              {/* Core Trio: AWS, Vercel, Netlify */}
              <div className="cld-center-trio">
                <div
                  className="cld-core-logo aws"
                  title="AWS"
                  style={activeTab === 'aws' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#ff9900', boxShadow: '0 20px 45px rgba(255, 153, 0, 0.35)' } : { opacity: 0.85 }}
                >
                  <AWSLogo size={62} />
                </div>
                <div
                  className="cld-core-logo vercel"
                  title="Vercel"
                  style={activeTab === 'vercel' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#000000', boxShadow: '0 20px 45px rgba(0, 0, 0, 0.25)' } : { opacity: 0.85 }}
                >
                  <VercelLogo size={54} />
                </div>
                <div
                  className="cld-core-logo netlify"
                  title="Netlify"
                  style={activeTab === 'netlify' ? { transform: 'scale(1.16) translateY(-6px)', borderColor: '#00c7b7', boxShadow: '0 20px 45px rgba(0, 199, 183, 0.35)' } : { opacity: 0.85 }}
                >
                  <NetlifyLogo size={54} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECTION 4: 3 FEATURE RESOURCE CARDS (Explore resources...) ── */}
      <section className="cld-resources-section">
        <div className="cld-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="cld-eyebrow">Enterprise Blueprints</span>
            <h2 className="cld-section-heading">
              Explore resources for high-availability cloud architecture.
            </h2>
          </div>

          <div className="cld-resources-grid-3">
            <div className="cld-resource-card">
              <h3 className="cld-resource-title">Zero-Downtime Blue/Green Deployments</h3>
              <p className="cld-resource-desc">
                Deploy production updates with automated health probes, canary traffic splits, and instant rollback triggers on error rate spikes.
              </p>
            </div>
            <div className="cld-resource-card">
              <h3 className="cld-resource-title">Global Edge CDN &amp; SSL Provisioning</h3>
              <p className="cld-resource-desc">
                Automated TLS 1.3 certificate renewals, Anycast DNS routing via Cloudflare and Route 53, and gzip/brotli compression at the edge.
              </p>
            </div>
            <div className="cld-resource-card">
              <h3 className="cld-resource-title">Multi-Cloud Cost Optimization &amp; Telemetry</h3>
              <p className="cld-resource-desc">
                Eliminate egress overhead with right-sized instances, tiered S3 storage lifecycle policies, and distributed OpenTelemetry tracing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECTION 5: 2-COLUMN CAPABILITY GRID (8 items matching Image 2) ── */}
      <section className="cld-grid8-section">
        <div className="cld-container">
          <div style={{ marginBottom: '36px' }}>
            <span className="cld-eyebrow">Comprehensive Capabilities</span>
            <h2 className="cld-section-heading">
              Cloud services configured for production resilience
            </h2>
          </div>

          <div className="cld-grid8-list">
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">AWS Route 53 &amp; Anycast DNS</h3>
              <p className="cld-grid8-desc">Latency-based and geo-proximity DNS routing with sub-10ms global resolver response.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">Vercel Speed Insights</h3>
              <p className="cld-grid8-desc">Real-time Core Web Vitals monitoring from actual user devices across mobile and desktop.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">Netlify Edge Functions</h3>
              <p className="cld-grid8-desc">Lightweight Deno/Node edge scripts executing personalization and auth before page load.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">Dockerized Containers (ECS / Fargate)</h3>
              <p className="cld-grid8-desc">Serverless container execution without managing underlying EC2 virtual machine instances.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">CloudFront &amp; S3 Media Pipelines</h3>
              <p className="cld-grid8-desc">High-speed media distribution with Origin Access Identity (OAI) and WebP/AVIF transformations.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">GitHub Actions CI/CD Automation</h3>
              <p className="cld-grid8-desc">Automated linting, integration testing, Docker building, and zero-downtime deployment pipelines.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">AWS WAF &amp; DDoS Shield</h3>
              <p className="cld-grid8-desc">Layer 7 rate limiting, SQL injection filtering, and bot protection adhering to SOC-2 standards.</p>
            </div>
            <div className="cld-grid8-item">
              <h3 className="cld-grid8-title">Redis In-Memory Edge Caching</h3>
              <p className="cld-grid8-desc">Sub-millisecond data retrieval for user sessions, shopping carts, and rate-limiting counters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. SECTION 6: DUAL CALL TO ACTION BANNERS (Bottom of Image 2) ── */}
      <section className="cld-dual-banner-section">
        <Link to="/offer" className="cld-banner-box">
          <h3 className="cld-banner-title">Find architecture blueprints in the Cloud Engineering Guide</h3>
          <div className="cld-banner-circle-btn">
            <FaArrowRight size={14} />
          </div>
        </Link>
        <Link to="/offer" className="cld-banner-box">
          <h3 className="cld-banner-title">Ready to migrate your workloads? Schedule a Cloud Consultation</h3>
          <div className="cld-banner-circle-btn">
            <FaArrowRight size={14} />
          </div>
        </Link>
      </section>

      {/* ── 7. SECTION 7: RELATED CONTENT (3x2 Grid) ── */}
      <section className="cld-related-section">
        <div className="cld-container">
          <h2 className="cld-section-heading" style={{ marginBottom: '24px' }}>
            Related cloud &amp; engineering platforms
          </h2>

          <div className="cld-related-grid-3x2">
            <Link to="/custom-web-development" className="cld-related-item">
              <span className="cld-related-item-text">Custom Web Development</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
            <Link to="/high-converting-ecommerce" className="cld-related-item">
              <span className="cld-related-item-text">High-Converting E-Commerce</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
            <Link to="/microservices-auth" className="cld-related-item">
              <span className="cld-related-item-text">Microservices &amp; Auth</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
            <Link to="/docker-cicd-pipelines" className="cld-related-item">
              <span className="cld-related-item-text">Docker &amp; CI/CD Pipelines</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
            <Link to="/full-stack-web-apps" className="cld-related-item">
              <span className="cld-related-item-text">Full-Stack Web Apps</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
            <Link to="/offer" className="cld-related-item">
              <span className="cld-related-item-text">Request Cloud Architecture Review</span>
              <FaArrowRight className="cld-related-item-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
