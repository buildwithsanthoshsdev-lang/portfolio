import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiGraphql,
  SiDocker,
  SiMeta,
  SiPrisma
} from 'react-icons/si';

function AWSLogo({ size = 28 }) {
  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 24 16" fill="none">
      <path
        fill="#FF9900"
        d="M6.6 8.8c.4-.3.9-.5 1.5-.5.8 0 1.5.3 2 .9.5.6.8 1.4.8 2.4 0 1-.3 1.8-.8 2.4-.5.6-1.2.9-2 .9-.6 0-1.1-.2-1.5-.5v.4H5.1V5.7h1.5v3.1zm-.1 3c0 .6.2 1.1.5 1.5.3.4.8.6 1.3.6.5 0 1-.2 1.3-.6.3-.4.5-.9.5-1.5 0-.6-.2-1.1-.5-1.5-.3-.4-.8-.6-1.3-.6-.5 0-1 .2-1.3.6-.3.4-.5.9-.5 1.5z"
      />
      <path
        fill="#ffffff"
        d="M11.9 14.8l-1.6-9.1h1.5l1 6.5 1.1-6.5h1.3l1.1 6.5 1-6.5h1.5l-1.6 9.1h-1.4l-1.1-6.3-1.1 6.3h-1.3z"
      />
      <path
        fill="#FF9900"
        d="M1.5 15.5c4.7 3.5 11.5 5.3 17.4 2.5 1-.5 2-1.1 2.8-1.8-1.2 0-2.4-.1-3.6-.3-5.2-.8-10.3-2.8-14.8-5.6"
      />
    </svg>
  );
}
import {
  FaArrowRight,
  FaChevronRight,
  FaDatabase,
  FaBolt,
  FaShieldAlt,
  FaCodeBranch,
  FaServer,
  FaCheckCircle,
  FaNetworkWired
} from 'react-icons/fa';
import '../styles/FullStackWebApps.css';

export default function FullStackWebApps() {
  const [activeDiversifyTab, setActiveDiversifyTab] = useState(0);
  const [activeApiTab, setActiveApiTab] = useState(0);
  const [activeFilterCategory, setActiveFilterCategory] = useState('All capabilities');
  const [benchmarkModalOpen, setBenchmarkModalOpen] = useState(false);
  const [benchmarkProgress, setBenchmarkProgress] = useState(0);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const cardsRowRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Full-Stack Web Applications | Engineering Suite';
  }, []);

  // Capabilities scroll handler
  const scrollCards = (direction) => {
    if (cardsRowRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      cardsRowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Run benchmark simulation
  const handleRunBenchmark = () => {
    setBenchmarkModalOpen(true);
    setIsBenchmarking(true);
    setBenchmarkProgress(0);

    const interval = setInterval(() => {
      setBenchmarkProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBenchmarking(false);
          return 100;
        }
        return prev + 20;
      });
    }, 280);
  };

  const capabilitiesCards = [
    {
      title: 'Predictive API prefetching & automated edge routing',
      linkText: 'Learn more'
    },
    {
      title: 'Deliver real-time sync with WebSockets & event streaming',
      linkText: 'Learn more'
    },
    {
      title: 'Enterprise authentication & RBAC security safeguards',
      linkText: 'Learn more'
    },
    {
      title: 'Automated test suites & zero-downtime CI/CD deployment',
      linkText: 'Learn more'
    },
    {
      title: 'Distributed database clustering & automated read replicas',
      linkText: 'Learn more'
    },
    {
      title: 'Micro-frontend orchestration & module federation',
      linkText: 'Learn more'
    }
  ];

  const filterCategories = [
    'Educating Market',
    'Automate',
    'Creative diversification',
    'Conversions API',
    'Test and learn',
    'All capabilities'
  ];

  const caseStudies = [
    {
      category: 'Automation',
      title: 'Cloud infrastructure migration improves throughput with automated scaling clusters',
      metric: 'up to 50%',
      metricLabel: 'Latency reduction',
      bgType: 'orange',
      link: '#'
    },
    {
      category: 'Data quality',
      title: 'Unified PostgreSQL & Redis cache cuts API roundtrips significantly across production services',
      metric: '2.5X',
      metricLabel: 'Faster query time',
      bgType: 'blue',
      link: '#'
    }
  ];

  return (
    <div className="meta-fsw-root">

      {/* ── 1. HERO SECTION (Matching Image 2 Reference Layout & Pure White-Box Logo Showcase) ── */}
      <section className="fsw-hero-section">
        <div className="fsw-container">
          <div className="fsw-hero-grid">
            <div className="fsw-hero-content">
              <span className="fsw-eyebrow">Full-Stack Web Applications</span>
              <h1 className="fsw-hero-title">
                web app
              </h1>
              <p className="fsw-hero-description">
                Scale your web applications and digital platforms with production-grade full-stack engineering, high-throughput APIs, and resilient cloud architectures.
              </p>
              <div className="fsw-hero-cta-group">
                <Link to="/offer" className="fsw-btn-primary">
                  <span>Start with Full-Stack</span>
                  <FaArrowRight size={13} />
                </Link>
                <a
                  href="#architecture-section"
                  className="fsw-btn-outline"
                >
                  <span>Explore Architecture</span>
                  <FaChevronRight size={12} />
                </a>
              </div>
            </div>

            {/* Right: Pure Animated Professional Logo Showcase */}
            {/* Desktop / Laptop Screen: White-Box Logo Showcase */}
            <div className="fsw-white-logo-box fsw-desktop-logo-box" aria-label="Full-Stack Architecture Ecosystem">
              <div className="fsw-visual-glow"></div>
              <div className="fsw-visual-grid-bg"></div>

              {/* Core Trio Logos */}
              <div className="fsw-center-trio">
                <div className="fsw-core-logo react" title="React 19 Frontend Architecture">
                  <SiReact />
                </div>
                <div className="fsw-core-logo nextjs" title="Next.js 15 App Router & Edge SSR">
                  <SiNextdotjs />
                </div>
                <div className="fsw-core-logo typescript" title="TypeScript End-to-End Type Safety">
                  <SiTypescript />
                </div>
              </div>

              {/* Orbiting Satellite Pure Logos */}
              <div className="fsw-satellite-logo nodejs" title="Node.js High-Throughput API Engine">
                <SiNodedotjs />
              </div>
              <div className="fsw-satellite-logo postgres" title="PostgreSQL ACID Relational Storage">
                <SiPostgresql />
              </div>
              <div className="fsw-satellite-logo redis" title="Redis Sub-Millisecond In-Memory Cache">
                <SiRedis />
              </div>
              <div className="fsw-satellite-logo docker" title="Docker Containerization & CI/CD">
                <SiDocker />
              </div>
            </div>

            {/* Mobile Media Screen: PURE FLOATING LOGO CONSTELLATION (Exact Match to User Screenshot) */}
            <div className="fsw-mobile-logo-constellation" aria-label="Mobile Floating Logo Showcase">
              <div className="fsw-mobile-glow"></div>

              {/* Center Duo */}
              <div className="fsw-mobile-center-duo">
                <div className="fsw-mobile-pure-logo mongo" title="MongoDB Data Tier">
                  <SiMongodb />
                </div>
                <div className="fsw-mobile-pure-logo postgres" title="PostgreSQL Relational ACID">
                  <SiPostgresql />
                </div>
              </div>

              {/* Orbiting Pure Satellites matching screenshot */}
              <div className="fsw-mobile-satellite redis" title="Redis In-Memory Cache">
                <SiRedis />
              </div>
              <div className="fsw-mobile-satellite prisma" title="Prisma ORM">
                <SiPrisma />
              </div>
              <div className="fsw-mobile-satellite docker" title="Docker Container Infrastructure">
                <SiDocker />
              </div>
              <div className="fsw-mobile-satellite sql" title="Relational Datastore">
                <FaDatabase />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          2. ARCHITECTURE SIMPLIFICATION (Before vs After)
          Left: Interactive Dual-Column Flowchart
          Right: "Simplify account structure to improve ROI" -> "Simplify application structure to improve performance"
          ───────────────────────────────────────────────────────────────────────────── */}
      <section id="architecture-section" className="meta-arch-section">
        <div className="meta-fsw-container">
          <div className="meta-arch-grid">

            {/* Left: Flowchart Comparison Diagram */}
            <div className="meta-arch-diagram-wrapper">
              <div className="meta-arch-diagram-columns">

                {/* Column 1: Fragmented Legacy Stack */}
                <div className="meta-arch-col">
                  <div className="meta-arch-col-header legacy">
                    <span>Fragmented Legacy Stack<br />(Multiple hops & bottlenecks)</span>
                  </div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node legacy-node">
                      <i className="fa-solid fa-users meta-flow-icon legacy-icon"></i>
                      <div className="meta-flow-label">User Traffic</div>
                      <div className="meta-flow-sub">Multiple Endpoints</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node legacy-node">
                      <i className="fa-regular fa-window-restore meta-flow-icon legacy-icon"></i>
                      <div className="meta-flow-label">Legacy Monolith</div>
                      <div className="meta-flow-sub">Heavy Page Hydration</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node legacy-node">
                      <i className="fa-solid fa-server meta-flow-icon legacy-icon"></i>
                      <div className="meta-flow-label">Uncached DB Calls</div>
                      <div className="meta-flow-sub">High CPU Load</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node legacy-node">
                      <i className="fa-solid fa-clock meta-flow-icon legacy-icon"></i>
                      <div className="meta-flow-label">Laggy Sync</div>
                      <div className="meta-flow-sub">1800ms+ Latency</div>
                    </div>
                  </div>

                </div>

                {/* Column 2: Modern Streamlined Stack */}
                <div className="meta-arch-col">
                  <div className="meta-arch-col-header modern">
                    <span>Modern Full-Stack<br />(Consolidated & High-Speed)</span>
                  </div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node modern-node">
                      <div className="meta-flow-icon modern-icon">
                        <i className="fa-solid fa-bolt"></i>
                      </div>
                      <div className="meta-flow-label">Global CDN Edge</div>
                      <div className="meta-flow-sub">Instant Georouting</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector active"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node modern-node">
                      <div className="meta-flow-icon modern-icon">
                        <i className="fa-solid fa-cubes"></i>
                      </div>
                      <div className="meta-flow-label">Next.js & React</div>
                      <div className="meta-flow-sub">Edge SSR + Islands</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector active"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node modern-node">
                      <div className="meta-flow-icon modern-icon">
                        <i className="fa-solid fa-database"></i>
                      </div>
                      <div className="meta-flow-label">Redis + PostgreSQL</div>
                      <div className="meta-flow-sub">In-Memory Sub-5ms</div>
                    </div>
                  </div>

                  <div className="meta-flow-connector active"></div>

                  <div className="meta-flow-step">
                    <div className="meta-flow-node modern-node">
                      <div className="meta-flow-icon modern-icon">
                        <i className="fa-solid fa-shield-halved"></i>
                      </div>
                      <div className="meta-flow-label">Type-Safe API</div>
                      <div className="meta-flow-sub">GraphQL & REST</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="meta-arch-content">
              <span className="meta-eyebrow">SYSTEM ARCHITECTURE</span>
              <h2 className="meta-arch-title">
                Simplify application structure to improve performance<span className="stripe-blue-dot">.</span>
              </h2>
              <p className="meta-arch-desc">
                Fragmented microservices, unindexed relational queries, and duplicate state management cause latency spikes and balloon cloud infrastructure overhead.
              </p>
              <p className="meta-arch-desc">
                Consolidate your frontend and backend into a cohesive, type-safe full-stack ecosystem with automated edge caching and unified state models. By streamlining data pathways, your applications deliver instantaneous page loads, predictable database query performance, and maximum developer velocity.
              </p>
              <a href="#capabilities-section" className="meta-btn-primary">
                Learn more
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          3. FEATURE CAROUSEL / CAPABILITIES ROW
          Title, description, (<) (>) navigation controls, horizontal cards
          ───────────────────────────────────────────────────────────────────────────── */}
      <section id="capabilities-section" className="meta-slider-section">
        <div className="meta-fsw-container">

          <div className="meta-slider-header">
            <div className="meta-slider-header-left">
              <span className="meta-eyebrow">CORE CAPABILITIES</span>
              <h2 className="meta-slider-title">
                Automate and optimise full-stack performance at scale<span className="stripe-blue-dot">.</span>
              </h2>
              <p className="meta-slider-desc">
                Deploy intelligent caching, automated CI/CD pipelines, reactive state management, and edge computing to ensure sub-second response times and continuous operational reliability worldwide.
              </p>
            </div>

            {/* Nav Arrows */}
            <div className="meta-slider-controls">
              <button
                className="meta-nav-btn"
                onClick={() => scrollCards('left')}
                aria-label="Previous cards"
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <button
                className="meta-nav-btn"
                onClick={() => scrollCards('right')}
                aria-label="Next cards"
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>

          {/* Cards Row */}
          <div className="meta-cards-row" ref={cardsRowRef}>
            {capabilitiesCards.map((card, idx) => (
              <div key={idx} className="meta-cap-card">
                <h3 className="meta-cap-card-title">{card.title}</h3>
                <a href="#direct-api-section" className="meta-link-arrow">
                  <span>{card.linkText}</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          4. DIVERSIFY CREATIVE / RESPONSIVE ECOSYSTEM
          Dual mobile phone mockups on left, accordion items on right
          ───────────────────────────────────────────────────────────────────────────── */}
      <section className="meta-diversify-section">
        <div className="meta-fsw-container">

          <div className="meta-diversify-header">
            <span className="meta-eyebrow">CROSS-PLATFORM ENGINEERING</span>
            <h2 className="meta-diversify-title">
              Responsive cross-platform experiences engineered for every device<span className="stripe-blue-dot">.</span>
            </h2>
            <p className="meta-diversify-desc">
              Craft fluid user experiences with adaptive responsive layouts, progressive web app (PWA) capabilities, and instant hydration on mobile and desktop.
            </p>
          </div>

          <div className="meta-diversify-grid">

            {/* Left: Dual Phone Mockups */}
            <div className="meta-phones-pair">

              {/* Phone 1: Fashion / Trend Storefront App */}
              <div className="meta-phone-frame">
                <div className="meta-phone-screen">
                  <div className="meta-app-topbar">
                    <span className="meta-app-brand">ReactStore</span>
                    <div className="meta-app-icons">
                      <i className="fa-regular fa-heart"></i>
                      <i className="fa-solid fa-bag-shopping"></i>
                    </div>
                  </div>

                  <div className="meta-phone-card-1">
                    <span className="meta-phone-badge">SSR 0.4s FCP</span>
                    <div>
                      <div className="meta-phone-card-headline">
                        NEW TRENDS<br />TO NOT<br />MISS
                      </div>
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 600, opacity: 0.9 }}>
                      Instant Cart Hydration
                    </div>
                  </div>

                  <div className="meta-phone-bottom-bar">
                    <i className="fa-solid fa-house" style={{ color: '#0866ff' }}></i>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <i className="fa-regular fa-square-plus"></i>
                    <i className="fa-regular fa-user"></i>
                  </div>
                </div>
              </div>

              {/* Phone 2: Electric Yellow Luxury & Fast PWA */}
              <div className="meta-phone-frame">
                <div className="meta-phone-screen">
                  <div className="meta-app-topbar">
                    <span className="meta-app-brand">FluidApp</span>
                    <div className="meta-app-icons">
                      <i className="fa-regular fa-paper-plane"></i>
                    </div>
                  </div>

                  <div className="meta-phone-card-2">
                    <span className="meta-phone-badge" style={{ background: '#111827', color: '#fff' }}>
                      PWA Offline Sync
                    </span>
                    <div className="meta-circle-product">
                      <i className="fa-solid fa-bag-shopping"></i>
                    </div>
                    <div>
                      <div style={{ fontSize: '20px', fontWeight: 900, textAlign: 'center', lineHeight: 1.1 }}>
                        FAST CHECKOUT<br />You Can Afford
                      </div>
                    </div>
                  </div>

                  <div className="meta-phone-bottom-bar">
                    <i className="fa-solid fa-house"></i>
                    <i className="fa-solid fa-compass" style={{ color: '#eab308' }}></i>
                    <i className="fa-regular fa-bookmark"></i>
                    <i className="fa-regular fa-user"></i>
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Accordion Items */}
            <div className="meta-accordion-list">

              {/* Item 1 */}
              <div
                className={`meta-accordion-item ${activeDiversifyTab === 0 ? 'active' : ''}`}
                onClick={() => setActiveDiversifyTab(0)}
              >
                <div className="meta-accordion-title">
                  <span>Diversify by concept</span>
                  <i className={`fa-solid ${activeDiversifyTab === 0 ? 'fa-chevron-up' : 'fa-chevron-down'}`} style={{ fontSize: '15px', color: '#6b7280' }}></i>
                </div>
                <div className="meta-accordion-body">
                  Target diverse user personas with tailored frontend experiences. Dynamic layouts adapting effortlessly from 4K ultrawide monitors down to compact mobile displays ensure engagement across every device.
                </div>
                <a href="#testing-section" className="meta-link-arrow">
                  <span>Learn more</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

              {/* Item 2 */}
              <div
                className={`meta-accordion-item ${activeDiversifyTab === 1 ? 'active' : ''}`}
                onClick={() => setActiveDiversifyTab(1)}
              >
                <div className="meta-accordion-title">
                  <span>Diversify by format</span>
                  <i className={`fa-solid ${activeDiversifyTab === 1 ? 'fa-chevron-up' : 'fa-chevron-down'}`} style={{ fontSize: '15px', color: '#6b7280' }}></i>
                </div>
                <div className="meta-accordion-body">
                  Implement Progressive Web Apps with offline service workers, background data synchronization, and installable app shells that mirror native application responsiveness.
                </div>
                <a href="#testing-section" className="meta-link-arrow">
                  <span>Learn more</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          5. FULL-WIDTH NEUTRAL GRAY CONTAINER
          Direct Connection with Conversions API / High-Speed APIs
          Left: Professional Engineer Photo Card
          Right: Interactive Tabs / Accordion
          ───────────────────────────────────────────────────────────────────────────── */}
      <section id="direct-api-section" className="meta-direct-section">
        <div className="meta-fsw-container">

          <div className="meta-direct-header">
            <span className="meta-eyebrow">INTEGRATIONS</span>
            <h2 className="meta-direct-title">
              Direct bridge between server-side databases &amp; client interfaces<span className="stripe-blue-dot">.</span>
            </h2>
            <p className="meta-direct-desc">
              Establish a direct, reliable bridge between your server-side databases and modern client interfaces to protect data accuracy and accelerate real-time response.
            </p>
          </div>

          <div className="meta-direct-grid">

            {/* Left: Mobile UI Phone Showcase (Clean device without overlay badge pills) */}
            <div className="meta-direct-mobile-ui-wrap">
              {/* Modern Flagship Smartphone Frame */}
              <div className="meta-direct-phone-device">
                {/* Dynamic Island Notch */}
                <div className="meta-phone-speaker-island">
                  <span className="meta-island-camera"></span>
                  <span className="meta-island-sensor"></span>
                </div>

                {/* Status Bar */}
                <div className="meta-phone-status-bar">
                  <span className="meta-status-time">9:41</span>
                  <div className="meta-status-icons">
                    <span className="meta-signal-bars"></span>
                    <span className="meta-wifi-icon">5G</span>
                    <div className="meta-battery-icon"><span className="meta-battery-level"></span></div>
                  </div>
                </div>

                {/* Mobile App Header */}
                <div className="meta-mobile-app-header">
                  <div className="meta-mobile-brand">
                    <div className="meta-mobile-logo-circle">
                      <SiMeta color="#0866ff" size={14} />
                    </div>
                    <div>
                      <div className="meta-mobile-app-name">PulseStore Live</div>
                      <div className="meta-mobile-status-text"><span className="meta-pulse-dot"></span> Server-Side Connected</div>
                    </div>
                  </div>
                  <div className="meta-mobile-header-actions">
                    <span className="meta-mobile-badge-live">LIVE</span>
                  </div>
                </div>

                {/* Mobile Hero Metric Card */}
                <div className="meta-mobile-metric-card">
                  <div className="meta-mmc-tag">SERVER-SIDE CONVERSIONS</div>
                  <div className="meta-mmc-value">₹1,84,250</div>
                  <div className="meta-mmc-sub">
                    <span className="meta-sub-green">+28.4% today</span> &bull; 99.8% Match Rate
                  </div>
                  <div className="meta-mmc-bar">
                    <div className="meta-mmc-bar-fill"></div>
                  </div>
                </div>

                {/* Live Real-Time Events Feed */}
                <div className="meta-mobile-events-section">
                  <div className="meta-events-header">
                    <span>REAL-TIME STREAM</span>
                    <span className="meta-events-latency">Sub-15ms Latency</span>
                  </div>

                  <div className="meta-event-item">
                    <div className="meta-event-icon-box bg-blue">
                      <i className="fa-solid fa-cart-shopping" style={{ color: '#0866ff', fontSize: '12px' }}></i>
                    </div>
                    <div className="meta-event-details">
                      <div className="meta-event-title">Purchase Event &bull; ₹4,999</div>
                      <div className="meta-event-desc">Deduplicated &bull; PostgreSQL &bull; 12ms</div>
                    </div>
                    <span className="meta-event-badge verified">Verified</span>
                  </div>

                  <div className="meta-event-item">
                    <div className="meta-event-icon-box bg-green">
                      <i className="fa-solid fa-bolt" style={{ color: '#16a34a', fontSize: '12px' }}></i>
                    </div>
                    <div className="meta-event-details">
                      <div className="meta-event-title">AddToCart Event &bull; React 19</div>
                      <div className="meta-event-desc">Redis In-Memory Cache &bull; 8ms</div>
                    </div>
                    <span className="meta-event-badge fast">0.001s</span>
                  </div>

                  <div className="meta-event-item">
                    <div className="meta-event-icon-box bg-purple">
                      <i className="fa-solid fa-user-check" style={{ color: '#9333ea', fontSize: '12px' }}></i>
                    </div>
                    <div className="meta-event-details">
                      <div className="meta-event-title">Lead Sync &bull; Next.js 15</div>
                      <div className="meta-event-desc">256-bit TLS Handshake &bull; 14ms</div>
                    </div>
                    <span className="meta-event-badge sync">Synced</span>
                  </div>
                </div>

                {/* Bottom App Navigation Bar */}
                <div className="meta-mobile-bottom-nav">
                  <div className="meta-bnav-item active">
                    <i className="fa-solid fa-chart-pie"></i>
                    <span>Stream</span>
                  </div>
                  <div className="meta-bnav-item">
                    <i className="fa-solid fa-server"></i>
                    <span>Bridge</span>
                  </div>
                  <div className="meta-bnav-item">
                    <i className="fa-solid fa-shield-halved"></i>
                    <span>Security</span>
                  </div>
                  <div className="meta-bnav-item">
                    <i className="fa-solid fa-gear"></i>
                    <span>Config</span>
                  </div>
                </div>

                {/* Home Indicator Bar */}
                <div className="meta-phone-home-indicator"></div>
              </div>
            </div>

            {/* Right: Tabs List */}
            <div className="meta-direct-tabs-list">

              <div
                className="meta-direct-tab-item"
                onClick={() => setActiveApiTab(0)}
              >
                <div className={`meta-direct-tab-title ${activeApiTab === 0 ? 'active' : ''}`}>
                  <span>Get started with Conversions API</span>
                  <i className={`fa-solid ${activeApiTab === 0 ? 'fa-chevron-up' : 'fa-chevron-down'}`} style={{ fontSize: '15px' }}></i>
                </div>
                <div className="meta-direct-tab-body">
                  Implement robust API schemas with automated TypeScript validation, token bucket rate limiting, and zero-latency in-memory caching. Seamlessly bridge your backend microservices with client applications with sub-50ms roundtrip speeds.
                </div>
                <a href="#testing-section" className="meta-link-arrow">
                  <span>Learn more</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

              <div
                className="meta-direct-tab-item"
                onClick={() => setActiveApiTab(1)}
              >
                <div className={`meta-direct-tab-title ${activeApiTab === 1 ? 'active' : ''}`}>
                  <span>Optimise Conversions API</span>
                  <i className={`fa-solid ${activeApiTab === 1 ? 'fa-chevron-up' : 'fa-chevron-down'}`} style={{ fontSize: '15px' }}></i>
                </div>
                <div className="meta-direct-tab-body">
                  Fine-tune PostgreSQL connection pools, build composite indexes for heavy aggregation queries, and implement Redis caching layers to slash query execution times from seconds to single-digit milliseconds.
                </div>
                <a href="#testing-section" className="meta-link-arrow">
                  <span>Learn more</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          6. TESTING & BENCHMARKING (A/B Testing)
          Left: Dual Phone Previews (20% off electronics, on-the-go headphones)
          Right: Testing info, dual buttons
          ───────────────────────────────────────────────────────────────────────────── */}
      <section id="testing-section" className="meta-testing-section">
        <div className="meta-fsw-container">

          <div className="meta-testing-header">
            <span className="meta-eyebrow">PRACTICE OF SCALE</span>
            <h2 className="meta-testing-title">
              Test, benchmark, and optimise web performance<span className="stripe-blue-dot">.</span>
            </h2>
            <p className="meta-testing-desc">
              Run automated Lighthouse audits, continuous integration stress testing, and real-user monitoring to pinpoint bottlenecks and maximize conversions.
            </p>
          </div>

          <div className="meta-testing-grid">

            {/* Left: Dual A/B Phone Previews */}
            <div className="meta-testing-phones-pair">

              {/* Phone Variant A: 20% off electronics */}
              <div className="meta-test-screen-1">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, background: 'rgba(0,0,0,0.2)', padding: '3px 8px', borderRadius: '6px' }}>
                    Variant A (SSR)
                  </span>
                  <i className="fa-solid fa-signal" style={{ fontSize: '12px' }}></i>
                </div>

                <div className="meta-test-phone-art">
                  <i className="fa-solid fa-headphones"></i>
                </div>

                <div>
                  <div className="meta-test-phone-title">20% OFF</div>
                  <div className="meta-test-phone-sub">all electronics</div>
                  <div style={{ marginTop: '12px', fontSize: '10px', background: '#ffffff', color: '#ef4444', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', width: 'fit-content' }}>
                    Sparkle
                  </div>
                </div>
              </div>

              {/* Phone Variant B: On the go headphones */}
              <div className="meta-test-screen-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, background: 'rgba(0,0,0,0.2)', padding: '3px 8px', borderRadius: '6px' }}>
                    Variant B (Edge)
                  </span>
                  <i className="fa-solid fa-wifi" style={{ fontSize: '12px' }}></i>
                </div>

                <div className="meta-test-phone-art">
                  <i className="fa-solid fa-person-running"></i>
                </div>

                <div>
                  <div className="meta-test-phone-title">on the go</div>
                  <div className="meta-test-phone-sub">headphones</div>
                  <div style={{ marginTop: '12px', fontSize: '10px', background: '#ffffff', color: '#6366f1', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', width: 'fit-content' }}>
                    Sparkle
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Testing Copy + Dual Buttons */}
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#050505', marginBottom: '14px' }}>
                Learn what works with A/B testing
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#4b5563', marginBottom: '24px' }}>
                Compare different web components and caching configurations against each other to identify the fastest and highest-converting user pathways.
              </p>

              <div className="meta-testing-actions-row">
                <button className="meta-btn-primary" onClick={handleRunBenchmark}>
                  Run testing
                </button>
                <button className="meta-btn-secondary" onClick={() => setBenchmarkModalOpen(true)}>
                  Learn more
                </button>
              </div>

              <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px' }}>
                <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#111827', marginBottom: '8px' }}>
                  Determine the incremental impact of ultra-fast engines with Conversions Lift
                </h4>
                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.5 }}>
                  Measure exact server response time improvements and checkout speed boosts with automated synthetic monitoring.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────────────────
          7. SHOWCASE & IMPACT CASE STUDIES WITH CATEGORY PILLS
          Filter pills row, cards with "up to 50%" and "2.5X" badges
          ───────────────────────────────────────────────────────────────────────────── */}
      <section className="meta-showcase-section">
        <div className="meta-fsw-container">

          {/* Section Header */}
          <div className="meta-showcase-header">
            <span className="meta-eyebrow">PRODUCTION BENCHMARKS &amp; ARCHITECTURES</span>
            <h2 className="meta-showcase-title">
              Full-Stack Impact Across Cloud Systems &amp; High-Throughput APIs<span className="stripe-blue-dot">.</span>
            </h2>
            <p className="meta-showcase-desc">
              Real-world engineering impact: automated cloud scaling, latency minimization, and in-memory cache clustering engineered for mission-critical scale.
            </p>
          </div>

          {/* Category Filter Pills Bar */}
          <div className="meta-filter-pills-bar">
            {filterCategories.map((cat, idx) => (
              <button
                key={idx}
                className={`meta-filter-pill ${activeFilterCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveFilterCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Impact Cards Grid */}
          <div className="meta-case-cards-grid">

            {/* Card 1: Cloud & Container Infrastructure */}
            <div className="meta-case-card">
              <div className="meta-case-info">
                <div className="meta-case-category">{caseStudies[0].category}</div>
                <h3 className="meta-case-card-title">{caseStudies[0].title}</h3>
                <a href="#direct-api-section" className="meta-link-arrow" style={{ marginBottom: '20px' }}>
                  <span>Explore cloud architecture</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

              {/* Content-Relative Professional Logo Animation Showcase (No Empty Image) */}
              <div className="meta-case-visual meta-case-visual-cloud">
                <div className="meta-case-visual-header">
                  <div className="meta-metric-overlay-badge">
                    <div className="meta-metric-number">{caseStudies[0].metric}</div>
                    <div className="meta-metric-label">{caseStudies[0].metricLabel}</div>
                  </div>
                  <div className="meta-case-live-pill">
                    <span className="meta-pulse-dot"></span>
                    <span>Auto-Scale Live</span>
                  </div>
                </div>

                {/* Animated Professional Logo Matrix */}
                <div className="meta-case-logos-cluster">
                  <div className="meta-case-logo-node float-1" title="Amazon Web Services Cloud">
                    <div className="meta-case-logo-icon aws-glow">
                      <AWSLogo size={24} />
                    </div>
                    <span className="meta-case-logo-name">AWS Cloud</span>
                  </div>

                  <div className="meta-case-logo-node float-2" title="Docker Container Infrastructure">
                    <div className="meta-case-logo-icon docker-glow">
                      <SiDocker size={22} color="#2496ed" />
                    </div>
                    <span className="meta-case-logo-name">Docker</span>
                  </div>

                  <div className="meta-case-logo-node float-3" title="Node.js High-Throughput Runtime">
                    <div className="meta-case-logo-icon node-glow">
                      <SiNodedotjs size={22} color="#5fa04e" />
                    </div>
                    <span className="meta-case-logo-name">Node.js</span>
                  </div>

                  <div className="meta-case-logo-node float-4" title="Next.js 15 Edge SSR">
                    <div className="meta-case-logo-icon next-glow">
                      <SiNextdotjs size={22} color="#ffffff" />
                    </div>
                    <span className="meta-case-logo-name">Next.js 15</span>
                  </div>
                </div>

                {/* Animated Telemetry Stream Line */}
                <div className="meta-case-telemetry-bar">
                  <div className="meta-case-stream-track">
                    <div className="meta-case-stream-packet p-fast"></div>
                  </div>
                  <div className="meta-case-telemetry-tags">
                    <span>99.99% SLA Uptime</span>
                    <span>&bull;</span>
                    <span>Zero Cold Starts</span>
                    <span>&bull;</span>
                    <span>Multi-Region Edge</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Database & Caching Architecture */}
            <div className="meta-case-card">
              <div className="meta-case-info">
                <div className="meta-case-category">{caseStudies[1].category}</div>
                <h3 className="meta-case-card-title">{caseStudies[1].title}</h3>
                <a href="#direct-api-section" className="meta-link-arrow" style={{ marginBottom: '20px' }}>
                  <span>Explore caching blueprint</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>

              {/* Content-Relative Professional Logo Animation Showcase (No Empty Image) */}
              <div className="meta-case-visual meta-case-visual-db">
                <div className="meta-case-visual-header">
                  <div className="meta-metric-overlay-badge">
                    <div className="meta-metric-number">{caseStudies[1].metric}</div>
                    <div className="meta-metric-label">{caseStudies[1].metricLabel}</div>
                  </div>
                  <div className="meta-case-live-pill cache-pill">
                    <span className="meta-pulse-dot green"></span>
                    <span>Hit Ratio: 99.2%</span>
                  </div>
                </div>

                {/* Animated Professional Logo Matrix */}
                <div className="meta-case-logos-cluster">
                  <div className="meta-case-logo-node float-2" title="PostgreSQL Relational ACID">
                    <div className="meta-case-logo-icon pg-glow">
                      <SiPostgresql size={22} color="#4169e1" />
                    </div>
                    <span className="meta-case-logo-name">PostgreSQL</span>
                  </div>

                  <div className="meta-case-logo-node float-1" title="Redis Sub-Millisecond Cache">
                    <div className="meta-case-logo-icon redis-glow">
                      <SiRedis size={22} color="#dc382d" />
                    </div>
                    <span className="meta-case-logo-name">Redis</span>
                  </div>

                  <div className="meta-case-logo-node float-4" title="MongoDB Document Cluster">
                    <div className="meta-case-logo-icon mongo-glow">
                      <SiMongodb size={22} color="#47a248" />
                    </div>
                    <span className="meta-case-logo-name">MongoDB</span>
                  </div>

                  <div className="meta-case-logo-node float-3" title="GraphQL Unified Schema">
                    <div className="meta-case-logo-icon graphql-glow">
                      <SiGraphql size={22} color="#e535ab" />
                    </div>
                    <span className="meta-case-logo-name">GraphQL</span>
                  </div>
                </div>

                {/* Animated Telemetry Stream Line */}
                <div className="meta-case-telemetry-bar">
                  <div className="meta-case-stream-track">
                    <div className="meta-case-stream-packet p-fast cache-packet"></div>
                  </div>
                  <div className="meta-case-telemetry-tags">
                    <span>Sub-5ms Query Latency</span>
                    <span>&bull;</span>
                    <span>ACID Compliant</span>
                    <span>&bull;</span>
                    <span>Auto Read-Replicas</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Pagination Dots */}
          <div className="meta-pagination-dots">
            <span className="meta-dot active"></span>
            <span className="meta-dot"></span>
            <span className="meta-dot"></span>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          BENCHMARK MODAL
          ───────────────────────────────────────────────────────────────────────────── */}
      {benchmarkModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            height: '100dvh',
            background: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 99999999,
            padding: '16px',
            boxSizing: 'border-box'
          }}
          onClick={() => setBenchmarkModalOpen(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '24px',
              padding: '32px 28px',
              maxWidth: '520px',
              width: '100%',
              boxShadow: '0 24px 64px rgba(0,0,0,0.25)',
              margin: 'auto',
              boxSizing: 'border-box'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#050505', margin: 0 }}>
                Lighthouse & Core Web Vitals Benchmark
              </h3>
              <button
                onClick={() => setBenchmarkModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#6b7280' }}
              >
                ✕
              </button>
            </div>

            <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: 1.5, marginBottom: '24px' }}>
              Simulating production server response across global edge nodes with automated Lighthouse metrics.
            </p>

            <div style={{ background: '#f3f4f6', borderRadius: '12px', height: '12px', overflow: 'hidden', marginBottom: '16px' }}>
              <div
                style={{
                  background: '#0866ff',
                  height: '100%',
                  width: `${benchmarkProgress}%`,
                  transition: 'width 0.3s ease'
                }}
              ></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center', marginTop: '20px' }}>
              <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '12px' }}>
                <div style={{ fontSize: '22px', fontWeight: 900, color: '#0866ff' }}>
                  {benchmarkProgress === 100 ? '99/100' : '...'}
                </div>
                <div style={{ fontSize: '12px', color: '#1e40af', fontWeight: 600 }}>Performance</div>
              </div>

              <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '12px' }}>
                <div style={{ fontSize: '22px', fontWeight: 900, color: '#16a34a' }}>
                  {benchmarkProgress === 100 ? '0.4s' : '...'}
                </div>
                <div style={{ fontSize: '12px', color: '#15803d', fontWeight: 600 }}>First Contentful Paint</div>
              </div>

              <div style={{ background: '#faf5ff', padding: '12px', borderRadius: '12px' }}>
                <div style={{ fontSize: '22px', fontWeight: 900, color: '#9333ea' }}>
                  {benchmarkProgress === 100 ? '0.00' : '...'}
                </div>
                <div style={{ fontSize: '12px', color: '#7e22ce', fontWeight: 600 }}>Cumulative Layout Shift</div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
